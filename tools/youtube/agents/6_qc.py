"""QC agent: hears the finished file, compares it with the script, re-does the sums, looks for broken pictures and sound."""
import json,sys,re,subprocess,numpy as np,sherpa_onnx as so
p=sys.argv[1];v=p+'/video.mp4';S=json.load(open(p+'/2-script.json'))['scenes'];T=json.load(open(p+'/3-timing.json'));C=json.load(open(p+'/checks.json'));bad=[];warn=[]
M='models/sherpa-onnx-whisper-small.en/small.en-'
rec=so.OfflineRecognizer.from_whisper(encoder=M+'encoder.int8.onnx',decoder=M+'decoder.int8.onnx',tokens=M+'tokens.txt',language='en',num_threads=2)
a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',v,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout,'<i2').astype(np.float32)/32768
W={w:i for i,w in enumerate('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split())};W.update({w:(i+2)*10 for i,w in enumerate('twenty thirty forty fifty sixty seventy eighty ninety'.split())})
def norm(s):
    s=re.sub(r'\b(a|one) dollar\b','1 dollar',re.sub(r'\b(\d+)(st|nd|rd|th)\b|\b(first|second|third)\b','',s.lower()));s=re.sub(r'\$(\d+)\.(\d\d)',r'\1 \2',s);s=re.sub(r'(\d+)\.(\d\d)',r'\1 \2',s).replace('%',' percent').replace("'",'').replace('-',' ').replace('$','');out=[]
    for w in re.findall(r'[a-z]+|\d+',s):
        n=W.get(w,int(w) if w.isdigit() else None)
        if n is None:
            if w not in('dollars','dollar','cents','and','a','an'):out.append(w)
        elif out and isinstance(out[-1],int) and out[-1]%10==0 and out[-1]>=20 and 0<n<10 and not w.isdigit():out[-1]+=n
        else:out.append(n)
    return [str(x) for x in out]
def wer(r,h):
    d=list(range(len(h)+1))
    for i,x in enumerate(r,1):
        q=d;d=[i]+[0]*len(h)
        for j,y in enumerate(h,1):d[j]=min(q[j]+1,d[j-1]+1,q[j-1]+(x!=y))
    return d[-1]/max(1,len(r))
for s in S:
    b,e=T['c'][s['id']];st=rec.create_stream();st.accept_waveform(16000,a[int((b-.15)*16000):int((e+.25)*16000)]);rec.decode_stream(st);h=st.result.text.strip();w=wer(norm(s['say']),norm(h))
    nr=[x for x in norm(s['say']) if x.isdigit()];nh=[x for x in norm(h) if x.isdigit()];ok=''.join(nr)==''.join(nh);flag=w>.15 or not ok
    print(s['id'],f'{w:.0%}','numbers ok' if ok else f'numbers {nr} / heard {nh}');
    if flag:warn.append(s['id']);print('   heard:',h)
for q,x in C.items():
    assert re.fullmatch(r'[\d.+\-*/() ]+',x),x
    if f'{eval(x):.2f}'!=q:bad.append(f'sum {q} != {eval(x):.2f}')
print('sums checked:',len(C))
i=json.loads(subprocess.run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',v],capture_output=True,text=True).stdout);vs=[x for x in i['streams'] if x['codec_type']=='video'][0];D=float(i['format']['duration'])
if (vs['width'],vs['height'])!=(1920,1080):bad.append('size')
if abs(D-T['dur'])>.3:bad.append(f'length {D} vs {T["dur"]}')
e=subprocess.run(['ffmpeg','-hide_banner','-i',v,'-vf','blackdetect=d=0.2:pix_th=0.05','-af','silencedetect=n=-45dB:d=2.5,ebur128','-f','null','-'],capture_output=True,text=True).stderr
if 'black_start' in e:bad.append('black frames')
if 'silence_start' in e:warn.append('long silence')
print('loudness',re.findall(r'I:\s+(-?[\d.]+) LUFS',e)[-1],'LUFS, length',round(D,1),'s, size',round(int(i['format']['size'])/1e6,1),'MB')
json.dump({'errors':bad,'listen_again':warn},open(p+'/6-qc.json','w'));print('ERRORS',bad,'| LISTEN AGAIN',warn);sys.exit(bool(bad))
