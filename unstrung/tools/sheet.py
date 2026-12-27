import sys
from PIL import Image
out,cols,*fs=sys.argv[1:];ims=[Image.open(f).convert('RGB') for f in fs];cols=int(cols);w,h=ims[0].size;s=float(__import__('os').environ.get('S','.6'));w,h=int(w*s),int(h*s);rows=-(-len(ims)//cols)
o=Image.new('RGB',(w*cols,h*rows))
for i,m in enumerate(ims):o.paste(m.resize((w,h),Image.LANCZOS),((i%cols)*w,(i//cols)*h))
o.save(out)
