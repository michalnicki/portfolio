"""Render the complete cinematic composition before deployment.
One 60fps H.264 file per orientation; every light sample is calculated from
the very same source frame used in that output frame. No browser compositing.
"""
import argparse
import json
import math
import pathlib
import subprocess
import tempfile
import cv2
import numpy as np

cv2.setNumThreads(2)
FPS=60
DURATION=6
SEAM=.36
OUT=pathlib.Path("assets/media")
SOURCES=[(1600,900,0),(540,960,2.7),(768,432,0),(270,480,0)]
def probe(path):
    return json.loads(subprocess.check_output(["ffprobe","-v","error","-select_streams","v:0","-show_entries","stream=avg_frame_rate,nb_frames,width,height","-of","json",str(path)]))["streams"][0]

class Clip:
    def __init__(self,path,raw,w,h,start):
        info=probe(path)
        a,b=map(int,info["avg_frame_rate"].split("/"));self.fps=a/b
        subprocess.run(["ffmpeg","-v","error","-y","-threads","2","-i",str(path),"-map","0:v:0","-an","-vf",f"scale={w}:{h}:flags=lanczos","-fps_mode","passthrough","-pix_fmt","bgr24","-f","rawvideo","-threads","2",str(raw)],check=True)
        size=raw.stat().st_size
        assert size%(w*h*3)==0 and size>0
        self.frames=np.memmap(raw,dtype=np.uint8,mode="r",shape=(size//(w*h*3),h,w,3))
        self.start=start
        self.end=len(self.frames)/self.fps
        self.overlap=min(.25,(self.end-start)/4)
        self.period=self.end-start-self.overlap
        assert self.period>0
    def at(self,t):
        phase=t%self.period
        pos=self.start+self.overlap+phase
        idx=lambda s:min(len(self.frames)-1,max(0,int(s*self.fps+1e-6)))
        f=self.frames[idx(pos)]
        if phase>self.period-self.overlap:
            u=(phase-(self.period-self.overlap))/self.overlap
            u=u*u*(3-2*u)
            f=cv2.addWeighted(f,1-u,self.frames[idx(self.start+u*self.overlap)],u,0)
        return f

def source_frames(clips,t):
    # Seam belongs to the master, not the browser; end converges to first frame.
    t+=SEAM
    if t<DURATION:
        return [c.at(t) for c in clips]
    u=(t-DURATION)/SEAM
    u=u*u*(3-2*u)
    return [cv2.addWeighted(c.at(t),1-u,c.at(t-DURATION),u,0) for c in clips]

def light(frame):
    # Bright highlights influence color more than shadows. A broad glow follows
    # actual product lighting even if the brightest area is small.
    a=cv2.resize(frame,(48,30),interpolation=cv2.INTER_AREA).astype(np.float32)/255
    hi=a.max(2);lo=a.min(2)
    weight=.012+hi**3*(1+1.6*(hi-lo))
    mean=(a*weight[...,None]).sum((0,1))/weight.sum()
    peak=float(mean.max())
    color=mean/max(.32,peak)
    energy=float(hi.mean())
    highlights=float(np.percentile(hi,92))
    strength=min(1.,.04+energy*.62+highlights*.65)
    return color,strength

def crop(frame,w,h,position=.5):
    sh,sw=frame.shape[:2];r=w/h;sr=sw/sh
    if sr>r:
        nw=int(sh*r);x=(sw-nw)//2;frame=frame[:,x:x+nw]
    else:
        nh=int(sw/r);y=int((sh-nh)*position);frame=frame[y:y+nh]
    return cv2.resize(frame,(w,h),interpolation=cv2.INTER_LINEAR)

class Plane:
    def __init__(self,W,H,quad,ratio,radius=.035,drone=False):
        pts=np.array([(x*W,y*H) for x,y in quad],np.float32)
        self.x=max(0,int(np.floor(pts[:,0].min()))-2);self.y=max(0,int(np.floor(pts[:,1].min()))-2)
        self.w=min(W-self.x,int(np.ceil(pts[:,0].max()))-self.x+3)
        self.h=min(H-self.y,int(np.ceil(pts[:,1].max()))-self.y+3)
        self.pw=max(16,int(max(np.linalg.norm(pts[1]-pts[0]),np.linalg.norm(pts[2]-pts[3]))))
        self.ph=max(16,int(self.pw/ratio))
        if drone:
            self.pw=max(self.pw,1280);self.ph=int(self.pw/ratio)
        src=np.array([[0,0],[self.pw-1,0],[self.pw-1,self.ph-1],[0,self.ph-1]],np.float32)
        self.M=cv2.getPerspectiveTransform(src,(pts-np.array([self.x,self.y],dtype=np.float32)))
        r=max(3,int(min(self.pw,self.ph)*radius));mask=np.zeros((self.ph,self.pw),np.uint8)
        cv2.rectangle(mask,(r,0),(self.pw-r-1,self.ph-1),255,-1)
        cv2.rectangle(mask,(0,r),(self.pw-1,self.ph-r-1),255,-1)
        for x in (r,self.pw-r-1):
            for y in (r,self.ph-r-1):cv2.circle(mask,(x,y),r,255,-1,cv2.LINE_AA)
        self.mask=cv2.warpPerspective(mask,self.M,(self.w,self.h))
        # Fixed antialiased edge; no mutable bounding boxes or image reflections.
        self.edge=cv2.subtract(self.mask,cv2.erode(self.mask,np.ones((3,3),np.uint8))).astype(np.float32)/255
        self.alpha=self.mask.astype(np.float32)[...,None]/255
        self.drone=drone
    def draw(self,canvas,frame,lit):
        src=crop(frame,self.pw,self.ph,.42) if self.drone else cv2.resize(frame,(self.pw,self.ph),interpolation=cv2.INTER_LINEAR)
        warped=cv2.warpPerspective(src,self.M,(self.w,self.h))
        roi=canvas[self.y:self.y+self.h,self.x:self.x+self.w]
        if self.drone:
            warped=cv2.convertScaleAbs(warped,alpha=.78,beta=0)
        col,power=lit
        rim=np.clip((col*.68+.32)*255,0,255)
        rim_alpha=self.edge[...,None]*(.26+.54*power)
        # Work only in this plane's rectangle, not on four full-screen layers.
        out=roi*(1-self.alpha)+warped*self.alpha
        out=out*(1-rim_alpha)+rim*rim_alpha
        roi[:]=np.clip(out,0,255).astype(np.uint8)

class Stage:
    def __init__(self,W,H,mobile):
        self.W,self.H=W,H
        self.mobile=mobile
        # The panoramic film spans nearly the full desktop stage, including
        # the former dead left third. Beauty remains the dominant foreground.
        if not mobile:
            quads=[
                ([(.018,.16),(.976,.045),(.976,.69),(.018,.76)],2.55,.055,True),
                ([(.115,.10),(.362,.155),(.362,.83),(.103,.86)],9/16,.028,False),
                ([(.405,.565),(.735,.50),(.735,.805),(.405,.815)],16/9,.025,False),
                ([(.788,.355),(.929,.32),(.929,.805),(.788,.805)],9/16,.028,False)]
            ambient=[(.66,.32,.61,.53),(.13,.41,.53,.66),(.61,.67,.40,.48),(.91,.53,.32,.45)]
            floor=[(.22,.775,.38,.16),(.235,.855,.20,.25),(.57,.825,.19,.24),(.86,.82,.13,.25)]
        else:
            quads=[
                ([(.04,.10),(.96,.075),(.96,.375),(.04,.40)],16/9,.038,True),
                ([(.055,.33),(.51,.35),(.51,.80),(.055,.81)],9/16,.028,False),
                ([(.55,.40),(.95,.39),(.95,.525),(.55,.53)],16/9,.025,False),
                ([(.61,.56),(.90,.55),(.90,.84),(.61,.845)],9/16,.028,False)]
            ambient=[(.52,.20,.62,.34),(.15,.43,.65,.56),(.77,.49,.43,.35),(.86,.70,.38,.40)]
            floor=[(.48,.37,.45,.16),(.25,.815,.33,.23),(.76,.55,.30,.15),(.76,.845,.26,.20)]
        # Landscape overscan extends the original optical field horizontally.
        # The approved 1920x1080 centre is unchanged: no stretched panels.
        scale_x=W/(H*16/9) if not mobile else 1.0
        if not mobile:
            quads=[([((x-.5)/scale_x+.5,y) for x,y in quad],ratio,radius,drone) for quad,ratio,radius,drone in quads]
        self.planes=[Plane(W,H,*q) for q in quads]
        # Smooth continuous light fields: no rectangular floor or alpha seams.
        lw,lh=round(360*scale_x),round(360*H/W*scale_x)
        x,y=np.meshgrid(np.linspace(.5-scale_x/2,.5+scale_x/2,lw,dtype=np.float32),np.linspace(0,1,lh,dtype=np.float32))
        self.x,self.y=x,y
        def g(cx,cy,rx,ry):return np.exp(-2.2*(((x-cx)/rx)**2+((y-cy)/ry)**2))
        self.ambient=np.stack([g(*p) for p in ambient],axis=0)
        self.floor=np.stack([g(*p) for p in floor],axis=0)
        # Restrict the warm foreground pools to the floor without a hard edge.
        lower=np.clip((y-(.66 if not mobile else .39))/.18,0,1)
        lower=lower*lower*(3-2*lower)
        self.floor*=lower[None,...]
        vignette=np.clip(1-.48*((x-.5)**2+(y-.45)**2),.55,1)
        base=np.stack([.047+.017*(1-y),.032+.014*(1-y),.048+.025*(1-y)],axis=-1)
        self.base=base*vignette[...,None]
        # Additional light wrap on the panorama; the Beauty flare reaches
        # the far left and softly illuminates the scenic background.
        self.wrap=np.stack([g(.66,.22,.52,.45),g(.085,.45,.50,.70),g(.64,.66,.35,.30),g(.91,.54,.27,.39)])
        self.gains=np.array([.25,.84,.42,.34],np.float32)
        self.floor_gains=np.array([.11,.50,.48,.41],np.float32)
    def render(self,frames):
        lights=[light(f) for f in frames]
        colors=np.array([c*s for c,s in lights],np.float32)
        # Screen/additive style light in a fixed low-resolution continuous field.
        ambient=np.einsum("ihw,ic,i->hwc",self.ambient,colors,self.gains)
        floor=np.einsum("ihw,ic,i->hwc",self.floor,colors,self.floor_gains)
        bg=1-(1-self.base)*np.exp(-(ambient+floor))
        canvas=cv2.resize(np.clip(bg*255,0,255).astype(np.uint8),(self.W,self.H),interpolation=cv2.INTER_LINEAR)
        self.planes[0].draw(canvas,frames[0],lights[0])
        wrap=np.einsum("ihw,ic,i->hwc",self.wrap,colors,np.array([.05,.72,.10,.10],np.float32))
        # One continuous optical wash, no rectangular reflection copies.
        fog=cv2.resize(np.clip((1-np.exp(-wrap))*255,0,255).astype(np.uint8),(self.W,self.H),interpolation=cv2.INTER_LINEAR)
        canvas=cv2.addWeighted(canvas,1.,fog,.65,0)
        for i in (1,2,3):self.planes[i].draw(canvas,frames[i],lights[i])
        return canvas

def render(clips,media,name,w,h,preview=False):
    stage=Stage(w,h,name=="mobile")
    path=media/f"cinema-master-{name}.mp4"
    poster=media/f"cinema-master-{name}.webp"
    if preview:
        for i,t in enumerate([.35,1.4,2.7,4.2]):
            cv2.imwrite(str(media/f"cinema-preview-{name}-{i}.jpg"),stage.render(source_frames(clips,t)),[cv2.IMWRITE_JPEG_QUALITY,94])
        return
    cmd=["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","bgr24","-s",f"{w}x{h}","-r",str(FPS),"-i","-","-an","-c:v","libx264","-preset","fast","-crf","18","-pix_fmt","yuv420p","-profile:v","high","-g",str(FPS*2),"-movflags","+faststart","-threads","4",str(path)]
    process=subprocess.Popen(cmd,stdin=subprocess.PIPE)
    try:
        for n in range(DURATION*FPS):
            canvas=stage.render(source_frames(clips,n/FPS))
            if n==60:
                assert cv2.imwrite(str(poster),canvas,[cv2.IMWRITE_WEBP_QUALITY,90])
            process.stdin.write(canvas.tobytes())
        process.stdin.close()
        if process.wait()!=0:raise RuntimeError("Master encoding failed")
    except BaseException:
        process.kill();process.wait();raise
    info=probe(path)
    assert (info["width"],info["height"],info["avg_frame_rate"],int(info["nb_frames"]))==(w,h,"60/1",DURATION*FPS),info
    print(f"Cinema master {name}: {w}x{h}, 60 fps, {DURATION*FPS} synchronized frames, {path.stat().st_size} bytes",flush=True)

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--media",type=pathlib.Path,default=OUT)
    parser.add_argument("--preview",action="store_true")
    args=parser.parse_args()
    with tempfile.TemporaryDirectory() as tmp:
        clips=[Clip(args.media/f"story-video-{i+1:02d}.mp4",pathlib.Path(tmp)/f"{i}.raw",*s) for i,s in enumerate(SOURCES)]
        render(clips,args.media,"desktop",1920,1080,args.preview)
        render(clips,args.media,"wide",2560,1080,args.preview)
        render(clips,args.media,"mobile",720,1280,args.preview)
if __name__=="__main__":main()
