"""Install the owner-approved, uncropped, optimized photo additions."""
import hashlib
import pathlib
import tempfile
import zipfile
import gdown
from PIL import Image

EXPECTED = {"new-bedroom-2836.webp":[1800,1200],"new-drone-0195.webp":[1800,1337],"new-drone-0225.webp":[1800,1350],"new-interior-3326.webp":[1800,1268],"new-interior-3338.webp":[1800,1200],"new-interior-3353.webp":[1800,1200],"new-drone-0343.webp":[1800,1350],"new-interior-3361.webp":[1800,1200],"new-drone-forest-house.webp":[1536,1163],"marketing-portrait.webp":[1229,1536]}
OUT = pathlib.Path("assets/media")
with tempfile.TemporaryDirectory() as tmp:
    archive = pathlib.Path(tmp) / "photo-additions.zip"
    if not gdown.download(id="1XU3fpuBPpPPHhJuyxoNQlz4OitDihY32", output=str(archive), quiet=False):
        raise RuntimeError("Unable to download approved photo additions")
    assert hashlib.sha256(archive.read_bytes()).hexdigest() == "ff7cabf74a6dac4107b8181206bb6118a299742f7c3d222818e82d516e3ea331"
    with zipfile.ZipFile(archive) as z:
        assert set(z.namelist()) == set(EXPECTED)
        for name, dims in EXPECTED.items():
            dest = OUT / name
            dest.write_bytes(z.read(name))
            with Image.open(dest) as im:
                assert list(im.size) == dims and im.format == "WEBP", name
                im.verify()
            print(f"PHOTO OK {name}: {dims}", flush=True)
