// A trefoil built from a tube around a parametric curve, drawn with Canvas 2D.
(() => {
  const canvas = document.querySelector('#knot');
  const ctx = canvas.getContext('2d');
  const tau = Math.PI * 2;
  const { sin, cos } = Math;
  const rings = 132, sides = 32;
  const range = n => Array.from({length:n},(_,i)=>i);
  const unit = v => v.map(n => n/Math.hypot(...v));
  const cross = ([x,y,z],[u,v,w]) => [y*w-z*v,z*u-x*w,x*v-y*u];
  function center(t) {
    const r = 2 + 0.94*cos(3*t);
    return [r*cos(2*t),r*sin(2*t),1.04*sin(3*t)];
  }
  // Local orthogonal axes keep every ring perpendicular to the curve.
  const mesh = range(rings).map(i => {
    const t = tau*i/rings;
    const point = center(t);
    const tangent = unit(center(t+0.001).map((n,k)=>n-point[k]));
    const u = unit(cross(tangent,[0,0,1]));
    const v = cross(tangent,u);
    return range(sides).map(j=>{
      const a = tau*j/sides;
      return point.map((n,k)=>n+0.685*(u[k]*cos(a)+v[k]*sin(a)));
    });
  });
  let tilt, turn, frame;
  function reset(){ tilt = 0.49; turn = -0.3; redraw(); }
  function redraw(){
    if(!frame) frame = requestAnimationFrame(paint);
  }
  function paint(){
    frame = 0;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const ratio = Math.min(2.5, devicePixelRatio||1);
    if(!w || !h) return;
    canvas.width = w*ratio;
    canvas.height = h*ratio;
    const sx=sin(tilt), cx=cos(tilt), sy=sin(turn), cy=cos(turn);
    const angle=-0.33, c=cos(angle), s=sin(angle);
    let minX=Infinity, minY=Infinity, maxX=-Infinity, maxY=-Infinity;
    const points = mesh.map(row=>row.map(([x,y,z])=>{
      const a=x*cy+z*sy, b=z*cy-x*sy;
      const d=y*cx-b*sx;
      const px=a*c-d*s, py=a*s+d*c;
      minX=Math.min(minX,px); maxX=Math.max(maxX,px);
      minY=Math.min(minY,py); maxY=Math.max(maxY,py);
      return [px,py,y*sx+b*cx];
    }));
    const scale = Math.min(w*0.94/(maxX-minX),h*0.93/(maxY-minY));
    ctx.setTransform(ratio*scale,0,0,ratio*scale,ratio*(w-scale*(minX+maxX))/2,ratio*(h-scale*(minY+maxY))/2);
    const faces=[];
    for(let i=0;i<rings;i++){
      const row=points[i], next=points[(i+1)%rings];
      for(let j=0;j<sides;j++){
        const k=(j+1)%sides;
        const a=row[j],b=next[j],c=next[k],d=row[k];
        const normal=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]);
        if(normal>=0) continue;
        faces.push({a,b,c,d,z:a[2]+b[2]+c[2]+d[2],j});
      }
    }
    faces.sort((a,b)=>a.z-b.z);
    ctx.lineJoin='round';
    ctx.fillStyle='#eff2ff';
    ctx.strokeStyle='#133fe5';
    ctx.lineWidth=1.15/scale;
    for (const {a,b,c,d} of faces) {
      ctx.beginPath();
      ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);
      ctx.lineTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.closePath();
      ctx.fill();ctx.stroke();
    }
  }
  let drag=null;
  canvas.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0) return;
    canvas.setPointerCapture(e.pointerId);
    drag={x:e.clientX,y:e.clientY,tilt,turn};
  });
  canvas.addEventListener('pointermove',e=>{
    if(!drag || !e.isPrimary) return;
    turn=drag.turn+(e.clientX-drag.x)/100;
    tilt=drag.tilt-(e.clientY-drag.y)/100;
    redraw();
  });
  canvas.addEventListener('lostpointercapture',()=>{drag=null;});
  canvas.addEventListener('keydown',e=>{
    switch(e.key){
      case 'ArrowUp': tilt+=0.12; break;
      case 'ArrowDown': tilt-=0.12; break;
      case 'ArrowLeft': turn-=0.12; break;
      case 'ArrowRight': turn+=0.12; break;
      case 'Home': reset(); break;
      default: return;
    }
    e.preventDefault();redraw();
  });
  document.getElementById('restore').addEventListener('click',reset);
  reset();
  new ResizeObserver(redraw).observe(canvas);
})();
