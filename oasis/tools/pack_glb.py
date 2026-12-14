# Packs a .gltf + .bin + texture files into one .glb (artifact assets take single files).
import json, os, struct, sys
def pack(src, dst):
    d = os.path.dirname(src); g = json.load(open(src))
    blob = bytearray(open(os.path.join(d, g["buffers"][0]["uri"]), "rb").read())
    def align():
        while len(blob) % 4: blob.append(0)
    for im in g.get("images", []):
        if "uri" not in im: continue
        data = open(os.path.join(d, im.pop("uri")), "rb").read(); align()
        g["bufferViews"].append({"buffer": 0, "byteOffset": len(blob), "byteLength": len(data)})
        im["bufferView"] = len(g["bufferViews"]) - 1; im["mimeType"] = "image/jpeg"; blob += data
    align(); g["buffers"] = [{"byteLength": len(blob)}]
    js = json.dumps(g, separators=(",", ":")).encode(); js += b" " * ((4 - len(js) % 4) % 4)
    out = struct.pack("<III", 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(blob)) + struct.pack("<II", len(js), 0x4E4F534A) + js + struct.pack("<II", len(blob), 0x004E4942) + bytes(blob)
    open(dst, "wb").write(out)
for name in sys.argv[2:]:
    pack(f"{sys.argv[1]}/{name}/{name}.gltf", f"{sys.argv[1]}/{name}.glb"); print(name, os.path.getsize(f"{sys.argv[1]}/{name}.glb"))
