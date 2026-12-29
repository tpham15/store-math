"""Voice agent: script -> narration wav, scene timings, captions."""
import json,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
p=sys.argv[1];M='models/';S=json.load(open(p+'/2-script.json'));k=Kokoro(M+'kokoro.onnx',M+'voices.bin');sr=24000
t=.35;out=[np.zeros(int(t*sr),np.float32)];C={};srt=[];ts=lambda t:'%02d:%02d:%02d,%03d'%(t//3600,t//60%60,t%60,round(t%1*1000)%1000)
for s in S['scenes']:
    a,_=k.create(s['say'],voice=S['voice'],speed=S['speed'],lang='en-us');a=a.astype(np.float32);i=np.where(abs(a)>.008)[0];a=a[max(0,i[0]-400):i[-1]+1600];d=len(a)/sr
    C[s['id']]=[round(t,3),round(t+d,3)];w=s['cap'].split();m=-(-len(w)//10);z=-(-len(w)//m)
    for q in range(m):srt.append((t+d*q*z/len(w),t+d*min(1,(q+1)*z/len(w)),' '.join(w[q*z:q*z+z])))
    g=np.zeros(int(s['gap']*sr),np.float32);out+=[a,g];t+=d+len(g)/sr
v=np.concatenate(out);v*=.85/abs(v).max();slug=p.rstrip('/').split('/')[-1];sf.write(f'public/{slug}.wav',v,sr);json.dump({'dur':round(t,3),'c':C},open(p+'/3-timing.json','w'))
open(p+'/3-captions.srt','w').write('\n'.join(f'{i+1}\n{ts(a)} --> {ts(b)}\n{c}\n' for i,(a,b,c) in enumerate(srt)));print(round(t,1),'s',C)
