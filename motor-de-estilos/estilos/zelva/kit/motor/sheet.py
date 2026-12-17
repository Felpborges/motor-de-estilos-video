import sys
from PIL import Image
fs = sys.argv[2:]
ims = [Image.open(f).convert('RGB').resize((360, 640)) for f in fs]
cols = 4; rows = (len(ims) + cols - 1) // cols
W = Image.new('RGB', (360 * cols, 640 * rows))
for i, im in enumerate(ims): W.paste(im, ((i % cols) * 360, (i // cols) * 640))
W.save(sys.argv[1], quality=85)
