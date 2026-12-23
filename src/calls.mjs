// Each sound has a dedicated 3-second slot in the shared MP3.
const sequence=['deer','ember','rabbit','cow','sheep','chicken','squirrel','frog','butterfly','wolf','boar'];
export function createCalls(context,volume){
 let buffer,active,serial=0;
 function stop(){serial++;active?.stop();active=null}
 async function play(id,level,pan,manual=false){
  const ctx=context(),z=volume(),index=sequence.indexOf(id);
  if(!ctx||index<0||document.hidden)return;
  stop();
  const request=serial;
  try{
   await ctx.resume();
   buffer??=fetch('assets/calls.mp3').then(res=>res.arrayBuffer()).then(data=>ctx.decodeAudioData(data));
   const clip=await buffer;
   if(request!==serial||document.hidden)return;
   const source=ctx.createBufferSource(),gain=ctx.createGain(),stereo=ctx.createStereoPanner();
   gain.gain.value=level*z.vol*(manual?(z.effects??85):(z.ambient??35))/10000;
   stereo.pan.value=Math.max(-1,Math.min(1,pan));
   source.buffer=clip;source.connect(gain).connect(stereo).connect(ctx.destination);
   source.onended=()=>{if(active===source)active=null};
   active=source;source.start(0,index*3,2.98);
  }catch(err){buffer=null;console.warn('Audio de fauna',err)}
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 return {play,stop};
}
