from PIL import Image, ImageDraw
import sys
out=sys.argv[1]
def icon(N=1024, pad=0.0):
    S=4*N; im=Image.new('RGB',(S,S),'#0f4d2e'); d=ImageDraw.Draw(im)
    def P(x,y): # coords in 0..1 of the safe area
        c=pad*S; w=S-2*c; return (c+x*w, c+y*w)
    # putting green ellipse
    x0,y0=P(0.14,0.66); x1,y1=P(0.86,0.86); d.ellipse([x0,y0,x1,y1],fill='#1f7a4a')
    # hole
    hx0,hy0=P(0.455,0.735); hx1,hy1=P(0.575,0.785); d.ellipse([hx0,hy0,hx1,hy1],fill='#0a2f1c')
    # pole
    px0,py0=P(0.505,0.17); px1,py1=P(0.535,0.765); d.rounded_rectangle([px0,py0,px1,py1],radius=(px1-px0)/2,fill='#ffffff')
    # flag
    d.polygon([P(0.535,0.18),P(0.80,0.285),P(0.535,0.39)],fill='#ffd23f')
    # ball
    bx0,by0=P(0.27,0.70); bx1,by1=P(0.35,0.78); d.ellipse([bx0,by0,bx1,by1],fill='#ffffff')
    return im.resize((N,N),Image.LANCZOS)
import os
os.makedirs(out,exist_ok=True)
for n in (192,512): icon(n).save(f'{out}/icon-{n}.png')
icon(180).save(f'{out}/apple-touch-icon.png')
icon(512,pad=0.1).save(f'{out}/icon-maskable-512.png')
icon(32).save(f'{out}/favicon-32.png')
