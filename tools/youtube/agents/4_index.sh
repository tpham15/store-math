#!/bin/bash
# Points Remotion at one project. Video.jsx must export Video({timing}) and Thumb.
S=$(basename $1); mkdir -p src; cat > src/index.jsx <<X
import React from 'react';
import {registerRoot,Composition,Still,Audio,staticFile} from 'remotion';
import {Video,Thumb} from '../projects/$S/Video.jsx';
import T from '../projects/$S/3-timing.json';
const V=()=><><Video timing={T}/><Audio src={staticFile('$S.wav')}/></>;
registerRoot(()=><><Composition id="video" component={V} width={1920} height={1080} fps={30} durationInFrames={Math.round(T.dur*30)}/><Still id="thumb" component={Thumb} width={1280} height={720}/></>);
X
npx remotion bundle src/index.jsx --out-dir build --log=error >/dev/null
