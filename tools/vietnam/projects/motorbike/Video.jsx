import React from 'react';
import {useCurrentFrame,useVideoConfig,Easing,interpolate,AbsoluteFill} from 'remotion';

// One world, cut from paper: warm light from the upper left, flat shade on the right and below, shadows fall down-right.
const K={paper:'#F2E4C8',cream:'#FCF5E3',sand:'#E4CD9F',ink:'#22302F',ink2:'#46534F',red:'#C8432B',redD:'#98301E',redL:'#DC6A4C',och:'#E3A436',ochD:'#BD7E22',ochL:'#F0C368',teal:'#2F7D74',tealD:'#1E5953',tealL:'#7FB3A2',sea:'#4A958C',grey:'#93A09B',greyD:'#6C7A76',greyL:'#C3C9BE',tyre:'#2B3433',road:'#6E7B77',roadD:'#5B6864',skA:'#D79F72',skAd:'#B87E54',skB:'#B87B4E',skBd:'#955E38',wood:'#A8683A',woodD:'#874E29',woodL:'#C08350'};
const SH='rgba(30,44,43,.24)';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const mix=(a,b,k)=>a+(b-a)*k;
const hash=n=>{const s=Math.sin(n*127.1+11.7)*43758.5453;return s-Math.floor(s)};
const Tx=({x=0,y=0,s=44,c=K.ink,w=700,a='start',o=1,r=0,ls,children})=><text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor={a} opacity={o} letterSpacing={ls??(s>50?-s*.022:0)} transform={r?`rotate(${r} ${x} ${y})`:undefined}>{children}</text>;
const G=({x=0,y=0,s=1,sx,sy,r=0,o=1,children,...p})=>o<=0?null:<g transform={`translate(${x} ${y}) rotate(${r}) scale(${sx??s} ${sy??s})`} opacity={o} {...p}>{children}</g>;
// Hand-cut edges: every outline is resampled and nudged by a smooth noise that depends only on position, so neighbouring shapes still fit
const h2=(i,j)=>{let n=Math.imul(i+911,374761393)+Math.imul(j+577,668265263);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,w=y-j,a=u*u*(3-2*u),b=w*w*(3-2*w);return mix(mix(h2(i,j),h2(i+1,j),a),mix(h2(i,j+1),h2(i+1,j+1),a),b)-.5};
const nud=(x,y)=>[x+vn(x/34,y/34)*4.2+vn(x/11+40,y/11)*2.4,y+vn(x/34+90,y/34+50)*4.2+vn(x/11,y/11+70)*2.4];
const memo=new Map();
const cutPath=d=>{let r=memo.get(d);if(r)return r;if(/[AaHhVvSsTt]/.test(d))return d;const tk=d.match(/[MLCQZmlcqz]|-?\d*\.?\d+(?:e-?\d+)?/g)||[];let i=0,cx=0,cy=0,sx=0,sy=0,cmd='',out='';
 const put=(x,y,m)=>{const [a,b]=nud(x,y);out+=(m?'M':'L')+a.toFixed(1)+','+b.toFixed(1)},line=(x,y)=>{const n=Math.max(1,Math.min(400,Math.ceil(Math.hypot(x-cx,y-cy)/13)));for(let k=1;k<=n;k++)put(mix(cx,x,k/n),mix(cy,y,k/n));cx=x;cy=y};
 while(i<tk.length){if(/[a-zA-Z]/.test(tk[i])&&tk[i].length===1)cmd=tk[i++];const rel=cmd===cmd.toLowerCase(),C=cmd.toUpperCase(),nx=()=>+tk[i++]+(rel?cx:0),ny=()=>+tk[i++]+(rel?cy:0);
  if(C==='Z'){line(sx,sy);out+='Z';continue}
  if(C==='M'){const x=nx(),y=ny();cx=sx=x;cy=sy=y;put(x,y,1);cmd=rel?'l':'L'}
  else if(C==='L'){const x=nx(),y=ny();line(x,y)}
  else{let p=[nx(),ny(),nx(),ny()];if(C==='C')p.push(nx(),ny());else p=[cx+(p[0]-cx)*2/3,cy+(p[1]-cy)*2/3,p[2]+(p[0]-p[2])*2/3,p[3]+(p[1]-p[3])*2/3,p[2],p[3]];
   const len=Math.hypot(p[0]-cx,p[1]-cy)+Math.hypot(p[2]-p[0],p[3]-p[1])+Math.hypot(p[4]-p[2],p[5]-p[3]),n=Math.max(4,Math.ceil(len/9));for(let k=1;k<=n;k++){const t=k/n,q=1-t,a=q*q*q,b=3*q*q*t,c=3*q*t*t,e=t*t*t;put(a*cx+b*p[0]+c*p[2]+e*p[4],a*cy+b*p[1]+c*p[3]+e*p[5])}cx=p[4];cy=p[5]}}
 if(memo.size>9000)memo.clear();memo.set(d,out);return out};
const P=({d,f='none',s,w=5,o,cap='round',...p})=><path d={cutPath(d)} fill={f} stroke={s} strokeWidth={s?w:undefined} strokeLinecap={cap} strokeLinejoin="round" opacity={o} {...p}/>;
const pts=p=>typeof p==='string'?p:p.map(q=>q.join()).join(' ');
const L=({p,s=K.ink,w=4,o,...q})=><P d={'M'+pts(p)} s={s} w={w} o={o} {...q}/>;
const Rc=({x=0,y=0,width:w,height:h,...p})=>w<14||h<10||p.rx?<rect x={x} y={y} width={w} height={h} {...p}/>:<path d={cutPath(`M${x},${y} L${x+w},${y} L${x+w},${y+h} L${x},${y+h}Z`)} {...p}/>;
const El=({cx=0,cy=0,rx,ry,...p})=>rx<9?<ellipse cx={cx} cy={cy} rx={rx} ry={ry} {...p}/>:<path d={cutPath(`M${cx-rx},${cy} C${cx-rx},${cy-ry*.5523} ${cx-rx*.5523},${cy-ry} ${cx},${cy-ry} C${cx+rx*.5523},${cy-ry} ${cx+rx},${cy-ry*.5523} ${cx+rx},${cy} C${cx+rx},${cy+ry*.5523} ${cx+rx*.5523},${cy+ry} ${cx},${cy+ry} C${cx-rx*.5523},${cy+ry} ${cx-rx},${cy+ry*.5523} ${cx-rx},${cy}Z`)} {...p}/>;
const Ci=({r,...p})=><El rx={r} ry={r} {...p}/>;

// ---------- vehicles: all face right, wheels stand on y=0 ----------
const Wheel=({x,r=66,a=0,rim=K.greyL,spokes=5,wide=17,wire})=><g transform={`translate(${x} ${-r})`}>
 <Ci r={r} fill={K.tyre}/><Ci r={r-wide} fill={wire?K.paper:K.greyD}/>
 <g transform={`rotate(${a})`}>{Array.from({length:wire?14:spokes},(_,i)=><line key={i} x1={0} y1={0} x2={Math.cos(i*6.2832/(wire?14:spokes))*(r-wide)} y2={Math.sin(i*6.2832/(wire?14:spokes))*(r-wide)} stroke={wire?K.greyD:rim} strokeWidth={wire?3:11}/>)}</g>
 <Ci r={r-wide} fill="none" stroke={rim} strokeWidth={6}/><Ci r={wire?13:17} fill={rim}/><Ci r={6} fill={K.ink2}/>
 <path d={`M${-r*.72},${-r*.58} A${r*.93},${r*.93} 0 0 1 ${-r*.1},${-r*.92}`} fill="none" stroke="#56625F" strokeWidth={5} strokeLinecap="round"/></g>;

const Scooter=({x=0,y=0,s=1,c=K.red,d=K.redD,l=K.redL,a=0,flip,sh=1,lean=0,light=0,children,back})=><g transform={`translate(${x} ${y}) scale(${flip?-s:s} ${s})`}>
 {sh?<P d="M-292,2 C-200,-12 230,-12 330,4 C360,16 300,24 40,24 C-170,24 -300,18 -292,2Z" fill={SH}/>:null}
 <g transform={`rotate(${lean})`}>{back}
 {/* far mirror, fork, front wheel */}
 <L p="118,-338 130,-388" w={6}/><El cx={134} cy={-396} rx={22} ry={15} fill={K.ink2}/>
 <Wheel x={222} a={a}/>
 <P d="M222,-66 L186,-196" s={K.greyD} w={17}/><P d="M217,-68 L181,-196" s={K.greyL} w={6}/>
 <P d="M142,-84 C146,-130 180,-156 222,-156 C268,-156 304,-122 312,-78 C300,-72 292,-76 286,-86 C274,-116 250,-134 222,-134 C192,-134 170,-116 162,-84Z" f={c}/><P d="M250,-151 C286,-140 306,-112 312,-78 C300,-72 292,-76 286,-86 C276,-112 256,-130 232,-134Z" f={d}/>
 {/* rear wheel, engine, exhaust */}
 <Wheel x={-190} a={a}/>
 <P d="M-206,-84 C-190,-104 -120,-122 -66,-116 L-30,-104 L-34,-62 L-96,-50 C-140,-46 -190,-46 -206,-60Z" f={K.greyD}/><P d="M-206,-84 C-190,-104 -120,-122 -66,-116 L-60,-100 C-120,-104 -170,-92 -204,-72Z" f={K.grey}/><Ci cx={-92} cy={-78} r={20} fill={K.greyL}/><Ci cx={-92} cy={-78} r={9} fill={K.greyD}/>
 <P d="M-60,-46 L-130,-46" s={K.ink2} w={11}/><P d="M-132,-64 L-272,-78 C-286,-78 -288,-50 -274,-46 L-134,-36 C-122,-38 -122,-62 -132,-64Z" f={K.ink2}/><P d="M-150,-61 L-226,-68 L-226,-56 L-150,-50Z" f={K.greyL}/>
 {/* tail body */}
 <P d="M-22,-96 L-34,-196 C-60,-222 -150,-226 -210,-236 C-262,-246 -300,-250 -322,-244 C-326,-222 -306,-190 -272,-170 C-240,-152 -214,-146 -186,-146 C-146,-146 -122,-124 -108,-94Z" f={c}/>
 <P d="M-322,-244 C-326,-222 -306,-190 -272,-170 C-240,-152 -214,-146 -186,-146 C-146,-146 -122,-124 -108,-94 L-22,-96 L-24,-116 C-70,-116 -96,-126 -122,-150 C-150,-176 -260,-176 -322,-244Z" f={d}/>
 <P d="M-58,-196 C-120,-206 -190,-208 -262,-224" s={l} w={7}/>
 <P d="M-322,-246 C-328,-230 -316,-208 -304,-196 L-284,-206 C-296,-218 -300,-232 -298,-246Z" f={K.och}/>
 <P d="M-272,-172 L-322,-116" s={K.ink2} w={11}/><Rc x={-344} y={-138} width={34} height={42} fill={K.cream} stroke={K.ink2} strokeWidth={4} transform="rotate(16 -327 -117)"/>
 {/* seat + rail */}
 <P d="M-250,-262 C-290,-270 -318,-272 -334,-262 L-330,-250 L-262,-246" s={K.greyD} w={9}/>
 <P d="M-30,-206 C-32,-232 -60,-246 -102,-242 C-136,-240 -146,-258 -178,-266 C-214,-274 -262,-272 -286,-258 C-292,-250 -290,-242 -282,-238 C-200,-226 -110,-216 -30,-206Z" f={K.ink}/><P d="M-50,-226 C-72,-238 -104,-236 -128,-238 M-176,-258 C-210,-264 -240,-264 -264,-256" s="#60706C" w={5}/>
 {/* floor, leg shield */}
 <P d="M-112,-104 C-60,-112 60,-112 122,-112 L146,-150 L172,-130 C160,-90 132,-66 96,-66 L-84,-66 C-100,-70 -110,-86 -112,-104Z" f={d}/><P d="M-104,-112 L118,-112 C124,-104 118,-94 106,-92 L-88,-92 C-98,-96 -104,-104 -104,-112Z" f={K.ink2}/>
 <P d="M102,-330 C134,-340 168,-322 184,-290 C202,-252 204,-206 190,-160 C182,-134 166,-110 148,-96 L112,-104 C132,-150 134,-220 120,-272Z" f={c}/>
 <P d="M184,-290 C202,-252 204,-206 190,-160 C182,-134 166,-110 148,-96 L132,-100 C166,-140 180,-210 166,-268Z" f={d}/>
 <P d="M120,-272 C134,-220 132,-150 112,-104 L98,-108 C112,-150 112,-216 102,-262Z" f={K.ink2}/>
 <P d="M136,-318 C150,-300 158,-280 162,-256" s={l} w={7}/>
 <P d="M186,-232 L200,-226 L196,-200 L184,-204Z" f={K.och}/>
 {/* handlebar pod, headlight, grip, mirror */}
 <P d="M84,-352 C110,-368 156,-366 176,-344 C188,-330 188,-312 176,-300 L128,-300 C108,-306 92,-326 84,-352Z" f={c}/><P d="M188,-326 C188,-314 184,-306 176,-300 L128,-300 C116,-304 108,-312 100,-322 C130,-318 160,-318 188,-326Z" f={d}/>
 <El cx={178} cy={-332} rx={15} ry={23} fill={K.cream} stroke={K.ink} strokeWidth={5} transform="rotate(-14 178 -332)"/><El cx={175} cy={-338} rx={6} ry={10} fill={K.ochL} transform="rotate(-14 175 -338)"/>
 {light?<P d="M190,-344 L520,-420 L520,-190 L188,-318Z" f={K.ochL} o={.35*light}/>:null}
 <P d="M102,-344 L54,-338" s={K.ink} w={19}/><P d="M108,-330 C92,-318 78,-316 62,-316" s={K.greyD} w={6}/>
 <L p="104,-350 90,-402" w={7}/><El cx={86} cy={-414} rx={27} ry={18} fill={K.ink} transform="rotate(-8 86 -414)"/><El cx={83} cy={-416} rx={18} ry={11} fill="#D3E3D6" transform="rotate(-8 83 -416)"/>
 {children}</g></g>;

// Small retro moped: thin wire wheels, exposed fork, single seat, round lamp
const Moped=({x=0,y=0,s=1,c=K.teal,d=K.tealD,l=K.tealL,a=0,flip,sh=1,lean=0,children})=><g transform={`translate(${x} ${y}) scale(${flip?-s:s} ${s})`}>
 {sh?<P d="M-240,2 C-170,-10 200,-10 280,4 C306,14 250,22 30,22 C-150,22 -250,16 -240,2Z" fill={SH}/>:null}
 <g transform={`rotate(${lean})`}>
 <L p="86,-296 96,-338" w={5}/><El cx={98} cy={-346} rx={17} ry={12} fill={K.ink2}/>
 <Wheel x={196} r={62} wide={11} a={a} wire/><Wheel x={-160} r={62} wide={11} a={a} wire/>
 <P d="M196,-62 C188,-90 168,-150 150,-210" s={K.greyD} w={14}/><P d="M191,-62 C184,-90 164,-150 146,-206" s={K.greyL} w={5}/>
 <P d="M128,-74 C130,-116 164,-142 202,-138 C238,-134 262,-108 266,-74 C250,-104 226,-122 196,-122 C166,-122 144,-104 128,-74Z" f={c}/><P d="M202,-138 C238,-134 262,-108 266,-74 C250,-104 230,-118 210,-121Z" f={d}/>
 <P d="M-232,-70 C-234,-116 -200,-144 -158,-144 L-120,-140 L-112,-120 C-160,-128 -206,-120 -232,-70Z" f={c}/>
 <P d="M-40,-66 L40,-66 L52,-104 L-52,-108Z" f={K.greyD}/><P d="M36,-104 L70,-100 M40,-90 L72,-86 M38,-76 L70,-74" s={K.greyL} w={7}/><Ci cx={-12} cy={-84} r={17} fill={K.greyL}/>
 <P d="M30,-62 C-10,-48 -60,-48 -96,-50 L-218,-58" s={K.ink2} w={15}/><P d="M-120,-56 L-206,-62" s={K.greyL} w={6}/>
 {/* step-through frame */}
 <P d="M118,-262 C108,-210 84,-150 44,-128 C10,-112 -40,-118 -66,-146 L-108,-206 L-196,-206 C-196,-170 -170,-142 -120,-124 C-80,-104 -20,-92 34,-98 C96,-106 140,-170 150,-246Z" f={c}/>
 <P d="M-196,-206 C-196,-170 -170,-142 -120,-124 C-80,-104 -20,-92 34,-98 C96,-106 140,-170 150,-246 L138,-250 C124,-180 90,-124 34,-118 C-40,-110 -100,-140 -130,-160 C-160,-176 -180,-186 -196,-206Z" f={d}/>
 {/* cream leg shield */}
 <P d="M118,-262 C146,-262 160,-240 156,-206 C150,-160 126,-116 88,-84 L58,-92 C96,-130 116,-190 112,-240Z" f={K.cream}/><P d="M156,-206 C150,-160 126,-116 88,-84 L74,-88 C112,-124 138,-172 142,-226Z" f={K.sand}/>
 {/* seat, rack */}
 <P d="M-190,-206 L-242,-206 L-226,-160 M-242,-206 L-190,-190" s={K.greyD} w={8}/><P d="M-246,-176 L-236,-150 L-224,-158 L-232,-180Z" f={K.red}/>
 <P d="M-68,-212 C-60,-232 -84,-244 -112,-242 C-152,-240 -196,-240 -204,-222 C-206,-210 -196,-204 -184,-204 L-90,-200 C-78,-200 -72,-204 -68,-212Z" f={K.ink}/><P d="M-86,-232 C-116,-234 -152,-232 -184,-224" s="#60706C" w={5}/>
 {/* bars and round lamp */}
 <P d="M132,-258 L118,-300" s={K.greyD} w={14}/><P d="M122,-300 C100,-308 78,-304 50,-296" s={K.greyD} w={9}/><P d="M82,-303 L42,-294" s={K.ink} w={17}/>
 <P d="M104,-300 C104,-322 126,-334 150,-326 L158,-276 C132,-268 106,-278 104,-300Z" f={c}/><El cx={154} cy={-301} rx={13} ry={26} fill={K.cream} stroke={K.ink} strokeWidth={5} transform="rotate(-8 154 -301)"/>
 <L p="92,-306 82,-350" w={6}/><Ci cx={80} cy={-362} r={19} fill={K.ink}/><Ci cx={78} cy={-364} r={12} fill="#D3E3D6"/>
 {children}</g></g>;

// Larger motorcycle: tank, twin shocks, long pipe
const Big=({x=0,y=0,s=1,c=K.och,d=K.ochD,l=K.ochL,a=0,flip,sh=1,lean=0,children})=><g transform={`translate(${x} ${y}) scale(${flip?-s:s} ${s})`}>
 {sh?<P d="M-350,2 C-250,-14 280,-14 400,4 C436,18 360,30 40,30 C-210,30 -360,22 -350,2Z" fill={SH}/>:null}
 <g transform={`rotate(${lean})`}>
 <L p="146,-372 162,-422" w={6}/><El cx={166} cy={-430} rx={25} ry={16} fill={K.ink2}/>
 <Wheel x={290} r={92} wide={24} a={a} spokes={6}/><Wheel x={-232} r={92} wide={26} a={a} spokes={6}/>
 <P d="M290,-92 L196,-336" s={K.greyD} w={24}/><P d="M284,-92 L190,-336" s={K.greyL} w={9}/><Ci cx={290} cy={-92} r={36} fill="none" stroke={K.greyL} strokeWidth={7} strokeDasharray="14 8"/>
 <P d="M196,-170 C216,-212 276,-222 322,-196 C348,-182 372,-154 380,-124 C352,-160 316,-180 284,-178 C252,-178 226,-164 208,-146Z" f={c}/>
 <P d="M-232,-92 L-20,-112" s={K.greyD} w={26}/><P d="M-210,-110 L-176,-250" s={K.ink} w={24} strokeDasharray="9 9" cap="butt"/><P d="M-210,-110 L-176,-250" s={K.greyL} w={7}/>
 <P d="M182,-320 L96,-116 L-60,-96 L-84,-226" s={K.ink2} w={18}/>
 <P d="M-150,-206 L-62,-206 L-40,-120 L-74,-108 C-110,-130 -140,-160 -150,-206Z" f={K.ink2}/><P d="M-130,-196 L-76,-196 L-62,-138 C-96,-150 -120,-170 -130,-196Z" f={c}/>
 {/* engine */}
 <P d="M-66,-88 L-58,-190 L92,-200 L112,-116 L88,-70 L-40,-66Z" f={K.greyD}/>{[0,1,2,3,4].map(i=><P key={i} d={`M${14+i*3},${-248+i*17} L${112+i*2},${-262+i*17}`} s={i%2?K.grey:K.greyL} w={10}/>)}<Ci cx={-6} cy={-124} r={36} fill={K.greyL}/><Ci cx={-6} cy={-124} r={24} fill={K.grey}/><Ci cx={70} cy={-116} r={20} fill={K.greyL}/>
 <P d="M116,-226 C160,-190 150,-90 90,-56 L-60,-50" s={K.greyL} w={17}/><P d="M-30,-60 L-330,-96 C-346,-94 -346,-58 -330,-54 L-30,-40Z" f={K.ink2}/><P d="M-80,-60 L-306,-82" s={K.greyL} w={7}/>
 {/* tail, seat, tank */}
 <P d="M-72,-232 C-150,-240 -250,-262 -318,-300 L-344,-292 C-330,-256 -250,-212 -170,-200 L-76,-196Z" f={c}/><P d="M-344,-292 C-330,-256 -250,-212 -170,-200 L-76,-196 L-74,-210 C-170,-216 -270,-250 -344,-292Z" f={d}/><P d="M-350,-300 L-322,-306 L-318,-284 L-342,-276Z" f={K.red}/><P d="M-318,-272 L-372,-206" s={K.ink2} w={11}/><Rc x={-394} y={-228} width={36} height={46} fill={K.cream} stroke={K.ink2} strokeWidth={4} transform="rotate(18 -376 -205)"/>
 <P d="M-28,-262 C-60,-280 -130,-276 -166,-286 C-220,-304 -290,-322 -318,-312 C-326,-304 -318,-294 -306,-288 C-230,-256 -130,-232 -34,-234Z" f={K.ink}/><P d="M-60,-262 C-110,-264 -150,-270 -176,-276 M-204,-288 C-240,-298 -270,-306 -296,-304" s="#60706C" w={5}/>
 <P d="M-40,-238 C-34,-296 20,-336 96,-338 C150,-338 178,-316 176,-284 C170,-256 120,-240 60,-236Z" f={c}/><P d="M176,-284 C170,-256 120,-240 60,-236 L-40,-238 C-38,-248 -36,-254 -34,-260 C40,-254 130,-262 176,-284Z" f={d}/><P d="M4,-300 C30,-318 60,-324 96,-324" s={l} w={9}/>
 {/* bars, lamp */}
 <P d="M184,-336 L166,-376 C140,-390 112,-386 88,-376" s={K.greyD} w={12}/><P d="M124,-387 L78,-372" s={K.ink} w={21}/>
 <Ci cx={226} cy={-324} r={37} fill={K.ink}/><El cx={242} cy={-324} rx={22} ry={33} fill={K.cream} stroke={K.greyD} strokeWidth={5}/><El cx={238} cy={-332} rx={9} ry={15} fill={K.ochL}/>
 <L p="150,-384 134,-436" w={7}/><El cx={130} cy={-448} rx={29} ry={18} fill={K.ink}/><El cx={127} cy={-450} rx={20} ry={11} fill="#D3E3D6"/>
 {children}</g></g>;

const Helmet=({x=0,y=0,s=1,c=K.och,d=K.ochD,l=K.ochL,flip,strap=0,r=0})=><g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip?-s:s} ${s})`}>
 <P d={`M-26,6 C-24,34 ${mix(-34,-4,strap)},${mix(74,56,strap)} ${mix(-40,8,strap)},${mix(88,56,strap)}`} s={K.ink} w={6}/>{strap<1?<P d="M22,2 C26,24 30,50 44,72" s={K.ink} w={6} o={1-strap}/>:<P d="M24,2 C26,24 22,44 8,56" s={K.ink} w={6}/>}
 <Rc x={mix(-48,2,strap)} y={mix(84,48,strap)} width={16} height={14} rx={3} fill={K.red}/>
 <P d="M-62,10 C-74,-50 -34,-88 8,-86 C48,-84 70,-50 68,-8 L58,2 L-20,6 C-34,20 -52,24 -62,10Z" f={c}/><P d="M68,-8 L58,2 L-20,6 C-34,20 -52,24 -62,10 C-64,0 -64,-6 -64,-14 C-30,-4 30,-10 62,-42 C68,-30 68,-18 68,-8Z" f={d}/>
 <P d="M-40,-44 C-30,-62 -14,-72 4,-74" s={l} w={8}/><P d="M54,-12 L98,-2 C100,4 96,8 90,8 L50,4Z" f={K.ink}/></g>;

// ---------- people: no faces, only posture ----------
const Limb=({p,c,w})=><P d={'M'+pts(p)} s={c} w={w}/>;
const lerpP=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)];
const Arm=({sh,el,ha,sleeve,skin,long,w=40,cut=.72})=><g><Limb p={long?[sh,el,ha]:[lerpP(sh,el,.4),el,ha]} c={skin} w={w*.72}/><Limb p={long?[sh,el,lerpP(el,ha,.78)]:[sh,lerpP(sh,el,cut)]} c={sleeve} w={w}/><Ci cx={ha[0]} cy={ha[1]} r={w*.44} fill={skin}/></g>;
const Head=({x,y,s=1,skin=K.skA,sd=K.skAd,hair=K.ink,style=0,helmet,hc,hd,hl,r=0})=><g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
 <P d="M-26,20 L-24,74 L18,74 L14,34Z" f={sd}/>
 <P d="M-42,-10 C-44,-46 -10,-58 14,-50 C34,-44 40,-26 40,-10 L52,8 C52,14 46,15 41,15 L40,28 C38,44 20,46 6,42 C-10,40 -24,32 -30,18Z" f={skin}/>
 <P d="M14,42 C-2,42 -20,34 -28,20 L-14,18 C-6,30 6,38 14,42Z" f={sd}/>
 {helmet?null:style===1?<><P d="M-46,18 C-62,-30 -40,-70 2,-68 C32,-68 48,-46 42,-28 C20,-24 4,-30 -6,-34 C-6,-14 -14,2 -24,4 C-24,20 -30,34 -44,36Z" f={hair}/><Ci cx={-52} cy={-26} r={20} fill={hair}/></>:<P d="M-40,16 C-60,-26 -40,-66 0,-66 C30,-68 50,-50 42,-30 C22,-34 4,-32 -8,-38 C-8,-20 -14,-8 -20,-4 L-22,14Z" f={hair}/>}
 <El cx={-14} cy={4} rx={8} ry={12} fill={sd}/>
 {helmet?<Helmet x={-4} y={-10} s={.82} strap={helmet} c={hc} d={hd} l={hl}/>:null}</g>;
// standing, facing right. arms = [[shoulder,elbow,hand],...] relative to feet
const Person=({x,y,s=1,flip,skin=K.skA,sd=K.skAd,top=K.teal,topD=K.tealD,leg=K.ink2,shorts,hair,style,near,far,pack,apron,sh=1,hr=0,helmet,long})=><g transform={`translate(${x} ${y}) scale(${flip?-s:s} ${s})`}>
 {sh?<P d="M-70,4 C0,-8 170,-4 250,10 C200,22 0,22 -60,16Z" f={SH}/>:null}
 {far?<Arm sh={[34,-470]} el={far[0]} ha={far[1]} sleeve={topD} skin={sd} long={long}/>:null}
 <Limb p={[[18,-290],[26,-150],[22,-22]]} c={shorts?sd:leg} w={shorts?34:50}/><Limb p={[[-22,-290],[-26,-150],[-34,-22]]} c={shorts?skin:leg} w={shorts?36:54}/>
 {shorts?<><Limb p={[[18,-290],[25,-180]]} c={leg} w={62}/><Limb p={[[-22,-290],[-26,-176]]} c={leg} w={64}/></>:null}
 <P d="M2,-22 L42,-22 C62,-18 72,-10 72,2 L2,2Z" f={K.ink}/><P d="M-56,-22 L-14,-22 C6,-18 16,-10 16,2 L-56,2Z" f={K.ink}/>
 {pack?<><P d="M-60,-496 C-120,-510 -150,-470 -150,-400 L-146,-310 C-140,-286 -80,-280 -56,-290Z" f={K.och}/><P d="M-150,-400 L-146,-310 C-140,-286 -80,-280 -56,-290 L-56,-330 C-100,-324 -130,-340 -150,-400Z" f={K.ochD}/><P d="M-138,-392 L-80,-384" s={K.ochD} w={6}/></>:null}
 <Head x={8} y={-554} skin={skin} sd={sd} hair={hair} style={style} r={hr} helmet={helmet}/>
 <P d="M-60,-470 C-54,-512 -20,-520 2,-520 C36,-520 58,-504 60,-468 L64,-276 C30,-266 -30,-266 -62,-276Z" f={top}/><P d="M60,-468 L64,-276 C30,-266 -30,-266 -62,-276 L-62,-300 C0,-290 34,-330 36,-512 C50,-506 58,-492 60,-468Z" f={topD}/>
 {apron?<P d="M-8,-440 L62,-440 L68,-200 C40,-190 10,-190 -14,-200Z" f={apron}/>:null}
 {pack?<P d="M-36,-508 C-10,-470 -10,-400 -48,-340" s={K.ochD} w={15}/>:null}
 {near?<Arm sh={[-22,-470]} el={near[0]} ha={near[1]} sleeve={top} skin={skin} long={long} w={44}/>:null}</g>;
// seated on a bike; coordinates are the bike's own
const Sit=({hip=[-92,-262],hand=[72,-342],knee=[52,-240],foot=[62,-122],skin=K.skA,sd=K.skAd,top=K.cream,topD=K.sand,leg=K.ink2,shorts,strap=1,hc=K.och,hd=K.ochD,hl=K.ochL,s=1,lean=0,pack,bare})=>{const S=[hip[0]+34*s+lean,hip[1]-178*s],E=[(S[0]+hand[0])/2-6*s,(S[1]+hand[1])/2+34*s],h=(dx,dy)=>`${hip[0]+dx*s},${hip[1]+dy*s}`,t=(dx,dy)=>`${S[0]+dx*s},${S[1]+dy*s}`;return <g>
 {pack?<><P d={`M${t(-42,-14)} C${t(-112,-20)} ${t(-128,30)} ${h(-76,-60)} L${h(-34,-22)}Z`} f={K.och}/><P d={`M${t(-104,34)} L${h(-76,-60)} L${h(-34,-22)} L${h(-32,-54)}Z`} f={K.ochD}/></>:null}
 <Head x={S[0]+20*s} y={S[1]-64*s} s={.92*s} skin={skin} sd={sd} helmet={bare?0:strap||.001} hc={hc} hd={hd} hl={hl}/>
 <P d={`M${t(-44,10)} C${t(-40,-24)} ${t(-14,-34)} ${t(6,-34)} C${t(34,-32)} ${t(46,-14)} ${t(44,20)} L${h(46,10)} C${h(20,24)} ${h(-24,24)} ${h(-44,8)}Z`} f={top}/><P d={`M${t(44,20)} L${h(46,10)} C${h(20,24)} ${h(-24,24)} ${h(-44,8)} L${h(-42,-12)} C${h(6,-6)} ${h(30,-70)} ${t(28,-28)} C${t(42,-14)} ${t(45,0)} ${t(44,20)}Z`} f={topD}/>
 <Limb p={[knee,foot]} c={shorts?skin:leg} w={(shorts?34:44)*s}/><Limb p={[[hip[0]+4*s,hip[1]-6*s],knee]} c={leg} w={58*s}/>
 <P d={`M${foot[0]-22*s},${foot[1]-8*s} L${foot[0]+20*s},${foot[1]-8*s} C${foot[0]+44*s},${foot[1]} ${foot[0]+50*s},${foot[1]+8*s} ${foot[0]+50*s},${foot[1]+20*s} L${foot[0]-24*s},${foot[1]+20*s}Z`} f={K.ink}/>
 <Arm sh={S} el={E} ha={hand} sleeve={top} skin={skin} w={40*s}/></g>};

// ---------- hands. Pinch point at 0,0, arm comes from the left ----------
const Pinch=({x=0,y=0,s=1,flip,r=0,skin=K.skB,sd=K.skBd,sleeve=K.teal,sleeveD=K.tealD,children,front})=><g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip?-s:s} ${s})`}>
 <P d="M-196,-158 C-150,-236 -80,-262 -20,-224" s={sd} w={38}/>
 <P d="M-180,-150 C-120,-214 -40,-222 22,-168" s={sd} w={44}/><P d="M-150,-196 C-100,-226 -40,-218 14,-190" s={K.ink} w={3} o={.25}/>
 <P d="M-176,-132 C-110,-180 -24,-164 32,-102" s={skin} w={46}/><P d="M-140,-126 C-90,-150 -26,-132 14,-86" s={sd} w={6}/>
 {children}
 <P d="M-1100,-190 L-420,-176 C-350,-184 -280,-196 -214,-184 C-150,-172 -96,-140 -60,-94 C-36,-64 -12,-34 12,-6 C22,8 6,28 -12,18 C-44,-4 -76,-40 -108,-60 C-120,-40 -116,-26 -104,-16 C-74,-8 -44,-4 -18,4 C2,12 -4,40 -26,40 C-76,38 -130,32 -176,20 C-230,24 -300,12 -420,-10 L-1100,0Z" f={skin}/>
 <P d="M-1100,0 L-420,-10 C-300,12 -230,24 -176,20 C-130,32 -76,38 -26,40 C-14,40 -6,32 -4,24 C-60,18 -120,10 -160,-10 C-240,-14 -330,-34 -420,-50 L-1100,-50Z" f={sd}/>
 <P d="M-108,-60 C-134,-70 -150,-90 -156,-108" s={sd} w={6}/><P d="M-6,-14 C2,-6 6,2 2,8 M-34,8 C-24,8 -14,12 -10,20" s="#F0C9A0" w={5} o={.8}/>
 <P d="M-1100,-230 L-470,-206 C-440,-206 -430,-190 -432,-170 L-440,-10 C-442,16 -456,30 -480,30 L-1100,50Z" f={sleeve}/><P d="M-1100,50 L-480,30 C-456,30 -442,16 -440,-10 L-438,-50 L-1100,-40Z" f={sleeveD}/><P d="M-488,-200 L-500,24" s={sleeveD} w={6}/>
 {front}</g>;
// raised gloved palm, arm from below. plain, no badge
const Stop=({x,y,s=1,r=0,sleeve=K.tealL,sleeveD='#5E9585'})=><g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
 <P d="M-62,130 L-84,700 L84,700 L62,130Z" f={sleeve}/><P d="M20,130 L30,700 L84,700 L62,130Z" f={sleeveD}/>
 <Limb p={[[-52,-20],[-62,-150]]} c={K.cream} w={40}/><Limb p={[[-16,-30],[-18,-184]]} c={K.cream} w={42}/><Limb p={[[22,-30],[28,-172]]} c={K.cream} w={41}/><Limb p={[[58,-16],[72,-128]]} c={K.cream} w={36}/><Limb p={[[-56,60],[-110,10],[-128,-42]]} c={K.cream} w={40}/>
 <P d="M-74,-30 C-40,-52 50,-50 78,-24 L74,70 C68,110 60,130 60,150 L-60,150 C-60,120 -78,80 -76,40Z" f={K.cream}/><P d="M78,-24 L74,70 C68,110 60,130 60,150 L10,150 C44,110 56,40 48,-42Z" f={K.sand}/>
 <P d="M-36,-46 L-39,-90 M4,-48 L5,-94 M42,-42 L48,-84" s={K.sand} w={6}/><P d="M-62,128 L62,128" s={K.sand} w={9}/></g>;
// open palm, arm from the right, fingers to the left, something can rest on it
const Palm_=({x,y,s=1,flip,r=0,skin=K.skA,sd=K.skAd,sleeve=K.och,sleeveD=K.ochD})=><g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip?-s:s} ${s})`}>
 <P d="M66,14 C20,-16 -4,-44 -14,-78" s={sd} w={38}/>
 <P d="M900,-20 L260,-6 C190,-10 120,-6 60,6 C0,2 -90,-6 -196,-22 C-224,-24 -228,6 -204,14 C-150,34 -90,52 -20,66 C40,92 120,104 200,92 L300,96 L900,130Z" f={skin}/><P d="M-204,14 C-150,34 -90,52 -20,66 C40,92 120,104 200,92 L300,96 L900,130 L900,80 L300,62 C200,70 80,60 0,36 C-80,30 -150,18 -204,14Z" f={sd}/>
 <P d="M-150,-6 C-90,2 -40,10 6,14" s={sd} w={5}/>
 <P d="M900,-60 L352,-34 C330,-32 324,-14 326,6 L330,110 C332,132 344,140 362,140 L900,180Z" f={sleeve}/><P d="M330,90 C332,132 344,140 362,140 L900,180 L900,110Z" f={sleeveD}/></g>;

// ---------- papers and small things ----------
const Draw=({d,k,s=K.red,w=8,o=.92})=>k<=0?null:<path d={cutPath(d)} fill="none" stroke={s} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1-Math.min(1,k)} opacity={o}/>;
const ring=(x,y,rx,ry)=>`M${x-rx*.7},${y-ry*.82} C${x+rx*.2},${y-ry*1.3} ${x+rx*1.15},${y-ry*.7} ${x+rx},${y+ry*.1} C${x+rx*.8},${y+ry*1.15} ${x-rx*.7},${y+ry*1.2} ${x-rx},${y+ry*.15} C${x-rx*1.1},${y-ry*.7} ${x-rx*.2},${y-ry*1.25} ${x+rx*.55},${y-ry*.95}`;
const tick=(x,y,s)=>`M${x-s},${y} L${x-s*.3},${y+s*.7} L${x+s*1.1},${y-s*.9}`;
const Sheet=({w,h,f=K.cream,x=0,y=0,sh=16,children,edge})=><g transform={`translate(${x} ${y})`}><P d={`M${-w/2+sh},${-h/2+sh} L${w/2+sh},${-h/2+sh*.8} L${w/2+sh*.9},${h/2+sh} L${-w/2+sh},${h/2+sh*1.1}Z`} f={SH}/><P d={`M${-w/2},${-h/2+2} L${w/2-1},${-h/2-2} L${w/2+2},${h/2-1} L${-w/2+1},${h/2+2}Z`} f={f}/>{edge?<P d={`M${w/2-9},${-h/2} L${w/2-1},${-h/2-2} L${w/2+2},${h/2-1} L${-w/2+1},${h/2+2} L${-w/2+1},${h/2-7} L${w/2-8},${h/2-9}Z`} f={edge}/>:null}{children}</g>;
// permit booklet, 400 x 560, centred
const Permit=({year='1968',c=K.och,d=K.ochD,ys=112,note=1,sh=16,tape})=><Sheet w={400} h={560} f={c} edge={d} sh={sh}>
 <P d="M-184,-278 L-184,278" s={d} w={7}/><P d="M-160,-256 L176,-258 L176,250 L-160,252Z" s={K.ink} w={3} o={.55}/>
 <Tx x={8} y={-196} s={45} w={800} a="middle">International</Tx><Tx x={8} y={-146} s={45} w={800} a="middle">driving permit</Tx>
 <g transform="translate(8 -42)"><P d="M-120,40 C-60,40 -50,-6 -6,-10 C40,-14 40,-50 110,-52 L122,-38 C64,-34 66,20 8,24 C-28,28 -30,62 -92,62Z" f={K.ink}/><P d="M-96,50 C-46,46 -36,12 0,8 C46,4 56,-38 108,-44" s={c} w={5} strokeDasharray="15 12"/><Ci cx={-96} cy={-34} r={20} fill={d}/></g>
 {note?<Tx x={8} y={92} s={25} w={600} a="middle" o={+note}>Convention on Road Traffic</Tx>:null}
 {year?<Tx x={8} y={196} s={ys} w={800} a="middle">{year}</Tx>:null}
 <Tx x={8} y={236} s={20} w={600} a="middle" ls={4} o={.6}>SPECIMEN</Tx>{tape}</Sheet>;
// home licence, 460 x 290
const Licence=({c=K.teal,d=K.tealD,title='Home licence',sh=14})=><Sheet w={460} h={290} f={K.cream} edge={K.sand} sh={sh}>
 <P d="M-230,-143 L229,-147 L229,-78 L-230,-76Z" f={c}/><Tx x={-206} y={-95} s={44} w={800} c={K.cream}>{title}</Tx>
 <Rc x={-204} y={-52} width={126} height={156} fill={K.sand}/><P d="M-192,104 C-190,58 -168,46 -141,46 C-114,46 -92,58 -90,104Z" f={d}/><El cx={-141} cy={4} rx={30} ry={36} fill={d}/>
 <P d="M-48,-30 L180,-32 M-48,8 L140,6 M-48,46 L196,44" s={K.greyD} w={9} o={.75}/><P d="M-46,96 C-26,70 -20,110 -2,88 C12,70 18,112 40,90 C60,76 70,100 92,88" s={K.ink} w={4}/><Tx x={206} y={122} s={18} w={600} a="end" ls={3} o={.6}>SPECIMEN</Tx></Sheet>;
const Key=({s=1,x=0,y=0,r=0,tr=0,kr=8,w=330,h=200,tag=K.red,tagD=K.redD,fx=1,sh,children})=><g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
 {sh?<g transform="translate(14 16)" opacity={1}><P d="M-22,80 L30,80 L30,300 L-10,300Z" f={SH}/></g>:null}
 <Ci cx={0} cy={34} r={36} fill="none" stroke={K.ink2} strokeWidth={9}/><P d="M-24,14 C-14,2 6,-2 18,6" s={K.greyL} w={4}/>
 <g transform={`translate(10 66) rotate(${tr})`}><P d="M0,0 C12,26 22,40 30,66" s={K.ink} w={5}/><g transform={`translate(30 70) scale(${fx} 1)`}>
  {sh?<P d={`M${-w*.12+16},20 L${w*.12+16},20 L${w/2+16},60 L${w/2+16},${h+70} L${-w/2+16},${h+70} L${-w/2+16},60Z`} f={SH}/>:null}
  <P d={`M${-w*.12},-22 L${w*.12},-22 L${w/2},34 L${w/2-2},${h+50} L${-w/2},${h+52} L${-w/2+1},34Z`} f={tag}/><P d={`M${w/2-12},25 L${w/2},34 L${w/2-2},${h+50} L${-w/2},${h+52} L${-w/2},${h+40} L${w/2-12},${h+38}Z`} f={tagD}/><Ci cx={0} cy={4} r={13} fill={K.cream}/><Ci cx={0} cy={4} r={7} fill={K.ink}/>{children}</g></g>
 <g transform={`translate(-6 68) rotate(${kr})`}><P d="M-13,96 L13,96 L13,268 L2,284 L-13,270Z" f={K.greyL}/><P d="M4,96 L13,96 L13,268 L2,284Z" f={K.greyD}/><P d="M-13,150 L-26,158 L-13,170 M-13,186 L-24,194 L-13,206 M-13,224 L-28,232 L-13,244" f={K.greyL} s={K.greyL} w={4}/>
  <P d="M-34,4 C-40,-14 40,-14 34,4 L30,92 C26,108 -26,108 -30,92Z" f={K.ink}/><P d="M-20,12 L-18,70" s={K.greyD} w={6}/><Ci cx={0} cy={6} r={9} fill={K.greyL}/></g></g>;
const TagT=({l,s=50,y=88,lh=54,c=K.cream})=>l.map((q,i)=><Tx key={i} x={0} y={y+i*lh} s={s} w={800} a="middle" c={c}>{q}</Tx>);
// plain banknotes (no portrait, no emblem) seen a little from above; n = notes
const Notes=({x,y,n,u=26,w=330,c=K.tealL,d='#5E9585',e=K.cream,band=true,seed=1,drop=130})=>{const N=Math.ceil(n);return <g transform={`translate(${x} ${y})`}>
 <P d={`M${-w/2+10},8 L${w/2},8 L${w/2+110},-28 L${w/2+80},-46 L${w/2},-10Z`} f={SH}/>
 {Array.from({length:N},(_,i)=>{const k=cl(n-i),j=(hash(i*5+seed)-.5)*16,yy=-i*u-(1-k)*drop;return <g key={i} transform={`translate(${j} ${yy})`} opacity={k>0?1:0}>
  <P d={`M${-w/2},0 L${w/2},0 L${w/2+46},-52 L${-w/2+46},-52Z`} f={c}/><P d={`M${-w/2},${-u} L${w/2},${-u} L${w/2+46},${-52-u} L${-w/2+46},${-52-u}Z`} f={i%2?c:'#93C0AF'}/>
  <P d={`M${-w/2},${-u} L${w/2},${-u} L${w/2},0 L${-w/2},0Z`} f={i%2?c:'#93C0AF'}/><P d={`M${w/2},${-u} L${w/2+46},${-52-u} L${w/2+46},-52 L${w/2},0Z`} f={d}/>
  <P d={`M${-w/2},${-u*.66} L${w/2},${-u*.66} M${-w/2},${-u*.3} L${w/2},${-u*.3}`} s={d} w={2.5}/>{band?<P d={`M-26,0 L26,0 L26,${-u} L-26,${-u}Z`} f={e}/>:null}
  {i===N-1?<><P d={`M${-w/2+34},${-u-10} L${w/2+4},${-u-10} L${w/2+26},${-u-42} L${-w/2+54},${-u-42}Z`} s={d} w={4}/><El cx={22} cy={-u-26} rx={42} ry={13} fill={K.cream}/><P d={`M-26,${-u} L26,${-u} L72,${-52-u} L20,${-52-u}Z`} f={e}/></>:null}</g>})}</g>};
// a written fine slip
const Slip=({x,y,r=0,s=1,o=1,head,big,sub,w=600,h=330,hk=1})=><G x={x} y={y} r={r} s={s} o={o}><Sheet w={w} h={h} edge={K.sand}>
 <P d={Array.from({length:Math.round(w/30)},(_,i)=>`M${-w/2+i*30+15},${-h/2+16} l1,0`).join(' ')} s={K.paper} w={13}/><P d={`M${-w/2+34},${-h/2+40} L${-w/2+34},${h/2-26}`} s={K.red} w={3} o={.6}/>
 {head.map((q,i)=><Tx key={i} x={-w/2+60} y={-h/2+92+i*52} s={44} w={600}>{q}</Tx>)}<Tx x={-w/2+58} y={h/2-(sub?92:48)} s={84} w={800} c={K.red} o={hk}>{big}</Tx>{sub?<Tx x={-w/2+60} y={h/2-34} s={44} w={600} o={hk}>{sub}</Tx>:null}</Sheet></G>;
const Strip=({x,y,o=1,r=0,children,w})=><G x={x} y={y} o={o} r={r}><Sheet w={w} h={64} sh={8}><Tx x={0} y={12} s={33} w={600} a="middle">{children}</Tx></Sheet></G>;

// ---------- places ----------
const Palm=({x,y,s=1,t=0,seed=0,lean=1})=>{const w=Math.sin(t*.9+seed)*2;return <G x={x} y={y} s={s}><P d={`M${40*lean},8 C${120*lean},-4 260,0 330,14 C260,26 60,26 0,14Z`} f={SH}/><P d={`M-16,6 C${-10+16*lean},-160 ${-9+35*lean},-330 ${79*lean-9},-470 L${79*lean+9},-464 C${9+35*lean},-320 ${14+16*lean},-150 24,6Z`} f={K.wood}/><P d={`M8,6 C${4+16*lean},-150 ${2+35*lean},-320 ${79*lean+3},-466 L${79*lean+9},-464 C${9+35*lean},-320 ${14+16*lean},-150 24,6Z`} f={K.woodD}/>{[0,1,2,3,4,5,6].map(i=>{const q=(60+i*58)/470,x=lean*79*Math.pow(q,1.35);return <P key={i} d={`M${x-13+q*4},${-60-i*58} L${x+13-q*4},${-66-i*58}`} s={K.woodD} w={5}/>})}
 <g transform={`translate(${78*lean} -470)`}>{[[-176,1],[-140,.95],[-100,.8],[-60,.88],[-18,1],[24,.92],[156,.9]].map(([a,k],i)=><g key={i} transform={`rotate(${a+w*(1+i%3)}) scale(${k})`}><P d="M0,0 C70,-46 160,-44 230,10 C210,8 200,14 196,24 C184,8 172,10 164,24 C152,4 140,6 130,22 C118,2 106,4 96,20 C84,2 70,4 62,16 C48,4 24,6 0,8Z" f={i%2?K.teal:K.tealD}/><P d="M0,2 C70,-28 150,-26 214,8" s={K.tealL} w={3} o={.6}/></g>)}<Ci cx={-10} cy={14} r={17} fill={K.ochD}/><Ci cx={14} cy={18} r={17} fill={K.och}/></g></G>};
const Win=({x,y,w=92,h=130,open=1})=><g transform={`translate(${x} ${y})`}><Rc x={-6} y={-6} width={w+12} height={h+12} fill={K.cream}/><Rc width={w} height={h} fill={K.ink2}/><P d={`M0,0 L${w*.42},0 L0,${h}Z`} f={K.greyD}/><P d={`M-6,-2 L${-w*.42},8 L${-w*.42},${h+8} L-6,${h+2}Z`} f={K.teal}/><P d={`M${w+6},-2 L${w*1.42},8 L${w*1.42},${h+8} L${w+6},${h+2}Z`} f={K.tealD}/>{[1,2,3,4,5].map(i=><P key={i} d={`M${-w*.38},${i*h/6+7} L-12,${i*h/6} M${w+12},${i*h/6} L${w*1.38},${i*h/6+7}`} s={K.ink} w={3} o={.35}/>)}<Rc x={-w*.44} y={h+8} width={w*1.9} height={12} fill={K.sand}/></g>;
const House=({x,y,w=330,h=560,c=K.och,d=K.ochD,door=true,win=2,roof})=><g transform={`translate(${x} ${y})`}><Rc y={-h} width={w} height={h} fill={c}/><Rc x={w-34} y={-h} width={34} height={h} fill={d}/>{roof?<><P d={`M-22,${-h+6} L${w*.5},${-h-96} L${w+22},${-h+6}Z`} f={K.red}/><P d={`M${w*.5},${-h-96} L${w+22},${-h+6} L${w*.62},${-h+6}Z`} f={K.redD}/></>:<><Rc x={-12} y={-h-18} width={w+24} height={28} fill={K.cream}/><Rc x={-12} y={-h+10} width={w+24} height={10} fill={d}/></>}
 {Array.from({length:win},(_,i)=><Win key={i} x={w*.5-52} y={-h+66+i*200}/>)}<P d={`M20,${-h+40} L46,${-h+150} M34,${-h+36} L52,${-h+110}`} s={d} w={5} o={.6}/>
 {door?<><Rc x={40} y={-170} width={w-110} height={170} fill={K.ink2}/><P d={`M28,-176 L${w-58},-176 L${w-30},-120 L0,-120Z`} f={K.red}/><P d={`M0,-120 L${w-30},-120 L${w-30},-104 L0,-104Z`} f={K.redD}/></>:null}</g>;
const Hills=({x=0,y,c=K.tealL,o=1})=><G x={x} y={y} o={o}><P d="M-400,0 C-300,-60 -180,-150 -40,-160 C80,-168 140,-90 260,-100 C380,-110 460,-230 620,-236 C800,-240 860,-110 1020,-90 C1180,-72 1240,-150 1400,-150 C1600,-150 1680,-40 1900,-50 C2050,-60 2150,-130 2300,-120 C2500,-104 2600,-20 2800,0Z" f={c}/></G>;
const Pole=({x,y,h=760})=><G x={x} y={y}><Rc x={-10} y={-h} width={20} height={h} fill={K.ink2}/><Rc x={3} y={-h} width={7} height={h} fill={K.ink}/><Rc x={-80} y={-h+30} width={160} height={13} fill={K.ink2}/><Rc x={-60} y={-h+76} width={120} height={11} fill={K.ink2}/></G>;
const Wires=({x1,x2,y})=>[0,1,2,3].map(i=><P key={i} d={`M${x1},${y+i*17} Q${(x1+x2)/2},${y+60+i*30} ${x2},${y+i*14}`} s={K.ink2} w={3} o={.8}/>);
const Road=({x0,x1,y,t=0})=><g><Rc x={x0} y={y-30} width={x1-x0} height={34} fill={K.sand}/>{Array.from({length:Math.ceil((x1-x0)/140)},(_,i)=><Rc key={i} x={x0+i*140} y={y} width={70} height={20} fill={i%2?K.cream:K.cream}/>)}<Rc x={x0} y={y+20} width={x1-x0} height={500} fill={K.road}/>{Array.from({length:Math.ceil((x1-x0)/140)},(_,i)=><Rc key={'k'+i} x={x0+i*140+70} y={y} width={70} height={20} fill={K.red}/>)}<Rc x={x0} y={y+20} width={x1-x0} height={12} fill={K.roadD}/>
 {Array.from({length:Math.ceil((x1-x0)/330)},(_,i)=><P key={'l'+i} d={`M${x0+i*330+30},${y+200} l150,0 l-12,16 l-152,0Z`} f={K.paper}/>)}{Array.from({length:Math.ceil((x1-x0)/90)},(_,i)=><P key={'s'+i} d={`M${x0+i*90+hash(i)*60},${y+50+hash(i+9)*190} l${10+hash(i+3)*22},-2`} s={K.roadD} w={4}/>)}</g>;
const Barrier=({x,y,k=0,len=430,s=1,shake=0})=><G x={x} y={y} s={s}><P d="M-26,6 C40,-6 120,0 170,10 C120,20 10,20 -26,14Z" f={SH}/><g transform={`translate(0 -176) rotate(${-74*k+shake})`}>{Array.from({length:7},(_,i)=><P key={i} d={`M${i*len/7},-15 L${(i+1)*len/7},${-15+(i+1)*.6} L${(i+1)*len/7},${15-(i+1)*.6} L${i*len/7},15Z`} f={i%2?K.cream:K.red}/>)}<P d={`M0,9 L${len},6 L${len},12 L0,15Z`} f={K.ink} o={.22}/><Rc x={-74} y={-22} width={60} height={44} fill={K.ink2}/></g><Rc x={-26} y={-200} width={52} height={200} fill={K.och}/><Rc x={8} y={-200} width={18} height={200} fill={K.ochD}/><Ci cx={0} cy={-176} r={15} fill={K.ink}/><Rc x={-36} y={-14} width={72} height={20} fill={K.ink2}/></G>;
const Banner=({x,y,w=760,o=1,t=0,children,h=128})=>{const b=Math.sin(t*1.3)*7;return <G x={x} y={y} o={o}><P d={`M${-w/2-90},-60 L${-w/2},0 M${w/2},0 L${w/2+90},-60`} s={K.ink2} w={5}/><P d={`M${-w/2},0 Q0,${26+b} ${w/2},0 L${w/2-3},${h} Q0,${h+28+b} ${-w/2+3},${h}Z`} f={K.red}/><P d={`M${-w/2+3},${h-13} Q0,${h+14+b} ${w/2-3},${h-13} L${w/2-3},${h} Q0,${h+28+b} ${-w/2+3},${h}Z`} f={K.redD}/><g transform={`translate(0 ${12+b*.5})`}>{children}</g></G>};
// roadside kilometre stone
const Stone=({x,y,s=1,n,sub,c=K.red,d=K.redD})=><G x={x} y={y} s={s}><P d="M-120,6 C0,-10 180,-6 270,10 C200,28 0,28 -120,18Z" f={SH}/><P d="M-124,8 L-124,-190 C-124,-290 124,-290 124,-190 L124,8Z" f={K.cream}/><P d="M-124,-172 L-124,-190 C-124,-290 124,-290 124,-190 L124,-172Z" f={c}/><P d="M124,8 L124,-190 C124,-230 100,-252 66,-262 C88,-240 92,-210 92,-172 L92,8Z" f={K.sand}/><P d="M124,-172 L124,-190 C124,-230 100,-252 66,-262 C88,-240 90,-210 92,-172Z" f={d}/><Tx x={-14} y={-54} s={118} w={800} a="middle">{n}</Tx><Tx x={-14} y={-10} s={36} w={700} a="middle">{sub}</Tx></G>;
const LeafShadow=({t,x=0,y=0,s=1,r=0})=><g transform={`translate(${x} ${y}) rotate(${r+Math.sin(t*.7)*1.6}) scale(${s})`} opacity={.55}>{[-70,-48,-28,-8,12,32,54].map((a,i)=><P key={i} d="M0,0 C200,-50 520,-44 820,0 C520,30 200,30 0,0Z" f={SH} transform={`rotate(${a}) scale(${.8+hash(i)*.4} ${.7+hash(i+4)*.5})`}/>)}</g>;
const Wood=({c=K.wood,d=K.woodD,l=K.woodL,n=6})=><g><Rc x={-300} y={-300} width={2700} height={1800} fill={c}/>{Array.from({length:n+2},(_,i)=><g key={i}><Rc x={-300} y={-300+i*230} width={2700} height={6} fill={d}/>{[0,1,2,3].map(j=><P key={j} d={`M${-200+hash(i*7+j)*1900},${-250+i*230+j*48} c120,${-10+hash(i+j)*20} 260,${10-hash(j)*24} ${300+hash(i*3+j)*400},0`} s={j%2?l:d} w={4} o={.4}/>)}</g>)}</g>;

// ================= scenes. T = {t,b(id,offset,duration) -> eased 0..1, at(id,offset) -> seconds} =================
const ShopFront=({t,hideSign})=><g>
 <House x={-330} y={760} w={400} h={680} c={K.tealL} d="#5E9585" win={2}/>
 <House x={1610} y={760} w={420} h={620} c="#E9CFA0" d="#CDA96A" win={2} roof/>
 <Rc x={80} y={40} width={1520} height={720} fill={K.och}/><Rc x={1566} y={40} width={34} height={720} fill={K.ochD}/><Rc x={60} y={16} width={1560} height={34} fill={K.cream}/><Rc x={60} y={50} width={1560} height={12} fill={K.ochD}/>
 <P d="M150,120 L176,250 M170,116 L192,214 M1500,90 L1520,200" s={K.ochD} w={5} o={.6}/>
 {hideSign?null:<g transform="translate(300 0)"><Rc x={424} y={96} width={860} height={134} fill={K.ink} opacity={.25}/><Rc x={410} y={80} width={860} height={134} fill={K.tealD}/><Rc x={420} y={90} width={840} height={114} fill="none" stroke={K.cream} strokeWidth={4}/><Tx x={840} y={170} s={68} w={800} a="middle" c={K.cream}>Motorbike rental</Tx></g>}
 <Rc x={200} y={330} width={1290} height={430} fill="#33403D"/><Rc x={200} y={330} width={1290} height={80} fill={K.ink}/>
 {/* inside: key board, helmets on hooks, calendar */}
 <Rc x={1130} y={440} width={250} height={170} fill={K.woodD}/>{[0,1,2,3,4,5,6,7].map(i=><g key={i} transform={`translate(${1162+(i%4)*62} ${466+Math.floor(i/4)*76})`}><Ci r={5} fill={K.cream}/><P d="M0,4 L0,38" s={K.greyL} w={6}/>{i%3?<Rc x={4} y={18} width={20} height={26} fill={K.red}/>:null}</g>)}
 <P d="M260,440 L760,440" s={K.greyD} w={8}/>{[[330,K.red,K.redD,K.redL],[460,K.cream,K.sand,'#fff'],[590,K.tealL,K.teal,K.cream],[710,K.och,K.ochD,K.ochL]].map(([x,a,b,c],i)=><Helmet key={i} x={x} y={510} s={.62} c={a} d={b} l={c} strap={.4}/>)}
 <Rc x={900} y={560} width={150} height={200} fill={K.greyD}/><Rc x={912} y={572} width={126} height={76} fill={K.tealL}/>
 {/* awning */}
 {Array.from({length:12},(_,i)=>{const x=170+i*112.5;return <g key={i}><P d={`M${x+18},290 L${x+121},290 L${x+112.5},382 C${x+112.5},412 ${x},412 ${x},382Z`} f={i%2?K.cream:K.red}/><P d={`M${x},370 L${x+112.5},370 L${x+112.5},382 C${x+112.5},412 ${x},412 ${x},382Z`} f={i%2?K.sand:K.redD}/></g>})}
</g>;
const Shop=({t,b,at})=>{const z=1.02+.05*b('a',0,5)+.02*Math.sin(t*.4),turn=b('a',3.35,.5),out=b('a',5.0,.7),pm=b('a',5.7,.8),lic=b('a',9.2,.8),dn=b('a',11.6,.7),sp=b('a',11.9,.9),sw=Math.sin(t*2.3)*7*Math.exp(-cl(t-.2,0,9)*.18)+2;
 const two=sp>0;const f1=b('a',12.6,.5),f2=b('a',14.7,.5);
 return <><Rc width={1920} height={1080} fill={K.paper}/>
 <g transform={`translate(960 560) scale(${z+.1*sp}) translate(${-960+30*b('a',5,1.2)} -560)`}>
  <ShopFront t={t}/><Road x0={-500} x1={2500} y={840}/><Rc x={-500} y={756} width={3000} height={60} fill={K.sand}/><P d="M200,760 L1490,760 L1560,812 L240,812Z" f={SH}/>
  <Scooter x={420} y={818} s={.76} c={K.tealL} d={K.teal} l={K.cream}/><Moped x={860} y={816} s={.76} c={K.och} d={K.ochD} l={K.ochL}/><Scooter x={1330} y={830} s={.92}/>
  <g transform="translate(1730 815)"><P d="M-50,0 L-36,-90 L60,-90 L50,0Z" f={K.redL}/><P d="M20,0 L30,-90 L60,-90 L50,0Z" f={K.red}/>{[-60,-30,-5,22,48].map((a,i)=><P key={i} d="M0,0 C-26,-60 -20,-130 0,-180 C24,-130 24,-60 0,0Z" f={i%2?K.teal:K.tealD} transform={`translate(10 -84) rotate(${a+Math.sin(t+i)*2})`}/>)}</g>
 </g>
 {/* the two people who can be fined: the street scene is torn in two */}
 {two?<g><g transform={`translate(${-980*(1-sp)} 0)`}><P d="M0,0 L990,0 L968,180 L996,360 L960,560 L986,760 L950,920 L970,1080 L0,1080Z" f={K.tealL}/><P d="M0,890 L952,890 L950,920 L970,1080 L0,1080Z" f={K.teal}/><Ci cx={190} cy={190} r={86} fill={K.cream}/>
   <Scooter x={300} y={960} s={.92}/><Person x={640} y={990} s={1.18} pack shorts top={K.cream} topD={K.sand} helmet={1} near={[[60,-400],[118,mix(-350,-430,f1)]]} far={[[80,-380],[140,mix(-340,-400,f1)]]}/></g>
  <g transform={`translate(${980*(1-sp)} 0)`}><P d="M990,0 L1920,0 L1920,1080 L970,1080 L950,920 L986,760 L960,560 L996,360 L968,180Z" f={K.och}/><P d="M952,890 L1920,890 L1920,1080 L970,1080 L950,920Z" f={K.ochD}/><P d="M1290,60 L1850,60 L1850,890 L1290,890Z" f="#33403D"/><P d="M1250,60 L1890,60 L1890,130 L1250,130Z" f={K.red}/><P d="M1250,130 L1890,130 L1890,146 L1250,146Z" f={K.redD}/>{[0,1,2].map(i=><g key={i} transform={`translate(${1660+i*66} 250)`}><Ci r={6} fill={K.cream}/><P d="M0,4 L0,44" s={K.greyL} w={7}/><Rc x={5} y={22} width={24} height={30} fill={K.red}/></g>)}
   <Person x={1420} y={990} s={1.18} flip skin={K.skB} sd={K.skBd} top={K.red} topD={K.redD} apron={K.cream} style={1} near={[[60,-390],[118,mix(-340,-430,f2)]]} far={[[80,-380],[140,mix(-330,-400,f2)]]}/></g>
  <P d="M990,0 L968,180 L996,360 L960,560 L986,760 L950,920 L970,1080" s={K.cream} w={16} o={sp>.96?1:0}/>
  {[[856,f1,-4],[1204,f2,4]].map(([x,k,r],i)=>k>0?<G key={i} x={x} y={mix(-200,560,k)} r={r+(1-k)*16}><Sheet w={250} h={210} edge={K.sand}><P d="M-125,-103 L124,-107 L124,-46 L-125,-44Z" f={K.red}/><Tx x={0} y={-60} s={44} w={800} a="middle" c={K.cream}>Fine</Tx><P d="M-90,-6 L80,-8 M-90,28 L40,27 M-90,62 L86,60" s={K.greyD} w={9}/></Sheet></G>:null)}
  <Tx x={330} y={150} s={60} w={800} c={K.ink} o={f1}>You</Tx><Tx x={1330} y={114} s={54} w={800} c={K.cream} o={f2}>The bike's owner</Tx></g>:null}
 {/* the key */}
 {out<1?<G x={mix(800,560,b('a',0,.9)*0+out)} y={mix(330,-420,out)}><Pinch x={0} y={0} s={1.12} r={Math.sin(t*1.1)*1.2}><Key s={1.12} x={-6} y={-12} r={sw} tr={-20} kr={30} w={370} h={210} fx={Math.abs(1-2*cl(turn))<.04?.04:Math.abs(1-2*turn)}>{turn>.5?<TagT l={['Can you','legally ride?']} s={52} y={106} lh={62}/>:<><P d="M-130,80 L130,78 M-130,132 L80,130 M-130,184 L110,182" s={K.redD} w={8}/></>}</Key></Pinch></G>:null}
 {pm>0&&dn<1?<><G x={mix(-500,650,pm)} y={mix(680,620,pm)+dn*900} r={-5+Math.sin(t*.9)*.8}><Pinch x={-150} y={205} s={1} r={-14} flip={false} skin={K.skA} sd={K.skAd} sleeve={K.tealL} sleeveD="#5E9585"><g transform="rotate(14) translate(150 -205)"><Permit s={1}/></g></Pinch></G>
  {lic>0?<G x={mix(2500,1330,lic)} y={600+dn*900} r={4+Math.sin(t*.8+2)*.8}><Pinch x={200} y={100} s={1} r={12} flip skin={K.skA} sd={K.skAd} sleeve={K.tealL} sleeveD="#5E9585"><g transform="scale(-1 1) rotate(-12) translate(-200 -100) scale(1.12)"><Licence/></g></Pinch></G>:null}
  <g transform={`translate(0 ${dn*900})`}><Draw d="M966,520 L966,660 M896,590 L1036,590" k={b('a',9.8,.5)} w={24} s={K.cream} o={1}/></g></>:null}
 </>};

const Vehicle=({k,s=1})=><g transform={`scale(${s})`}>{k===0?<g transform="translate(0 40) scale(.3)"><Scooter sh={0} c={K.ink} d={K.ink} l={K.ink}/></g>:k===1?<><P d="M-90,30 L-90,0 L-60,-8 L-34,-44 L38,-44 L66,-8 L92,2 L92,30Z" f={K.ink}/><P d="M-46,-10 L-28,-34 L0,-34 L0,-10Z M10,-10 L10,-34 L34,-34 L50,-10Z" f={K.cream}/><Ci cx={-50} cy={30} r={18} fill={K.ink} stroke={K.cream} strokeWidth={5}/><Ci cx={54} cy={30} r={18} fill={K.ink} stroke={K.cream} strokeWidth={5}/></>:<><P d="M-96,30 L-96,-52 L36,-52 L36,30Z M44,30 L44,-28 L74,-28 L96,0 L96,30Z" f={K.ink}/><Ci cx={-56} cy={32} r={18} fill={K.ink} stroke={K.cream} strokeWidth={5}/><Ci cx={62} cy={32} r={18} fill={K.ink} stroke={K.cream} strokeWidth={5}/></>}</g>;
const Glass=({x,y,s=1,r=0,children,R=190})=><G x={x} y={y} s={s}><clipPath id="lens"><circle r={R-8}/></clipPath><Ci cx={22} cy={26} r={R+8} fill={SH}/><g transform={`rotate(${r})`}><P d={`M${R+6},-17 L${R+330},-26 C${R+360},-26 ${R+360},26 ${R+330},26 L${R+6},17Z`} f={K.wood} transform="rotate(42)"/><P d={`M${R+6},4 L${R+350},6 C${R+350},20 ${R+344},26 ${R+330},26 L${R+6},17Z`} f={K.woodD} transform="rotate(42)"/></g><Ci r={R} fill={K.cream}/><g clipPath="url(#lens)">{children}</g><Ci r={R} fill="none" stroke={K.ink} strokeWidth={20}/><path d={`M${-R*.86},${-R*.4} A${R*.95},${R*.95} 0 0 1 ${-R*.3},${-R*.88}`} fill="none" stroke={K.greyL} strokeWidth={8} strokeLinecap="round"/><path d={`M${-R*.66},${-R*.3} A${R*.72},${R*.72} 0 0 1 ${-R*.24},${-R*.66}`} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={.8}/></G>;
const Pencil=({x,y,r=-38,s=1})=><g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><P d="M10,14 L70,-6 L560,-6 L560,40 L70,40Z" f={SH} transform="translate(10 18)"/><P d="M0,0 L62,-22 L62,22Z" f={K.sand}/><P d="M0,0 L22,-8 L22,8Z" f={K.red}/><P d="M62,-22 L520,-22 L520,22 L62,22Z" f={K.red}/><P d="M62,6 L520,6 L520,22 L62,22Z" f={K.redD}/><Rc x={520} y={-22} width={30} height={44} fill={K.greyL}/><Rc x={550} y={-22} width={34} height={44} fill={K.och}/></g>;
// ---------- b: the permit under the lens ----------
const Desk=({t,b})=>{const op=b('b',5.6,.9),cl2=b('b',14.3,.8),o=op*(1-cl2),tr=b('b',10.5,.9)*(1-b('b',14.2,.8)),m1=b('b',1.2,1.1),m2=b('b',3.9,.7),m3=b('b',16,1.2),z=mix(1.06,1.16,b('b',14.5,3))-.04*o;
 const px=mix(860,1010,o)-190*tr+90*cl2,py=560,ps=1.28;const lx=mix(1700,px+30,m1)+900*m2-(m3>0?mix(900,0,m3):0),ly=mix(300,py+170*ps-22,m1);
 const lens=(m2<1||m3>0);const X=m3>0?mix(1900,px+16,m3):mix(mix(1900,px+16,m1),2100,m2),Y=m3>0?mix(1000,py+176,m3):mix(mix(200,py+176,m1),1000,m2);
 return <><Wood/><g transform={`translate(960 560) scale(${z}) translate(-960 -560)`}>
  <P d="M230,120 L1560,60 L1620,1020 L280,1060Z" f={K.teal}/><P d="M280,1060 L1620,1020 L1618,996 L279,1036Z" f={K.tealD}/>{Array.from({length:9},(_,i)=><P key={i} d={`M${340+i*145},${116-i*6} L${388+i*145},${1050-i*4}`} s={K.tealL} w={2} o={.35}/>)}{Array.from({length:6},(_,i)=><P key={i} d={`M${240+i*8},${250+i*150} L${1568+i*8},${190+i*150}`} s={K.tealL} w={2} o={.35}/>)}
  {/* passport-free desk clutter: a cup of iced coffee, seen from above */}
  <g transform="translate(300 250)"><Ci cx={20} cy={24} r={112} fill={SH}/><Ci r={110} fill={K.cream}/><Ci r={92} fill={K.sand}/><Ci r={80} fill={K.woodD}/><Ci r={80} fill="none" stroke={K.wood} strokeWidth={10}/><Rc x={-34} y={-38} width={44} height={44} fill={K.paper} opacity={.65} transform="rotate(20)"/><Rc x={8} y={2} width={40} height={40} fill={K.paper} opacity={.5} transform="rotate(-14)"/></g>
  {/* treaty paper */}
  {tr>0?<G x={mix(2400,1490,tr)} y={560} r={mix(16,5,tr)}><Sheet w={560} h={740} edge={K.sand}><Tx x={0} y={-250} s={50} w={800} a="middle">Treaty or</Tx><Tx x={0} y={-192} s={50} w={800} a="middle">agreement</Tx><Tx x={0} y={-140} s={44} w={600} a="middle" c={K.teal}>with Vietnam</Tx><P d="M-200,-80 L200,-84 M-200,-36 L180,-38 M-200,8 L206,6 M-200,52 L120,50" s={K.greyD} w={10} o={.7}/><P d="M-190,250 C-160,200 -150,270 -120,230 C-100,200 -90,270 -40,220 M40,240 C60,200 90,260 110,222 C130,200 150,250 190,214" s={K.ink} w={6}/><P d="M-200,276 L-30,274 M30,274 L200,272" s={K.ink} w={4}/><P d="M-22,120 L-44,250 L-10,222 L12,254 L20,120Z" f={K.redD}/><Ci cx={0} cy={116} r={50} fill={K.red}/><Ci cx={0} cy={116} r={33} fill="none" stroke={K.redL} strokeWidth={5}/></Sheet><Draw d={tick(210,-250,34)} k={b('b',13.1,.5)} w={14}/></G>:null}
  {/* booklet */}
  <G x={px} y={py} r={mix(-3,-1,o)} s={ps}>
   {o>0?<g transform="translate(-200 0)"><g transform="translate(200 0)"><Sheet w={400} h={560} f={K.cream} edge={K.sand}><Tx x={-170} y={-212} s={36} w={800}>Valid for</Tx>{[0,1,2].map(i=><g key={i} transform={`translate(0 ${-110+i*146})`}><P d="M-170,-66 L170,-68 L170,64 L-170,66Z" s={K.ink} w={3} o={.5}/><P d="M84,-67 L84,65" s={K.ink} w={3} o={.5}/><g transform="translate(-44 0)"><Vehicle k={i} s={1.02}/></g>{i<2?null:<P d="M106,-20 L146,20 M146,-20 L106,20" s={K.greyD} w={5}/>}</g>)}<P d="M-198,-279 L-150,-279 L-172,279 L-199,281Z" f={SH}/></Sheet></g>
    <g transform={`scale(${Math.cos(o*Math.PI)} 1)`}><g transform="translate(200 0)">{o<.5?<Permit sh={0}/>:<g><Sheet w={400} h={560} f={K.paper} edge={K.sand} sh={6}/><g transform="scale(-1 1)"><Tx x={-160} y={-212} s={36} w={800}>Issued by</Tx><g opacity={b('b',6.3,.5)}><Tx x={-160} y={0} s={38} w={700} c={K.red}>a country in the</Tx><Tx x={-160} y={48} s={38} w={700} c={K.red}>1968 convention</Tx></g><P d="M-160,-130 L150,-132 M-160,-80 L110,-82" s={K.greyD} w={9} o={.7}/><P d="M-160,190 L60,188 M-160,230 L120,228" s={K.greyD} w={9} o={.5}/></g></g>}</g></g></g>:<Permit note={1-cl(((m3>0?m3:m1*(1-m2))-.7)/.2)}/>}
   {o>0?<Draw d={ring(-34,-110,112,70)} k={b('b',8.9,.7)*(o>.9?1:0)} w={11}/>:null}{o>.9?<Draw d={tick(124,-110,24)} k={b('b',9.5,.4)} w={11}/>:null}
   {o<=0?<><Draw d="M-150,110 C-60,102 60,112 168,102" k={b('b',4.6,.7)*(cl2>0?0:1)} w={9}/></>:null}
  </G>
  {lens?<Glass x={X} y={Y} R={205}><Rc x={-240} y={-240} width={480} height={480} fill={K.och}/><g transform={`translate(${(px+10-X)*1.7} ${(py+196-Y)*1.7})`}><Tx x={0} y={-96} s={50} w={600} a="middle">Road Traffic</Tx><Tx x={0} y={52} s={124} w={800} a="middle">1968</Tx><Draw d={ring(0,8,158,66)} k={b('b',17.1,.8)} w={11}/></g></Glass>:null}
  {m2>0&&b('b',10,.7)<1?<Pencil x={px+mix(mix(mix(760,190,b('b',3.9,.8)),470,b('b',5.3,.7)),100,b('b',8.2,.7))+b('b',10,.7)*1200} y={py+mix(136,-60,b('b',8.2,.7))+Math.sin(t*14)*8*(b('b',8.9,.1)-b('b',9.8,.1)+b('b',4.6,.1)-b('b',5.3,.1))} r={-34}/>:null}
 </g><LeafShadow t={t} x={-60} y={-60} s={1.25} r={36}/></>};

// ---------- c, d: roadside, hotel room, gate. One long street ----------
const Bay=({cam})=><g><Rc width={1920} height={1080} fill={K.paper}/><Ci cx={330} cy={190} r={92} fill={K.ochL}/><g transform={`translate(${-cam*.12} 0)`}><Hills x={300} y={520} c="#B4CDB6"/><Hills x={-300} y={520} c={K.tealL}/><Hills x={2100} y={520} c={K.tealL}/><Hills x={-2400} y={520} c={K.tealL}/></g><Rc y={516} width={1920} height={260} fill={K.sea}/><g transform={`translate(${-cam*.2} 0)`}>{Array.from({length:44},(_,i)=><P key={i} d={`M${i*87},${548+hash(i)*170} q18,-9 38,0 q18,8 36,0`} s={K.tealL} w={4} o={.8}/>)}{[500,1250,2100].map((x,i)=><g key={i} transform={`translate(${x} ${580+i*14})`}><P d="M-60,0 C-40,30 50,30 74,-8 L-60,0Z" f={K.red}/><P d="M-10,-2 L-10,-70 L34,-10Z" f={K.cream}/></g>)}</g></g>;
const Street1=({t,b,at,H})=>{const roll=b('c',-.4,2.6),big=b('d',-.5,1.3),gt=b('d',3.7,1.3),hot=b('c',13.5,1.2);
 const cam=2050*hot+2150*big+785*gt,stop=b('c',1.8,.5)*(1-b('c',6.6,.5)),ride=H.lin('c',-.4,2.6);
 const ticketA=b('c',9,.6)*(1-b('c',13.3,.5)),ticketB=b('c',14.6,.6)*(1-b('d',-.6,.4)),ticketC=b('d',.9,.5)*(1-b('d',3.6,.4)),inG=b('d',4.4,1.5),clos=b('d',5.4,.9);
 const sx=mix(-420,800,roll);
 return <><Bay cam={cam}/><g transform={`translate(${-cam} 0)`}>
  {/* sea wall */}<Rc x={-300} y={748} width={2400} height={26} fill={K.cream}/><Rc x={-300} y={774} width={2400} height={8} fill={K.sand}/>{Array.from({length:40},(_,i)=><P key={i} d={`M${-290+i*60},782 L${-290+i*60},830`} s={K.cream} w={20}/>)}
  <Road x0={-600} x1={8200} y={842}/>
  <Palm x={150} y={824} s={1.05} t={t}/><Palm x={1730} y={826} s={.95} t={t} seed={2} lean={-1}/>
  {/* hotel, cut open */}
  <g transform="translate(2140 0)"><Rc x={0} y={-40} width={1500} height={854} fill={K.tealL}/><Rc x={1460} y={-40} width={40} height={854} fill="#5E9585"/><Rc x={60} y={110} width={1360} height={640} fill={K.paper}/><Rc x={60} y={640} width={1360} height={110} fill={K.sand}/><P d="M60,110 L1420,110 L1420,134 L60,134Z" f={SH}/>
   <Rc x={1000} y={210} width={260} height={270} fill={K.cream}/><Rc x={1016} y={226} width={228} height={238} fill={K.sea}/><P d="M1016,380 C1080,330 1140,340 1244,390 L1244,464 L1016,464Z" f={K.teal}/><P d="M970,190 C990,300 990,400 976,520 L1040,520 C1046,400 1040,290 1026,190Z M1290,190 C1270,300 1270,400 1284,520 L1226,520 C1220,400 1220,290 1232,190Z" f={K.red}/>
   <P d="M900,560 L1420,560 L1420,690 L900,690Z" f={K.cream}/><P d="M900,610 L1420,610 L1420,690 L900,690Z" f={K.och}/><Rc x={1330} y={440} width={90} height={250} fill={K.woodD}/><P d="M1190,560 C1190,520 1330,520 1330,560Z" f="#fff"/><Rc x={900} y={690} width={24} height={50} fill={K.woodD}/>
   {/* table with the forgotten licence, tilted toward us */}
   <P d="M150,700 L820,700 L850,760 L200,770Z" f={SH}/><Rc x={190} y={560} width={30} height={190} fill={K.woodD}/><Rc x={740} y={560} width={30} height={190} fill={K.woodD}/><P d="M190,430 L770,430 L830,566 L130,566Z" f={K.wood}/><P d="M130,566 L830,566 L830,592 L130,592Z" f={K.woodD}/>
   <P d="M250,430 L262,300 L250,300 M262,430 L262,250" s={K.ink} w={10}/><El cx={262} cy={440} rx={48} ry={13} fill={K.ink}/><P d="M206,262 L238,170 L290,170 L322,262Z" f={K.och}/><P d="M270,262 L262,170 L290,170 L322,262Z" f={K.ochD}/>
   <g transform="translate(560 496) skewX(24) scale(.72 .5)"><Licence title="Home licence"/></g></g>
  {/* small bike */}
  <Scooter x={sx} y={888} s={1.02} a={sx*1.0} lean={-2.4*Math.sin(cl(ride,0,1)*Math.PI)*roll}><Sit pack shorts leg={K.teal}/></Scooter>
  {b('c',4.6,.4)>0?<g opacity={b('c',4.6,.3)*(1-b('c',13.2,.3))}><Draw d="M622,700 C600,660 560,600 520,525" k={b('c',4.6,.5)} s={K.ink} w={6}/><Ci cx={624} cy={702} r={9} fill={K.ink}/></g>:null}
  {/* yard wall with other bikes waiting */}<Rc x={5400} y={400} width={1100} height={412} fill={K.och}/><Rc x={5400} y={400} width={1100} height={26} fill={K.cream}/><Rc x={5400} y={426} width={1100} height={22} fill={K.ochD}/><P d="M5560,520 l40,110 M5580,516 l26,70 M6240,600 l30,90" s={K.ochD} w={5}/><Scooter x={5740} y={822} s={.62} c={K.grey} d={K.greyD} l={K.greyL} sh={0}/><Scooter x={6180} y={822} s={.62} c={K.tealL} d="#5E9585" l={K.cream} sh={0}/>
  {/* big bike */}
  <Big x={mix(4500,4920,big)+1000*inG*1} y={896} s={1.22} a={(420*big+1000*inG)*.75}/>
  <House x={3900} y={812} w={330} h={600} c="#E9CFA0" d="#CDA96A"/><Palm x={4330} y={824} s={.9} t={t} seed={4}/>
  {/* the yard */}
  <g transform="translate(5440 0)"><Rc x={-60} y={330} width={70} height={500} fill={K.cream}/><Rc x={-16} y={330} width={26} height={500} fill={K.sand}/><Rc x={-76} y={306} width={102} height={30} fill={K.red}/><Rc x={1010} y={330} width={70} height={500} fill={K.cream}/><Rc x={1054} y={330} width={26} height={500} fill={K.sand}/><Rc x={994} y={306} width={102} height={30} fill={K.red}/></g>
  </g>
  {/* gate slides in front of the bike */}
  <g transform={`translate(${5440-cam} 0)`}><g transform={`translate(${mix(1060,0,clos)} 0)`}>{Array.from({length:17},(_,i)=><P key={i} d={`M${20+i*61},380 L${20+i*61},930`} s={i%2?K.tealD:K.teal} w={17}/>)}<P d="M0,420 L1010,420 M0,900 L1010,900" s={K.tealD} w={26}/><P d="M0,412 L1010,412 M0,892 L1010,892" s={K.tealL} w={5}/>
   <G x={505} y={640} s={clos>0?1:0}><P d="M-230,-150 L-100,-222 L100,-222 L230,-150" s={K.ink} w={5} o={0}/><Sheet w={520} h={210} edge={K.sand}><Tx x={0} y={-22} s={60} w={800} a="middle">Your bike</Tx><Tx x={0} y={52} s={60} w={800} a="middle" c={K.red}>may be held</Tx></Sheet></G></g></g>
  {/* the officer: only a gloved hand */}
  <Stop x={1320} y={mix(1500,620,stop)} s={1.15} r={4+Math.sin(t*2)*1.5}/>
  <G x={430} y={440} o={b('c',4.7,.4)*(1-b('c',13.2,.3))} r={-2}><Sheet w={430} h={170} sh={10} edge={K.sand}><Tx x={0} y={-10} s={52} w={800} a="middle">up to 125 cc</Tx><Tx x={0} y={50} s={46} w={600} a="middle" c={K.teal} o={b('c',6.4,.4)}>or 11 kW</Tx></Sheet></G>
  <Slip x={1440} y={mix(1500,400,ticketA)} r={mix(14,3,ticketA)} w={660} h={330} head={['Riding without','a valid licence']} big="2–4 million đ" hk={b('c',10.6,.4)}/>
  {b('c',11,.6)>0&&ticketA>0?<G x={1500} y={mix(1500,790,ticketA)} o={1}><Notes x={0} y={0} n={4*b('c',10.8,1.6)} u={24} drop={50}/></G>:null}
  <Slip x={1290} y={mix(-400,330,ticketB)} r={mix(-12,-3,ticketB)} w={700} h={330} head={['Right permit, but the','home licence stayed here']} big="2–4 million đ" hk={b('c',14.8,.4)}/>
  {hot>.95?<Draw d={ring(720,494,215,100)} k={b('c',16.7,.7)*(1-b('d',-.6,.2))} w={11}/>:null}
  <Slip x={1390} y={mix(-400,270,ticketC)} r={mix(12,3,ticketC)} w={660} h={340} head={['Over 125 cc or 11 kW']} big="6–8 million đ" sub="for either mistake" hk={b('d',2,.4)}/>
 </>};
// ---------- e: over the counter ----------
const Counter=({t,b})=>{const pass=b('e',3.7,1.2),back=b('e',14.6,.8),org=b('e',10.9,.8),nR=4*b('e',1.3,.9),nO=10*b('e',1.9,1.6)+10*b('e',12.4,1.6),z=1.04+.03*Math.sin(t*.3),u=26,tilt=b('e',11.4,2);
 const reach=Math.sin(cl(pass)*Math.PI),kx=pass<.5?mix(735,950,reach):mix(1190,950,reach);
 return <><Rc width={1920} height={1080} fill={K.och}/><g transform={`translate(960 ${560+60*tilt}) scale(${z-.03*tilt}) translate(-960 -560)`}>
  <Rc x={-200} y={-200} width={2400} height={1000} fill={K.och}/><P d="M-200,-200 L700,-200 L240,800 L-200,800Z" f={K.ochL} o={.5}/><P d="M0,330 L2000,330" s={K.ochD} w={6}/>
  <Rc x={1230} y={100} width={560} height={270} fill={K.woodD}/><Rc x={1230} y={100} width={560} height={14} fill={K.wood}/>{Array.from({length:12},(_,i)=><g key={i} transform={`translate(${1290+(i%6)*88} ${146+Math.floor(i/6)*110})`}><Ci r={7} fill={K.cream}/>{i===4?null:<><P d="M0,6 L0,56" s={K.greyL} w={9}/><Rc x={6} y={26} width={32} height={40} fill={i%4?K.red:K.cream}/></>}</g>)}
  <P d="M-200,150 L560,150" s={K.woodD} w={16}/>{[[60,K.tealL,K.teal,K.cream],[250,K.red,K.redD,K.redL],[430,K.cream,K.sand,'#fff']].map(([x,a,c,l])=><Helmet key={x} x={x} y={134} s={.95} c={a} d={c} l={l} strap={.2}/>)}
  {/* two people */}
  <Person x={560} y={1330} s={1.62} skin={K.skB} sd={K.skBd} top={K.red} topD={K.redD} apron={K.cream} style={1} long={false} sh={0} near={[[mix(50,112,reach),mix(-385,-440,reach)],[mix(108,240,reach),mix(pass<.5?-468:-395,-480,reach)]]}/>
  <Person x={1360} y={1330} s={1.62} flip pack shorts top={K.tealL} topD={K.teal} sh={0} near={[[mix(50,112,reach),mix(-385,-440,reach)],[mix(105,253,reach),mix(-468,-480,reach)]]}/>
  {back<1?<Key s={.8} x={kx} y={mix(562,545,reach)} r={Math.sin(t*3)*5} tr={-8} kr={14} w={210} h={130}/>:null}
  {/* counter */}
  <P d="M-200,800 L2120,800 L2120,880 L-200,880Z" f={K.woodL}/><Rc x={-200} y={876} width={2400} height={400} fill={K.wood}/><Rc x={-200} y={876} width={2400} height={22} fill={K.woodD}/>{Array.from({length:16},(_,i)=><P key={i} d={`M${-160+i*150},898 L${-160+i*150},1300`} s={K.woodD} w={6}/>)}
  <Notes x={300} y={870} n={nO} u={u} w={300}/><Notes x={1610} y={870} n={nR} u={u} w={300} seed={7}/>
  {/* organisation sign drops in on chains */}
  <g transform={`translate(${860} ${mix(-420,150,org)}) rotate(${(1-b('e',11.4,1.4))*5*Math.sin(t*7)*org})`}><P d="M-190,-400 L-190,-76 M190,-400 L190,-76" s={K.ink2} w={7} strokeDasharray="16 7"/><Sheet w={520} h={170} f={K.tealD} edge="#123F3B"><Tx x={0} y={-8} s={54} w={800} a="middle" c={K.cream}>Rental company</Tx><Tx x={0} y={52} s={44} w={600} a="middle" c={K.ochL}>organisation: double</Tx></Sheet></g>
 </g>
 {/* labels pinned to the stacks */}
 <G x={1615} y={610} o={b('e',2.0,.4)*(1-back)} r={2}><Sheet w={420} h={190} edge={K.sand}><Tx x={-180} y={-34} s={44} w={600}>Rider, small bike</Tx><Tx x={-180} y={44} s={58} w={800}>2–4 million đ</Tx></Sheet></G>
 <G x={mix(700,870,org)} y={mix(720,600,org)} o={b('e',8.1,.4)*(1-back)} r={-2}><Sheet w={470} h={190} edge={K.sand}><Tx x={-205} y={-34} s={44} w={600}>{org>.5?'If it is a company':'Owner'}</Tx><Tx x={-205} y={44} s={58} w={800} c={K.red}>{b('e',12.6,.1)>.5?'16–20 million đ':org>.5?'double':'8–10 million đ'}</Tx></Sheet></G>
 {(()=>{const k=b('e',5.7,.5)*(1-b('e',10.7,.4));return k>0?<><G x={960} y={mix(-120,250,k)} r={-3}><Sheet w={470} h={120} edge={K.sand}><Tx x={0} y={18} s={50} w={800} a="middle">No valid licence</Tx></Sheet></G><Draw d="M1130,322 C1160,352 1190,372 1240,392 M1204,360 L1242,393 L1196,402" k={b('e',6.4,.6)*(k>.98?1:0)} w={10}/></>:null})()}
 {/* key, close */}
 {back>0?<><Rc width={1920} height={1080} fill={K.ink} opacity={.42*back}/><Pinch x={900} y={mix(-500,250,back)} s={1.25} r={3+Math.sin(t*1.2)}><Key s={1.32} x={-6} y={-12} r={Math.sin(t*2)*4} tr={-20} kr={30} w={430} h={210}><TagT l={['A key is not','a permit']} s={60} y={112} lh={72}/></Key></Pinch></>:null}
 </>};

// ---------- f, g, h: looking out from a Vietnamese jetty ----------
const Boat=({x,y,s,t,kind,year='1968',ph=0,o=1})=>{const r=Math.sin(t*1.7+ph)*2.6,by=Math.sin(t*1.7+ph+1)*6;return <G x={x} y={y+by} s={s} r={r} o={o}>
 <P d="M-230,44 C-150,24 170,24 270,52 C200,84 -150,84 -230,44Z" f={K.ink} o={.2}/><El cx={0} cy={-26} rx={206} ry={40} fill={K.woodD}/>
 {kind!=='lic'?<g transform={`translate(${kind==='both'?-112:0} -176) rotate(-5) scale(${kind==='both'?.62:.74})`}><Permit year={year} c={year==='1968'?K.och:K.greyL} d={year==='1968'?K.ochD:K.grey} ys={136} note={false} sh={8}/></g>:null}
 {kind!=='permit'?<g transform={`translate(${kind==='both'?122:0} ${kind==='both'?-112:-122}) rotate(6) scale(${kind==='both'?.54:.84})`}><Licence title={kind==='both'?'UK licence':'US licence'} sh={8}/></g>:null}
 <P d="M-206,-26 C-160,20 160,20 206,-26 C200,40 120,74 0,74 C-120,74 -200,40 -206,-26Z" f={K.wood}/><P d="M206,-26 C200,40 120,74 0,74 C-70,74 -130,62 -166,38 C-60,64 130,44 190,-8Z" f={K.woodD}/>
 {Array.from({length:9},(_,i)=><P key={i} d={`M${-176+i*42},${4+Math.sin(i/8*Math.PI)*6} l22,${46-Math.abs(i-4)*7}`} s={K.woodL} w={5} o={.8}/>)}{Array.from({length:9},(_,i)=><P key={'b'+i} d={`M${-154+i*40},${6+Math.sin(i/8*Math.PI)*6} l-18,${44-Math.abs(i-4)*7}`} s={K.woodD} w={5} o={.8}/>)}
 <P d="M-206,-26 C-160,20 160,20 206,-26" s={K.ochL} w={13}/></G>};
const Shore=({k,x,name})=><g transform={`translate(${x} 420)`}>
 {k==='uk'?<><P d="M-420,4 C-400,-40 -330,-60 -300,-96 L-60,-110 L60,-92 L190,-100 L330,-60 L420,4Z" f={K.cream}/><P d="M-340,-68 C-300,-120 -160,-136 -60,-130 C60,-126 130,-122 210,-118 C270,-110 320,-80 340,-52 L300,-66 L190,-94 L60,-86 L-60,-104 L-296,-90Z" f={K.teal}/><P d="M-240,-84 L-250,-10 M-150,-92 L-142,-20 M-20,-92 L-30,-14 M90,-84 L100,-16 M230,-80 L240,-10" s={K.sand} w={7}/><g transform="translate(62 4)"><P d="M120,-116 L130,-236 L170,-236 L180,-116Z" f={K.cream}/><P d="M126,-160 L174,-160 L171,-196 L129,-196Z" f={K.red}/><Rc x={128} y={-262} width={44} height={26} fill={K.ochL}/><P d="M122,-262 L150,-290 L178,-262Z" f={K.red}/></g></>
 :k==='au'?<><P d="M-380,4 C-340,-20 -300,-16 -260,-30 C-240,-110 -200,-126 -120,-130 L70,-134 C130,-130 150,-90 170,-34 C240,-24 320,-20 380,4Z" f={K.red}/><P d="M70,-134 C130,-130 150,-90 170,-34 C240,-24 320,-20 380,4 L60,4 C110,-40 100,-100 70,-134Z" f={K.redD}/><P d="M-180,-120 L-190,-50 M-110,-124 L-114,-46 M-30,-126 L-26,-50" s={K.redD} w={6}/>{[-310,260].map(x=><g key={x} transform={`translate(${x} -16)`}><P d="M0,8 L4,-60 M2,-30 L-18,-56" s={K.cream} w={8}/><El cx={4} cy={-74} rx={44} ry={20} fill={K.teal}/><El cx={-22} cy={-58} rx={26} ry={13} fill={K.tealD}/></g>)}</>
 :k==='nz'?<><P d="M-380,4 L-290,-90 L-240,-60 L-130,-210 L-40,-90 L20,-140 L110,-250 L230,-80 L280,-110 L390,4Z" f={K.teal}/><P d="M-130,-210 L-40,-90 L20,-140 L110,-250 L230,-80 L280,-110 L390,4 L160,4 C160,-60 120,-130 104,-180 L50,-40 L-20,4 C-60,-60 -110,-120 -130,-210Z" f={K.tealD}/><P d="M-130,-210 L-168,-158 L-140,-166 L-124,-148 L-108,-168 L-88,-154Z" f={K.cream}/><P d="M110,-250 L62,-190 L92,-198 L112,-172 L132,-196 L156,-186Z" f={K.cream}/></>
 :<><P d="M-420,4 C-380,-30 -300,-34 -220,-38 L300,-40 C360,-34 400,-16 430,4Z" f={K.och}/><P d="M100,4 L300,-40 C360,-34 400,-16 430,4Z" f={K.ochD}/>{[[-250,60,120],[-180,72,190],[-98,56,150],[-34,80,250],[54,66,176],[128,58,120],[194,76,206]].map(([x,w,h],i)=><g key={i}><Rc x={x} y={-38-h} width={w} height={h} fill={i%2?K.tealL:K.teal}/><Rc x={x+w-16} y={-38-h} width={16} height={h} fill={i%2?'#5E9585':K.tealD}/>{Array.from({length:Math.floor(h/34)},(_,j)=><P key={j} d={`M${x+10},${-20-h+j*32} l${w-36},0`} s={K.cream} w={6} o={.7} strokeDasharray="9 9" cap="butt"/>)}</g>)}</>}
 {name?<Tx x={k==='uk'?-100:0} y={k==='uk'?-200:-296} s={58} w={800} a="middle">{name}</Tx>:null}</g>;
const Route=({d,k})=>k<=0?null:<><mask id={'m'+d.length+d.slice(1,5)}><path d={d} fill="none" stroke="#fff" strokeWidth={30} pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1-k}/></mask><path d={d} fill="none" stroke={K.cream} strokeWidth={9} strokeLinecap="round" strokeDasharray="4 24" mask={`url(#${'m'+d.length+d.slice(1,5)})`}/></>;
const bz=(p,k)=>{const q=1-k;return [0,1].map(i=>q*q*p[0][i]+2*q*k*p[1][i]+k*k*p[2][i])};
const pd=p=>`M${p[0]} Q${p[1]} ${p[2]}`;
const Sea=({t,b,H})=>{const g=b('g',-.5,1.3),h=b('h',-.5,1.2),cam=1920*(g+h);
 const uk=[[980,440],[600,540],[900,636]],au=[[470,440],[330,560],[640,640]],nz=[[1420,440],[1560,550],[1160,640]],us1=[[900,440],[520,540],[640,640]],us2=[[1010,440],[1420,540],[1160,640]];
 const go=b('f',1.6,4.6),lift=b('f',5.6,.8)*(1-b('g',-.3,.8)),land=b('f',6.9,1.3);
 const a1=b('g',1.0,3.4),n1=b('g',1.4,3.4),u1=b('h',1.6,2.6),u2=b('h',4.6,2.8),sc=(k)=>mix(.12,.8,k*k*.4+k*.6);
 const pu=bz(uk,go),pa=bz(au,a1),pn=bz(nz,n1),p1=bz(us1,u1),p2=bz(us2,u2);const shake=[b('g',4.2,.7),b('g',4.7,.7),b('h',4,.7),b('h',7.2,.7)].reduce((q,k)=>q+(k>0&&k<1?Math.sin(k*22)*2.4*(1-k):0),0);
 const ph=b('g',9.5,.8)*(1-b('h',-.5,.5)),src=b('g',6.2,.4)*(1-b('h',-.5,.3)),src2=b('h',5,.4);
 return <><Rc width={1920} height={1080} fill={K.paper}/><Ci cx={300} cy={170} r={84} fill={K.ochL}/>
  {[[420,150,1],[1300,110,1.2],[2100,170,.9],[2900,120,1.1],[3900,150,1],[4700,110,1.1]].map(([x,y,s],i)=><P key={i} d="M-110,20 C-120,-10 -70,-20 -50,-12 C-40,-50 30,-52 44,-18 C80,-30 120,-6 108,20Z" f={K.cream} transform={`translate(${x-cam*.6+t*4-330} ${y}) scale(${s})`}/>)}
  <g transform={`translate(${-cam} 0)`}><Shore k="uk" x={960} name="United Kingdom"/><Shore k="au" x={2400} name="Australia"/><Shore k="nz" x={3360} name="New Zealand"/><Shore k="us" x={4800} name="United States"/></g>
  <Rc y={420} width={1920} height={660} fill={K.sea}/><Rc y={420} width={1920} height={40} fill="#6FB0A4"/><P d="M0,560 C400,540 700,580 1100,556 C1500,540 1700,570 1920,552 L1920,1080 L0,1080Z" f="#3F897F"/><P d="M0,740 C400,716 800,756 1200,730 C1500,716 1700,740 1920,726 L1920,1080 L0,1080Z" f={K.teal}/>
  {Array.from({length:46},(_,i)=>{const y=470+hash(i)*390,s=(y-380)/300;return <P key={i} d={`M${((hash(i+50)*2300-cam*.25*s+Math.sin(t*.8+i)*14)%2300+2300)%2300-180},${y} q${20*s},${-9*s} ${42*s},0 q${20*s},${8*s} ${40*s},0`} s={K.tealL} w={2+2.4*s} o={.75}/>})}
  {/* routes and boats */}
  <g opacity={1-g} transform={`translate(${-900*g} 0)`}><Route d={pd(uk)} k={b('f',.8,2.4)*(1-b('f',7.2,.6))}/></g>
  <g transform={`translate(${1920*(1-g)-1920*h} 0)`}><Route d={pd(au)} k={b('g',.6,2)}/><Route d={pd(nz)} k={b('g',1,2)}/></g>
  <g transform={`translate(${1920*(1-h)} 0)`}><Route d={pd(us1)} k={b('h',1,1.8)}/><Route d={pd(us2)} k={b('h',4,1.8)}/></g>
  {g>0&&h<1?<g transform={`translate(${1920*(1-g)-1920*h} 0)`}><Boat x={pn[0]} y={pn[1]} s={sc(n1)} t={t} ph={2} kind="permit" year="1949" o={n1>0?1:0}/><Boat x={pa[0]} y={pa[1]} s={sc(a1)} t={t} kind="permit" year="1949" o={a1>0?1:0}/></g>:null}
  {h>0?<g transform={`translate(${1920*(1-h)} 0)`}><Boat x={p1[0]} y={p1[1]} s={sc(u1)} t={t} kind="lic" o={u1>0?1:0}/><Boat x={p2[0]} y={p2[1]} s={sc(u2)} t={t} ph={2} kind="permit" year={null} o={u2>0?1:0}/></g>:null}
  {land>0?null:<Boat x={pu[0]} y={pu[1]} s={mix(.12,.86,go*go*.5+go*.5)} t={t} kind="both" o={go>0?1-g:0}/>}
  {/* Vietnam side: posts, bar, sand */}
  <P d="M330,1080 L330,700 M392,1080 L392,740" s={K.woodD} w={30}/><P d="M322,1080 L322,700" s={K.woodL} w={7}/>
  <Barrier x={360} y={880} len={1080} k={lift} s={1} shake={shake}/>
  <P d="M1470,1080 L1470,690" s={K.woodD} w={36}/><P d="M1460,1080 L1460,690" s={K.woodL} w={8}/><P d="M1440,700 L1500,700 L1500,684 L1440,684Z" f={K.red}/>
  <P d="M-40,900 C200,868 380,872 520,910 C760,966 1000,966 1240,930 C1500,890 1700,868 1960,880 L1960,1100 L-40,1100Z" f={K.sand}/><P d="M-40,900 C200,868 380,872 520,910 C760,966 1000,966 1240,930 C1500,890 1700,868 1960,880" s={K.cream} w={14}/>{Array.from({length:40},(_,i)=><Ci key={i} cx={hash(i)*1920} cy={985+hash(i+7)*90} r={4} fill={K.ochD} opacity={.5}/>)}
  {land>0&&g<1?<Boat x={mix(900,930,land)-1700*g} y={mix(636,820,land)} s={mix(.86,1.12,land)} t={t*(land>.9?.3:1)} kind="both"/>:null}
  <Palm x={110} y={960} s={1.25} t={t}/>
  <G x={1690} y={800} r={-2}><P d="M-90,-30 L-84,170 M90,-30 L94,170" s={K.woodD} w={22}/><Sheet w={360} h={130} f={K.wood} edge={K.woodD}><P d="M-170,-20 C-60,-34 60,-10 170,-24 M-170,34 C-40,24 60,44 170,30" s={K.woodD} w={4} o={.5}/><Tx x={0} y={22} s={66} w={800} a="middle" c={K.cream}>Vietnam</Tx></Sheet></G>
  <Strip x={960} y={960} w={1130} o={b('f',3.6,.4)*(1-g)}>UK government travel advice: 1968 permit plus UK licence</Strip>
  <G x={530} y={932} o={src}><Sheet w={680} h={112} sh={8}><Tx x={0} y={-9} s={33} w={600} a="middle">AA New Zealand and AANT (Australia):</Tx><Tx x={0} y={35} s={33} w={600} a="middle">not recognised in Vietnam</Tx></Sheet></G>
  <Strip x={960} y={960} w={1130} o={src2}>US State Department: neither one works in Vietnam</Strip>
  {/* the travel page that says the opposite */}
  {ph>0?<G x={1330} y={mix(1700,600,ph)} r={mix(14,5,ph)}><P d="M150,330 C230,240 250,120 236,40 L330,60 C420,300 430,500 420,900 L-60,900 C-70,640 0,470 150,330Z" f={K.skA}/><P d="M330,60 C420,300 430,500 420,900 L300,900 C330,560 330,260 290,50Z" f={K.skAd}/><Rc x={-236} y={-416} width={500} height={860} rx={44} fill={SH}/><Rc x={-256} y={-440} width={500} height={860} rx={44} fill={K.ink}/><Rc x={-232} y={-410} width={452} height={800} rx={22} fill={K.cream}/><Rc x={-232} y={-410} width={452} height={250} fill={K.tealL}/><g transform="translate(-60 -166) scale(.42)"><Palm x={0} y={0} t={t}/></g><Ci cx={130} cy={-330} r={34} fill={K.ochL}/><P d="M-232,-190 C-100,-220 60,-170 220,-200 L220,-160 L-232,-160Z" f={K.sand}/>
    <Tx x={-206} y={-94} s={44} w={800} c={K.teal}>Travel page</Tx><Tx x={-206} y={-20} s={44} w={600}>Australian, NZ</Tx><Tx x={-206} y={34} s={44} w={600}>permits: accepted</Tx><P d="M-206,96 L170,94 M-206,140 L190,138 M-206,184 L120,182 M-206,258 L180,256 M-206,302 L90,300" s={K.greyL} w={14}/>
    <P d="M-250,110 C-300,90 -320,140 -290,160 L-236,170 M-250,190 C-300,180 -310,230 -284,244 L-236,250 M-250,270 C-296,262 -300,306 -276,318 L-236,322" s={K.skA} w={42}/>
    <Draw d="M-216,-32 C-120,-40 20,-30 112,-39 M-216,22 C-120,13 40,24 178,14" k={b('g',11,.6)} w={9}/><Tx x={120} y={-196} s={190} w={800} c={K.red} o={b('g',11.3,.3)} r={12}>?</Tx></G>:null}
 </>};

// ---------- i, j: one road, two gates, two stones ----------
const Street2=({t,b,H})=>{
 // moped position along the road
 const mp=560+1150*H.lin('i',0,5.6)+ 640*b('i',11.9,1.7)+ 700*b('i',13.6,1.6)*0;
 const seg=(id,o,d,v)=>v*b(id,o,d);
 const rk=H.lin('i',-.3,7.6),roll=rk*rk*(3-2*rk);
 const mx=700+1250*roll+seg('i',12.1,2.6,1500)+seg('i',15.9,2.2,2110);
 const cam0=1430*roll+seg('i',11.9,2.6,1580);
 const g1=b('i',11.5,.8)*(1-b('i',14.1,.8)),g2=b('i',15.3,.7)*(1-b('i',16.7,.6));
 const fast=b('i',15.6,2.1),p1=b('j',3.0,1.4),p2=b('j',6.2,1.2),p3=b('j',10.1,1.5),p4=b('j',13.5,1.5);
 const cam=cam0+p1*1440+p2*760+p3*1940+p4*1850;
 const flip=b('j',1.6,.6),fx=mix(1900,3500,fast),shake=b('j',-.2,.9);
 const sx=x=>x-cam;const vis=(x,m=1300)=>x>cam-m&&x<cam+1920+m;
 const nk=H.lin('j',15.2,6.4),near=1+.1*nk*nk*(3-2*nk);
 return <g transform={`translate(1255 470) scale(${near}) translate(-1255 -470)`}><Bay cam={cam*.6}/><g transform={`translate(${-cam} 0)`}>
  {[-300,60,1420,1760,3000,3380,4800,5150,6900,7250].map((x,i)=>vis(x)?<House key={x} x={x} y={816} w={340} h={[620,520,600,500,560,640,520,600,540,620][i]} c={[K.och,K.tealL,'#E9CFA0',K.och,K.tealL,'#E9CFA0',K.och,'#E9CFA0',K.tealL,K.och][i]} d={[K.ochD,'#5E9585','#CDA96A',K.ochD,'#5E9585','#CDA96A',K.ochD,'#CDA96A','#5E9585',K.ochD][i]} roof={i%3===1}/>:null)}
  <Road x0={-600} x1={11200} y={842}/>
  {[[-60,900],[900,2100],[2100,3300],[4500,5700],[5700,6900]].map(([a,z])=>vis(a,2400)?<g key={a}><Wires x1={a} x2={z} y={96}/><Pole x={a} y={822}/><Pole x={z} y={822}/></g>:null)}
  {[[560,.95],[2780,.9],[4560,1],[6330,.95],[7650,1]].map(([x,s],i)=>vis(x)?<Palm key={x} x={x} y={826} s={s} t={t} seed={i} lean={i%2?-1:1}/>:null)}
  {/* red street banners */}
  <Banner x={1000} y={170} w={800} t={t} o={1}><Tx x={0} y={88} s={72} w={800} a="middle" c={K.cream}>No licence at all?</Tx></Banner>
  <Banner x={1950} y={mix(-260,150,b('i',5.2,.7))} w={800} t={t+1}><Tx x={0} y={88} s={72} w={800} a="middle" c={K.ochL}>Only a true moped</Tx></Banner>
  {/* gate 1: engine */}
  <G x={2540} y={816} o={1}><P d="M330,0 L330,-560" s={K.greyD} w={16}/><g transform={`translate(330 -480) scale(${mix(.0,1,b('i',8.4,.6))})`}><Sheet w={620} h={270} edge={K.sand}><P d="M-296,-120 L296,-122 L296,120 L-296,122Z" s={K.teal} w={8}/><Tx x={0} y={-22} s={60} w={800} a="middle">50 cc or less</Tx><Tx x={0} y={58} s={50} w={700} a="middle" c={K.teal} o={b('i',10.1,.4)}>electric: 4 kW or less</Tx></Sheet></g></G>
  {/* gate 2: design speed */}
  <G x={4080} y={816}><P d="M330,0 L330,-560" s={K.greyD} w={16}/><g transform={`translate(330 -500) scale(${mix(0,1,b('i',14.2,.6))})`}><Sheet w={560} h={300} edge={K.sand}><P d="M-266,-136 L266,-138 L266,136 L-266,138Z" s={K.teal} w={8}/><Tx x={0} y={-70} s={48} w={700} a="middle">built for at most</Tx><Tx x={0} y={52} s={110} w={800} a="middle">50 km/h</Tx></Sheet></g></G>
  {/* riders */}
  {vis(mx)?<Moped x={mx} y={892} s={1.06} a={mx}><Sit hip={[-130,-240]} hand={[62,-300]} knee={[14,-196]} foot={[-6,-80]} top={K.cream}/></Moped>:null}
  <Barrier x={2360} y={920} k={g1} len={400}/><Barrier x={3900} y={920} k={g2} len={400} shake={shake>0&&shake<1?Math.sin(shake*20)*3*(1-shake):0}/>
  {fast>0&&vis(fx)?<g><Scooter x={fx} y={896} s={1.04} a={fx}><Sit top={K.tealL} topD={K.teal} skin={K.skB} sd={K.skBd} hc={K.cream} hd={K.sand} hl="#fff"/></Scooter>
   <G x={fx-60} y={180} o={b('j',.1,.4)}><P d="M-190,70 C-206,200 -196,330 -160,440" s={K.ink} w={5}/><g transform={`scale(${Math.max(.05,Math.abs(1-2*flip))} 1)`}><Sheet w={500} h={150} f={flip>.5?K.red:K.teal} edge={flip>.5?K.redD:K.tealD}><Tx x={0} y={24} s={70} w={800} a="middle" c={K.cream}>{flip>.5?'Motorcycle':'Moped'}</Tx></Sheet></g></G>
   {fast<1?[0,1,2].map(i=><P key={i} d={`M${fx-480-i*50},${640+i*70} l-160,0`} s={K.cream} w={9} o={1-fast}/>):null}</g>:null}
  {/* stone 16, then health, skill, rules */}
  {vis(5000,2400)?<g><Stone x={5010} y={866} s={1.3} n="16+" sub="moped"/>
   <G x={5960} y={826} s={mix(.6,1,b('j',6.4,.5))} o={b('j',6.4,.3)}><P d="M-60,0 L-60,-420 M60,0 L60,-420" s={K.greyD} w={12}/><Sheet w={230} h={330} y={-420} edge={K.sand}><Tx x={0} y={-60} s={110} w={800} a="middle">E</Tx><Tx x={0} y={10} s={60} w={800} a="middle">F P</Tx><Tx x={0} y={66} s={42} w={800} a="middle">T O Z</Tx><Tx x={0} y={112} s={28} w={800} a="middle">L P E D</Tx></Sheet></G>
   {[0,1,2].map(i=><G key={i} x={6210+i*130} y={930-i*38} s={b('j',7.5+i*.18,.4)}><P d="M-60,4 L120,4 L90,18 L-60,16Z" f={SH}/><P d="M-54,0 L54,0 L54,-14 L18,-14 L8,-130 L-8,-130 L-18,-14 L-54,-14Z" f={K.red}/><P d="M-14,-58 L14,-58 L12,-86 L-12,-86Z" f={K.cream}/></G>)}
   <Draw d="M6090,960 C6190,1000 6230,890 6330,900 C6400,910 6400,830 6540,850" k={b('j',7.8,1.1)} s={K.cream} w={9}/>
   <G x={6640} y={826} o={b('j',9,.3)} s={mix(.6,1,b('j',9,.5))}><P d="M0,0 L0,-440" s={K.greyD} w={14}/><Ci cx={0} cy={-480} r={84} fill={K.red}/><Ci cx={0} cy={-480} r={62} fill={K.cream}/><P d="M-6,-436 L-6,-506 L40,-506 M22,-526 L44,-506 L22,-486" s={K.ink} w={13}/><P d="M-58,-540 L58,-420" s={K.red} w={14}/><P d="M-74,-350 L74,-350 L0,-224Z" f={K.red}/><P d="M-46,-334 L46,-334 L0,-256Z" f={K.cream}/></G></g>:null}
  {vis(7700,2400)?<g><Stone x={7720} y={866} s={1.3} n="18+" sub="motorcycle"/><Scooter x={8260} y={880} s={1.12}/></g>:null}
  {/* notice board */}
  {vis(9300,2600)?<g><Rc x={8780} y={150} width={2100} height={664} fill={K.tealL}/><Rc x={8780} y={130} width={2100} height={34} fill={K.cream}/><Rc x={8780} y={164} width={2100} height={16} fill="#5E9585"/>
   <P d="M9870,220 L10640,220 L10640,720 L9870,720Z" f={SH} transform="translate(16 18)"/><Rc x={9870} y={214} width={770} height={510} fill={K.woodD}/><Rc x={9892} y={236} width={726} height={466} fill={K.woodL}/>
   <g transform={`translate(10255 ${mix(-300,470,b('j',14.7,.7))}) rotate(-1.5)`}><Sheet w={650} h={410} edge={K.sand}><Tx x={-290} y={-136} s={44} w={800} c={K.teal}>US State Department</Tx><P d="M-290,-112 L290,-114" s={K.teal} w={5}/><Tx x={-290} y={-40} s={46} w={600}>Renting even a moped</Tx><Tx x={-290} y={18} s={46} w={600}>without a Vietnamese</Tx><Tx x={-290} y={76} s={46} w={600}>licence is</Tx><Tx x={-72} y={76} s={46} w={800} c={K.red}>illegal</Tx><Tx x={-290} y={156} s={33} w={600} o={.75}>Advice for US citizens</Tx><Ci cx={0} cy={-184} r={13} fill={K.red}/></Sheet><Draw d="M-76,96 C-20,88 40,100 84,90" k={b('j',20.3,.6)} w={10}/></g>
   <Moped x={9420} y={878} s={1.14} c={K.red} d={K.redD} l={K.redL}/><Win x={9130} y={250} w={110} h={150}/><P d="M8900,300 l30,120 M8930,296 l20,80 M9700,560 l24,90" s="#5E9585" w={5}/></g>:null}
 </g></g>};
// ---------- k: cafe on the pavement, then two helmets ----------
const Beer=({x,y,s=1,r=0})=><G x={x} y={y} s={s} r={r}><P d="M-60,8 C40,-8 200,0 260,14 C180,30 -20,28 -64,20Z" f={SH}/><P d="M-78,-270 L78,-270 L62,6 L-62,6Z" f={K.cream} o={.75}/><P d="M-73,-206 L73,-206 L60,-6 L-60,-6Z" f={K.och}/><P d="M36,-206 L73,-206 L60,-6 L30,-6Z" f={K.ochD}/><P d="M-78,-270 C-90,-300 -50,-320 -26,-304 C-8,-326 34,-322 44,-302 C78,-310 92,-284 78,-262 L74,-200 C50,-184 34,-206 10,-196 C-16,-186 -40,-206 -73,-196Z" f="#FFFDF5"/><Rc x={-40} y={-170} width={52} height={50} rx={6} fill={K.ochL} transform="rotate(12 -14 -145)"/><Rc x={-10} y={-104} width={46} height={46} rx={6} fill={K.ochL} transform="rotate(-10 12 -80)"/><P d="M-52,-180 L-46,-40" s={K.cream} w={8} o={.8}/></G>;
const Stool=({x,y,c,d,s=1})=><G x={x} y={y} s={s}><P d="M-90,4 C0,-8 150,-4 210,8 C140,22 -40,22 -94,14Z" f={SH}/><P d="M-70,-150 L70,-150 L96,4 L64,4 L48,-60 L-48,-60 L-64,4 L-96,4Z" f={c}/><P d="M40,-150 L70,-150 L96,4 L64,4 L48,-60Z" f={d}/><Rc x={-84} y={-172} width={168} height={28} rx={10} fill={c}/><Rc x={-84} y={-154} width={168} height={10} fill={d}/><P d="M-34,-108 L34,-108" s={d} w={12}/></G>;
const Cafe=({t,b})=>{const push=b('k',2.3,1.6),pan=b('k',9.6,1.3),n=2*b('k',5.3,.6)+8*b('k',8,1.5),cam=2300*pan,h1=b('k',10.4,.8),h2=b('k',10.7,.8),st=b('k',11.5,.4),st2=b('k',11.8,.4),nd=b('k',2.2,.8);
 return <><Bay cam={cam*.5}/><g transform={`translate(${-cam} 0)`}>
  <Road x0={-600} x1={7000} y={842}/><Palm x={2160} y={826} s={1} t={t}/><Palm x={3820} y={826} s={1.05} t={t} seed={3} lean={-1}/>
  <House x={-300} y={816} w={760} h={900} c={K.tealL} d="#5E9585" win={0} door={false}/><Win x={20} y={150} w={120} h={180}/>
  <P d="M-60,40 L1900,40 L1800,170 L-60,170Z" f={K.red}/>{Array.from({length:9},(_,i)=><P key={i} d={`M${40+i*210},40 L${145+i*210},40 L${135+i*203},170 L${35+i*203},170Z`} f={K.cream}/>)}<P d="M-60,170 L1800,170 L1800,192 L-60,192Z" f={K.redD}/>
  <Stool x={250} y={880} c={K.red} d={K.redD}/><Stool x={1730} y={880} c={K.teal} d={K.tealD}/>
  {/* the low table, close */}
  <P d="M230,800 L1610,800 L1700,940 L140,940Z" f={K.greyL}/><P d="M140,940 L1700,940 L1700,980 L140,980Z" f={K.grey}/><P d="M260,980 L300,980 L280,1120 L220,1120Z M1560,980 L1600,980 L1640,1120 L1580,1120Z" f={K.greyD}/>
  <Beer x={mix(1010,1480,push)} y={890} s={1.12}/>
  {push>0&&push<1||b('k',3.9,.6)<1?<G x={mix(1010,1480,push)-92+(push<=0?-900*(1-b('k',1.2,1)):0)-1300*b('k',3.9,.6)} y={720}><P d="M-2600,-80 L-330,-60 C-250,-70 -150,-90 -80,-96 C-40,-98 -6,-70 0,-30 C4,20 2,60 -16,72 C-60,86 -160,80 -230,64 L-330,60 L-2600,90Z" f={K.skA}/><P d="M-2600,90 L-330,60 L-230,64 C-160,80 -60,86 -16,72 C-6,66 -2,50 0,30 C-60,50 -200,30 -330,24 L-2600,40Z" f={K.skAd}/><P d="M-40,-60 C-24,-50 -16,-34 -14,-14 M-60,-30 L-10,-20 M-60,6 L-6,14 M-60,40 L-10,44" s={K.skAd} w={6}/><P d="M-2600,-120 L-360,-90 C-334,-88 -330,-70 -330,-50 L-334,70 C-336,90 -350,100 -370,100 L-2600,130Z" f={K.och}/><P d="M-2600,130 L-370,100 C-350,100 -336,90 -334,70 L-333,30 L-2600,60Z" f={K.ochD}/></G>:null}
  <g transform="translate(620 862) scale(1 .78)"><Key s={.86} r={-84} tr={34} kr={-6} w={190} h={120} sh/></g>
  {/* breath tester with a plain dial */}
  <G x={430} y={mix(1500,700,nd)} r={-5}><P d="M-128,-214 L136,-206 L150,232 L-112,236Z" f={SH} transform="translate(14 16)"/><P d="M-40,-300 L36,-300 L40,-210 L-44,-210Z" f={K.cream}/><P d="M-130,-218 C-130,-236 130,-236 130,-218 L138,214 C138,236 -138,236 -138,214Z" f={K.ink2}/><P d="M92,-228 C120,-228 130,-226 130,-218 L138,214 C138,232 110,232 84,232Z" f={K.ink}/><Ci cx={-8} cy={-70} r={104} fill={K.cream}/><path d="M-84,-26 A88,88 0 1 1 68,-26" fill="none" stroke={K.sand} strokeWidth={16}/><path d="M-84,-26 A88,88 0 0 1 -92,-92" fill="none" stroke={K.teal} strokeWidth={16}/><g transform={`rotate(${-120+(1-b('k',3,1))*40*Math.sin(t*9)} -8 -70)`}><P d="M-8,-70 L-8,-144" s={K.red} w={9}/></g><Ci cx={-8} cy={-70} r={12} fill={K.ink}/><Tx x={-6} y={138} s={112} w={800} a="middle" c={K.cream}>0</Tx><Tx x={-6} y={194} s={44} w={700} a="middle" c={K.ochL}>limit</Tx></G>
  <G x={1040} y={895} o={n>0?1:0}><Notes x={0} y={0} n={n} u={24} w={300}/></G>
  <G x={1060} y={mix(740,500,n/10)} o={b('k',5.5,.3)} r={-2}><Sheet w={500} h={180} edge={K.sand}><Tx x={0} y={-24} s={46} w={600} a="middle">Alcohol fine</Tx><Tx x={0} y={50} s={62} w={800} a="middle" c={K.red}>{n<2.5?'from 2 million đ':'2–10 million đ'}</Tx></Sheet></G>
  {/* rider and passenger */}
  <Scooter x={3170} y={900} s={1.32} a={0}><Sit hip={[-214,-276]} hand={[-54,-318]} knee={[-86,-232]} foot={[-60,-112]} top={K.och} topD={K.ochD} skin={K.skB} sd={K.skBd} bare={h2<.93} strap={st2} hc={K.tealL} hd={K.teal} hl={K.cream}/><Sit shorts leg={K.teal} bare={h1<.93} strap={st}/>
   {h1<1?<Helmet x={-42} y={mix(-1100,-513,h1)} s={.755}/>:null}{h2<1?<Helmet x={-164} y={mix(-1200,-527,h2)} s={.755} c={K.tealL} d={K.teal} l={K.cream}/>:null}</Scooter>
  <Draw d={ring(3142,284,52,38)} k={b('k',11.8,.5)} w={9}/><Draw d={ring(2981,266,52,38)} k={b('k',12.1,.5)} w={9}/>
  <G x={3700} y={310} o={b('k',11.6,.4)} r={2}><Sheet w={400} h={180} edge={K.sand}><Tx x={0} y={-16} s={52} w={800} a="middle">Both helmets</Tx><Tx x={0} y={48} s={52} w={800} a="middle" c={K.red}>fastened</Tx></Sheet></G>
 </g></>};

// ---------- l: the road from above ----------
// the signature, and the point on it where the pen is
const SG=[[[180,214],[210,170],[230,240],[260,196]],[[260,196],[290,160],[300,240],[340,196]]],SIGN=SG.map(([a,b,c,d],i)=>(i?'':`M${a} `)+`C${b} ${c} ${d}`).join(' ');
const SP=SG.flatMap(q=>Array.from({length:40},(_,i)=>{const k=i/39,u=1-k;return [0,1].map(j=>u*u*u*q[0][j]+3*u*u*k*q[1][j]+3*u*k*k*q[2][j]+k*k*k*q[3][j])}));
const SL=SP.reduce((a,p,i)=>[...a,i?a[i-1]+Math.hypot(p[0]-SP[i-1][0],p[1]-SP[i-1][1]):0],[]),signAt=k=>SP[Math.max(0,SL.findIndex(l=>l>=k*SL[SL.length-1]-.01))];
const Crash=({t,b})=>{const slide=b('l',-.4,1.4),bill=b('l',4.9,.7),ins=b('l',2.8,.7),q=b('l',5.2,.5),let_=b('l',8.0,.8),w1=b('l',8.8,.9),r1=b('l',9.7,.25),w2=b('l',9.95,.85),r2=b('l',10.8,.25),w3=b('l',11.05,1),hop=b('l',12.05,.3),sg=b('l',12.35,.6),z=1.1-.06*slide;
 const pen=w3>0?[mix(-330,250,w3),98]:w2>0?[mix(-330,300,w2),22]:[mix(-330,330,w1),-54];const hold=let_*(1-b('l',12.4,.7)*0);
 return <><Rc width={1920} height={1080} fill={K.road}/><g transform={`translate(960 540) scale(${z}) rotate(${-3+2*slide}) translate(-960 -540)`}>
  <Rc x={-200} y={-200} width={2400} height={300} fill={K.sand}/><Rc x={-200} y={92} width={2400} height={22} fill={K.cream}/>{Array.from({length:18},(_,i)=><Rc key={i} x={-200+i*140} y={92} width={70} height={22} fill={K.red}/>)}<Rc x={-200} y={114} width={2400} height={16} fill={K.roadD}/>
  {Array.from({length:70},(_,i)=><P key={i} d={`M${hash(i)*2100-100},${160+hash(i+30)*980} l${8+hash(i+2)*20},-3`} s={K.roadD} w={4}/>)}{[0,1,2,3,4,5].map(i=><P key={i} d={`M${-120+i*400},600 l230,0 l0,26 l-230,0Z`} f={K.paper} o={.85}/>)}
  <P d="M-200,860 C200,840 380,800 640,640" s={K.ink} w={17} o={.45*slide}/><P d="M-200,900 C220,880 420,830 668,664" s={K.ink} w={9} o={.35*slide}/>
  {[0,1,2,3,4,5].map(i=><P key={i} d="M0,0 L18,-8 L26,8 L8,16Z" f={i%2?K.och:K.tealL} transform={`translate(${980+hash(i)*340} ${640+hash(i+5)*160}) rotate(${i*50})`}/>)}
  <g transform={`translate(${mix(-500,640,slide)} ${mix(900,700,slide)}) rotate(${mix(-70,-17,slide)})`}><P d="M-300,40 L330,34 C350,-60 300,-260 220,-320 L-300,-210Z" f={SH} transform="translate(26 26)"/><Scooter sh={0} s={1.18} a={t<174?t*90:0}/></g>
  <Helmet x={mix(300,1130,slide)} y={mix(1000,300,slide)} s={1.25} r={mix(-300,38,slide)}/>
  <g transform="translate(-60 -40)"><LeafShadow t={t} r={40} s={1}/></g></g>
  {/* the bill and the insurer's letter */}
  <G x={mix(1330,1250,bill)} y={mix(-420,430,bill)-1100*let_} r={mix(8,-5,bill)}><Sheet w={470} h={560} edge={K.sand}><P d="M-235,-278 L234,-282 L234,-190 L-235,-188Z" f={K.red}/><Tx x={0} y={-216} s={52} w={800} a="middle" c={K.cream}>Hospital bill</Tx>{[0,1,2,3].map(i=><P key={i} d={`M-190,${-120+i*64} L${20+hash(i)*60},${-122+i*64} M130,${-120+i*64} L190,${-121+i*64}`} s={K.greyD} w={11} o={.75}/>)}<P d="M-190,140 L190,137" s={K.ink} w={5}/><P d="M-190,196 L-60,195 M60,196 L190,195" s={K.ink} w={20}/></Sheet></G>
  <G x={mix(2500,1530,ins)} y={mix(1300,640,ins)-1300*let_} r={mix(-20,6,ins)}><Sheet w={500} h={560} edge={K.sand}><P d="M-205,-232 C-205,-250 -150,-256 -150,-256 C-150,-256 -95,-250 -95,-232 C-95,-180 -120,-160 -150,-146 C-180,-160 -205,-180 -205,-232Z" f={K.teal}/><Tx x={-66} y={-206} s={46} w={800}>Travel</Tx><Tx x={-66} y={-156} s={46} w={800}>insurance</Tx><P d="M-200,-90 L200,-93 M-200,-46 L150,-48" s={K.greyD} w={11} o={.75}/><Tx x={-200} y={40} s={50} w={800} o={b('l',3.6,.4)}>No licence?</Tx><Tx x={-200} y={102} s={50} w={800} c={K.red} o={b('l',4,.4)}>May not pay</Tx><P d="M-200,170 L160,168 M-200,214 L60,212" s={K.greyD} w={11} o={.75}/></Sheet></G>
  {b('l',2,.4)>0&&let_<1?<Strip x={420} y={mix(966,1200,let_)} w={600} o={b('l',2,.4)}>Source: US State Department</Strip>:null}
  {/* writing to the insurer */}
  {let_>0?<G x={1080} y={mix(1700,560,let_)} r={-2}><Sheet w={940} h={600} edge={K.sand}><Tx x={-410} y={-208} s={48} w={800} c={K.teal}>To my insurer</Tx>{[-40,36,112,188].map(y=><P key={y} d={`M-410,${y} L410,${y-3}`} s={K.greyL} w={3}/>)}<P d="M-410,-116 L410,-119" s={K.greyL} w={3}/>
   {[[-54,w1,'Am I covered on a motorbike'],[22,w2,'in Vietnam? I hold exactly'],[98,w3,'this licence and permit:']].map(([y,k,s],i)=><g key={i}><clipPath id={'w'+i}><rect x={-420} y={y-60} width={Math.max(0,860*k)} height={90}/></clipPath><g clipPath={`url(#w${i})`}><Tx x={-410} y={y} s={54} w={500}>{s}</Tx></g></g>)}
   <Draw d={SIGN} k={sg} s={K.ink} w={6}/><g transform="translate(-240 206) rotate(-4) scale(.62)" opacity={b('l',10.9,.4)}><Licence/></g></Sheet>
   <g transform={`translate(${hop>0?mix(446,signAt(sg)[0],hop):(w3>0?mix(-410,440,w3):w2>0?mix(mix(-410,440,w2),-410,r2):mix(mix(-410,440,w1),-410,r1))+6} ${hop>0?mix(94,signAt(sg)[1],hop):-58+76*r1+76*r2+Math.sin(t*26)*5*(w1>0&&w3<1?1:0)})`}><g transform="rotate(48)"><P d="M0,0 L40,-15 L420,-15 L420,15 L40,15Z" f={K.tealD}/><P d="M0,0 L40,-15 L40,15Z" f={K.sand}/><P d="M0,0 L16,-6 L16,6Z" f={K.ink}/></g><g transform="translate(66 74) rotate(24) scale(-.9 .9)"><Pinch skin={K.skA} sd={K.skAd} sleeve={K.tealL} sleeveD="#5E9585"/></g></g></G>:null}
 </>};

// ---------- m, n: the counter from above; papers laid beside the key ----------
const Num=({x,y,n,k})=><G x={x} y={y} o={k} s={mix(1.5,1,k)}><Ci cx={6} cy={8} r={43} fill={SH}/><Ci r={42} fill={K.red}/><Tx x={-1} y={19} s={54} w={800} a="middle" c={K.cream}>{n}</Tx></G>;
const Table=({t,b})=>{const p1=b('m',1.9,.8),p2=b('m',5.9,.8),p3=b('m',10.9,.8),p4=b('m',15.5,.8),ask=b('m',21.6,.8),end=b('n',-.3,1.6),z=mix(1.16,1.0,b('m',1.4,1.4))-.05*end+.012*Math.sin(t*.35);
 return <><Wood c={K.woodL} d={K.wood} l="#CF9A66"/><g transform={`translate(960 540) scale(${z}) translate(-960 ${-540-36*end})`}>
  {/* woven mat */}<P d="M110,90 L1800,70 L1820,1010 L100,1024Z" f={SH} transform="translate(14 16)"/><P d="M110,90 L1800,70 L1820,1010 L100,1024Z" f={K.teal}/><P d="M140,118 L1772,99 L1790,982 L131,995Z" s={K.tealL} w={5}/>{Array.from({length:22},(_,i)=><P key={i} d={`M${160+i*76},${124-i*.8} L${156+i*76},${988-i*.5}`} s={K.tealD} w={3} o={.45}/>)}
  {/* key */}
  <Key x={mix(960,905,p1)} y={mix(330,200,p1)} s={1.1} r={mix(0,8,p1)} tr={-24} kr={24} w={290} h={170} sh><TagT l={['Before','you ride']} s={54} y={92} lh={58}/></Key>
  {/* 1 permit + 2 licence */}
  <G x={mix(-500,390,p1)} y={mix(300,440,p1)} r={mix(-24,-4,p1)}><g transform="scale(1.08)"><Permit/></g><Draw d={ring(8,172,146,58)} k={b('m',4.1,.6)} w={10}/></G>
  <G x={mix(-400,685,b('m',5,.6))} y={292} r={5} o={1-0}><Sheet w={210} h={170} edge={K.sand} sh={10}><g transform="translate(0 6)"><Vehicle k={0} s={1.0}/></g></Sheet><Draw d={tick(82,-70,26)} k={b('m',5.6,.4)} w={12}/></G>
  <G x={mix(-500,480,p2)} y={mix(1200,806,p2)} r={mix(20,3,p2)}><g transform="scale(.98)"><Licence/></g></G>
  {/* 2, continued: the bike's own papers, two sheets */}
  <G x={940} y={mix(1500,718,b('m',8.3,.8))} r={mix(-16,2,b('m',8.3,.8))}><g transform="rotate(-5)"><Sheet w={380} h={132} f={K.paper} edge={K.sand} sh={10}/></g><Sheet w={390} h={136} edge={K.sand} sh={10}><Tx x={0} y={-10} s={46} w={800} a="middle">Registration</Tx><Tx x={0} y={42} s={46} w={800} a="middle">+ insurance</Tx></Sheet></G>
  {/* 3 the 1949 type is pushed away, crossed */}
  <G x={mix(2400,1400,p3)} y={mix(100,326,p3)} r={mix(24,6,p3)}><g transform="scale(.8)"><Permit year="1949" c={K.greyL} d={K.grey} note={false} ys={136}/></g></G>
  <G x={mix(2500,1666,p3)} y={mix(100,296,p3)} r={-5}><Sheet w={210} h={170} edge={K.sand} sh={10}><g transform="translate(0 6)"><Vehicle k={0}/></g></Sheet><Draw d="M-84,-62 L84,66 M84,-66 L-80,66" k={b('m',14,.8)} w={14}/></G>
  {/* 4 papers of the moped */}
  <G x={mix(2500,1486,p4)} y={mix(1300,772,p4)} r={mix(-18,-2,p4)}><Sheet w={640} h={390} edge={K.sand}><P d="M-320,-193 L319,-197 L319,-124 L-320,-121Z" f={K.och}/><Tx x={-244} y={-140} s={46} w={800}>Moped papers</Tx><g transform="translate(212 -40) scale(.26)"><Moped sh={0} x={0} y={170}/></g><Tx x={-290} y={-46} s={44} w={600}>Engine or power</Tx><Tx x={-290} y={14} s={50} w={800}>≤ 50 cc or 4 kW</Tx><Tx x={-290} y={94} s={44} w={600}>Design speed</Tx><Tx x={-290} y={154} s={50} w={800}>≤ 50 km/h</Tx></Sheet><Draw d="M-292,30 C-160,22 -20,34 100,24" k={b('m',18.1,.6)} w={9}/><Draw d="M-292,170 C-220,162 -120,174 -50,164" k={b('m',19.6,.6)} w={9}/></G>
  <Num x={170} y={150} n="1" k={b('m',2.3,.4)}/><Num x={226} y={672} n="2" k={b('m',6.4,.4)}/><Num x={1226} y={134} n="3" k={b('m',11.4,.4)}/><Num x={1176} y={590} n="4" k={b('m',16,.4)}/>
  {/* note: who to ask */}
  <G x={938} y={mix(1500,903,ask)} r={mix(12,-3,ask)}><Sheet w={430} h={184} f={K.ochL} edge={K.och}><Tx x={0} y={-38} s={44} w={800} a="middle">Not sure? Ask the</Tx><Tx x={0} y={14} s={44} w={800} a="middle">provincial traffic</Tx><Tx x={0} y={66} s={44} w={800} a="middle">police first</Tx></Sheet></G>
 </g><LeafShadow t={t} x={-60} y={-60} s={1.25} r={40}/>
 <Strip x={960} y={mix(1200,984,b('n',.2,.7))} w={1230}>Checked December 29, 2026. General information, not legal advice.</Strip><Draw d="M1660,900 C1690,930 1694,960 1690,1012 M1664,986 L1690,1014 L1720,988" k={b('n',6.7,.7)} w={13}/></>};

// ================= the film: sheets of illustration laid over each other =================
const ART={position:'absolute',inset:0,width:'100%',height:'100%',fontFamily:'Inter',display:'block'};
const grain=(f,o,c,s)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${s}' height='${s}'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${f}' numOctaves='3' seed='4' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${c} 0 0 0 0 ${c} 0 0 0 0 ${c} 0 0 0 ${o} ${-o*.42}'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`)}")`;
const Grain=()=><><AbsoluteFill style={{backgroundImage:grain('.55',.9,.13,600),opacity:.3}}/><AbsoluteFill style={{backgroundImage:grain('.012 .02',1.5,.35,1200),opacity:.13}}/><AbsoluteFill style={{backgroundImage:grain('.7',1.1,1,512),opacity:.24}}/></>;
const Cut=({children,w=1920,h=1080})=><svg viewBox={`0 0 ${w} ${h}`} style={ART}><g transform={`translate(${-w*.004} ${-h*.004}) scale(1.008)`}>{children}</g></svg>;
const edge=Array.from({length:28},(_,i)=>[hash(i*2+1)*1.1,i/27*100]);
const WORLDS=[['a',Shop],['b',Desk,'r'],['c',Street1,'b'],['e',Counter,'r'],['f',Sea,'b'],['i',Street2,'r'],['k',Cafe,'r'],['l',Crash,'b'],['m',Table,'r']];
export const Video=({timing})=>{
 const f=useCurrentFrame(),{fps}=useVideoConfig(),t=f/fps,c=timing.c;
 const at=(id,o=0)=>c[id][0]+o;
 const e=Easing.bezier(.3,.05,.15,1);
 const b=(id,o,d=.6)=>interpolate(t,[at(id,o),at(id,o)+d],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:e});
 const H={lin:(id,o,d)=>cl((t-at(id,o))/d)};
 const D=.62,idx=WORLDS.map(w=>w[0]==='a'?-1:at(w[0])-.5);let i=0;idx.forEach((s,k)=>{if(t>=s)i=k});
 const k=i?cl((t-idx[i])/D):1,ke=e(k),[id,W,dir]=WORLDS[i];const T={t,b,at,H};
 const Prev=k<1?WORLDS[i-1][1]:null;
 const off=1-ke;
 const poly=dir==='b'?`polygon(${edge.map(([a,p])=>`${p}% ${a*1.6}%`).join(',')},100% 100%,0% 100%)`:`polygon(${edge.map(([a,p])=>`${a}% ${p}%`).join(',')},100% 100%,100% 0%)`;
 return <AbsoluteFill style={{background:K.paper,overflow:'hidden'}}>
  {Prev?<AbsoluteFill style={{transform:dir==='b'?`translateY(${-ke*8}%)`:`translateX(${-ke*8}%)`}}><Cut><Prev {...T}/></Cut></AbsoluteFill>:null}
  <AbsoluteFill style={Prev?{transform:(dir==='b'?`translateY(${off*104}%)`:`translateX(${off*104}%)`)+` rotate(${off*(dir==='b'?-3:3)}deg)`,filter:'drop-shadow(-14px -8px 0 rgba(30,44,43,.3))'}:null}>
   <AbsoluteFill style={Prev?{clipPath:poly,background:K.cream}:null}><Cut><W {...T}/></Cut></AbsoluteFill></AbsoluteFill>
  <Grain/>
 </AbsoluteFill>};
export const Thumb=()=><AbsoluteFill style={{background:K.och,overflow:'hidden'}}><Cut w={1280} h={720}>
 <Rc width={1280} height={720} fill={K.paper}/><Ci cx={1060} cy={150} r={110} fill={K.ochL}/><Hills x={-300} y={500} c={K.tealL}/><Rc y={496} width={1280} height={60} fill={K.sea}/><Rc y={556} width={1280} height={200} fill={K.road}/><Rc y={550} width={1280} height={18} fill={K.cream}/>
 <Scooter x={900} y={680} s={1.1}/>
 <Pinch x={330} y={170} s={1.05} r={4}><Key s={1.22} x={-6} y={-12} r={-3} tr={-17} kr={30} w={350} h={220} tag={K.cream} tagD={K.sand}><TagT l={['Legal to','ride?']} s={76} y={118} lh={84} c={K.red}/></Key></Pinch></Cut><Grain/></AbsoluteFill>;
