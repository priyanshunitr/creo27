// One folded sheet in model space. X points toward the beak, Y up, Z across the wings.
const vertices = {
 tail:[-720,42,0], stern:[-235,-76,0], keel:[48,-175,0], chest:[238,-48,0],
 crown:[-5,128,0], throat:[172,44,0], head:[436,602,0],
 chin:[474,489,0], beak:[724,442,0],
};
const panels=[];
function face(keys,tone,layer){
 panels.push({keys:keys.split(' '),tone,layer});
}
for(const side of [-1,1]){
 const suffix=side===1?'R':'L';
 const root='root'+suffix, joint='joint'+suffix, tip='tip'+suffix;
 const crease='crease'+suffix, elbow='elbow'+suffix, cheek='cheek'+suffix;
 vertices[root]=[-213,8,94*side];
 vertices[joint]=[122,8,94*side];
 vertices[tip]=[-154,112,724*side];
 vertices[crease]=[10,76,360*side];
 vertices[elbow]=[-360,25,321*side];
 vertices[cheek]=[397,483,39*side];
 face('tail stern '+root,.60,0);
 face('tail '+root+' crown',.86,0);
 face(root+' stern keel',.54,1);
 face(root+' keel '+joint,.78,1);
 face(joint+' keel chest',.64,1);
 face(root+' crown '+joint,1.04,1);
 face('crown throat '+joint,.78,1);
 face(joint+' throat chest',.94,1);
 face('throat head '+cheek,1.06,2);
 face('throat '+cheek+' chest',.84,2);
 face('chest '+cheek+' chin',.63,2);
 face(cheek+' head chin',.83,2);
 face('head beak '+cheek,1.1,3);
 face(cheek+' beak chin',.63,3);
 face(root+' '+elbow+' '+crease,.72,side*10);
 face(elbow+' '+tip+' '+crease,.92,side*10);
 face(crease+' '+tip+' '+joint,1.10,side*10);
 face(root+' '+crease+' '+joint,.83,side*10);
}

const sub=(a,b)=>a.map((v,i)=>v-b[i]);
function lighting([a,b,c],tone){
 const [x,y,z]=sub(b,a),[u,v,w]=sub(c,a);
 const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u;
 const length=Math.hypot(nx,ny,nz)||1;
 const light=(nx*-.46+ny*.76+nz*.46)*Math.sign(nz)/length;
 const value=tone*(.84+.27*light);
 return 'rgb('+[222*value,43*value**2,56*value**1.55].map(Math.round).join(',')+')';
}

function project(heading,beat,bank){
 const yaw=heading*1.01, pitch=.68+.035*Math.sin(beat*.47), roll=bank*.115;
 const cos=Math.cos(yaw),sin=Math.sin(yaw);
 const points={};
 for(const [key,[x,y,z]] of Object.entries(vertices)){
  let up=y,span=z;
  if(/^(tip|crease|elbow)/.test(key)){
   // Rotate every vertex of a wing by the same angle about its two fixed roots.
   const side=Math.sign(z), angle=.058*Math.sin(beat)*side;
   const dz=z-side*94;
   up=8+(y-8)*Math.cos(angle)+dz*Math.sin(angle);
   span=side*94+dz*Math.cos(angle)-(y-8)*Math.sin(angle);
  }
  const lateral=x*sin-span*cos,depth=x*cos+span*sin;
  const vertical=up*Math.cos(pitch)-depth*Math.sin(pitch);
  points[key]=[lateral*Math.cos(roll)-vertical*Math.sin(roll),
   lateral*Math.sin(roll)+vertical*Math.cos(roll),depth*Math.cos(pitch)+up*Math.sin(pitch)];
 }
 return panels.map(({keys,tone,layer})=>{
  const p=keys.map(k=>points[k]);
  const coords=p.map(([x,y,z])=>{
   const scale=1.04*4700/(4700-z);
   return (800+x*scale).toFixed(2)+','+(502-y*scale).toFixed(2);
  }).join(' ');
  const depth=p.reduce((sum,q)=>sum+q[2],0)/3;
  // The far wing sits behind the body. The neck stays visible through the turn.
  const order=Math.abs(layer)===10?(layer*heading>0?1.5:-1):layer;
  return {coords,color:lighting(p,tone),order:order*2000+depth};
 }).sort((a,b)=>a.order-b.order);
}

export function articulate(svg){
 const faces=[...svg.querySelectorAll('polygon')];
 function draw(heading,beat,bank){
  project(heading,beat,bank).forEach(({coords,color},i)=>{
   faces[i].setAttribute('points',coords);
   faces[i].setAttribute('fill',color);
   faces[i].setAttribute('stroke',color);
  });
 }
 return {draw,reset:()=>draw(1,0,0)};
}

export function OrigamiCrane(){
 return <svg className="vector-crane" viewBox="0 0 1600 1000" role="img" aria-label="Red folded-paper crane">
  <defs>
   <filter id="fold-grain" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
    <feImage href="/images/paper.png" preserveAspectRatio="xMidYMid slice" result="sheet"/>
    <feColorMatrix in="sheet" type="matrix" values="2 0 0 0 -1.04  0 2 0 0 -.92  0 0 2 0 -.8  0 0 0 1 0" result="grain"/>
    <feComposite in="grain" in2="SourceGraphic" operator="in" result="texture"/>
    <feBlend in="SourceGraphic" in2="texture" mode="multiply"/>
   </filter>
  </defs>
  <g filter="url(#fold-grain)" strokeWidth="1.6" strokeLinejoin="round">
   {project(1,0,0).map(({coords,color},i)=><polygon key={i} points={coords} fill={color} stroke={color}/>)}
  </g>
 </svg>;
}
