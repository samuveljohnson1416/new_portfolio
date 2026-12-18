import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useMotionPreference } from './motion/useMotionPreference';

const columns = 200;
const pitch = 6;
const side = columns * pitch;
const springRate = 11;
type Dot = { dx: number; dy: number; vx: number; vy: number };

// One radius per cell from the original SVG. Keep only moving dots in the simulation.
function animate(canvas: HTMLCanvasElement, radii: Uint8Array) {
  const ctx = canvas.getContext('2d', { alpha: false });
  const still = document.createElement('canvas');
  still.width = still.height = side;
  const base = still.getContext('2d', { alpha: false });
  if (!ctx || !base) return;
  const dot = (context: CanvasRenderingContext2D, i: number, dx=0, dy=0) => {
    const x = (i % columns + 0.5 + dx) * pitch;
    const y = (Math.floor(i / columns) + 0.5 + dy) * pitch;
    const r = radii[i] * pitch / 512;
    context.moveTo(x + r, y);
    context.arc(x, y, r, 0, Math.PI * 2);
  };
  base.fillStyle = 'white';
  base.fillRect(0,0,side,side);
  base.fillStyle = 'black';
  for (let i=0; i<radii.length; i++) {
    if (radii[i]) dot(base,i);
    if ((i+1) % 1000 === 0) { base.fill(); base.beginPath(); }
  }
  ctx.drawImage(still,0,0);
  canvas.hidden = false;
  const moving = new Map<number, Dot>();
  let frame = 0;
  let previous = 0;
  let pointer: {x:number; y:number; reach:number} | undefined;

  function scatter(x: number, y: number, reach: number) {
    for (let row=Math.max(0,Math.floor(y-reach)); row<Math.min(columns,y+reach); row++) {
      for (let col=Math.max(0,Math.floor(x-reach)); col<Math.min(columns,x+reach); col++) {
        const i = row*columns+col;
        if (!radii[i]) continue;
        const u = col+.5-x, v = row+.5-y;
        const distance = Math.hypot(u,v);
        if (distance >= reach) continue;
        const angle = Math.atan2(v,u) + (Math.random()-.5)*1.65;
        const speed = (100+Math.random()*165)*(1-distance/reach)**2;
        const state = moving.get(i) ?? {dx:0,dy:0,vx:0,vy:0};
        // Offset repeated impulses so slow swipes cannot push dots indefinitely.
        state.vx = Math.cos(angle)*speed - springRate*state.dx;
        state.vy = Math.sin(angle)*speed - springRate*state.dy;
        moving.set(i,state);
      }
    }
  }

  const tick = (now: number) => {
    const seconds = Math.min(.04,Math.max(0,(now-previous)/1000));
    previous = now;
    if (pointer) {
      scatter(pointer.x,pointer.y,pointer.reach);
      pointer = undefined;
    }
    // Exact critically damped spring step keeps the return smooth across frame rates.
    const k = springRate, decay = Math.exp(-k*seconds);
    ctx.drawImage(still,0,0);
    ctx.fillStyle = 'white';
    ctx.beginPath();
    for (const [i,d] of moving) {
      const ax = d.vx+k*d.dx, ay = d.vy+k*d.dy;
      d.dx = (d.dx+ax*seconds)*decay;
      d.dy = (d.dy+ay*seconds)*decay;
      d.vx = (d.vx-k*ax*seconds)*decay;
      d.vy = (d.vy-k*ay*seconds)*decay;
      if (Math.abs(d.dx)+Math.abs(d.dy)<.018 && Math.abs(d.vx)+Math.abs(d.vy)<.5) {
        moving.delete(i);
        continue;
      }
      ctx.fillRect(i%columns*pitch,Math.floor(i/columns)*pitch,pitch,pitch);
      dot(ctx,i,d.dx,d.dy);
    }
    ctx.fillStyle = 'black';
    ctx.fill();
    frame = moving.size ? requestAnimationFrame(tick) : 0;
  };

  const move = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    pointer = {
      x: (e.clientX-box.left)*columns/box.width,
      y: (e.clientY-box.top)*columns/box.height,
      reach: e.pointerType === 'touch' ? 34 : 26,
    };
    if (!frame) {
      previous = performance.now()-16;
      frame = requestAnimationFrame(tick);
    }
  };
  const reset = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    pointer = undefined;
    moving.clear();
    ctx.drawImage(still,0,0);
  };
  canvas.addEventListener('pointermove',move,{passive:true});
  canvas.addEventListener('pointerdown',move,{passive:true});
  document.addEventListener('visibilitychange',reset);
  return () => {
    canvas.removeEventListener('pointermove',move);
    canvas.removeEventListener('pointerdown',move);
    document.removeEventListener('visibilitychange',reset);
    cancelAnimationFrame(frame);
    canvas.hidden = true;
  };
}

export default function DotPortrait() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useMotionPreference();
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reduced) return;
    const controller = new AbortController();
    let dispose: (()=>void) | undefined;
    fetch('/portrait-dots.bin',{signal:controller.signal})
      .then(response => response.ok ? response.arrayBuffer() : undefined)
      .then(data => {
        if (!controller.signal.aborted && data?.byteLength === columns*columns) {
          dispose = animate(canvas,new Uint8Array(data));
        }
      })
      .catch(() => { /* The static portrait remains visible offline. */ });
    return () => { controller.abort(); dispose?.(); };
  },[reduced]);
  return <>
    <canvas ref={ref} hidden width={side} height={side} aria-hidden="true"/>
    <Image src="/portrait.webp" alt="Halftone portrait of Samuvel Johnson" width={900} height={1200} unoptimized priority />
  </>;
}
