import sys,json
from PIL import Image,ImageDraw
out,W,*ids=sys.argv[1:];W=int(W);x=y=0;rows=[];o=Image.new('RGB',(W,3000));rh=0;H=300
for i in ids:
    im=Image.open(f'shots/rooms/{i}.jpg');s=float(__import__('os').environ.get('S','.85'));im=im.resize((int(im.width*s),int(im.height*s)))
    if x+im.width>W:x=0;y+=rh+4;rh=0
    o.paste(im,(x,y));ImageDraw.Draw(o).text((x+6,y+6),i,fill='yellow');x+=im.width+4;rh=max(rh,im.height)
o.crop((0,0,W,y+rh)).save(out)
