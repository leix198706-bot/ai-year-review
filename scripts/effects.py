"""Mechanical effects only. Deterministic mono PCM, no recordings required."""
from pathlib import Path
from math import sin,pi,exp
from random import Random
from array import array
from concurrent.futures import ThreadPoolExecutor
import subprocess,wave,tempfile,os
RATE=24000
def effects(n,tail=False):
    r=Random(419+n)
    pcm=[0.0]*(8*RATE)
    def hit(t,g,f,d=.1):
        pos=int(t*RATE)
        for i in range(int(d*RATE)):
            u=i/RATE
            pcm[pos+i]+=g*(1-exp(-2700*u))*exp(-6*u/d)*(.35*r.uniform(-1,1)+sin(2*pi*f*u*(1-1.6*u))+.31*sin(2*pi*f*u*2.76))
    def noise(t,d,g,color=.4,peak=.45):
        start=int(t*RATE)
        z=0
        for j in range(int(d*RATE)):
            a=j/(d*RATE)
            z+=color*(r.uniform(-1,1)-z)
            pcm[start+j]+=z*g*min(a/peak,(1-a)/(1-peak))**1.4
    if tail:
        noise(3,.56,.112,.41)
        if n==1:
            for j in range(4):
                noise(4.3+j*.116,.64,.105,.64);hit(4.94+j*.125,.038,300+j*65)
            noise(5.14,.69,.18,.31);hit(5.82,.08,240);noise(5.8,.76,.102,.8)
            hit(6.28,.078,740);hit(6.68,.18,132,.18);hit(6.705,.08,350)
        elif n==2:
            noise(3.26,2.6,.36,.055,.3);noise(5.15,.81,.18,.27)
            for j in range(16):hit(5.2+j*.045,.035,r.randint(250,324),.06)
            hit(5.95,.09,195);hit(6.34,.20,108,.19);hit(6.37,.10,510)
            hit(6.78,.07,590);hit(7.04,.118,260,.13);hit(7.09,.05,710)
        elif n==3:
            noise(3.64,2.55,.084,.85)
            for i in range(23):hit(3.88+i*.079,.026,r.randint(1200,2710),.122)
            hit(6.22,.085,1738,.55);noise(6.51,.56,.086,.94)
        elif n==4:
            for i in range(8):noise(3.68+.17*i,.22,.059,.85)
            noise(5.04,1.51,.143,.21);hit(6.57,.07,230,.15);hit(6.81,.158,147,.2)
        elif n==5:
            hit(3.71,.135,404)
            for i in range(16):hit(3.78+i*.074,.036,1114,.043)
            hit(4.92,.086,1478,.18);noise(5.54,.9,.188,.25)
            hit(6.48,.144,142,.12);hit(6.55,.098,693)
        elif n==6:
            for t in (3.72,4.25,4.82,5.28):
                noise(t,.32,.125,.28)
                for i in range(6):hit(t+i*.05,.04,r.randint(740,890),.037)
                hit(t+.306,.098,422)
            hit(5.635,.12,173,.15);noise(6.36,.7,.125,.39)
            for i in range(9):hit(6.48+.06*i,.034,450+25*i,.04)
            hit(7.036,.118,228,.13)
        elif n==7:
            noise(3.42,2.56,.068,.87)
            for i in range(19):hit(3.88+.099*i,.037,r.randint(366,720),.051)
            hit(6.08,.171,132,.21);hit(6.12,.071,460)
        elif n==8:
            for i in range(5):hit(3.53+.22*i,.035,r.randint(340,540))
            noise(4.79,1.58,.171,.22);noise(5.13,.93,.07,.72)
            hit(6.38,.125,158,.19);hit(6.42,.051,358);noise(6.41,.61,.067,.85)
        elif n==9:
            for i in range(6):noise(3.78+.115*i,.49,.085,.45)
            for i in range(4):hit(5.36+.19*i,.072,231)
            noise(6.28,.73,.123,.45);hit(6.89,.133,174)
        elif n==10:
            noise(3.25,1.96,.47,.044);noise(4.59,.81,.26,.39)
            hit(5.34,.119,88,.28);noise(5.37,1.59,.2,.13);hit(6.46,.082,113,.26)
            hit(6.63,.051,1380,.21)
        return array('h',(round(max(-.65,min(.65,x))*32767) for x in pcm)).tobytes()
    if n==1:
        noise(0,.45,.12);noise(.43,.91,.093,.91)
        hit(.66,.05,810);hit(1.27,.09,620);noise(1.27,.82,.19)
        for j in range(4):
            noise(1.8+j*.15,.63,.093,.65);hit(2.86+j*.08,.04,270+j*76)
        noise(4.72,1,.19)
    elif n==2:
        for j in range(4):
            noise(j*.13,.64,.105,.27);hit(.70+j*.13,.16,r.randint(174,257),.13);hit(.74+j*.13,.063,754)
        hit(1.49,.17,113,.21);noise(1.53,1.5,.19,.17)
        for j in range(30):hit(1.6+j*.043,.032,294+r.randint(-28,21),.061)
        hit(2.97,.11,120);noise(4.78,.96,.18,.32)
        for k in range(13):hit(4.93+k*.05,.028,285)
    elif n==3:
        noise(.08,2.42,.072,.6)
        for j in range(17):hit(.42+j*.102,.034,r.randint(1600,3400),.16)
        hit(2.09,.085,1738,.54);noise(4.7,1.05,.1,.74)
        for k in range(12):hit(4.91+.043*k,.022,1410,.14)
    elif n==4:
        hit(.44,.061,476);noise(.39,2.37,.11,.63)
        for j in range(9):noise(.58+.2*j,.21,.058,.93)
        hit(2.74,.096,194,.21);noise(4.74,.95,.12,.45)
    elif n==5:
        noise(.49,1,.138,.13);hit(1.38,.16,143);hit(1.44,.11,615)
        hit(1.72,.071,1428,.16);noise(1.66,.3,.046,.94)
        hit(2.89,.064,823,.21);hit(4.59,.107,384)
        for j in range(17):hit(4.93+.034*j,.03,r.randint(278,590),.08)
    elif n==6:
        for j in range(87):hit(j*.049,.024*(1-j/144),r.randint(814,998),.042)
        for j,t in enumerate([.7,1.38,2.14,2.94]):
            noise(t,.55+j*.05,.096,.26);hit(t+.43+j*.044,.088,410)
        hit(3.65,.12,231);noise(4.59,1.2,.12,.18)
    elif n==7:
        noise(.23,1.6,.081,.85)
        for j in range(17):hit(.36+.115*j,.05,r.randint(370,604),.071)
        hit(2.94,.126,161,.18);noise(4.81,.86,.14,.39)
    elif n==8:
        noise(0,1.36,.118,.18);noise(.45,2.18,.109,.38)
        for j in range(6):noise(.55+j*.28,.32,.053,.75)
        hit(2.48,.078,242,.24);noise(4.73,1.02,.14,.41);hit(5.62,.12,128,.14)
    elif n==9:
        for j in range(4):hit(.65+j*.083,.095,169+j*6)
        for j in range(6):noise(1.54+j*.108,.7,.053,.36);hit(2.29+j*.11,.067,299)
        for j in range(4):noise(4.85+j*.12,.44,.13,.27)
    elif n==10:
        hit(.82,.124,90,.36);noise(.52,3.89,.64,.042,.39)
        noise(.73,2.84,.096,.6);noise(4.56,1.17,.31,.11)
        for j in range(8):hit(.92+j*.22,.038,r.randint(56,97),.24)
    for t in (5.25,5.44,5.67,5.89,6.07,6.31,6.53,6.76,6.99,7.21,7.39):
        hit(t,.03,r.randint(320,640),.043)
    return array('h',(round(max(-.65,min(.65,x))*32767) for x in pcm)).tobytes()

def soundtracks(dest,source,duration):
    """One audio source per style keeps UI scrubbing and offline renders in sync."""
    def render(n):
        target=dest/f'sound-{n:02d}.m4a'
        if target.is_file():return
        with tempfile.TemporaryDirectory(dir=dest.parent) as tmp:
            wav=Path(tmp)/'fx.wav'
            with wave.open(str(wav),'wb') as f:
                f.setparams((1,2,RATE,0,'NONE',''));f.writeframes(effects(n)+bytes((duration-16)*RATE*2)+effects(n,True))
            cmd=[os.environ.get('FFMPEG','ffmpeg'),'-v','error','-nostdin','-i',wav]
            if source:
                cmd+=['-i',source,'-filter_complex','[1:a]aresample=48000[m];[0:a]aresample=48000[fx];[m][fx]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.94:level=false:latency=true[a]','-map','[a]']
            out=Path(tmp)/target.name
            subprocess.run(cmd+['-map_metadata','-1','-vn','-ar','48000','-ac','2','-c:a','aac','-b:a','192k',out],check=True)
            os.replace(out,target)
    with ThreadPoolExecutor(2) as pool:list(pool.map(render,range(1,11)))
