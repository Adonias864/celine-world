"""Generate the QR image for Celine World's public download page."""
from reportlab.graphics.barcode import qrencoder
from PIL import Image, ImageDraw
from pathlib import Path
url='https://adonias864.github.io/celine-world/android/'
qr=qrencoder.QRCode(4,qrencoder.QRErrorCorrectLevel.M)
qr.addData(url)
qr.make()
n=qr.getModuleCount()
scale=12
padding=4
im=Image.new('RGB',((n+2*padding)*scale,)*2,'white')
draw=ImageDraw.Draw(im)
for y,row in enumerate(qr.modules):
    for x,cell in enumerate(row):
        if cell:
            a=(x+padding)*scale;b=(y+padding)*scale
            draw.rectangle((a,b,a+scale-1,b+scale-1),fill='black')
dest=Path(__file__).resolve().parent/'res/drawable-nodpi/share_qr.png'
dest.parent.mkdir(parents=True,exist_ok=True)
im.save(dest)
print(url,im.size)
