import pathlib
import tempfile
import zipfile
import gdown
from PIL import Image

OUT = pathlib.Path("assets/media")
NAMES = [f"friends-new-{i:02d}.webp" for i in range(1,12)]
with tempfile.TemporaryDirectory() as directory:
    archive = pathlib.Path(directory) / "friends.zip"
    if not gdown.download(id="14Ruh60AJxWJX_7L71Xo8dXA9JCRupEYJ",output=str(archive),quiet=False):
        raise RuntimeError("Unable to download optimized friends archive")
    with zipfile.ZipFile(archive) as source:
        for name in NAMES:
            target = OUT / name
            target.write_bytes(source.read(name))
            with Image.open(target) as im:
                im.verify()
            print(f"{target}: {target.stat().st_size} bytes",flush=True)
