import { useEffect, useRef } from 'react';

// Render a single transparent frame. Scroll transforms the bitmap, never the mesh.
export default function Knot() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx) return;
    const { sin, cos, PI } = Math;
    const ring = (i: number) => {
      const t = i * PI / 120;
      const x = sin(t) + 2 * sin(2*t);
      const y = cos(t) - 2 * cos(2*t);
      const dx = cos(t) + 4 * cos(2*t);
      const dy = -sin(t) + 4 * sin(2*t);
      const length = Math.hypot(dx,dy);
      const z = -sin(3*t);
      return { z, points: Array.from({length: 29}, (_, j) => {
        const r = 0.69 * sin((j/28 - 0.5)*PI);
        return [540 + 145*(x - r*dy/length), 493 - 145*(y + r*dx/length)] as const;
      }) };
    };
    const rings = Array.from({length:241}, (_, i) => ring(i));
    ctx.clearRect(0,0,1080,1080);
    ctx.lineCap = 'round';
    const strips = rings.slice(0,-1).map((a,i) => ({a,b:rings[i+1],i}));
    for (const {a,b,i} of strips.sort((u,v) => u.a.z - v.a.z)) {
      const hue = 165 + 20 * cos(i*PI/60);
      const light = 0.64 + 0.33*a.z;
      ctx.beginPath();
      ctx.moveTo(...a.points[0]);
      ctx.lineTo(...b.points[0]);
      ctx.lineTo(...b.points[28]);
      ctx.lineTo(...a.points[28]);
      ctx.closePath();
      ctx.fillStyle = ctx.strokeStyle = '#051514';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      for (let j=0;j<=28;j++) {
        ctx.beginPath();
        ctx.moveTo(...a.points[j]);
        ctx.lineTo(...b.points[j]);
        ctx.lineWidth = 2.3;
        ctx.strokeStyle = 'hsl(' + hue + ' 100% ' + light*(48+28*cos(j/5+i/37)) + '%)';
        ctx.stroke();
      }
      if (i%3===0) {
        ctx.beginPath();
        ctx.moveTo(...a.points[0]);
        ctx.lineTo(...a.points[28]);
        ctx.strokeStyle = 'rgba(122,255,225,0.42)';
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }
    }
  }, []);
  return <canvas ref={ref} width="1080" height="1080" aria-hidden="true" />;
}
