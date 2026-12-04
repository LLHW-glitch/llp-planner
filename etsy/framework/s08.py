from gen import *
lab=lambda t,l,top,c='#9b74d2': f'<p style="position:absolute;left:{l}px;top:{top}px;font-size:15px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:{c}">{t}</p>'
art=(crop('laptop-myear',35,168,1325,104,40,300,0.88)
 +mac('laptop-mjan',40,470,580)+lab('Your monthly budget',45,418,'#e0789a')
 +lab('Adds up to your whole year',660,418)
 +crop('laptop-myear',35,280,815,265,660,450,0.66)
 +crop('laptop-myear',855,282,505,205,660,670,0.6)+crop('laptop-myear',855,492,505,205,980,670,0.6)
)
plain('08-money','Know where','your money goes','No spreadsheets. No maths. It all adds up for you.',art,'top:52px;width:900px','top:228px;width:700px')
