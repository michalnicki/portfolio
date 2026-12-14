import concurrent.futures
import pathlib
import tempfile
import time
import gdown
from PIL import Image, ImageOps

IDS = ["1H9B0Hde3ZpqGi9qU5IZDv8VxnFin19av","1AJKRxq5EsJvaZv6e-exR5bxby_W60z2W","1NvZ36U1VCbpmQ_XHaci3BnS7hIQD-p8t","1H5leACjWhhEQaZBaN9JaRD0by7ZRQdZ8","1_elXG-x4UZI2uG4GyDbkk9YXcw5A74Fc","1BPw6Puy9ITf4igdIRCA-45OtPlD9apH0","1yxuwwvV8XYaNOCCydnrN7fyvNo-_Bt9S","1bVStq1aS9ynVT7p9HyZqVb0DhM2uYfMy","16OFbKCBasCshfg9dFVo_KtuwRXqH96Hj","1ZNQYbpxGpx1uEz2KzOQNKJaTFYr91qJA","1q_xHnHm8PAfauReO25EP8D7U7TXQ4ZGo","1-bQz-_KiMhZp5ncrUGaDBVWSUHkhlLfu","1VO1jtfL4TXQEq36ZSGpCZeOfXkg_dcVk","1WurIj6Uqdib0vOLJ0SVn7SP23YAgnb4F"]
OUT = pathlib.Path("assets/media")
def prepare(item):
    n, file_id = item
    target = OUT / f"professional-{n:02d}.webp"
    if target.is_file():
        with Image.open(target) as im:
            im.verify()
        return
    with tempfile.TemporaryDirectory() as directory:
        source = pathlib.Path(directory) / "original.jpg"
        for attempt in range(3):
            try:
                result = gdown.download(id=file_id, output=str(source), quiet=True)
                if not result:
                    raise RuntimeError("Drive download returned no file")
                with Image.open(source) as raw:
                    image = ImageOps.exif_transpose(raw).convert("RGB")
                    image.thumbnail((2200, 2200), Image.Resampling.LANCZOS)
                    image.save(target, "WEBP", quality=84, method=5)
                print(f"{target}: {target.stat().st_size} bytes", flush=True)
                return
            except Exception:
                if attempt == 2:
                    raise
                time.sleep(2 + attempt)
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as executor:
    list(executor.map(prepare, enumerate(IDS, 1)))
