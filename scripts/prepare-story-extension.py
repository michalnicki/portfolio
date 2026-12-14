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

# Compose both screen formats from the actual source frames, offline.
import sys
subprocess.run([sys.executable,"scripts/render-cinema-master.py"],check=True)
# Source archives are retained on Drive. Do not ship four extra players.
for name in NAMES:
    if name.startswith("story-video-"):
        (OUT / name).unlink(missing_ok=True)
