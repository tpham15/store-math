import json,re,wave,numpy as np
from piper import PiperVoice,SynthesisConfig
v=PiperVoice.load('vits-piper-vi_VN-vais1000-medium/vi_VN-vais1000-medium.onnx');R=22050
V=json.load(open('videos.json'))
def say(x):
    a=np.concatenate([np.r_[c.audio_float_array,np.zeros(int(.16*R))] for c in v.synthesize(x,SynthesisConfig(length_scale=1.2,noise_scale=.6))])
    i=np.where(abs(a)>.01)[0];return a[max(0,i[0]-200):i[-1]+1500]
for q,x in enumerate(V):
    n=len(x['items']);t=x.get('say') or [re.sub('<.*?>','',x['hook'])]+[f'{b}. {c}' for _,b,c in x['items']]+[x['end']]
    assert len(t)==n+2,'say phai co du cau: mo dau, tung meo, ket';out=[];x['dur']=[]
    for i,s in enumerate(t):
        a=say(s);d=round(max([2.4,2.8,3.2][0 if i==0 else 1 if i<=n else 2],.2+len(a)/R+(.3 if i<=n else .9))*30)/30
        b=np.zeros(round(d*R));b[int(.2*R):int(.2*R)+len(a)]=a;out.append(b);x['dur'].append(d)
    o=np.concatenate(out);o*=.85/abs(o).max();f=wave.open(f'vo{q}.wav','wb');f.setparams((1,2,R,0,'NONE',''));f.writeframes((o*32767).astype('<i2').tobytes());f.close();print(x['file'],round(sum(x['dur']),1),'giay')
json.dump(V,open('videos.json','w'),ensure_ascii=False)
