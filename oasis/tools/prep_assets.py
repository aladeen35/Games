# One-off asset preparation (run by Claude, not needed by the owner): copies CC0 Poly Haven
# textures/models from a download folder and shrinks them for phones.
import json, os, shutil, sys
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]
TEX = {"sand_03": (1024, ["diff", "nor"]), "dry_ground_01": (1024, ["diff", "nor"]), "coast_sand_01": (512, ["diff"]),
       "clay_plaster": (512, ["diff", "nor"]), "thatch_roof_angled": (512, ["diff", "nor"]), "palm_tree_bark": (512, ["diff", "nor"]),
       "brown_mud_dry": (512, ["diff", "nor"]), "rock_face": (512, ["diff", "nor"]), "mud_cracked_dry_03": (512, ["diff", "nor"])}
def shrink(a, b, size, q=82):
    im = Image.open(a).convert("RGB"); im.thumbnail((size, size), Image.LANCZOS)
    os.makedirs(os.path.dirname(b), exist_ok=True); im.save(b, "JPEG", quality=q, optimize=True, progressive=True)
for k, (size, maps) in TEX.items():
    for m in maps: shrink(f"{src}/tex/{k}/{m}.jpg", f"{dst}/tex/{k}/{m}.jpg", size)
for k in ["shrub_03", "wooden_bucket_01", "stone_fire_pit", "wooden_lantern_01", "ceramic_pot", "wicker_basket_01"]:
    g = json.load(open(f"{src}/models/{k}/{k}.gltf"))
    os.makedirs(f"{dst}/models/{k}/textures", exist_ok=True)
    shutil.copy(f"{src}/models/{k}/{g['buffers'][0]['uri']}", f"{dst}/models/{k}/{g['buffers'][0]['uri']}")
    for im in g.get("images", []):
        out = f"{dst}/models/{k}/{im['uri']}"
        if not os.path.exists(out): shrink(f"{src}/models/{k}/{im['uri']}", out, 512)
    json.dump(g, open(f"{dst}/models/{k}/{k}.gltf", "w"), separators=(",", ":"))
print("done")
