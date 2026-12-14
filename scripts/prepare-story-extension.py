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
