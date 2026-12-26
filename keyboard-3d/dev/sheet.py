import sys;from PIL import Image
S,mode,out,h=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]);ims=[Image.open(f'{S}/{mode}-{n}.png').convert('RGB') for n in sys.argv[5:]]
ims=[i.resize((round(i.width*h/i.height),h)) for i in ims];o=Image.new('RGB',(sum(i.width+8 for i in ims),h),'white');x=0
for i in ims:o.paste(i,(x,0));x+=i.width+8
o.save(f'{S}/{out}.png')
