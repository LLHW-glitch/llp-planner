from gen import *
lab=lambda t,l,top: f'<p style="position:absolute;left:{l}px;top:{top}px;font-size:15px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#6b5d62">{t}</p>'
art=(mac('laptop-goal',95,300,770)+pad('ipad-project',820,330,350)+lab('Goal planner',380,880)+lab('Project planner',905,880))
plain('07-goals','Goals you\'ll','actually reach','Every step mapped out, every deadline in sight.',art,'top:52px;left:0;right:0;width:auto;text-align:center;font-size:64px','top:228px;left:0;right:0;width:auto;text-align:center','margin:0 auto')
