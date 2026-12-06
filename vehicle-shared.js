import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const mat=(c,metalness=0,roughness=.75)=>new T.MeshStandardMaterial({color:c,metalness,roughness});
function mesh(geo,m,x,y,z,parent){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
export const models={heritage:{w:1.94,l:4.55,cab:2.55,roof:2.02,hood:1.31,shift:-.35,style:0},summit:{w:2.04,l:4.8,cab:2.85,roof:2.08,hood:1.43,shift:-.32,style:1},pickup:{w:2.02,l:5.35,cab:2.05,roof:1.98,hood:1.35,shift:.45,style:2},grand:{w:2.08,l:5.05,cab:3.05,roof:1.84,hood:1.27,shift:-.35,style:3},electric:{w:2.06,l:4.7,cab:2.9,roof:1.83,hood:1.24,shift:-.18,style:4},trail:{w:1.90,l:4.12,cab:2.15,roof:2.06,hood:1.42,shift:-.40,style:5},expedition:{w:2.18,l:5.48,cab:2.73,roof:2.22,hood:1.48,shift:.16,style:6}};
function buildConcept(config={}){const p=new T.Group();const m=models[config.model]||models.summit;const {w,l,cab,roof,hood,shift,style}=m, f=l/2,rad=.43+Number(config.wheels??1)*.065;
const paintMat=new T.MeshPhysicalMaterial({color:config.paint||'#9a5d50',metalness:.55,roughness:.26,clearcoat:1,clearcoatRoughness:.18});const dark=mat(0x171b1c,.25,.6),glass=mat(0x24343c,.45,.13),steel=mat(0xb3b8ba,.85,.24),rubber=mat(0x18191a,0,.9),lamp=new T.MeshStandardMaterial({color:0xe9f5ff,emissive:0xc8e4ff,emissiveIntensity:.55}),red=new T.MeshStandardMaterial({color:0xb52119,emissive:0x9b140d,emissiveIntensity:.5});
const rb=(a,b,c,material,x,y,z,radius=.06)=>mesh(new RoundedBoxGeometry(a,b,c,3,radius),material,x,y,z,p);const cyl=(radius,depth,material,x,y,z)=>{const o=mesh(new T.CylinderGeometry(radius,radius,depth,48),material,x,y,z,p);o.rotation.z=Math.PI/2;return o};
rb(w-.06,.56,l-.12,paintMat,0,.91,0,.12);rb(w-.12,.24,l-.42,dark,0,.59,0,.07);rb(w-.12,hood-1.02, f-(shift+cab/2)+.12,paintMat,0,(hood+1.02)/2,(f+shift+cab/2)/2-.02,.06);
rb(w-.23,roof-1.12,cab,paintMat,0,(roof+1.12)/2,shift,.12);rb(w-.17,.11,cab+.07,paintMat,0,roof,shift,.05);
const front=shift+cab/2,back=shift-cab/2;rb(w-.37,roof-1.36,.055,glass,0,(roof+1.31)/2,front+.015,.025);rb(w-.37,roof-1.36,.055,glass,0,(roof+1.31)/2,back-.015,.025);
for(const sign of [-1,1]){const x=sign*(w-.23)/2;const n=style===2?2:3;for(let i=0;i<n;i++){let len=(cab-.30)/n;rb(.047,roof-1.38,len-.085,glass,x,(roof+1.34)/2,back+.15+len*(i+.5),.02);rb(.065,.045,.24,steel,sign*w/2,1.17,back+.22+len*(i+.5),.015)}rb(.12,.10,l-.65,dark,sign*w/2,.63,0,.04);rb(.27,.16,.33,dark,sign*(w/2+.12),roof-.39,front-.15,.05);rb(.035,.115,.23,steel,sign*(w/2+.255),roof-.39,front-.15,.015);}
if(style===2){rb(w-.28,.12,f+back-.15,dark,0,1.21,(-f+back)/2,.04);for(const x of [-w/2+.08,w/2-.08])rb(.13,.28,f+back-.1,paintMat,x,1.34,(-f+back)/2,.04)}
rb(w+.04,.20,.24,dark,0,.73,f-.01,.07);rb(w+.04,.20,.24,dark,0,.73,-f+.01,.07);rb(w*.52,.30,.07,dark,0,1.08,f-.018,.04);
if(style!==4){for(let i=0;i<7;i++)rb(style===3?.12:.035,.22,.04,steel,-w*.22+i*w*.073,1.08,f+.02,.01)}else rb(w*.66,.045,.055,lamp,0,1.17,f+.02,.01);
for(const x of [-w*.37,w*.37]){if(style===0||style===1||style===5){const o=mesh(new T.CylinderGeometry(.15,.15,.07,40),lamp,x,1.15,f,p);o.rotation.x=Math.PI/2}else rb(w*.20,.10,.07,lamp,x,1.18,f,.03);rb(.22,.18,.07,red,x,1.13,-f,.025);rb(.24,.045,.07,steel,x,.79,f+.09,.015)}
const axle=l*.30;for(const sign of [-1,1])for(const z of [-axle,axle]){const x=sign*(w/2+.04);cyl(rad,.34,rubber,x,rad,z);cyl(rad*.78,.355,dark,x,rad,z);const outer=x+sign*.184;cyl(rad*.59,.035,steel,outer,rad,z);cyl(rad*.46,.045,dark,outer+sign*.016,rad,z);for(let j=0;j<8;j++){const a=j*Math.PI/4;const spoke=rb(.035,rad*.52,.065,steel,outer+sign*.035,rad+Math.cos(a)*rad*.29,z+Math.sin(a)*rad*.29,.012);spoke.rotation.x=a}cyl(rad*.15,.065,steel,outer+sign*.05,rad,z);for(let j=0;j<28;j++){const a=j*Math.PI/14;const tread=rb(.32,.025,.055,rubber,x,rad+Math.cos(a)*rad,z+Math.sin(a)*rad,.007);tread.rotation.x=a}const arch=mesh(new T.TorusGeometry(rad+.075,.065,10,36,Math.PI),dark,sign*(w/2+.025),rad,z,p);arch.rotation.y=Math.PI/2;}
if(style===5){const spare=mesh(new T.CylinderGeometry(.39,.39,.28,40),rubber,0,1.29,-f-.15,p);spare.rotation.x=Math.PI/2;const cap=mesh(new T.CylinderGeometry(.21,.21,.30,32),steel,0,1.29,-f-.16,p);cap.rotation.x=Math.PI/2;rb(w*.62,.08,.21,steel,0,.77,f+.16,.035)}if(style===6){rb(w-.25,.72,Math.max(.55,f+back-.18),paintMat,0,1.54,(-f+back)/2,.08);rb(w-.42,.28,.055,glass,0,1.67,-f+.11,.03);for(const sign of [-1,1]){rb(.055,.34,.72,dark,sign*(w/2-.04),1.65,back-.44,.025);rb(.12,.08,.85,steel,sign*(w/2-.02),1.93,back-.44,.02)}}if(config.rack!==false){rb(w*.77,.07,cab*.82,dark,0,roof+.10,shift,.025);for(const x of [-w*.38,w*.38])rb(.055,.12,cab*.84,steel,x,roof+.19,shift,.02);for(let i=0;i<6;i++)rb(w*.76,.045,.065,steel,0,roof+.14,shift-cab*.37+i*cab*.148,.012)}if(config.lights!==false)for(let i=0;i<4;i++)rb(.22,.13,.16,lamp,-.39+i*.26,roof+.19,front-.24,.025);// Additional panel seams, rear bumper details and underbody protection.
const seam=mat(0x272427,.35,.63);for(const sign of [-1,1]){for(const z of [back+.12,shift,front-.12])rb(.018,.48,.018,seam,sign*(w/2-.024),1.02,z,.004);rb(.035,.05,l*.67,steel,sign*(w/2-.015),.80,0,.012);rb(.11,.11,.20,red,sign*w*.41,1.04,-f-.035,.025);rb(.15,.08,.13,steel,sign*w*.30,.57,-f-.14,.022)}rb(w*.36,.16,.025,steel,0,1.04,-f-.035,.015);rb(w*.66,.10,.16,steel,0,.57,f+.03,.025);rb(w*.55,.07,.18,dark,0,.60,-f-.13,.02);p.userData.paint=paintMat;return p}

const authenticModels={"defender": {"name": "1996 Land Rover Defender 110", "base": "heritage", "file": "defender.glb"}, "landcruiser": {"name": "1976 Toyota Land Cruiser FJ40", "base": "trail", "file": "landcruiser.glb"}, "defender2020": {"name": "Land Rover Defender 2020", "base": "summit", "file": "defender2020.glb"}, "defender90": {"name": "Land Rover Defender 90 V8", "base": "grand", "file": "defender90.glb"}};
for(const [key,item] of Object.entries(authenticModels)) models[key]=models[item.base];
let requestNumber=0;
export function buildVehicle(config={}){
 const item=authenticModels[config.model], ticket=++requestNumber;
 const p=buildConcept(item?{...config,model:item.base}:config);
 const status=document.getElementById("auth-status");
 const report=(msg)=>{if(status&&ticket===requestNumber)status.textContent=msg;};
 if(!item){report("Concept vehicle — customizable.");return p;}
 report("Loading "+item.name+". Concept placeholder until the local file is loaded.");
 new GLTFLoader().load("./models/"+item.file,gltf=>{
  if(ticket!==requestNumber || !p.parent)return;
  const asset=gltf.scene;const bounds=new T.Box3().setFromObject(asset);const size=bounds.getSize(new T.Vector3());
  if(!Number.isFinite(size.length())||Math.max(size.x,size.y,size.z)<.001){report("Invalid model geometry — concept fallback.");return;}
  const scale=models[item.base].l/Math.max(size.x,size.z);asset.scale.multiplyScalar(scale);
  const normalized=new T.Box3().setFromObject(asset), center=normalized.getCenter(new T.Vector3());asset.position.x-=center.x;asset.position.z-=center.z;asset.position.y-=normalized.min.y;
  asset.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
  for(const child of [...p.children]){p.remove(child);child.traverse(o=>{if(o.isMesh)o.geometry.dispose();});}
  p.add(asset);report(item.name+" loaded. Original materials; accessory and paint edits unavailable for imported GLB.");
 },undefined,()=>report("Local model missing or unsupported: models/"+item.file+". Showing concept fallback, not the real vehicle."));
 return p;
}
