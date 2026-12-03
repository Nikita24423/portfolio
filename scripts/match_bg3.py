from PIL import Image, ImageFilter, ImageOps
from pathlib import Path

bg = Path(r"C:\Users\nikit\OneDrive\Desktop\МОЯ СТРАНИЦА\assets\bg")


def extend_vertical(src: Image.Image, target_person_ratio: float, estimated_person_ratio: float) -> Image.Image:
    """Pad top/bottom so the subject occupies roughly the same vertical share as reference shots."""
    src = src.convert("RGB")
    need = estimated_person_ratio / target_person_ratio
    new_h = max(src.height, int(round(src.height * need)))
    new_w = src.width
    if new_h == src.height:
        return src

    pad_total = new_h - src.height
    pad_top = pad_total // 2
    pad_bottom = pad_total - pad_top

    canvas = Image.new("RGB", (new_w, new_h))

    # Build soft ceiling/floor extensions from edge strips
    top_strip = src.crop((0, 0, new_w, min(48, src.height))).resize((new_w, pad_top), Image.Resampling.LANCZOS)
    top_strip = top_strip.filter(ImageFilter.GaussianBlur(10))
    bottom_strip = src.crop((0, max(0, src.height - 48), new_w, src.height)).resize(
        (new_w, pad_bottom), Image.Resampling.LANCZOS
    )
    bottom_strip = bottom_strip.filter(ImageFilter.GaussianBlur(10))

    canvas.paste(top_strip, (0, 0))
    canvas.paste(bottom_strip, (0, pad_top + src.height))
    canvas.paste(src, (0, pad_top))
    return canvas


def export(src_path: Path, dest_path: Path, out_w: int, out_h: int, estimated_person_ratio: float, target_person_ratio: float):
    src = Image.open(src_path)
    framed = extend_vertical(src, target_person_ratio=target_person_ratio, estimated_person_ratio=estimated_person_ratio)

    # Fit to target canvas with cover crop, centered
    fitted = ImageOps.fit(framed, (out_w, out_h), method=Image.Resampling.LANCZOS, centering=(0.5, 0.48))
    fitted.save(dest_path, format="PNG", optimize=True)
    print(f"saved {dest_path.name}: {fitted.size}, source_padded={framed.size}")


export(
    Path(r"C:\Users\nikit\Downloads\я\Рисунок6.png"),
    bg / "style-3-desktop.png",
    1279,
    720,
    estimated_person_ratio=0.90,
    target_person_ratio=0.62,
)
export(
    Path(r"C:\Users\nikit\Downloads\я\Рисунок3.png"),
    bg / "style-3-mobile.png",
    480,
    720,
    estimated_person_ratio=0.88,
    target_person_ratio=0.74,
)
print("done")
