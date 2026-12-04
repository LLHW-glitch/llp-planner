import json,re,sys
from pptx import Presentation
from pptx.util import Emu,Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN,MSO_ANCHOR
PX=9525; E=lambda v:Emu(int(v*PX))
d=json.load(open('canva/layers2.json'))
def col(c):
    m=re.findall(r'[\d.]+',c) if c.startswith('rgb') else None
    return RGBColor(*[int(float(x)) for x in m[:3]]) if m else RGBColor.from_string(c.lstrip('#'))
def font(ff): return 'Forum' if 'Forum' in ff else 'Dancing Script' if 'Dance' in ff else 'Figtree'
prs=Presentation(); prs.slide_width=E(1250); prs.slide_height=E(1000)
for name in sys.argv[1:]:
    s=prs.slides.add_slide(prs.slide_layouts[6]); D=d[name]
    s.shapes.add_picture(f'canva/{name}-bg.jpg',0,0,E(1250),E(1000))
    for L in D['layers']: s.shapes.add_picture(f'canva/{name}-L{L["id"]}.png',E(L['cx']),E(L['cy']),E(L['cw']),E(L['ch']))
    for it in D['texts']:
        if not re.search(r'[A-Za-z0-9£$]',it['t']): continue
        t=it['t'].upper() if it['tt']=='uppercase' else it['t']
        w=it['w']*(1.06 if it['lines']==1 else 1.02)+4; x=it['x']-(w-it['w'])/2 if it['al']=='center' else it['x']
        tb=s.shapes.add_textbox(E(x),E(it['y']),E(w),E(it['h'])); tf=tb.text_frame; tf.word_wrap=it['lines']>1
        tf.margin_left=tf.margin_right=tf.margin_top=tf.margin_bottom=0; tf.vertical_anchor=MSO_ANCHOR.TOP
        p=tf.paragraphs[0]; p.alignment=PP_ALIGN.CENTER if it['al']=='center' else PP_ALIGN.LEFT
        r=p.add_run(); r.text=t; f=r.font; f.name=font(it['ff']); f.size=Pt(it['fs']*0.75); f.bold=it['fw']>=600; f.italic=it['it']; f.color.rgb=col(it['col'])
        if it['lh'] and it['lines']>1: p.line_spacing=Pt(it['lh']*0.75)
prs.save('canva/2027-online-planner-etsy-images-layered.pptx')
