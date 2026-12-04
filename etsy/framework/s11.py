from gen import *
T=['linen','blush','sky','arctic','breeze','orchid','midnight','shea','slate','dustyrose','rainbow']
grid=''.join(f'<div style="position:absolute;left:{555+(i%6)*112}px;top:{70+(i//6)*112}px;width:104px"><img src="shots/tone-{t}.png" style="width:104px;border-radius:6px;box-shadow:0 8px 18px rgba(70,40,50,.16),0 0 0 3px #fff;display:block"><span style="display:block;text-align:center;font-size:11.5px;font-weight:600;margin-top:4px;color:#4a3f44">{t.replace("dustyrose","Dusty Rose").capitalize() if t!="dustyrose" else "Dusty Rose"}</span></div>' for i,t in enumerate(T))
art=(grid+mac('dark-laptop-day',570,330,640)+tag('Dark mode',590,302,'#2b2427'))
feature('11-yours','','#e0789a','Make it','totally yours','Pick a look you love. Change it whenever you like.',
 ['12 colours, including Rainbow','Switch between colours ANYTIME','Dark mode for late-night planning','Monday or Sunday start','Choose your own hours'],art)
