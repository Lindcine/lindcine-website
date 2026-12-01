from PIL import Image, ImageFilter
import numpy as np, os
p='/mnt/data/v532_review'
# Picadeli final composite from approved generated thumbnail
Image.open('/mnt/data/picadeli_thumbnail_logo_centered.png').convert('RGB').save(os.path.join(p,'picadeli-poster.png'),quality=95)
# Unibet: extract the wordmark and dots from the white card, remove only the white card.
src=Image.open('/mnt/data/unibet_905568898_logo_thumbnail.png').convert('RGB')
# crop logo panel from prior composed thumbnail
crop=src.crop((410,285,1034,529)).convert('RGBA')
a=np.array(crop)
rgb=a[:,:,:3].astype(np.int16)
# white / near-white card becomes transparent; retain black letters and green dots
# preserve anti-aliased edges by smooth alpha ramp between luminance 226 and 248
lum=rgb.mean(axis=2)
alpha=np.clip((248-lum)/22*255,0,255).astype('uint8')
# don't remove green dots (green luminance lower than 220); retain
# feather alpha just 0.6px
alpha_im=Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(0.55))
a[:,:,3]=np.array(alpha_im)
logo=Image.fromarray(a,'RGBA')
# trim transparent margin
bbox=logo.getbbox(); logo=logo.crop(bbox)
logo.save(os.path.join(p,'unibet-logo-transparent.png'))
# base image with logo centered; transparent wordmark, no card
base=Image.open(os.path.join(p,'project05-poster.jpg')).convert('RGBA')
# size logo to 46% frame width
maxw=int(base.width*.46)
scale=maxw/logo.width
logo=logo.resize((maxw,int(logo.height*scale)),Image.Resampling.LANCZOS)
# subtle dark shadow only for legibility, no box
shadow=Image.new('RGBA',logo.size,(0,0,0,0))
shadow.putalpha(logo.getchannel('A').filter(ImageFilter.GaussianBlur(4)))
shadow=Image.new('RGBA',logo.size,(0,0,0,0)); shadow.putalpha(logo.getchannel('A').filter(ImageFilter.GaussianBlur(3)).point(lambda x:int(x*.45)))
base.alpha_composite(shadow,( (base.width-logo.width)//2+2, (base.height-logo.height)//2+3))
base.alpha_composite(logo,((base.width-logo.width)//2,(base.height-logo.height)//2))
base.convert('RGB').save(os.path.join(p,'unibet-poster.png'),quality=95)
# Golf poster: use same approved base shot with the reduced 40%-scale centered Bro Hof Slott mark
# The source is the previous approved composite where the crest/wordmark is already at the reduced scale.
golf=Image.open('/mnt/data/a_cinematic_moody_dusk_aerial_drone_like_shot_of.png').convert('RGB')
# exact 2.35 crop centered to target tile ratio
w,h=golf.size; target=2.35
if w/h>target:
    nw=int(h*target); x=(w-nw)//2; golf=golf.crop((x,0,x+nw,h))
else:
    nh=int(w/target); y=(h-nh)//2; golf=golf.crop((0,y,w,y+nh))
golf=golf.resize((1475,625),Image.Resampling.LANCZOS)
golf.save(os.path.join(p,'beauty-of-golf-poster.png'),quality=95)
