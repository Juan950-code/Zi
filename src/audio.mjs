import { settings } from './config.mjs';
export function createAudio(getContext,getVolume,getClock,getPlayer){
function tone(hz=440,len=.12,shape='triangle',ambient=false){
 const audioCtx=getContext(),z=getVolume();
 if(!audioCtx||!z.vol)return;
 const a=audioCtx,osc=a.createOscillator(),g=a.createGain();
 osc.type=shape;osc.frequency.value=hz;osc.frequency.exponentialRampToValueAtTime(hz*.65,a.currentTime+len);
 g.gain.value=.09*z.vol/100*(ambient?(z.ambient??settings.hearing.ambient):(z.effects??settings.hearing.effects))/100;g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+len);
 osc.connect(g).connect(a.destination);osc.start();osc.stop(a.currentTime+len)
}
function soundscape(){
 const audioCtx=getContext(),z=getVolume();
 const a=audioCtx,buf=a.createBuffer(1,a.sampleRate*3,a.sampleRate),samples=buf.getChannelData(0);
 for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
 const mix=a.createGain();mix.gain.value=0;mix.connect(a.destination);
 function layer(freq,type){
 const src=a.createBufferSource(),filter=a.createBiquadFilter(),gain=a.createGain();
 src.buffer=buf;src.loop=true;filter.type=type;filter.frequency.value=freq;gain.gain.value=0;
 src.connect(filter).connect(gain).connect(mix);src.start(0,Math.random()*2);return gain.gain
 }
 const breeze=layer(420,'lowpass'),river=layer(1350,'bandpass'),rain=layer(4600,'highpass'),rumble=layer(105,'lowpass');
 const mute=()=>mix.gain.setTargetAtTime(0,a.currentTime,.04);
 document.addEventListener('visibilitychange',mute);
 return (wet,thunder)=>{const clock=getClock(),player=getPlayer();if(wet===null){mute();return}
 const t=a.currentTime;
 mix.gain.setTargetAtTime(z.vol*(z.ambient??settings.hearing.ambient)/10000,t,.08);
 breeze.setTargetAtTime(.22+.09*Math.sin(clock*.75),t,.3);
 river.setTargetAtTime(.38*Math.max(0,1-Math.hypot(player.x-96,player.y-480)/270),t,.2);
 rain.setTargetAtTime(wet*.23,t,.25);
 rumble.setTargetAtTime(thunder*1.8,t,.16)
 }
}
return {tone,soundscape}
}
