from PIL import Image
import glob,os
G='store/graphics/'
i=Image.open('public/assets/logo.webp').convert('RGBA').resize((500,500),Image.LANCZOS); o=Image.new('RGB',(512,512),(7,18,42)); o.paste(i,(6,6),i); o.save(G+'icon-512.png',optimize=True)
fs=sorted(glob.glob(G+'*.png'))
for f in fs:
    im=Image.open(f)
    if im.mode!='RGB': im.convert('RGB').save(f)
    im=Image.open(f); print(os.path.basename(f),im.size,im.mode,os.path.getsize(f)//1024,'KB')
S='/tmp/claude-0/s/880339918771/scratchpad/shots/'
def sheet(fs,out,h):
    if not fs: return
    ims=[Image.open(f) for f in fs]; ims=[x.resize((round(x.width*h/x.height),h)) for x in ims]; o=Image.new('RGB',(sum(x.width+8 for x in ims),h),'white'); a=0
    for x in ims:o.paste(x,(a,0)); a+=x.width+8
    o.save(S+out)
sheet([f for f in fs if 'phone' in f],'st1.png',600); sheet([f for f in fs if 'tablet' in f or 'feat' in f],'st2.png',300)
