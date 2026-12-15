from pathlib import Path
import sys, subprocess, tempfile, hashlib, shutil, json
root=Path(sys.argv[1]); manifest=json.loads(Path(sys.argv[2]).read_text())
media=root/'assets/media'
with tempfile.TemporaryDirectory() as td:
 tmp=Path(td)
 for name,size,digest,ids in manifest:
  original=tmp/(name+'.mp4')
  with original.open('wb') as out:
   for idx,ident in enumerate(ids):
    part=tmp/(name+'-'+str(idx))
    subprocess.run([sys.executable,'-m','gdown','--id',ident,'-O',str(part)],check=True)
    with part.open('rb') as src:shutil.copyfileobj(src,out)
    part.unlink()
  assert original.stat().st_size==size, (name,'size mismatch')
  assert hashlib.file_digest(original.open('rb'),'sha256').hexdigest()==digest,(name,'SHA256 mismatch')
  dest=media/(name+'-original.mp4')
  subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(original),'-map','0','-c','copy','-movflags','+faststart',str(dest)],check=True)
  def probe(p):
   return json.loads(subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=codec_name,width,height,avg_frame_rate,nb_frames','-of','json',str(p)]))['streams'][0]
  assert probe(original)==probe(dest),(name,'stream mismatch')
  # Verify the compressed video packet payload is identical after container remux.
  def packet_hash(p):
   return subprocess.check_output(['ffmpeg','-v','error','-i',str(p),'-map','0:v:0','-c','copy','-f','hash','-hash','sha256','-']).strip()
  assert packet_hash(original)==packet_hash(dest),(name,'video packet mismatch')
  subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-ss','1','-i',str(dest),'-frames:v','1','-vf','scale=720:-2',str(media/(name+'-original.webp'))],check=True)
  original.unlink()
  print('VERIFIED LOSSLESS ORIGINAL',name,dest.stat().st_size,probe(dest),flush=True)
