import os
from PIL import Image

def generate_tab_favicons():
    source_path = "public/whitesea-logo.png"
    if not os.path.exists(source_path):
        source_path = "public/whitesea-favicon.png"
    
    print(f"Opening source: {source_path}")
    orig = Image.open(source_path)
    
    # 1. Tightly crop to bounding box of visible mark
    bbox = orig.getbbox()
    print(f"Bounding box: {bbox}")
    cropped = orig.crop(bbox)
    cw, ch = cropped.size
    print(f"Cropped dimensions: {cw}x{ch} (aspect ratio: {cw/ch:.3f})")
    
    # 2. Fit onto a 512x512 square canvas maximizing width with subtle 4px breathing room
    canvas_size = 512
    target_w = 504
    target_h = round(target_w * ch / cw)
    
    print(f"Resizing mark to: {target_w}x{target_h}")
    resized_mark = cropped.resize((target_w, target_h), Image.Resampling.LANCZOS)
    
    # 3. Create transparent 512x512 canvas and center the mark
    fav512 = Image.new("RGBA", (canvas_size, canvas_size), (0, 0, 0, 0))
    pos_x = (canvas_size - target_w) // 2
    pos_y = (canvas_size - target_h) // 2
    fav512.paste(resized_mark, (pos_x, pos_y), resized_mark)
    
    # 4. Save PNG versions (512x512)
    png_destinations = [
        "public/whitesea-favicon.png",
        "public/favicon.png",
        "app/icon.png"
    ]
    for dest in png_destinations:
        fav512.save(dest, format="PNG", optimize=True)
        print(f"Saved {dest} ({fav512.size})")
        
    # 5. Create multi-resolution .ico (16, 32, 48, 64)
    ico_sizes = [(16, 16), (32, 32), (48, 48), (64, 64)]
    ico_destinations = [
        "public/favicon.ico",
        "app/favicon.ico"
    ]
    for dest in ico_destinations:
        fav512.save(dest, format="ICO", sizes=ico_sizes)
        print(f"Saved {dest} with sizes {ico_sizes}")

    print("All favicon assets generated successfully!")

if __name__ == "__main__":
    generate_tab_favicons()
