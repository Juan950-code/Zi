import test from 'node:test';
import assert from 'node:assert/strict';
import {clipLamp,lampArt} from '../src/lighting.mjs';

function mask(grid,quality) {
  const operations=[],points=[];
  const ctx={
    beginPath(){operations.push('begin')},
    lineTo(x,y){operations.push('line');points.push([x,y])},
    closePath(){operations.push('close')},
    clip(){operations.push('clip')}
  };
  // Distinguish screen coordinates from world coordinates at the center of tile 4,4.
  clipLamp(ctx,grid,73,51,144,144,60,quality);
  assert.deepEqual(operations,['begin',...points.map(()=>'line'),'close','clip']);
  return points;
}

for(const [quality,rays] of [24,48,84].entries()){
  test('clipLamp · '+rays+' rayos uniformes y sombra limitada por la pared',()=>{
    const grid=Array.from({length:9},()=>Array(9).fill(1));
    const points=mask(grid,quality);
    assert.equal(points.length,rays);
    points.forEach(([x,y],i)=>{
      const a=i*2*Math.PI/rays;
      assert.ok(Math.hypot(x-73-60*Math.cos(a),y-51-60*Math.sin(a))<1e-7);
    });
    grid[4][6]=0;
    const shadow=mask(grid,quality);
    // Wall 48 world pixels away. Allow the narrow lit rim on the rock face.
    assert.ok(shadow[0][0]-73>=24 && shadow[0][0]-73<=33);
    for(const i of [rays/4,rays/2,3*rays/4])assert.deepEqual(shadow[i],points[i]);
  });
}

function raster(){
  const pixels=Array(32*32).fill(null);
  const ctx={
    fillRect(x,y,w,h){
      assert.match(this.fillStyle,/^#[0-9a-f]{6}$/i);
      assert.ok([x,y,w,h].every(Number.isInteger));
      assert.ok(x>=0 && y>=0 && w>0 && h>0 && x+w<=32 && y+h<=32);
      for(let row=y;row<y+h;row++)pixels.fill(this.fillStyle,row*32+x,row*32+x+w);
    }
  };
  return {
    pixels,
    getContext(type){assert.equal(type,'2d');return ctx},
    toDataURL(){return 'data:application/json;base64,'+Buffer.from(JSON.stringify(pixels)).toString('base64')}
  };
}

test('lampArt · cuatro iconos de 32 px legibles y vinculados a sus clases CSS',t=>{
  const before=Object.getOwnPropertyDescriptor(globalThis,'document');
  t.after(()=>{if(before)Object.defineProperty(globalThis,'document',before);else delete globalThis.document});
  const styles=[];
  globalThis.document={
    createElement(tag){
      if(tag==='style')return {textContent:''};
      assert.equal(tag,'canvas');return raster();
    },
    head:{append(style){styles.push(style.textContent)}}
  };
  const art={};
  lampArt(art);
  assert.equal(styles.length,1);
  assert.deepEqual(Object.keys(art).sort(),['emberLamp','ironLamp','resinTorch','torch']);
  const images=new Set();
  for(const [k,canvas] of Object.entries(art)){
    assert.deepEqual([canvas.width,canvas.height],[32,32]);
    const visible=canvas.pixels.filter(Boolean);
    assert.ok(visible.length>120 && visible.length<800,k);
    assert.ok(visible.includes('#190f21') && visible.includes(k.endsWith('Lamp')?'#fff8ac':'#ffba5e'),k);
    const url=canvas.toDataURL();
    assert.ok(styles[0].includes('.px-'+k+'{background-image:url('+url+')}'),k);
    images.add(url);
  }
  assert.equal(images.size,4);
});
