"""Install the owner-approved, uncropped, optimized photo additions."""
import hashlib
import pathlib
import tempfile
import zipfile
import gdown
from PIL import Image, ImageOps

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

# Owner-supplied vertical Mustang, preserving the original composition.
with tempfile.TemporaryDirectory() as tmp:
    source = pathlib.Path(tmp) / "mustang.jpg"
    if not gdown.download(id="1OiNGdPBSQ7V3t6EXaGjT4GOcYchzeVb_", output=str(source), quiet=False):
        raise RuntimeError("Unable to download approved Mustang photo")
    assert hashlib.sha256(source.read_bytes()).hexdigest() == "d26fe7a9fd4c9db8e88d3fba84d145e6f28f7a37f372a4ed893214b667b8c991"
    with Image.open(source) as raw:
        im = ImageOps.exif_transpose(raw).convert("RGB")
        assert im.size == (1066, 1536)
        im.save(OUT / "mustang-monochrom.webp", "WEBP", quality=86, method=5)

# Exact supplied concert file: already WebP, so do not re-encode or resize.
with tempfile.TemporaryDirectory() as tmp:
    source = pathlib.Path(tmp) / "concert.webp"
    if not gdown.download(id="1OO0B1DdLicSs9bamP48lSoMoQE4srDM9", output=str(source), quiet=False):
        raise RuntimeError("Unable to download approved concert photo")
    data = source.read_bytes()
    assert hashlib.sha256(data).hexdigest() == "6fef913288dc3fd0f57478209dcbcc90453f3b6a775b1e89fe2904ab3a575122"
    with Image.open(source) as im:
        assert im.size == (1024, 1536) and im.format == "WEBP"
        im.verify()
    (OUT / "ostatni-koncert-new.webp").write_bytes(data)
