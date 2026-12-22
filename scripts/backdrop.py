from PIL import Image,ImageDraw,ImageFilter
import random as r,numpy as np,math as m,os
r.seed(42); rng=np.random.default_rng(42);os.makedirs('src/art',exist_ok=True)
w,h=1920,1080
y,x=np.mgrid[:h,:w];radius=np.hypot(x-322,y-334)
def clouds():
 return sum(np.asarray(Image.fromarray(rng.normal(size=(k,k*3)).astype('f')).resize((w,h),Image.Resampling.BICUBIC))*k**-.28 for k in (5,10,20,40,80,160,320,640))
n=clouds(); glow=np.exp(-radius/230);fog=np.exp(-((y-680)/260)**2)
a=np.array([17,15,28])+fog[...,None]*[47,43,52]+glow[...,None]*[140,47,38]+n[...,None]*[17,15,19]
a[radius<99]=np.array([231,119,98])+clouds()[radius<99,None]*36
im=Image.fromarray(np.clip(a,0,255).astype('uint8'));d=ImageDraw.Draw(im)
R=r.randint
for i in range(580):
 u,v=R(0,w),R(0,480)
 if radius[v,u]>107:d.point((u,v),'#ccb49b')
def tower(u,v,b,c,clock=False):
 d.rectangle((u-b,v,u+b,h),c);d.polygon([(u-b-6,v),(u,v-b*3),(u+b+6,v)],c);d.line((u,v-b*3-32,u,v),c,3)
 for j in [-1,1]:
  t=u+j*b;d.polygon([(t-6,v+30),(t,v-b),(t+6,v+30)],c);d.line((t,v-b-12,t,h),c,4)
 for t in (v,v+10,v+2*b+12,v+2*b+19):d.rectangle((u-b-5,t,u+b+5,t+4),c);d.line((u-b,t,u+b,t),'#56424a')
 if clock:
  z=v+b+11;d.ellipse((u-b+5,z-b+5,u+b-5,z+b-5),'#d39562','#563936',4)
  for i in range(60):
   t=m.pi*i/30;d.line([(u+m.sin(t)*k,z-m.cos(t)*k) for k in [b-9,b-17 if i%5==0 else b-12]],c,2)
  d.line((u-22,z-13,u,z,u+10,z-32),c,4)
  for q in range(u-b+8,u+b-6,11):d.line((q,z+b+14,q,h),'#40303a',2)
for i,c in enumerate(['#413a4c','#2b2838','#191824','#10101b']):
 for u in range(0,w,55+i*19):
  v=R(480,650)+i*95;b=R(32,74);d.rectangle((u-b,v,u+b,h),c);d.polygon([(u-b,v),(u-b//2,v-45),(u+b//2,v-45),(u+b,v)],c)
  for j in range(4):
   t=u+R(-b,b);d.rectangle((t,v-R(19,81),t+7,v),c)
  for q in range(u-b+5,u+b-4,17):
   for s in range(v+9,min(v+190,h),28):
    if r.random()<.23:d.rectangle((q,s,q+4,s+11),r.choice(['#ac7752','#705054','#5c4743']))
  if r.random()<.21:tower(u,v-95,R(10,25),c)
 if i==1:tower(1598,415,56,'#211d2b',True);tower(1500,536,28,'#211d2b');tower(295,551,37,'#211d2b')
 im=Image.blend(im,Image.new('RGB',im.size,'#907c8a'),.085 if i<3 else 0);d=ImageDraw.Draw(im)
a=np.array(im,dtype=float);a+=((clouds()+.6)*fog*13)[...,None];a*= (.38+.62*np.minimum(1,abs(x-960)/670))[...,None];a+=rng.normal(0,3,(h,w,1));Image.fromarray(np.clip(a,0,255).astype('uint8')).save('src/art/dusk.webp',quality=84)
im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im);c='#0c0912'
for u,v in [(172,628),(1748,660)]:
 for k in range(5):d.ellipse((u-80+k*12,v-80+k*12,u+80-k*12,v+80-k*12),'#fc8c3233')
 d.rectangle((u-6,v+44,u+6,h),c);d.rectangle((u-11,v+104,u+11,h),c)
 for j in (51,63,100,115,300):d.rectangle((u-15,v+j,u+15,v+j+6),c)
 d.polygon([(u-37,v-37),(u,v-77),(u+37,v-37),(u+20,v+50),(u-20,v+50)],c);d.ellipse((u-6,v-87,u+6,v-74),c)
 for j in [-1,1]:d.polygon([(u+j*3,v-30),(u+j*29,v-30),(u+j*15,v+41),(u+j*3,v+41)],'#f5bc76')
im=Image.alpha_composite(im.filter(ImageFilter.GaussianBlur(39)),im);im.save('src/art/lamps.webp',quality=90)
