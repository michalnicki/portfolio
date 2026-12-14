import pathlib
import tempfile
import zipfile
import subprocess
import gdown
from PIL import Image

OUT = pathlib.Path("assets/media")
NAMES = [f"friends-new-{i:02d}.webp" for i in (12,13)] + [f"professional-{i:02d}.webp" for i in range(15,19)] + [f"story-video-{i:02d}.{ext}" for i in range(1,5) for ext in ("mp4","webp")]
with tempfile.TemporaryDirectory() as directory:
    archive = pathlib.Path(directory) / "extension.zip"
    if not gdown.download(id="19SvO5CDtdj6u8Qo4kBh8vWbSG0BFrPu0",output=str(archive),quiet=False):
        raise RuntimeError("Unable to download story media extension")
    with zipfile.ZipFile(archive) as source:
        for name in NAMES:
            target = OUT / name
            target.write_bytes(source.read(name))
            if name.endswith(".webp"):
                with Image.open(target) as im:
                    im.verify()
            else:
                subprocess.run(["ffprobe","-v","error","-select_streams","v:0","-show_entries","stream=width,height","-of","csv=p=0",str(target)],check=True)
            print(f"{target}: {target.stat().st_size} bytes",flush=True)

# Beauty begins with an intentionally dark fade; use a representative frame for
# the poster and reduced-motion mode rather than an almost black initial frame.
subprocess.run(["ffmpeg","-v","error","-y","-ss","3","-i",str(OUT / "story-video-02.mp4"),"-frames:v","1","-vf","scale=720:-2","-c:v","libwebp","-quality","88",str(OUT / "story-video-02.webp")],check=True)

# Replace the temporary portrait aerial shot with the final 16:9 drone footage.
with tempfile.TemporaryDirectory() as directory:
    archive = pathlib.Path(directory) / "drone-v2.zip"
    if not gdown.download(id="1GB10p5V_UWs6wDwz3ccpIkcVEN1alLEB", output=str(archive), quiet=False):
        raise RuntimeError("Unable to download final aerial footage")
    with zipfile.ZipFile(archive) as source:
        for name in ("story-video-01.mp4", "story-video-01.webp"):
            target = OUT / name
            target.write_bytes(source.read(name))
    with Image.open(OUT / "story-video-01.webp") as im:
        assert im.width / im.height == 16 / 9
        im.verify()
    dimensions = subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,r_frame_rate", "-of", "csv=p=0", str(OUT / "story-video-01.mp4")], text=True).strip()
    if dimensions != "1920,1080,50/1":
        raise RuntimeError("Unexpected final drone format: " + dimensions)
    print("Final aerial footage:", dimensions, flush=True)

# Final author portrait: preserve the supplied original WebP.
target = OUT / "story-ending-portrait.webp"
if not gdown.download(id="1_KjpMIIkAwyRtlIkZ3OGGjich6WMk578", output=str(target), quiet=False):
    raise RuntimeError("Unable to download final author portrait")
with Image.open(target) as im:
    assert im.size == (2048, 1939)
    im.verify()

# Portfolio playback renditions: the original archives remain unchanged.
# Exact half-rate cadence, H.264/YUV420p for hardware decoding, no audio track.
import json
renditions = [(1920,1080,25),(720,1280,30),(1280,720,30),(540,960,30)]
tracks = []
for i,(width,height,fps) in enumerate(renditions):
    path = OUT / f"story-video-{i+1:02d}.mp4"
    temp = path.with_suffix(".optimized.mp4")
    before = path.stat().st_size
    subprocess.run(["ffmpeg","-v","error","-y","-i",str(path),"-map","0:v:0","-an","-vf",f"fps={fps},scale={width}:{height}:flags=lanczos","-c:v","libx264","-preset","fast","-crf","19","-pix_fmt","yuv420p","-profile:v","high","-g",str(fps*2),"-movflags","+faststart",str(temp)],check=True)
    temp.replace(path)
    print(f"Cinema optimized {path.name}: {width}x{height} {fps}fps, {before} -> {path.stat().st_size} bytes",flush=True)
    tw,th = ((48,84) if i in (1,3) else (84,48))
    raw = subprocess.check_output(["ffmpeg","-v","error","-i",str(path),"-an","-vf",f"fps=10:start_time=0,scale={tw}:{th}:flags=area","-f","rawvideo","-pix_fmt","rgb24","-"])
    size=tw*th*3
    count=len(raw)//size
    if not count or len(raw)%size:
        raise RuntimeError("Invalid cinema lighting frames")
    cols=8
    atlas=Image.new("RGB",(tw*cols,th*((count+cols-1)//cols)))
    colors=[]
    for n in range(count):
        frame=Image.frombytes("RGB",(tw,th),raw[n*size:(n+1)*size])
        sample=frame.resize((16,10),Image.Resampling.BOX)
        sums=[0.,0.,0.]; weight_sum=0.; energy=0.
        for r,g,b in sample.getdata():
            hi=max(r,g,b);lo=min(r,g,b)
            weight=.015+(hi/255)**2*(1+1.6*(hi-lo)/255)
            for k,c in enumerate((r,g,b)):
                sums[k]+=c*weight
            weight_sum+=weight
            energy+=hi/255
        mean=[s/weight_sum for s in sums]
        peak=max(*mean,1)
        boost=min(2.4,235/peak)
        colors.append([*(round(min(255,c*boost)) for c in mean),round(min(.68,.09+.48*energy/160+.24*peak/255),3)])
        if i:
            atlas.paste(frame.transpose(Image.Transpose.FLIP_TOP_BOTTOM),((n%cols)*tw,(n//cols)*th))
    sprite=None
    if i:
        sprite=f"cinema-reflection-{i+1:02d}.webp"
        atlas.save(OUT / sprite,"WEBP",quality=75,method=4)
    tracks.append(dict(fps=10,width=tw,height=th,cols=cols,colors=colors,sprite=sprite))
(OUT / "cinema-light.json").write_text(json.dumps(tracks,separators=(",",":")),encoding="utf-8")
