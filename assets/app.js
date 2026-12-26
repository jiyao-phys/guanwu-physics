(function() {
'use strict';
const P=window.Physics, $=function(q){return document.querySelector(q);}, $$=function(q){return Array.from(document.querySelectorAll(q));};
const BLUE='#1763a6',ORANGE='#c46935',INK='#16354a',MUTED='#708697',GREEN='#23745e';
const blackbodyTopic={id:'blackbody',title:'黑体辐射与能量子',en:'BLACKBODY RADIATION',category:'早期量子论',tags:['黑体辐射','普朗克能量子假设'],desc:'黑体辐射的温度规律与能量量子化',minutes:'约 7 分钟',question:'谱峰所在波段，能否直接决定人眼看到的颜色？',model:'理想黑体的波长光谱辐出度；真实物体只作相同温度的黑体近似。颜色为宽带发光示意，不作色度校准。',formula:'',statement:''};
const blackbodyPresets=[
 {id:'sun',name:'太阳表面',temperature:5800,color:'#c46935',note:'以太阳光球层的有效温度近似。'},
 {id:'filament',name:'白炽灯丝',temperature:2800,color:'#9267a6',note:'观察白炽灯丝在可见光和红外波段的辐射。'},
 {id:'metal',name:'红热金属',temperature:1000,color:'#c14d52',note:'比较红热金属与灯丝的峰位。'},
 {id:'human',name:'人体皮肤',temperature:305,color:'#23745e',note:'以皮肤表面温度为准，体表温度随部位和环境变化。'},
 {id:'room',name:'室温物体',temperature:293,color:'#1763a6',note:'以热平衡下的室内物体为例。'}
];

const extraTopics=[
 {id:'biot',title:'毕奥–萨伐尔定律',en:'BIOT–SAVART LAW',category:'稳恒磁场',
  tags:['毕奥萨法尔定律','比奥萨法尔定律','毕奥萨伐尔定律','电流元','圆形电流','直导线'],
  desc:'从一个电流元到整条导线的磁场',minutes:'约 8 分钟',
  question:'直导线和圆形电流的磁场分别怎样叠加？',
  formula:'<span>d<span class="vec">B</span> = (μ₀I / 4π) (d<span class="vec">ℓ</span> × <span class="vec">r</span>) / r³</span>',
  statement:'径矢从电流元指向 P。沿导线积分，求 P 点的合磁场。'},
 {id:'coil',title:'磁场中的载流线圈',en:'MAGNETIC DIPOLE',category:'磁偶极子',
  tags:['磁场对载流线圈的作用','磁矩','力矩','取向势能','磁偶极子','带电线圈'],minutes:'约 6 分钟',
  desc:'载流线圈各边的安培力、磁力矩与磁势能',
  question:'线圈所受的合力为零，为什么还会转动？',
  formula:'<span><span class="vec">m</span> = NIS <span class="vec">n</span>，<span class="vec">τ</span> = <span class="vec">m</span> × <span class="vec">B</span></span>',
  statement:'磁矩垂直于线圈平面，方向由电流的右手螺旋定则确定。从转轴上方看，θ 从磁场方向量到磁矩方向，逆时针为正。'},
 {id:'inductance',title:'自感与互感',en:'SELF & MUTUAL INDUCTANCE',category:'电磁感应',
  tags:['磁场的能量','磁场能量','储能','自感电动势','互感电动势','磁通链','螺线管'],minutes:'约 7 分钟',
  desc:'线圈的储能、放电与两线圈间的磁耦合',question:'电流很大时，感应电动势一定很大吗？',
  formula:'<span>ℰ<sub>自</sub> = −d(LI₁)/dt</span><span>ℰ<sub>互</sub> = −d(MI₁)/dt</span>',
  statement:'电流改变自身的磁通链时产生自感电动势。它在另一线圈中产生的磁通链变化时，另一线圈中出现互感电动势。'},
 {id:'compton',title:'康普顿散射',en:'COMPTON SCATTERING',category:'早期量子论',
  tags:['康普顿效应','散射角','反冲电子','光子动量'],minutes:'约 6 分钟',
  desc:'散射角与光子波长的变化',question:'散射角和入射波长分别怎样影响波长改变量？',
  formula:'<span>Δλ = λ′ − λ₀ = <span class="cp-expression">(h / mₑc)(1 − cos θ)</span></span>',
  statement:'光子与初始静止的自由电子碰撞时，散射角 θ 决定波长增量。电子的康普顿波长为 λc = h/(mₑc)。'},
 {id:'efield',title:'电场与电场叠加',en:'ELECTRIC FIELD',category:'静电场',tags:['电场强度','电场强度的叠加原理'],desc:'孤立电荷与连续电荷体的叠加处理',minutes:'约 5 分钟',question:'场强相加时，要比较数值还是矢量？',model:'真空中的点电荷与连续带电体。点电荷的观测位置避开电荷本身。',formula:'<span><span class="vec">E</span> = Σ<span class="vec">E</span><sub>i</sub></span><span>E<sub>i</sub> = |q<sub>i</sub>|/(4πε₀r<sub>i</sub>²)</span>',statement:'各点电荷在 P 点产生的电场按矢量相加。正电荷的场背离电荷，负电荷的场指向电荷。'},
 {id:'potential',title:'电势与静电场的功',en:'ELECTRIC POTENTIAL',category:'静电场',tags:['电势','静电场的环路定理'],desc:'电势的空间变化与静电场力做功',minutes:'约 6 分钟',question:'从同一个起点到同一个终点，走不同路径会改变静电场力的功吗？',model:'理想平行板间的匀强静电场，固定右板为电势零点。',formula:'<span>W<sub>AB</sub> = q₀(V<sub>A</sub> − V<sub>B</sub>)</span><span><span class="vec">E</span> = −∇V</span>',statement:'静电场力做功与路径无关。等势线与电场线正交，电场指向电势降低的方向。'},
 {id:'dipole',title:'电偶极子',en:'ELECTRIC DIPOLE',category:'静电场',tags:['电偶极矩','外加电场','力矩','取向稳定性'],desc:'匀强电场中的力矩与取向稳定性',minutes:'约 6 分钟',
  formula:'<span><span class="vec">p</span> = q<span class="vec">d</span></span><span><span class="vec">τ</span> = <span class="vec">p</span> × <span class="vec">E</span></span>',statement:'电偶极矩从负电荷指向正电荷。匀强电场中的两端受力等大反向，合力为零，力矩随偶极取向改变。'},
 {id:'conductor',title:'静电场中的导体',en:'CONDUCTORS',category:'静电平衡与屏蔽',tags:['静电平衡','静电感应','空腔导体','接地','静电屏蔽'],desc:'从带电导体到空腔内外的静电屏蔽',minutes:'约 7 分钟',question:'电场能穿过封闭的金属壳吗？',model:'球形导体处于静电平衡，空腔与球面同心。'},
 {id:'induction',title:'法拉第电磁感应定律',en:'FARADAY’S LAW',category:'电磁感应',tags:['磁铁','线圈','楞次定律','磁通量','感应电流'],desc:'拖动磁铁，观察磁通量变化与感应电流',minutes:'约 6 分钟',question:'磁铁停在线圈内，电流计还会偏转吗？',formula:'<span>ℰ = −N dΦ/dt</span><span>Φ = ∫<sub>S</sub> <span class="vec">B</span> · d<span class="vec">S</span></span>',statement:'磁通量变化越快，感应电动势的绝对值越大。负号体现楞次定律。'},
 {id:'emf',title:'动生电动势与感生电动势',en:'MOTIONAL & INDUCED EMF',category:'电磁感应',tags:['导体棒','运动电荷','感生电场','涡旋电场','螺线管'],desc:'运动的导体棒与变化磁场中的闭合电场线',minutes:'约 8 分钟',question:'拿走导线，感生电场还存在吗？',formula:'<span>ℰ<sub>动</sub> = ∮ (<span class="vec">v</span> × <span class="vec">B</span>) · d<span class="vec">ℓ</span></span><span>ℰ<sub>感</sub> = ∮ <span class="vec">E</span><sub>感</sub> · d<span class="vec">ℓ</span></span>',statement:'导体在磁场中运动可产生动生电动势。随时间变化的磁场激发感生电场，沿闭合路径可产生感生电动势。'},
 {id:'photoelectric',title:'光电效应',en:'PHOTOELECTRIC EFFECT',category:'早期量子论',tags:['光电效应','爱因斯坦光电方程'],desc:'光电子的逸出条件与光电管的伏安特性',minutes:'约 5 分钟',question:'增强低于截止频率的光，能否使电子逸出？',model:'光电管教学实验，外加电压为收集极相对光阴极的电压。伏安曲线采用理想化收集模型，非材料实测数据。',formula:'<span>hν = W + K<sub>max</sub></span><span>eU<sub>止</sub> = K<sub>max</sub></span>',statement:'是否发生光电发射由频率与逸出功共同决定。高于截止频率时，比较频率和光强对能量与电子数量的不同影响。'},
 {id:'matterwave',title:'德布罗意波与不确定关系',en:'MATTER WAVES',category:'量子力学初步',tags:['德布罗意波','不确定关系','电子衍射','单缝衍射','多晶薄膜','衍射环'],desc:'电子衍射环与单缝中的横向动量展宽',minutes:'约 7 分钟',question:'把电子限制在更窄的狭缝内，横向动量分布会怎样变化？',model:'电子由静止经 电压 U 加速，采用非相对论近似；单缝只讨论远场角分布。',formula:'<span>λ = h/p</span><span>Δx Δp<sub>x</sub> ≥ ℏ/2</span>',statement:'物质粒子具有波动性。标准差定义的不确定关系限定位置与动量分布；狭缝衍射可直观比较定位尺度与动量展宽。'}
];

const topics=[
 {id:'gauss',no:'01',title:'高斯定理',en:'GAUSS’S LAW',category:'静电场',tags:['电场强度通量','静电场的高斯定理'],question:'面外电荷移动时，局部电场与净通量会一起改变吗？',desc:'闭合曲面的电通量与对称电场的求解',minutes:'约 6 分钟',
  predict:'保持面内电荷不变，移动面外电荷。你预测 P 点场强和净通量各会怎样？',explain:'用“全部电荷”与“面内净电荷”解释观察结果，再举一个通量为零而场非零的例子。',
  
  model:'电场由全部电荷共同决定；净通量只取决于面内净电荷。'},
 {id:'capacitor',no:'02',title:'电容与电容器',en:'CAPACITANCE',category:'静电场中的介质',tags:['电容和电容器'],question:'插入介质后，电容增大；电荷量和电压一定都增大吗？',desc:'电容的几何因素、介质与外部约束',minutes:'约 5 分钟',
  predict:'先分别预测：连接恒压电源和断开电源后，继续插入介质，Q、U 如何变化？',explain:'哪一个量由结构和介质决定？哪一个量由外部约束保持不变？请用 C=Q/U 说明。',
  
  model:'理想平行板、线性均匀介质，忽略边缘效应与漏电。介质可覆盖部分面积和部分厚度，以串、并联等效关系计算。装置画法仅为示意。'},
 {id:'ampere',no:'03',title:'磁场的安培环路定理',en:'AMPÈRE’S LAW',category:'稳恒磁场',tags:['磁场的安培环路定理'],question:'怎样根据电流分布的对称性选择安培环路？',desc:'根据电流分布的对称性选择环路，求解磁场',minutes:'约 8 分钟',
  
  model:'真空稳恒磁场。穿过电流按环路绕向与右手螺旋法则取代数和；无限长、密绕与无限大模型仅在所标理想条件下使用。'},
 {id:'particle',no:'04',title:'磁场中的带电粒子',en:'LORENTZ FORCE',category:'磁场对运动电荷的作用',tags:['磁场对运动电荷的作用'],question:'磁场使粒子轨迹弯曲，为什么速率仍可以保持不变？',desc:'入射方向与直线、螺旋、圆周运动',minutes:'约 6 分钟',
  predict:'保持质量、电荷量和磁场不变，初速加倍时，半径与周期分别怎样变化？',explain:'再改变入射角，比较垂直分速度和平行分速度的作用。磁力是否改变粒子的动能？',
  
  model:'匀强磁场沿 +z，|q|=e、m=mₚ。负电荷仍取相同质量，不代表电子。忽略电场、重力、碰撞、辐射及相对论效应。动画慢放并以 T 为时间单位；θ=0 时 T 仅为回旋特征时间，直线运动没有轨道周期。'},
 {id:'bohr',no:'05',title:'氢原子能级',en:'HYDROGEN SPECTRUM',category:'早期量子论',tags:['氢光谱与玻尔氢原子模型','电子排布','主量子数','副量子数','磁量子数','轨道角动量','自旋','壳层结构','洪特规则'],question:'一条谱线的波长，由某个能级的能量决定，还是由能级差决定？',desc:'能级跃迁、四个量子数与原子壳层结构',minutes:'约 5 分钟',
  predict:'比较 3→2 与 4→2 两次发射。哪次光子能量更大，波长更短？先说明预测依据。',
  explain:'观察能级差和波长，再解释：为什么高能级越来越密集？负的能级能量表示什么？',
  
  model:'氢原子玻尔能级近似 Eₙ=−E₀/n²；零点为无限远处电子与质子相对静止的状态。主图按能量数值定位，右侧单独放大高能级。忽略精细结构、约化质量修正、强度与线宽；能级箭头不表示电子的空间轨迹。'}
];
const probabilityTopic={
 id:'probability',title:'波函数与概率密度',en:'WAVE FUNCTION & PROBABILITY',
 category:'量子力学初步',tags:['波函数','概率密度','波函数的概率解释','一维无限深势阱','区间概率','归一化'],
 desc:'从一维势阱中的位置测量理解概率密度',
 minutes:'约 7 分钟',
 question:'波函数为负的位置，概率密度也会是负的吗？',
 model:'一维无限深势阱中的归一化定态。'
};
topics.push(...extraTopics,blackbodyTopic,probabilityTopic);
const topicOrder=['efield','gauss','potential','dipole','conductor','capacitor','biot','ampere','particle','coil','induction','emf','inductance','blackbody','photoelectric','compton','bohr','matterwave','probability'];
topics.sort((a,b)=>topicOrder.indexOf(a.id)-topicOrder.indexOf(b.id));topics.forEach((t,i)=>t.no=String(i+1).padStart(2,'0'));
let current='home',cleanup=function(){},toastTimer;
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function fmt(n,d){if(!Number.isFinite(n))return '—';return n.toFixed(d===undefined?2:d).replace(/^-0\.00$/,'0.00');}
function toast(s){$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(function(){$('#toast').classList.remove('show');},2500);}
function download(name,content,type){const blob=new Blob([content],{type:type||'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url);},2000);}
function label(x,y,str,size,color,anchor){return '<text x="'+x+'" y="'+y+'" font-size="'+(size||17)+'" fill="'+(color||INK)+'" style="fill:'+(color||INK)+'" text-anchor="'+(anchor||'middle')+'">'+esc(str)+'</text>';}
function line(x,y,X,Y,color,width,dash){return '<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+(color||BLUE)+'" stroke-width="'+(width||2)+'" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';}
function arrow(x,y,X,Y,color,width){const a=Math.atan2(Y-y,X-x),len=9;return line(x,y,X,Y,color,width)+
 '<path d="M'+X+','+Y+' L'+(X-len*Math.cos(a-.4))+','+(Y-len*Math.sin(a-.4))+' L'+(X-len*Math.cos(a+.4))+','+(Y-len*Math.sin(a+.4))+' Z" fill="'+(color||BLUE)+'"/>';}
function circle(x,y,r,fill,stroke,width,dash){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(fill||'none')+'" stroke="'+(stroke||BLUE)+'" stroke-width="'+(width||2)+'" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';}
function path(points,color,width,dash){if(!points.length)return '';return '<path d="'+points.map(function(p,i){return(i?'L':'M')+fmt(p[0],2)+','+fmt(p[1],2);}).join(' ')+'" fill="none" stroke="'+(color||BLUE)+'" stroke-width="'+(width||2)+'" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';}
function svg(content,extra){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 490" role="img" aria-label="'+esc(extra||'物理模型与定量图示')+'"><rect width="880" height="490" fill="#fbfdff"/>'+content+'</svg>';}
// The card glyphs use one drawing scale. Draw charge signs in paths so they
// remain legible even when no math font is installed on the classroom PC.
function preview(id){
 const blue='#1763ac',navy='#173f6c',aqua='#13817f',orange='#cc5924',light='#83acce';
 const ring=(x,y,r,c,w=3,dash)=>circle(x,y,r,'none',c,w,dash);
 const dot=(x,y,r,c)=>circle(x,y,r,c,'white',2.4);
 const arc=(d,c,w=3,fill='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'"/>';
 const vec=(x,y,dx,dy,c=blue,w=4)=>vectorArrow(x,y,dx,dy,c,w);
 const sign=(x,y,pos,size=8,c='white')=>line(x-size,y,x+size,y,c,3.4)+(pos?line(x,y-size,x,y+size,c,3.4):'');
 const charge=(x,y,pos,r=16)=>dot(x,y,r,pos?orange:blue)+sign(x,y,pos,r*.43);
 const wave=(x,y,dx,dy,n,amp,c)=>{
  const len=Math.hypot(dx,dy);
  return path(Array.from({length:91},(_,i)=>{
   const t=i/90,h=amp*Math.sin(n*2*Math.PI*t)/len;
   return [x+dx*t-dy*h,y+dy*t+dx*h];
  }),c,3.6);
 };
 const axis=()=>line(21,149,205,149,light,2.5)+line(21,149,21,22,light,2.5);
 let s='';
 switch(id){
  case 'efield': {
   // Follow the field of equal and opposite point charges from the midplane.
   for(const h of [-67,-34,0,34,67]){
    let x=110,y=88+h;
    const left=[[x,y]];
    for(let j=0;j<150&&Math.hypot(x-48,y-88)>10;j++){
     const u=Math.hypot(x-48,y-88)**-3,v=Math.hypot(x-172,y-88)**-3;
     const ex=(x-48)*u-(x-172)*v,ey=(y-88)*(u-v),step=2/Math.hypot(ex,ey);
     x-=step*ex;y-=step*ey;left.push([x,y]);
    }
    s+=path([...left.slice().reverse(),...left.map(([px,py])=>[220-px,py])],blue,3);
    s+=vec(94,88+h,24,0,blue);
   }
   s+=charge(48,88,true)+charge(172,88,false);break;
  }
  case 'gauss': {
   s=circle(110,88,56,'#d5eafa',blue,3,'7 6')+
    '<ellipse cx="110" cy="88" rx="56" ry="19" stroke="'+light+'" fill="none" stroke-width="2.6" stroke-dasharray="5 5"/>';
   for(let i=0;i<10;i++){
    const a=Math.PI*i/5;
    s+=vec(110+22*Math.cos(a),88+22*Math.sin(a),57*Math.cos(a),57*Math.sin(a),navy,3);
   }
   s+=charge(110,88,true);break;
  }
  case 'potential': {
   for(let i=0;i<4;i++)s+='<rect x="'+(30+40*i)+'" y="29" width="40" height="118" fill="'+['#bbd9f4','#cbe3f9','#dbedfc','#f2f9ff'][i]+'"/>';
   for(const x of [70,110,150])s+=line(x,24,x,152,aqua,3,'6 7');
   for(const y of [49,88,127])s+=vec(42,y,136,0,blue,3.6);
   s+=line(30,26,30,150,orange,7)+line(190,26,190,150,blue,7);
   s+=sign(30,12,true,6,orange)+sign(190,12,false,6,blue);break;
  }
  case 'dipole':
   for(const y of [30,71,112,153])s+=vec(22,y,176,0,light,2.4);
   s+=line(68,121,152,55,navy,7)+vec(47,121,-35,0,blue,5)+vec(173,55,35,0,orange,5)+
    vec(72,91,51,-40,aqua,4.5)+charge(68,121,false,18)+charge(152,55,true,18);break;
  case 'conductor':
   s=circle(110,88,64,'#a9cde9',blue,3.5)+circle(110,88,40,'#f8fcff',navy,3)+charge(110,88,true,14);
   for(let i=0;i<6;i++){
    const a=(i+.5)*Math.PI/3;
    s+=sign(110+31*Math.cos(a),88+31*Math.sin(a),false,5,blue);
    s+=sign(110+75*Math.cos(a),88+75*Math.sin(a),true,5,orange);
   }
   break;
  case 'capacitor':
   s=arc('M25 129L62 108H196L159 129V137H25Z',blue,3,'#b3d6f4')+
     arc('M25 129L62 108H196L159 129Z',blue,3,'#d2e7fb')+
     arc('M25 59L62 38H196L159 59Z',orange,3,'#fff5e9')+
     arc('M25 59H159L196 38V46L159 67H25Z',orange,3,'#ed9b6a');
   for(const x of [54,93,132])s+=sign(x,48,true,6,orange)+sign(x,149,false,7,blue)+vec(x,74,0,42,blue,3.5);
   break;
  case 'biot':
   for(let i=0;i<17;i++){
    const x=30+10*i,h=39/(1+((i-11)/3.35)**2)**1.5;
    s+=line(x,151,x,151-h,i===5?orange:blue,6);
   }
   s+=line(21,91,199,91,navy,6)+vec(61,91,38,0,orange,7)+vec(80,85,50,-43,aqua,3.5)+
    normalSymbol(142,31,true,blue,14)+line(142,52,142,90,light,2.6,'5 7');break;
  case 'ampere':
   for(const [r,c] of [[41,blue],[69,aqua]]){
    s+=ring(110,88,r,c,3.2,r===69?'10 6':undefined);
    s+=vec(122,88-r,-23,0,c)+vec(98,88+r,23,0,c);
   }
   s+=normalSymbol(110,88,true,orange,16);break;
  case 'particle': {
   // Oblique projection. Lighter rear arcs distinguish the depth of each turn.
   const orbit=t=>[32+156*t-24*Math.sin(5*Math.PI*t),88+46*Math.cos(5*Math.PI*t)];
   s+=vec(17,88,189,0,light,3.2);
   for(const i of [1,3,0,2,4]){
    const pts=Array.from({length:41},(_,j)=>orbit((i+j/40)/5));
    s+=path(pts,i%2?light:blue,i%2?3.4:4.5);
   }
   s+=dot(188,42,10,orange);
   s+=vec(33,22,77,0,aqua,3.5);break;
  }
  case 'coil':
   for(const y of [32,88,144])s+=vec(17,y,186,0,light,2.5);
   s+=line(64,59,156,117,navy,8)+vec(64,56,0,-43,orange,4.5)+vec(156,120,0,43,orange,4.5)+
    normalSymbol(64,59,true,navy,14)+normalSymbol(156,117,false,navy,14)+vec(110,88,34,-54,aqua,5);break;
  case 'induction': {
   const ring=x=>'<ellipse cx="'+x+'" cy="89" rx="15" ry="53" stroke="'+orange+'" fill="none" stroke-width="4"/>';
   for(const x of [127,143,159,175])s+=ring(x);
   s+='<rect x="17" y="69" width="52" height="40" rx="4" fill="'+blue+'"/><rect x="66" y="69" width="52" height="40" rx="4" fill="#d65645"/>'+label(40,96,'S',21,'white')+label(92,96,'N',21,'white')+vec(21,48,72,0,navy,4);
   s+=arc('M127 142 V157 H175 V142',navy,3)+dot(151,155,14,'white',navy,3)+vec(151,161,-5,-16,navy,2.5);break;
  }
  case 'emf':
   for(const x of [52,89,126])for(const y of [65,106]){
    s+=line(x-5,y-5,x+5,y+5,light,3)+line(x-5,y+5,x+5,y-5,light,3);
   }
   s+=arc('M185 37H29V137H185',navy,5)+line(151,24,151,150,orange,9)+
    vec(163,87,43,0,orange,4.6)+vec(103,37,-47,0,blue,4)+vec(58,137,47,0,blue,4);break;
  case 'inductance':
   for(const [x0,count,r,c] of [[38,11,49,blue],[81,5,31,orange]]){
    for(let i=0;i<count;i++)s+='<ellipse cx="'+(x0+i*14.5)+'" cy="87" rx="11" ry="'+r+'" fill="none" stroke="'+c+'" stroke-width="3.2"/>';
   }
   s+=vec(12,87,196,0,aqua,4)+line(70,87,70,144,orange,3)+line(150,87,150,144,orange,3)+
    dot(70,149,6,orange)+dot(150,149,6,orange);break;
  case 'blackbody': {
   s=axis();
   const peak=P.blackbody(5800).peakPerMicron;
   for(const [t,c] of [[4600,blue],[5300,aqua],[5800,orange]]){
    const pts=Array.from({length:121},(_,j)=>[23+1.5*j,148-124*P.planckExitance((.09+j*.015)*1e-6,t)*1e-6/peak]);
    s+=path(pts,c,3.6);
   }
   break;
  }
  case 'photoelectric':
   s+='<rect x="19" y="60" width="182" height="89" rx="40" fill="#f6fbff" stroke="'+light+'" stroke-width="3"/>';
   s+=line(62,76,62,133,blue,8)+line(163,76,163,133,navy,8)+wave(133,14,-67,72,3,7,orange);
   for(const [x,y] of [[86,99],[105,122]])s+=vec(x,y,43,0,blue,3.5)+dot(x,y,7,blue);
   s+=sign(39,105,false,6,blue)+sign(183,105,true,6,orange);break;
  case 'compton':
   s+=wave(14,88,84,0,4,8,blue)+wave(105,84,53,-63,3,7,orange)+vec(156,23,10,-12,orange)+
    vec(103,88,87,49,aqua,4)+dot(103,88,10,navy)+line(124,88,204,88,light,2.4,'5 6');break;
  case 'bohr':
   for(let n=1;n<=4;n++)s+=line(26,13+132/(n*n),194,13+132/(n*n),blue,n<3?4:2.6);
   s+=vec(69,46,0,96,orange,5)+dot(69,46,8,orange)+wave(88,91,99,0,4,10,aqua);break;
  case 'matterwave':
   for(const x of [21,39,57,75])s+=line(x,39,x,137,blue,3.3);
   s+=line(91,20,91,68,navy,7)+line(91,108,91,156,navy,7);
   for(const r of [23,45,67,89])s+=arc('M'+(91+r*.707)+' '+(88-r*.707)+'a'+r+' '+r+' 0 0 1 0 '+(r*1.414),blue,3);
   s+=vec(29,88,49,0,orange,4);break;
  case 'probability': {
   const L=32,R=188,b=145,y=x=>b-87*Math.sin(2*Math.PI*(x-L)/(R-L))**2;
   const pts=Array.from({length:121},(_,i)=>[L+(R-L)*i/120,y(L+(R-L)*i/120)]);
   s+=line(L,b,R,b,light,3)+line(L,24,L,b,navy,6)+line(R,24,R,b,navy,6);
   s+=arc('M110 145 '+pts.slice(60).map(([x,v])=>'L'+x+' '+v.toFixed(2)).join(' ')+' Z','none',0,'#9bdcd7')+path(pts,blue,4);
   for(let k=0;k<2;k++)for(let i=-4;i<=4;i++){
    const x=L+39+k*78+i*6;
    for(let j=0;j<5-Math.abs(i);j++)s+=dot(x,22+j*5.3,1.9,aqua);
   }
   break;
  }

 }
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 175" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+s+'</svg>';
}
function renderNav(){ $('#topic-count').textContent=topics.length+' 个主题'; $('#topic-nav').innerHTML='<a class="nav-item '+(current==='home'?'active':'')+'" href="#home"><span class="nav-no">⌂</span><span>学习首页<em>选择一个可视化主题</em></span></a>'+topics.map(function(t){return '<a class="nav-item '+(current===t.id?'active':'')+'" href="#'+t.id+'" '+(current===t.id?'aria-current="page"':'')+'><span class="nav-no">'+t.no+'</span><span>'+t.title+'<em>'+t.category+'</em></span></a>';}).join('');}
function home(){
 $('#topic-nav').scrollTop=0;
 $('#topic-nav').scrollLeft=0;
 const art='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 280" aria-hidden="true"><defs><pattern id="hero-grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" fill="none" stroke="#e1eaf1" stroke-width=".7"/></pattern></defs><rect x="15" y="8" width="420" height="260" rx="18" fill="url(#hero-grid)"/><ellipse cx="230" cy="135" rx="153" ry="62" transform="rotate(-28 230 135)" fill="none" stroke="#a8c5da" stroke-width="1.3"/><ellipse cx="230" cy="135" rx="102" ry="102" fill="none" stroke="#1763a6" stroke-width="1.2" stroke-dasharray="5 5"/><ellipse cx="230" cy="135" rx="146" ry="61" transform="rotate(35 230 135)" fill="none" stroke="#b6ccd9" stroke-width="1.2"/><circle cx="230" cy="135" r="15" fill="#eaf3fa" stroke="#1763a6"/><text x="230" y="141" font-family="Georgia" font-size="21" text-anchor="middle" fill="#1763a6">+</text><circle cx="337" cy="65" r="6" fill="#c46935"/><circle cx="146" cy="173" r="5" fill="#1763a6"/><path d="M78 220H149M78 213V227M149 213V227" stroke="#9cb3c2" fill="none"/><text x="114" y="244" text-anchor="middle" font-size="22" fill="#708697">模型 · 观察 · 解释</text><text x="425" y="226" text-anchor="end" font-family="Georgia" font-size="28" fill="#1763a6">E = hν</text></svg>';
 $('#main').innerHTML='<section class="home-hero"><div><div class="eyebrow">ELECTROMAGNETISM & MODERN PHYSICS</div><h1>看见变化，<span>理解物理</span></h1><div class="hero-labels"><span>'+topics.length+' 个学习主题</span><span>即时联动</span><span>交互演示</span></div></div><div class="hero-art">'+art.replace(/<text[\s\S]*?<\/text>/g,'')+'</div></section><div class="section-line"><div><h2>选择一个主题，开始观察</h2><small>按主题或物理量查找。</small></div><label class="search-wrap"><span aria-hidden="true">⌕</span><input id="topic-search" type="search" placeholder="搜索主题或问题" aria-label="搜索主题或问题"></label></div><section class="topic-grid" id="topic-grid" aria-label="可视化学习主题"></section>';
 function cards(query){const ts=topics.filter(function(t){return(t.title+t.desc+t.question+t.tags.join('')).toLowerCase().includes(query.toLowerCase());});$('#topic-grid').innerHTML=ts.length?ts.map(function(t){return '<a class="topic-card" href="#'+t.id+'"><div class="card-art">'+preview(t.id)+'</div><div class="card-content"><span class="card-meta">'+t.no+' / '+t.category+'</span><h3>'+t.title+'</h3><p>'+t.desc+'</p><div class="card-bottom"><small></small><span>进入学习 <b>↗</b></span></div></div></a>';}).join(''):'<p class="empty-search">没有匹配的主题。可以试试“通量”“介质”“轨迹”或“能级”。</p>';}
 cards('');$('#topic-search').addEventListener('input',function(e){cards(e.target.value);});
}
// Slider positions are normalized controls for the drawing. Only the physical relation is shown.
function settingText(id,v,lo,hi){
 const t=(v-lo)/(hi-lo),band=(...words)=>words[Math.max(0,Math.min(words.length-1,Math.floor(t*words.length)))];
 if(['e-q1','e-q2','ec-density','c-q','c-Q'].includes(id))return !v?'不带电':(v>0?'正':'负')+' · '+(Math.abs(v)<hi*.4?'较小':Math.abs(v)>hi*.68?'较大':'适中');
 if(id==='ph-intensity')return !v?'关灯':band('较弱','适中','较强');
 if(id==='li-time')return band('开始','前段','中段','后段','末段');
 if(id==='r-length'||id==='ec-size')return band('较小','适中','较大');
 if(id==='i-B'||id==='p-field'||id==='mc-field'||id==='v-strength'||id==='c-E0')return !v?'零':band('较弱','适中','较强');
 if(id==='a-x1')return band('靠左','左侧','靠近中心');
 if(id==='a-x2')return band('靠近中心','右侧','靠右');
 if(id==='a-x3'||id==='g-ex')return band('靠近边界','适中','远离边界');
 if(['mc-angle','dp-azimuth','dp-angle'].includes(id))return v===0?'沿参考方向':v===90?'正交':v===180?'反向':v===270?'反向正交':v===360?'一周':v<90?'第一象限':v<180?'第二象限':v<270?'第三象限':'第四象限';
 if(['p-angle','cp-angle'].includes(id))return v===0?'同向':v===90?'垂直':v===180?'反向':v<90?'锐角':'钝角';
 if(id==='c-kappa')return v===1?'与真空相同':band('较小','适中','较大');
 if(['c-fill','c-thickness'].includes(id))return !v?'未填入':t>=1?'全部':band('少量','部分','大部分');
 if(['bs-z','ec-height'].includes(id)&&!v)return '圆心';
 if(id==='ph-voltage')return v===0?'无偏压':v<0?'反向偏压':'正向偏压';
 if(id==='i-v')return v===0?'静止':v<0?'向左':'向右';

 if(['g-radius','a-radius'].includes(id))return band('靠近中心','中间','远离中心');
 if(['e-py','v-y','dp-y'].includes(id))return t===.5?'居中':band('靠下','偏下','中部','偏上','靠上');
 if(/-(px|x|x1|x2|x3|a|b|plane|in)$/.test(id))return t===.5?'居中':band('靠左','偏左','中部','偏右','靠右');
 if(['ec-element','bs-selected'].includes(id))return band('起始处','靠前','中部','靠后','末端');
 if(/-(phase|time)$/.test(id))return band('开始','前段','中段','后段','末段');
 if(id==='r-beta'||id==='p-speed')return !v?'静止':band('较慢','适中','较快');
 if(/-(r|rho|height|distance|z|ex)$/.test(id))return band('较近','适中','较远');
 if(/-(primary|secondary|turns|N)$/.test(id))return band('较少','适中','较多');
 if(/-(temperature|frequency|voltage)$/.test(id))return band('较低','适中','较高');
 if(/-(duration|lambda|L)$/.test(id))return band('较短','适中','较长');
 if(!v)return '零';
 return band('较小','适中','较大');
}
function range(id,name,value,min,max,step){
 const hint=settingText(id,+value,min,max);
 return '<div class="control"><label for="'+id+'">'+name+'<output id="'+id+'-out" for="'+id+'">'+hint+'</output></label><input type="range" id="'+id+'" aria-label="'+name+'" aria-valuetext="'+hint+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"></div>';
}
function describeSetting(id,txt){const el=$('#'+id),out=$('#'+id+'-out');if(out)out.textContent=txt;if(el)el.setAttribute('aria-valuetext',txt);}
function relations(...rows){
 results(rows.map(([name,value,magnitude])=>{
  const gauge=magnitude===undefined?'':'<span class="trend-rail" aria-hidden="true"><i style="width:'+100*Math.max(0,Math.min(1,magnitude))+'%"></i></span>';
  return '<div class="result relation"><span class="result-label">'+name+'</span><strong>'+value+'</strong>'+gauge+'</div>';
 }).join(''));
}
function relativeSize(value,reference){return Math.abs(value)/(Math.abs(value)+reference);}
function sense(value,positive,negative,zero='零'){return Math.abs(value)<1e-10?zero:value>0?positive:negative;}
function symbolicSteps(steps){return '<ol class="derivation-steps">'+steps.map(([title,body])=>'<li><b>'+title+'</b><p class="step-math">'+body+'</p></li>').join('')+'</ol>';}
function observationButton(){return '<section class="extra-observation"><h3>观察结论</h3><div id="x-conclusion" class="conclusion-space" aria-live="polite"></div><button class="button reveal-button" id="x-reveal">点击得到结论</button></section>';}
function symbolicActions(steps,conclusion,live=false){
 const target=$('#results');
 target.classList.add('symbolic-work');
 target.setAttribute('aria-label','物理关系与推导');
 const toggle='<button class="button primary extra-derive" id="x-derive" aria-controls="x-derivation" aria-expanded="false">展开推导</button>';
 target.innerHTML=(live?'':toggle)+'<section class="inline-derivation" id="x-derivation" '+(live?'':'hidden')+'></section>';
 const body=$('#x-derivation'),button=$('#x-derive');
 const paint=()=>{body.innerHTML=steps();};
 if(button)button.onclick=()=>{body.hidden=!body.hidden;button.textContent=body.hidden?'展开推导':'收起推导';button.setAttribute('aria-expanded',String(!body.hidden));if(!body.hidden)paint();};
 $('#x-reveal').onclick=()=>{$('#x-conclusion').textContent=conclusion();$('#x-reveal').hidden=true;};
 return ()=>{if(!body.hidden)paint();$('#x-conclusion').textContent='';$('#x-reveal').hidden=false;};
}
function select(id,name,options,value){return '<div class="control"><label for="'+id+'">'+name+'</label><select id="'+id+'">'+options.map(function(o){return '<option value="'+o[0]+'" '+(String(o[0])===String(value)?'selected':'')+'>'+o[1]+'</option>';}).join('')+'</select></div>';}
function output(id,value,unit){const el=$('#'+id);if(el&&el.getAttribute('type')==='range')describeSetting(id,settingText(id,+el.value,+el.getAttribute('min'),+el.getAttribute('max')));else if($('#'+id+'-out'))$('#'+id+'-out').textContent=value+(unit||'');}
function result(name,value,unit){return '<div class="result"><span class="result-label">'+name+'</span><strong>'+value+'</strong><span class="unit">'+(unit||'')+'</span></div>';}
function results(content){$('#results').innerHTML=content;}

function quizQuestion(prompt,options,correct,feedback){
 return {prompt,options,correct,feedback};
}
const quizBank={
 efield:[
  quizQuestion('两个非零电场在一点大小相等、方向相反。该点合电场是多少？',
   ['为零。','等于两者大小之和。','等于其中较大者。'],0,'场强是矢量。大小相等、方向相反的两个矢量相加为零。'),
  quizQuestion('把两个等量正点电荷放在同一直线上，其中点处的合场如何？',
   ['指向左侧的正电荷。','为零。','指向右侧的正电荷。'],1,'中点到两个正电荷等距。两个电场都指向远离各自正电荷的方向，等大反向。'),
  quizQuestion('若两个等量异号点电荷都存在，它们连线中点的合场指向哪里？',
   ['垂直于两电荷连线。','从负电荷指向正电荷。','从正电荷指向负电荷。'],2,'在中点，正电荷的场远离正电荷，负电荷的场指向负电荷，两个分场同向。')
 ],
 'efield/continuous':[
  quizQuestion('均匀带电长直线切成长度为 dl 的小段，线电荷密度为 λ。这个微元的电荷是多少？',
   ['dq = λ dl。','dq = λ/dl。','dq = λ dl²。'],0,'线电荷密度乘以线元长度得到电荷量。小段足够短时，可用位于其中点的点电荷近似。'),
  quizQuestion('半径为 R、总电荷量为 Q（Q ≠ 0）的均匀带电圆环，当 P 在圆环中心时，场强大小应为多少？',
   ['k|Q|/R²。','0。','2k|Q|/R²。'],1,'任取一个弧元，圆环上总能找到与它相对的等量弧元。两者在圆心产生的电场等大反向，逐对抵消，合场强为零。'),
  quizQuestion('在均匀薄圆盘上取半径 r、径向宽度 dr 的窄环带。要计算它的电荷 dq，应该用哪个面积？',
   ['πr²。','2πr。','2πr dr。'],2,'窄环带面积等于圆周长乘径向宽度：dS = 2πr dr，因此 dq = σ dS。环上各电荷元到轴上 P 等距。')
 ],
 potential:[
  quizQuestion('在平行板之间沿电场线的箭头方向移动，电势如何变化？',
   ['下降。','升高。','保持不变。'],0,'沿电场方向走时，ΔV = −EΔx，向右移动对应正的 Δx 和负的 ΔV。'),
  quizQuestion('理想平行板之间，电场线和等势面相交，它们在交点处的方向关系是？',
   ['平行。','电场线垂直于等势面。','夹角随试验电荷改变。'],1,'电场沿等势面的法线方向。沿面内移动时，位移在电场方向上的分量为零。'),
  quizQuestion('沿本页矩形走完一圈，回到 A 点。所有路段的电势变化相加是多少？',
   ['等于 A 到 B 的电势变化。','取决于路径的总长度。','零。'],2,'每段的终点都是下一段的起点。各段电势变化相加等于最终电势减去初始电势，回到 A 时两者相同。')
 ],
 biot:[
  quizQuestion('电流沿纸面向右，P 在直导线上方。各电流元在 P 点产生的磁场指向哪里？',
   ['都垂直纸面向外。','都垂直纸面向内。','两端的贡献方向相反。'],0,'按右手定则，向右的电流元与指向 P 的径矢叉乘，结果都指向纸面外。'),
  quizQuestion('一根无限长直导线通有恒定电流。导线周围各点的磁感应强度方向与导线有怎样的关系？',
   ['沿着直导线。','垂直于直导线。','不一定，有时平行，有时垂直。'],1,'磁感线是垂直于导线的平面内、以导线与该平面的交点为圆心的同心圆。各点的磁场沿圆周切线，具体指向由右手螺旋定则确定。'),
  quizQuestion('真空中，一根无限长直导线通有恒定电流。在导线外，离导线越远，磁感应强度的大小如何变化？',
   ['越远越大。','保持不变。','越远越小。'],2,'导线外的磁感应强度大小为 B = μ₀|I|/(2πr)。当电流不变时，B 与到导线轴线的垂直距离 r 成反比。')
 ],
 'biot/loop':[
  quizQuestion('圆环轴线上一个偏离圆心的点，一对相对电流元的磁场怎样合成？',
   ['横向相加，轴向抵消。','横向抵消，轴向相加。','两个矢量完全抵消。'],1,'对称位置的电流元在轴线上给出等大反向的横向分量和同向的轴向分量。'),
  quizQuestion('P 移到圆心时，单个电流元的磁场朝哪个方向？',
   ['沿圆环轴线。','沿半径。','沿切线。'],0,'圆心处径矢和电流元都在圆环平面内，叉积垂直于这个平面。'),
  quizQuestion('保持圆环半径、P 的位置和电流大小固定，反转电流后怎样？',
   ['磁场方向不变。','磁场为零。','磁感应强度大小不变，方向反转。'],2,'电流反转使所有电流元的磁场都反向，合场也反向。')
 ],
 coil:[
  quizQuestion('匀强磁场中，载流矩形线圈的合力为零，为什么仍可能转动？',
   ['磁力必定存在合力。','一对反向的安培力可以有不同的作用线。','线圈中没有电流。'],1,'等大反向的力可以形成力偶，合力为零时合力矩仍可非零。'),
  quizQuestion('线圈的匝数、面积不变，磁矩与匀强磁场始终垂直。磁力矩大小与电流大小 I、磁感应强度大小 B 有什么关系？',
   ['只与 I 成正比，与 B 无关。','与 I 成正比，与 B 成反比。','与 I 和 B 的乘积成正比。'],2,'磁力矩大小为 NISB sin θ。磁矩垂直于磁场时，sin θ = 1，因此保持 N、S 不变，磁力矩大小与 IB 成正比。'),
  quizQuestion('磁矩与磁场同向和反向时，力矩均为零。其中哪一种取向稳定？',
   ['同向。','反向。','两者均稳定。'],0,'同向时势能最低。轻微偏转会产生回复力矩，反向时则产生使偏差增大的力矩。')
 ],
 inductance:[
  quizQuestion('线圈几何及介质固定，电流恒为非零值，自感电动势怎样？',
   ['为零。','与电流成正比。','达到最大值。'],0,'此时磁通链恒定，时间导数为零。'),
  quizQuestion('电流沿选定正方向逐渐减小，自感电动势的方向如何？',
   ['沿负方向。','沿正方向。','无法判断。'],1,'变化率为负，ε₁ = −L dI₁/dt 为正，自感作用趋于维持原电流。'),
  quizQuestion('切断电源并立即让线圈通过电阻放电，原先储存在磁场中的能量最终去了哪里？',
   ['全部保存在电源中。','电流刚开始减小时就凭空消失。','在电阻中转化为焦耳热。'],2,'理想线圈与电阻构成闭合放电回路时，电流逐渐衰减，磁场储能最终全部转化为焦耳热。')
 ],
 'inductance/mutual':[
  quizQuestion('开路副线圈中出现互感电动势的直接原因是什么？',
   ['原线圈中有电流。','原线圈产生的磁通链穿过副线圈且随时间变化。','副线圈必须先通电。'],1,'互感电动势由副线圈中原磁场的磁通链变化产生，开路时也能存在。'),
  quizQuestion('固定 M 与正绕向，原线圈的电流变化率加倍，副线圈的互感电动势怎样？',
   ['大小加倍。','大小减半。','保持原值。'],0,'ε₂₁ = −M dI₁/dt。变化率加倍，电动势大小随之加倍。'),
  quizQuestion('保持原线圈电流恒定且非零，转动副线圈时，能否产生互感电动势？',
   ['不能，原线圈电流必须变化。','一定不能，两个线圈没有导线相连。','能，只要穿过副线圈的磁通链发生变化。'],2,'转动会改变互感系数 M。即使 I₁ 恒定，磁通链 MI₁ 也可能随时间变化。')
 ],
 compton:[
  quizQuestion('固定入射波长，哪个散射角 θ 对应最大的康普顿波移？',
   ['θ = 0°','θ = 90°','θ = 180°'],2,'由 Δλ = [h/(mₑc)](1 − cos θ)，当 θ = 180° 时，cos θ = −1，波移最大，Δλ = 2h/(mₑc)。'),
  quizQuestion('保持散射角不变，改变入射波长，近自由电子引起的波长增量怎样变化？',
   ['保持相同。','随入射波长增加而增加。','随入射波长增加而减小。'],0,'波移只含电子康普顿波长和散射角，改变入射波长会移动散射峰的绝对位置。'),
  quizQuestion('光子与静止自由电子碰撞后波长增大，光子减少的能量去了哪里？',
   ['转化为电子的静能。','转化为反冲电子的动能。','能量不守恒。'],1,'在自由电子模型中，光子的能量损失 hc/λ₀ − hc/λ′ 等于电子获得的动能。')
 ],
 dipole:[
  quizQuestion('在匀强电场中，电偶极矩与场方向成锐角，合力和力矩怎样？',
   ['合力为零，力矩不为零。','合力不为零，力矩为零。','合力和力矩都为零。'],0,'两端的等大反向力抵消，但作用线不重合，仍形成使偶极转动的力矩。'),
  quizQuestion('固定偶极子的中心，下面哪种取向在匀强电场中稳定？',
   ['偶极矩与电场反向。','偶极矩与电场同向。','偶极矩与电场垂直。'],1,'同向时势能最低，小偏转会产生使偶极子转回同向的力矩。反向虽也是零力矩，却是势能最高点。'),
  quizQuestion('保持偶极子的取向与匀强电场不变，只平移偶极子的中心。绕中心的力矩怎样？',
   ['变大。','变小。','保持原值。'],2,'匀强电场各处的大小和方向相同，平移时两端受力与相对中心的力臂都不变。')
 ],
 gauss:[
  quizQuestion('一个闭合面所包围的净电荷为零，能确定面上每一点的电场都为零吗？',
   ['能，面内没有净电荷就没有电场。','不能，只能确定净电通量为零。'],1,'净通量取决于面内净电荷，各点电场仍由全部电荷共同决定。'),
  quizQuestion('一个点电荷始终在球形高斯面内。把它从球心移到偏心处，球面的净电通量怎样变化？',
   ['保持不变。','由于不再对称而变为零。','一定增大。'],0,'电荷仍在面内，包围的净电荷保持不变。改变的是场在球面上的分布。'),
 quizQuestion('球形高斯面内有电荷 q₁、q₂，面外有电荷 q₃。通过该面的净电通量如何表示？',
 ['(q₁ + q₂ + q₃)/ε₀。','q₃/ε₀。','(q₁ + q₂)/ε₀。'],2,'只取面内电荷的代数和，面外电荷对闭合面的净通量贡献为零。')
 ],
 'gauss/symmetry':[
  quizQuestion('在均匀带电实心球外求场强，哪个闭合面最容易利用球对称性？',
   ['与带电球同心的球面。','与带电球偏心的球面。','任意方向的长方体面。'],0,'同心球面各点到球心等距，场强大小相同，方向沿球面法线。'),
  quizQuestion('对正电荷均匀分布的实心球，在球内增大同心高斯面的半径 r，场强大小如何变化？',
   ['与 1/r² 成正比。','与 r 成正比。','保持不变。'],1,'球内包围电荷正比于 r³，球面面积正比于 r²，因此 E 正比于 r。'),
  quizQuestion('跨过无限大均匀带电平面放置柱形高斯面，两端面平行于带电平面。哪些部分贡献净通量？',
   ['只有柱侧面。','一个端面和柱侧面。','两个端面，柱侧面贡献为零。'],2,'电场垂直于带电平面，沿柱侧面切向，只有两个端面的法向通量非零。')
 ],
 capacitor:[
  quizQuestion('真空平行板电容器的极板面积保持不变。增大板间距，电容如何变化？忽略边缘效应。',
   ['减小。','增大。','不变。'],0,'由 C₀ = ε₀S/d 可知，面积相同时，板间距越大，电容越小。'),
  quizQuestion('电容器一直连接理想恒压电源。插入电介质使电容增大，极板上自由电荷量的大小如何变化？',
   ['减小。','增大。','不变。'],1,'电源维持 U 不变。由 Q = CU 可知，电容增大时，电源给极板补充电荷。'),
  quizQuestion('已充电的电容器断开电源后，插入电介质使电容增大。忽略漏电，两极板间的电压如何变化？',
   ['不变。','增大。','减小。'],2,'断开后，极板的自由电荷量不变。由 U = Q/C 可知，电容越大，电压越小。')
 ],
 ampere:[
  quizQuestion('用安培环路定理求无限长直导线周围的磁场，哪个环路可让 B 沿环路切向且大小处处相同？',
   ['任意矩形环路。','在垂直导线的平面内，以导线为圆心的圆环路。','平面平行于导线的圆环路。'],1,'无限长直导线的磁场沿方位角方向，在相同半径上大小相同。'),
  quizQuestion('无限长圆柱导体均匀载流。对导体内部的同心圆环路增大半径 r，B 的大小如何变化？',
   ['与 r 成正比。','与 1/r 成正比。','保持不变。'],0,'环内电流随 r² 增大，环路长度为 2πr，因此 B 随 r 成正比。'),
  quizQuestion('对理想无限长密绕螺线管，内部远离线圈表面处的磁感应强度大小为多少？',
   ['μ₀I/(2πr)。','零。','μ₀nI，n 为单位长度匝数。'],2,'理想无限长密绕模型中 B = μ₀nI，内部磁场均匀，方向由绕线电流的右手螺旋关系决定。')
 ],
 particle:[
  quizQuestion('带电粒子斜射入匀强磁场。保持速率不变，初速度与磁场的夹角从锐角逐渐增大，接近 90° 时，回旋半径和螺距怎样变化？',
   ['半径增大，螺距减小。','半径减小，螺距增大。','半径和螺距都增大。'],0,'垂直于磁场的速度分量增大，回旋半径随之增大。沿磁场的速度分量减小，回旋周期不变，所以螺距减小。'),
  quizQuestion('非相对论带电粒子斜射入匀强磁场。保持初速度和粒子性质不变，增大磁感应强度，回旋半径和周期怎样变化？',
   ['半径减小，周期不变。','半径和周期都减小。','半径和周期都增大。'],1,'r = mv⊥/(|q|B)，T = 2πm/(|q|B)。初速度固定时，半径和周期都与磁感应强度大小成反比。'),
  quizQuestion('同一匀强磁场中，两个粒子的质量、电荷量绝对值和斜入射的初速度相同，电荷符号相反。从同一方向观察，哪项正确？',
   ['绕行方向相同，沿磁场的运动方向相反。','绕行方向相反，螺距也不同。','绕行方向相反，回旋半径和螺距相同。'],2,'电荷变号使初始磁力反向，绕行方向随之改变。半径和周期只与电荷量的绝对值有关，沿磁场的速度分量也相同，故螺距相同。')
 ],
 conductor:[
  quizQuestion('静电平衡时，导体材料内部电场为零，能否推出导体电势必为零？',
   ['不能。导体等势，电势数值由条件和零点决定。','能。场强为零时电势也必须为零。'],0,'电场为零说明电势不随位置变化。这个常量的数值还取决于电势零点与边界条件。'),
  quizQuestion('在金属球壳的空腔中心放入正点电荷，达到静电平衡后，空腔和金属内的电场如何？',
   ['空腔内和金属内的电场都为零。','空腔内有电场，金属内的电场为零。','金属内有电场，空腔内的电场为零。'],1,'静电平衡要求导体材料内部的合场为零。腔内有点电荷时，空腔中的一般位置仍有电场。'),
  quizQuestion('将没有接地的封闭金属球壳放在外加静电场中，空腔内没有电荷。反转外加电场后重新达到静电平衡，腔内电场怎样变化？',
   ['跟随外加电场反向。','方向不变，大小减小。','仍为零。'],2,'外表面的感应电荷重新分布，导体仍为等势体。封闭空腔内无电荷，腔内合场仍为零。这种屏蔽无需接地。')
 ],
 induction:[
  quizQuestion('穿过线圈的磁通量恒定且非零，感应电动势是多少？',
   ['零。','随磁通量大小增大。','随线圈面积增大。'],0,'感应电动势取决于磁通量的时间变化率，恒定磁通量的变化率为零。'),
  quizQuestion('保持回路的正绕向不变，按该绕向定义的磁通量正在增加。感应电动势的符号是什么？',
   ['正。','负。','一定为零。'],1,'法拉第定律 ε=−N dΦ/dt。磁通量变化率为正，感应电动势为负。'),
  quizQuestion('每匝磁通量的变化率保持相同，线圈匝数加倍。总感应电动势大小怎样变化？',
   ['变为一半。','保持不变。','变为两倍。'],2,'各匝同向串联时，总感应电动势正比于匝数 N。')
 ],
 emf:[
  quizQuestion('本页导轨上，导体棒以相同速率反向运动，动生电动势如何变化？',
   ['方向反转，大小不变。','方向和大小都不变。','大小变为零。'],0,'其他条件固定时 ε=BLv，v 的符号反转使电动势方向反转。'),
  quizQuestion('导体棒处在恒定匀强磁场中并停止运动，此时动生电动势是多少？',
   ['等于磁场与棒长的乘积。','零。','由回路面积单独决定。'],1,'v=0，磁力项 qv×B 为零，回路的磁通量也不再变化。'),
  quizQuestion('导体棒仍切割磁感线，但导轨回路断开。本页模型怎样显示读数？',
   ['电动势和电流都为零。','电动势和电流都不为零。','可以有电动势，闭合回路电流为零。'],2,'动生电动势来自运动导体中的磁力作用，回路断开后没有持续的闭合电流。')
 ],
 'emf/vortex':[
  quizQuestion('变化磁场激发的感生电场，在移去导体圆环后会怎样？',['仍然存在。','也随之消失。','只在原来有导体的地方存在。'],0,'变化的磁场在空间中激发感生电场，导体提供可移动的电荷。'),
  quizQuestion('从屏幕正面看，管内垂直指向纸内的磁场正在增强。感生电场沿什么方向？',['顺时针。','逆时针。','径向向外。'],1,'取出纸面为正向，磁通量变化率为负，感生电场沿逆时针方向的环流为正。'),
  quizQuestion('理想无限长螺线管内的匀强磁场以恒定的非零速率变化。管外（r > R）感生电场的大小随到管轴距离 r 如何变化？',['与 r 成正比。','与 r 无关。','与 r 成反比。'],2,'管外各同心圆所围的磁通量变化率相同。由 2πr E = πR² |dB/dt|，可得 E = R² |dB/dt|/(2r)，因此 E ∝ 1/r。')
 ],
 blackbody:[
  quizQuestion('某物体的热辐射波长谱峰位于红外，能否断定它不发出可见热辐射？',
   ['能，黑体只辐射谱峰附近的波长。','不能，还要比较可见波段内的辐射强度。'],1,'白炽灯丝的波长谱峰在红外，可见波段仍有明显辐射。只知道峰的位置不足以判断可见光。'),
  quizQuestion('把理想黑体的温度升高，按波长绘制的辐射谱峰向哪边移动？',
   ['向短波方向。','向长波方向。','峰对应的波长保持相同。'],0,'维恩位移定律给出 λ峰T 为常量，温度升高时峰对应的波长缩短。'),
  quizQuestion('理想黑体的温度升高时，全波段的总辐出度 M 如何变化？',
   ['随绝对温度成正比增大。','保持不变，只有谱峰位置改变。','随绝对温度的四次方增大。'],2,'总辐出度是单位面积向外辐射的总功率。由斯特藩–玻尔兹曼定律，M = σT⁴，T 是绝对温度。')
 ],
 photoelectric:[
  quizQuestion('固定金属材料，入射频率低于截止频率。只增大光强，这个模型会出现光电流吗？',
   ['仍无光电流。','光强够大就一定有光电流。'],0,'在本模型的单光子发射中，频率低于截止值时，单个光子的能量不足以克服逸出功。'),
  quizQuestion('入射频率固定且高于截止频率，只增大光强。哪组变化符合本页模型？',
   ['遏止电压增大，饱和光电流不变。','饱和光电流增大，遏止电压大小不变。','最大初动能和遏止电压都增大。'],1,'固定 ν 时增大光强会增加光子到达率，单个光子能量保持相同，所以 I饱和增大，Kmax 和 U止大小保持相同。'),
  quizQuestion('光电管已有光电子逸出，把收集极相对光阴极的电压调得足够负。电流计会怎样？',
   ['电流增大并达到饱和。','光电流反向且大小加倍。','示数降至零。'],2,'反向电压足够大时，即使初动能最大的光电子也不能到达收集极。')
 ],
 bohr:[
  quizQuestion('氢原子分别从 n=4 和 n=3 跃迁到 n=2，比较两次发射的光子。',
   ['4→2 的光子能量更大、波长更短。','4→2 的光子能量更小、波长更长。','终态相同，两者波长相同。'],0,'E₄ 比 E₃ 更高，终态相同，所以 4→2 的能级差更大。光子波长随能级差增大而缩短。'),
  quizQuestion('比较 2→3 的吸收和 3→2 的发射。两个光子的能量怎样？',
   ['吸收的光子能量更大。','两者都等于 E₃−E₂。','发射光子的能量为负。'],1,'同一对能级对应相同的正能量差。吸收与发射的区别是能量传递方向。'),
  quizQuestion('在玻尔近似中，比较 5→4 与 3→2 发射的光子。哪一次波长更长？',
   ['两次相同。','3→2。','5→4。'],2,'Eₙ ∝ −1/n²，较高的相邻能级更密集。5→4 的能级差较小，所以对应波长较长。')
 ],
 'bohr/quantum':[
  quizQuestion('在无外场的氢原子中，忽略精细结构。保持 n、ℓ、mₛ 不变，把 2p 态的 mₗ 从 −1 改为 +1，哪个量改变？',
   ['电子能量。','轨道角动量的大小。','轨道角动量沿 z 轴的投影。'],2,'能量取决于 n，轨道角动量的大小取决于 ℓ。L_z = mₗℏ，从 −ℏ 变为 +ℏ。'),
  quizQuestion('L 壳层（n = 2）有哪些亚层，计入自旋后最多能容纳多少个电子？',
   ['2s、2p，最多 8 个。','只有 2p，最多 6 个。','2s、2p、2d，最多 18 个。'],0,'当 n = 2 时，ℓ 只能取 0、1。2s 有一个轨道，2p 有三个轨道，每个轨道最多容纳两个电子。'),
  quizQuestion('基态氮原子的 2p 亚层有三个电子，按洪特规则应怎样排布？',
   ['先配成一对，另一个电子单独占据一个轨道。','三个电子分别占据三个轨道，自旋投影相同。','三个电子占据同一个轨道。'],1,'2p 的三个轨道能量相同。基态下先由自旋平行的电子分别占据，再发生配对。')
 ],
 matterwave:[
  quizQuestion('低速电子从静止开始加速。提高加速电压，电子的德布罗意波长怎样变化？',
   ['变短。','变长。','保持不变。'],0,'提高电压增大动量 p=√(2mₑeU)，因此 λ=h/p 变小。'),
  quizQuestion('在本页采用的低速模型中，把电子加速电压变为四倍，波长变为原来的多少？',
   ['四倍。','一半。','四分之一。'],1,'p∝√U，电压变为四倍时动量变为两倍，因此波长变为一半。'),
  quizQuestion('保持多晶薄膜和加速电压不变，逐个发射电子。屏上会看到什么？',
   ['每个电子都会留下一个完整的衍射环。','所有电子都落在同一位置。','每个电子留下一个局域落点，大量落点逐渐形成环。'],2,'一次探测得到一个落点。同样条件下重复探测，落点的统计分布呈现衍射环。')
 ],
 'matterwave/slit':[
  quizQuestion('固定入射电子的波长，缩小单缝宽度，中央衍射分布会怎样？',
   ['展宽。','变窄。','宽度保持不变。'],0,'由 b sinθ₁=λ，缩小缝宽会增大一级暗纹角，两侧第一暗纹之间的中央区展宽。'),
  quizQuestion('固定缝宽，提高低速入射电子的加速电压，一级暗纹角怎样变化？',
   ['增大。','减小。','保持不变。'],1,'加速电压增大使电子波长缩短。在缝宽固定时，sinθ₁=λ/b 变小。'),
  quizQuestion('能否把缝宽 b 和由一级暗纹估计的 h/b 直接当作 Δx 和 Δpₓ 的标准差？',
   ['能，它们恰好等于各自的标准差。','能，因为二者相乘有作用量单位。','不能，它们用于估计尺度，标准差应由各自的概率分布定义。'],2,'一级暗纹角用来比较衍射展宽。标准差与整条分布有关，不能由一个暗纹的位置代替。')
 ],
 probability:[
  quizQuestion('一维无限深势阱中，图示 n = 2 的波函数在右半区内部为负。该处概率密度怎样？',
   ['也为负。','为正。','处处为零。'],1,'概率密度是模平方 ρ = |ψ|²。对图中的实波函数，负值平方后为正。'),
  quizQuestion('概率密度需要满足的条件有（　　）。',
   ['归一化，即在整个位置范围内的总概率为 1。','处处为正，即每个位置的概率密度都大于 0。','均匀分布，即任意两个等宽区间内的概率都相等。'],0,'概率密度处处非负，在整个位置范围内的积分等于 1，这就是归一化条件。点击「全区间」可看到，曲线下的总面积为 1。密度可以在节点处为零，也可以随位置变化。'),
  quizQuestion('把区间两端 a、b 同时移到同一个概率密度峰顶，区间宽度变为零。此时区间概率是多少？',
   ['等于峰顶的概率密度。','等于一。','等于零。'],2,'连续位置分布中，概率等于密度曲线在区间内的积分。即使峰顶的密度很大，宽度为零时面积也为零。')
 ]
};

function setQuizExpanded(expanded){
 $('#quiz-body').hidden=!expanded;
 $('#quiz-toggle').setAttribute('aria-expanded',String(expanded));
 $('#quiz-hint').textContent=expanded?'收起题目':'点击展开题目';
}
function renderQuiz(key){
 const questions=quizBank[key];
 const idFor=(base,index)=>base+(index?'-'+(index+1):'');
 $('#quiz-body').innerHTML=questions.map((q,index)=>{
  const name=idFor('quiz-answer',index),submit=idFor('quiz-submit',index),feedback=idFor('quiz-feedback',index);
  const options=q.options.map((option,value)=>'<label class="quiz-option"><input type="radio" name="'+name+'" value="'+value+'"><span>'+esc(option)+'</span></label>').join('');
  return '<fieldset class="quiz-card"><legend class="quiz-q">'+(index+1)+'. '+esc(q.prompt)+'</legend>'+
   '<div class="quiz-options">'+options+'</div>'+
   '<button type="button" class="button primary quiz-submit" id="'+submit+'">核验解释</button>'+
   '<div id="'+feedback+'" role="status" hidden></div></fieldset>';
 }).join('');
 questions.forEach((q,index)=>{
  const name=idFor('quiz-answer',index);
  const feedback=$('#'+idFor('quiz-feedback',index));
  const selector='input[name="'+name+'"]';
  $('#'+idFor('quiz-submit',index)).onclick=function(){
   const answer=$(selector+':checked');
   if(!answer){toast('请先选择第 '+(index+1)+' 题的答案。');return;}
   const correct=+answer.value===q.correct;
   feedback.className='quiz-feedback '+(correct?'quiz-correct':'quiz-retry');
   feedback.textContent=(correct?'判断正确。':'请重新核对条件。')+q.feedback;
   feedback.hidden=false;
  };
  for(const input of $$(selector))input.onchange=function(){feedback.hidden=true;feedback.textContent='';};
 });
 setQuizExpanded(false);
}
function lessonIntroduction(t){
 if(t.id==='blackbody')return '<p><strong>黑体辐射</strong>　理想黑体能完全吸收各波长的入射辐射。在热平衡下，它的辐射光谱只由温度决定。</p><p><strong>能量子</strong>　普朗克提出，频率为 ν 的振子以 hν 为基本单位吸收或发射能量。</p>';
 if(t.id==='photoelectric')return '<div class="ph-experiment-title">光电效应实验</div><p>改变照射光的频率、光强和外加电压，观察光电管与电流计示数。先在实验中比较规律，再点击得到结论。</p>';
 const entries={
  capacitor:{formula:'<span>C = Q/U</span><span>C₀ = ε₀S/d</span>',text:'电容取决于极板面积、板间距和板间介质。C₀ 为真空平行板电容。'},
  particle:{formula:'<span><span class="vec">F</span> = q<span class="vec">v</span> × <span class="vec">B</span></span>',text:'带电粒子在匀强磁场中只受磁力时，洛伦兹力不做功，粒子的速率保持不变。'},
  bohr:{formula:'<span>E<sub>n</sub> = −E₀/n²</span><span>hν = E<sub>上</sub> − E<sub>下</sub></span>',text:'E₀ 为基态电离能。光子能量等于上、下能级的能量差。'}
 };
 const e=entries[t.id]||(t.formula?{formula:t.formula,text:t.statement}:null);return e?'<div class="banner-formulas">'+e.formula+'</div><p>'+e.text+'</p>':'';
}
// A single full-width teaching switch, shared by every multi-view lesson.
function buildLessonSwitch(markup){
 const strip=$('#scene-tabs');
 const icons={
  rays:'M16 2v5m0 18v5M2 16h5m18 0h5M6 6l4 4m12 12 4 4M6 26l4-4M22 10l4-4M21 16a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z',
  globe:'M29 16a13 13 0 1 1-26 0 13 13 0 1 1 26 0ZM3 16a13 5 0 1 0 26 0 13 5 0 1 0-26 0ZM17 16a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z',
  ring:'M2 18a14 7 0 1 0 28 0 14 7 0 1 0-28 0ZM16 3v15m-3-12 3-3 3 3M9 24l4-3m-4 3 3 4',
  plate:'M3 7h26M3 25h26M5 12h14v8H5ZM24 12v8m-2-2 2 2 2-2',
  power:'M3 7h26M3 25h26M11 16h10m-5-5v10M7 3h3m12 25h3',
  flow:'M3 7h26l-3-3m3 3-3 3M3 16h26l-3-3m3 3-3 3M3 25h26l-3-3m3 3-3 3',
  arrow:'M3 16h26m-7-7 7 7-7 7',
  circle:'M28 16a12 12 0 1 1-7-11M16 1l6 4-6 4',
  helix:'M2 16C5-24 17 56 10 16S28 56 21 16 29 9 30 16',
  sphere:'M28 16a12 12 0 1 1-24 0 12 12 0 0 1 24 0ZM7 16h5m11-3v6m-3-3h6',
  shell:'M29 16a13 13 0 1 1-26 0 13 13 0 1 1 26 0ZM23 16a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM14 16h4m-2-2v4',
  wave:'M2 16Q9-7 16 16T30 16M3 27h26',
  rod:'M28 7H4v18h24M17 4v24m4-12h9m-3-3 3 3-3 3',
  clock:'M28 16a12 12 0 1 1-24 0 12 12 0 1 1 24 0ZM16 8v8l6 4',
  ruler:'M3 10h26v12H3zM8 10v6m5-6v4m6-4v6m5-6v4',
  coil:'M2 18Q5 0 9 16T6 16Q13 0 17 16T14 16Q21 0 25 16T22 16Q27 5 30 18',
  pair:'M2 15Q5 0 9 14T6 14Q12 0 14 15M18 15Q21 0 25 14T22 14Q28 0 30 15M8 26h16l-3-3m3 3-3 3',
  slit:'M13 2v9m0 10v9M2 16h7m-3-3 3 3-3 3m10-4 11-7m-11 9 11 7M21 13q3 3 0 6',
  levels:'M3 5h26M3 11h26M3 27h26M16 9v14m-4-4 4 4 4-4',
  atom:'M4 16a12 5 0 1 0 24 0 12 5 0 1 0-24 0ZM16 4a5 12 0 1 0 0 24 5 12 0 1 0 0-24Z',
  dots:'M10 3v6m0 5v4m0 5v6M18 6h.4m5 3h.4m3 4h.4M20 15h.4m5 2h.4m-7 3h.4m6 4h.4M18 27h.4M2 16h3',
  region:'M2 25C12 25 9 5 16 5S20 25 30 25M3 28h26M11 12v13m10-13v13m-5-13v13'
 };
 const sets={efield:['rays','ring'],gauss:['rays','globe'],biot:['arrow','ring'],emf:['rod','ring'],matterwave:['wave','slit'],bohr:['levels','atom'],inductance:['coil','pair']};
 strip.innerHTML='<span class="switch-label" aria-hidden="true">切换演示</span>'+markup;
 const buttons=strip.querySelectorAll('button');
 strip.classList.toggle('switch-triple',buttons.length===3);
 buttons.forEach((b,i)=>{
  const text=b.textContent;
  const label=text.includes(' · ')?text.split(' · ').map(esc).join('<span class="switch-dot"> · </span><wbr>'):
   esc(text);
  b.setAttribute('aria-label',text);
  const d=icons[(sets[current]||[])[i]]||icons.rays;
  b.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"><path d="'+d+'"/></svg><span>'+label+'</span><i aria-hidden="true"></i>';
  b.setAttribute('type','button');
  b.setAttribute('aria-pressed',String(b.classList.contains('active')));
 });
}

function lesson(t){
 const i=topics.indexOf(t), isGauss=t.id==='gauss',isAmpere=t.id==='ampere',isFieldLaw=isGauss||isAmpere,prefix=isAmpere?'a':'g';
 const model=isFieldLaw?'<aside class="model-panel gauss-conclusion"><h3>观察结论</h3><div id="'+prefix+'-conclusion" class="conclusion-space" aria-live="polite"></div><button class="button reveal-button" id="'+prefix+'-reveal">点击得到结论</button></aside>':'';
 $('#main').innerHTML='<section class="lesson-title"><div><div class="eyebrow">'+t.no+' / '+t.en+'</div><h1>'+t.title+'</h1><p>'+t.desc+'</p></div><div class="lesson-tools"><button class="button" id="save-figure">↓ 保存图示</button></div></section><div id="scene-tabs" class="lesson-switch" role="group" aria-label="切换演示"></div><div class="question-banner theorem-banner" id="lesson-banner">'+lessonIntroduction(t)+'</div><section class="workspace"><div class="visual-panel"><div class="visual-heading"><h2 id="visual-title">物理图像</h2><small id="visual-subtitle">改变参数，观察联动</small></div><div class="science-stage" id="stage"></div><p class="stage-caption" id="stage-caption"></p><div class="legend" id="legend"></div><div class="results" id="results" aria-label="物理关系与变化"></div></div><aside class="control-panel" id="controls" aria-label="模型参数"></aside></section><div class="below-workspace"><section class="study-panel quiz-panel"><div class="study-heading"><h2><button type="button" class="quiz-toggle" id="quiz-toggle" aria-expanded="false" aria-controls="quiz-body"><span class="quiz-entry-icon" aria-hidden="true"><svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="4" width="18" height="21" rx="3"/><path d="M10 4V2h8v2M9 11h2m3 0h5M9 16h2m3 0h5M9 21h2m3 0h5" stroke-linecap="round"/></svg></span><span class="quiz-entry-copy"><span class="quiz-entry-title">检验理解</span><span class="quiz-entry-desc">3 道题，可逐题核验</span></span><span class="quiz-entry-action"><span id="quiz-hint">点击展开题目</span><span class="quiz-chevron" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 7.5 5 5 5-5" stroke-linecap="round" stroke-linejoin="round"/></svg></span></span></button></h2></div><div class="quiz-body" id="quiz-body" hidden></div></section>'+model+'</div><div class="lesson-nav">'+(i?'<a class="button" href="#'+topics[i-1].id+'">← 上一主题</a>':'<a class="button" href="#home">← 学习首页</a>')+(i<topics.length-1?'<a class="button" href="#'+topics[i+1].id+'">下一主题 →</a>':'<a class="button" href="#home">返回学习首页 →</a>')+'</div>';

 if(isFieldLaw){
  const workspace=$('.workspace'),below=$('.below-workspace');
  const rail=document.createElement('div');rail.className='gauss-rail';
  workspace.classList.add('gauss-workspace');below.classList.add('gauss-bottom');
  rail.append($('#controls'));rail.append($('.gauss-conclusion'));workspace.append(rail);
 }
 $('#quiz-toggle').onclick=function(){setQuizExpanded($('#quiz-body').hidden);};
 if(isGauss)$('#g-reveal').onclick=function(){$('#g-conclusion').textContent='电场由全部电荷共同决定；净通量只取决于面内净电荷。';this.hidden=true;};
 let currentQuiz='';
 const context={topic:t,describe:function(){return '';},figureSelector:null,setQuiz(key){
  if(key===currentQuiz)return;
  currentQuiz=key;
  renderQuiz(key);
 }};
 context.setQuiz(t.id);
 $('#save-figure').onclick=function(){const roots=$$('#stage svg');if(context.figureSelector)roots.push(...$$(context.figureSelector));if(!roots.length)return;let copy=roots[0].cloneNode(true);if(roots.length>1){copy=document.createElementNS('http://www.w3.org/2000/svg','svg');let offset=0;roots.forEach(function(root){const b=root.getAttribute('viewBox').split(/\s+/).map(Number),h=880*b[3]/b[2],child=root.cloneNode(true);child.setAttribute('x',0);child.setAttribute('y',offset);child.setAttribute('width',880);child.setAttribute('height',h);copy.append(child);offset+=h+24;});copy.setAttribute('viewBox','0 0 880 '+(offset-24));const bg=document.createElementNS('http://www.w3.org/2000/svg','rect');bg.setAttribute('width',880);bg.setAttribute('height',offset-24);bg.setAttribute('fill','#fbfdff');copy.prepend(bg);}copy.setAttribute('xmlns','http://www.w3.org/2000/svg');const style=document.createElementNS('http://www.w3.org/2000/svg','style');style.textContent='text{font-family:Microsoft YaHei,sans-serif}';copy.prepend(style);download('物理图示_'+t.title+'.svg',new XMLSerializer().serializeToString(copy),'image/svg+xml;charset=utf-8');toast('已保存当前矢量图示（SVG）。');};
 if(isGauss)mountGauss(context);
 if(isAmpere)mountAmpere(context);
 if(t.id==='capacitor')mountCapacitor(context);
 if(t.id==='particle')mountParticle(context);
 if(t.id==='bohr')mountBohr(context);
 if(t.id==='dipole')mountElectricDipole(context);
 if(t.id==='biot')mountBiot(context);
 if(t.id==='coil')mountMagneticCoil(context);
 if(t.id==='inductance')mountInductance(context);
 if(t.id==='compton')mountCompton(context);
 if(t.id==='probability')mountProbability(context);
 const extraMounts={blackbody:mountBlackbody,efield:mountElectricField,potential:mountPotential,conductor:mountConductor,induction:mountInduction,emf:mountEmf,photoelectric:mountPhotoelectric,matterwave:mountMatterWave};
 if(extraMounts[t.id])extraMounts[t.id](context);
}

function underFigure(id){
 const input=$('#controls').querySelector('#'+id);
 if(!input)return;
 const v=$('.visual-panel'),old=v.querySelector('#'+id);
 if(old)old.remove();
 v.append(input);
}
function dockDerivation(buttonId,panel){
 if(buttonId==='x-derive')underFigure(buttonId);
 panel.classList.add('inline-derivation');
 const button=$('#'+buttonId),id=panel.getAttribute('id');
 if(!button){panel.hidden=true;if($('#'+id)!==panel)$('.below-workspace').append(panel);return;}
 if(panel.previousElementSibling!==button)button.insertAdjacentElement('afterend',panel);
 button.setAttribute('aria-controls',id);button.setAttribute('aria-expanded',String(!panel.hidden));
 
}
function setMeta(title,subtitle,caption,legend){$('#visual-title').textContent=title;$('#visual-subtitle').textContent=subtitle;$('#stage-caption').textContent=caption;$('#legend').innerHTML=legend;}
function bindRanges(s,entries,draw){entries.forEach(function(pair){$('#'+pair[0]).addEventListener('input',function(){s[pair[1]]=+this.value;draw();});});}
function syncRange(id,value,d,unit){$('#'+id).value=value;output(id,fmt(value,d),unit);}
function attachDrag(choose,move){
 const stage=$('#stage');let held=null;
 const point=function(e){const el=stage.querySelector('svg');if(!el)return [0,0];const p=el.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(el.getScreenCTM().inverse());return [q.x,q.y];};
 const down=function(e){const p=point(e);held=choose(p,e.target);if(held!==null&&held!==undefined){stage.setPointerCapture(e.pointerId);e.preventDefault();}};
 const moving=function(e){if(held===null||held===undefined)return;move(held,point(e));e.preventDefault();};
 const stop=function(){held=null;};
 stage.addEventListener('pointerdown',down);stage.addEventListener('pointermove',moving);
 ['pointerup','pointercancel','lostpointercapture'].forEach(function(type){stage.addEventListener(type,stop);});
 return function(){stage.removeEventListener('pointerdown',down);stage.removeEventListener('pointermove',moving);['pointerup','pointercancel','lostpointercapture'].forEach(function(type){stage.removeEventListener(type,stop);});};
}
function route(){cleanup();cleanup=function(){};const fragment=location.hash.slice(1),id=fragment==='bohr/quantum'?'bohr':fragment==='efield/continuous'?'efield':fragment;current=topics.some(function(t){return t.id===id;})?id:'home';document.body.classList.toggle('learning-active',current!=='home');$('#main').classList.toggle('learning-lesson',current!=='home');$('#main').classList.toggle('gauss-lesson',current==='gauss'||current==='ampere');$('#main').classList.toggle('ampere-lesson',current==='ampere');$('#main').classList.toggle('photoelectric-lesson',current==='photoelectric');$('#main').classList.toggle('blackbody-lesson',current==='blackbody');$('#main').classList.remove('quantum-lesson');$('#main').classList.toggle('probability-lesson',current==='probability');renderNav();$('#breadcrumb').innerHTML='大学物理 <span>/</span> '+(current==='home'?'学习首页':topics.find(function(t){return t.id===current;}).title);if(current==='home')home();else lesson(topics.find(function(t){return t.id===current;}));window.scrollTo(0,0);}
$('.skip-link').onclick=function(e){e.preventDefault();$('#main').focus();$('#main').scrollIntoView({block:'start'});};
$('#fullscreen').onclick=function(){if(document.fullscreenElement)document.exitFullscreen().catch(function(){toast('可用浏览器的全屏快捷键。');});else document.documentElement.requestFullscreen().catch(function(){toast('可用浏览器的全屏快捷键。');});};
window.addEventListener('hashchange',route);
/* MODEL MOUNTS */
function diagramTip(x,y,dx,dy,c,len){
 const d=Math.hypot(dx,dy);
 if(!d)return '';
 const u=len*dx/d,v=len*dy/d;
 return '<polygon fill="'+c+'" points="'+[ [x+.56*u,y+.56*v],[x-.44*u-.41*v,y-.44*v+.41*u],[x-.44*u+.41*v,y-.44*v-.41*u] ].map(p=>p.join(',')).join(' ')+'"/>';
}
function mountGauss(ctx){
 let tab='flux',s={inside:-.25,external:1.65,qi:1,qe:1,model:'sphere',radius:1.65,iy:0,ey:.25,showPatch:false};
 let placed=null,chosen=null,correct=false,revealed=false,drag=null,ghost=null,conclusionTab=null;
 const CX=304,CY=245,SCALE=160;
 const modelNames={sphere:'均匀带电实心球',shell:'均匀带电薄球壳',line:'无限长均匀带电直线',cylinder:'无限长均匀带电圆柱体',plane:'无限大均匀带电平面'};
 const givens={sphere:'半径 R，电荷 Q 均匀分布在球体内。',shell:'半径 R，电荷 Q 均匀分布在球面上。',line:'线密度 λ，取长为 L 的同轴柱面。',cylinder:'圆柱半径 R，体密度 ρ，取长为 L 的同轴柱面。',plane:'面密度 σ，两个端面的面积各为 A。'};
 const fieldDescription='在真空中，通过任意闭合曲面的电场强度通量，等于该曲面内所有电荷的代数和除以 ε₀。';
 const theorem='<span class="banner-caption">高斯定理</span><div class="banner-formulas"><span>Φ<sub>E</sub> = ∯<sub>S</sub> <span class="vec">E</span> · d<span class="vec">S</span> = Q<sub>内</sub> / ε₀</span></div><p>'+fieldDescription+'</p>';
 const solutionArea=document.createElement('section');
 solutionArea.setAttribute('id','g-derivation-area');
 solutionArea.setAttribute('aria-label','高斯定理推导与结果');
 solutionArea.className='gauss-derivation-area';
 solutionArea.hidden=true;
 solutionArea.innerHTML='<button type="button" class="gauss-derive-toggle" id="g-derive" aria-controls="g-derivation-panel" aria-expanded="false" hidden>'+
  '<span class="gauss-derive-copy"><strong id="g-derive-title">查看推导结果</strong><span>符号推导、场强表达式和 E–r 曲线</span></span>'+
  '<span class="gauss-derive-action" aria-hidden="true"><span id="g-derive-hint">点击展开</span>'+
  '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 7.5 5 5 5-5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'+
  '</button><section class="derivation-panel" id="g-derivation-panel" hidden></section>';
 $('.gauss-bottom').prepend(solutionArea);
 const deriveButton=$('#g-derive'),solution=$('#g-derivation-panel');
 deriveButton.onclick=function(){if(!correct||tab!=='symmetry')return;revealed=!revealed;updateDerivation();};
 function setBanner(){const banner=$('#lesson-banner');banner.classList.add('theorem-banner');banner.innerHTML=theorem;}
 function clearConclusion(){
  const el=$('#g-conclusion'),b=$('#g-reveal');el.textContent='';b.hidden=false;
  b.onclick=function(){el.textContent=tab==='flux'?'电场由全部电荷共同决定；净通量只取决于面内净电荷。':'根据对称性选择高斯面，使电场的大小和方向关系便于化简通量积分；确定包围电荷量后，再利用高斯定理求解电场。';this.hidden=true;};
 }
 function tabs(){
  buildLessonSwitch('<button data-gauss-tab="flux" class="'+(tab==='flux'?'active':'')+'">通量与电场</button><button data-gauss-tab="symmetry" class="'+(tab==='symmetry'?'active':'')+'">对称性与求解</button>');
  $$('[data-gauss-tab]').forEach(function(b){b.onclick=function(){if(tab===b.dataset.gaussTab)return;clearDrag();tab=b.dataset.gaussTab;placed=null;chosen=null;correct=false;revealed=false;setQuizExpanded(false);clearConclusion();controls();draw();};});
 }
 function shapeIcon(kind){
  let art=kind==='sphere'?circle(50,36,25,'#edf5fb',BLUE,1.5)+'<ellipse cx="50" cy="36" rx="25" ry="8" fill="none" stroke="'+BLUE+'" stroke-dasharray="3 3"/>':kind==='cylinder'?'<ellipse cx="50" cy="17" rx="24" ry="8" fill="#edf5fb" stroke="'+BLUE+'"/><path d="M26 17V55M74 17V55" fill="none" stroke="'+BLUE+'"/><ellipse cx="50" cy="55" rx="24" ry="8" fill="#edf5fb" stroke="'+BLUE+'"/>':'<path d="M26 20L63 12L79 28V58L43 66L26 49ZM26 20L43 35L79 28M43 35V66M63 12V43L26 49M63 43L79 58" fill="#edf5fb" fill-opacity=".5" stroke="'+BLUE+'"/>';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 76" aria-hidden="true">'+art+'</svg>';
 }
 function clearDrag(){if(ghost){ghost.remove();ghost=null;}drag=null;}
 function makeSurfaceControls(){
  const plane=s.model==='plane';
  const row='<div class="surface-tray" aria-label="可拖拽的高斯面">'+[['sphere','球形高斯面'],['cylinder',plane?'跨面柱形高斯面':'柱状高斯面'],['box',plane?'跨面方盒高斯面':'方盒高斯面']].map(function(o){return '<button type="button" class="surface-card" data-surface="'+o[0]+'" aria-pressed="false" aria-label="选择或拖动'+o[1]+'">'+shapeIcon(o[0])+'<span>'+(o[0]==='sphere'?'球面':o[0]==='box'?'方盒':'柱面')+'</span></button>';}).join('')+'</div>';
  const position=plane?'端面到平面的距离 r':'观测位置 r';
  return row+'<p class="surface-help">将高斯面拖到图中，或点选后放置。</p><div class="surface-feedback" id="g-surface-feedback" aria-live="polite">尚未放置高斯面。</div><div id="g-position-control" hidden>'+range('g-radius',position,s.radius,.15,2.4,.05,' m')+'<button type="button" class="gauss-derivation-jump" id="g-jump-derive">前往下方的推导区 ↓</button></div><button class="button" id="g-surface-reset">重新选面</button>';
 }
 function choose(kind){chosen=kind;$$('[data-surface]').forEach(function(b){b.classList.toggle('selected',b.dataset.surface===kind);b.setAttribute('aria-pressed',String(b.dataset.surface===kind));});}
 function place(kind){
  clearDrag();placed=kind;choose(kind);correct=P.gaussSurfaceFits(s.model,kind);revealed=false;
  const axial=s.model==='line'||s.model==='cylinder',plane=s.model==='plane';
  $('#g-surface-feedback').className='surface-feedback '+(correct?'correct':'incorrect');
  $('#g-surface-feedback').textContent=correct?(plane?'选面正确：两端面平行于带电平面，场强等大；侧面通量为零。':axial?'选面正确：同轴柱面的侧面上场强等大，端面通量为零。':'选面正确：同心球面上的场强等大，方向沿径向。'):'选面错误：当前曲面不便利用该电荷分布的对称性化简积分。高斯定理仍成立。';
  draw();
 }
 function wireSurfaceButtons(){
  $$('[data-surface]').forEach(function(b){
   b.onclick=function(e){if(e.detail===0){choose(b.dataset.surface);$('#g-surface-feedback').textContent='已选中曲面。请点击图中目标放置。';}};
   b.addEventListener('pointerdown',function(e){
    if(e.button!==0)return;choose(b.dataset.surface);
    drag={kind:b.dataset.surface,x:e.clientX,y:e.clientY,moved:false,pointer:e.pointerId,owner:b};
    b.setPointerCapture(e.pointerId);e.preventDefault();
   });
   b.addEventListener('pointermove',function(e){
    if(!drag||drag.owner!==b)return;
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>5)drag.moved=true;
    if(!drag.moved)return;
    if(!ghost){ghost=document.createElement('div');ghost.className='surface-drag-ghost';ghost.innerHTML=shapeIcon(drag.kind);document.body.append(ghost);}
    ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';
   });
   b.addEventListener('pointerup',function(e){
    if(!drag||drag.owner!==b)return;
    const saved=drag, target=$('.gauss-stage-frame'),r=target&&target.getBoundingClientRect();
    const onTarget=r&&e.clientX>=r.left-30&&e.clientX<=r.right+30&&e.clientY>=r.top-30&&e.clientY<=r.bottom+30;
    clearDrag();
    if(saved.moved&&onTarget)place(saved.kind);
    else $('#g-surface-feedback').textContent=saved.moved?'请把完整高斯面拖到带电体中心的虚线目标。':'已选中曲面。再点击图中目标，或直接拖动到目标。';
   });
   b.addEventListener('pointercancel',clearDrag);
   b.addEventListener('lostpointercapture',function(){if(drag&&drag.owner===b)clearDrag();});
  });
 }
 function controls(){tabs();
  ctx.setQuiz(tab==='flux'?'gauss':'gauss/symmetry');
  if(tab==='flux'){
   $('#controls').innerHTML='<h2 class="instruction-heading">拖动图中电荷，或使用位置滑块。观察 P 点箭头与净通量。</h2><p class="subline">球面半径为 R。正负电荷的电量大小相同。</p>'+range('g-in','面内电荷的水平位置',s.inside,-.7,.7,.01,' m')+select('g-qi','面内电荷 q₁',[[1,'正电荷'],[-1,'负电荷'],[0,'移去面内电荷']],s.qi)+range('g-ex','面外电荷的水平位置',s.external,1.4,2.8,.01,' m')+select('g-qe','面外电荷 q₂',[[1,'正电荷'],[-1,'负电荷'],[0,'移去面外电荷']],s.qe)+'<button class="button" id="g-reset">复位电荷</button>';
   bindRanges(s,[['g-in','inside'],['g-ex','external']],()=>{
    const maxY=Math.sqrt(Math.max(0,.49-s.inside*s.inside));
    s.iy=Math.max(-maxY,Math.min(maxY,s.iy));draw();
   });
   setMeta('整体通量与电场','','电场线画在过球心和电荷的截面内。绿色箭头表示球面上 P 点的合场，长度作压缩显示。','<span><i></i>高斯面 S</span><span><i class="orange"></i>点电荷</span><span><i style="background:'+GREEN+'"></i>P 点电场</span>');
   $('#visual-subtitle').innerHTML='<button type="button" id="g-patch-toggle" class="button" aria-controls="stage" aria-expanded="false">放大 P 点面元</button>';
   $('#g-patch-toggle').onclick=function(){s.showPatch=!s.showPatch;draw();};
   $('#g-qi').onchange=function(){s.qi=+this.value;draw();};$('#g-qe').onchange=function(){s.qe=+this.value;draw();};
   $('#g-reset').onclick=function(){Object.assign(s,{inside:-.25,external:1.65,qi:1,qe:1,iy:0,ey:.25,showPatch:false});clearConclusion();draw();};
  }else{
   $('#controls').innerHTML='<h2 class="instruction-heading">选择高斯面，观察包围电荷</h2>'+select('g-model','电荷分布',Object.keys(modelNames).map(function(k){return[k,modelNames[k]];}),s.model)+'<p class="model-givens">'+givens[s.model]+'</p>'+makeSurfaceControls();
   $('#g-model').onchange=function(){clearDrag();s.model=this.value;s.radius=['sphere','shell'].includes(s.model)?1.65:1.3;placed=null;chosen=null;correct=false;revealed=false;clearConclusion();controls();draw();};
   $('#g-radius').oninput=function(){
    let next=+this.value;
    if(s.model==='shell'&&Math.abs(next-1)<.025)next=s.radius>1?.95:1.05;
    s.radius=next;revealed=false;draw();
   };
   $('#g-jump-derive').onclick=function(){deriveButton.focus({preventScroll:true});deriveButton.scrollIntoView({block:'center'});};
   $('#g-surface-reset').onclick=function(){clearDrag();placed=null;chosen=null;correct=false;revealed=false;clearConclusion();controls();draw();};
   wireSurfaceButtons();
  }
 }
 function gaussLabel(x,y,text,size,color,anchor){
  size=size||26;anchor=anchor||'middle';
  const width=Array.from(text).reduce(function(w,c){return w+size*(/[^\x00-\xff]/.test(c)?1:.64);},0);
  const left=anchor==='start'?x:anchor==='end'?x-width:x-width/2;
  return '<g class="gauss-label"><rect x="'+(left-10)+'" y="'+(y-size-5)+'" width="'+(width+20)+'" height="'+(size+15)+'" rx="6" fill="#fbfdff" stroke="#d7e4ed"/>'+label(x,y,text,size,color,anchor)+'</g>';
 }
 const f=n=>Number(n.toFixed(2)),pt=(x,y)=>f(x)+' '+f(y);
 const PI=Math.PI;
 const glassDefs='<defs><radialGradient id="shell" cx=".37" cy=".27" r=".74"><stop stop-color="#f3fbff" stop-opacity=".3"/><stop offset=".53" stop-color="#b1dcff" stop-opacity=".35"/><stop offset=".86" stop-color="#6eb1ea" stop-opacity=".45"/><stop offset="1" stop-color="#367fc2" stop-opacity=".63"/></radialGradient> <radialGradient id="charge" cx=".26" cy=".21" r=".87"><stop stop-color="#ffc990"/><stop offset=".6" stop-color="#e37a31"/><stop offset="1" stop-color="#b14b18"/></radialGradient> <radialGradient id="solid" cx=".32" cy=".22" r=".81"><stop stop-color="#fff1d5"/><stop offset=".62" stop-color="#f7c17f"/><stop offset="1" stop-color="#cf7028"/></radialGradient><radialGradient id="neg" cx=".3" cy=".21" r=".85"><stop stop-color="#a2d9ff"/><stop offset=".6" stop-color="#468cd5"/><stop offset="1" stop-color="#14569f"/></radialGradient><linearGradient id="g-metal"><stop stop-color="#e79540"/><stop offset=".28" stop-color="#ffe2ae"/><stop offset=".75" stop-color="#f8b463"/><stop offset="1" stop-color="#c56221"/></linearGradient></defs>';
 const poly=(p,c,w=1,fill='none',d='',opacity=1)=>'<path d="M'+p.map(v=>pt(...v)).join(' L')+'" fill="'+fill+'" stroke="'+c+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+w+'" stroke-dasharray="'+(d||'none')+'" opacity="'+opacity+'"/>';

 function mesh(cx,cy,r,front){
 const tilt=.36,b=Math.sqrt(1-tilt*tilt);
 let g='';
 for(const i of [-.51,0,.51,'a','b','c']){
  let piece=[];
  function flush(){if(piece.length>1)g+=poly(piece,front?'#458dcc':'#9cbfd9',i===0?2:1.3,'none',front?'':'5 6',front?(i===0?.78:.49):.64);piece=[];}
  for(let j=0;j<=96;j++){
   let a=j*PI/48,ca=Math.cos(a),sa=Math.sin(a),x,y,z;
   if(typeof i==='number'){x=Math.sqrt(1-i*i)*ca;y=i;z=Math.sqrt(1-i*i)*sa}
   else {let lng=({a:-.92,b:.07,c:1.08})[i];x=sa*Math.sin(lng);y=ca;z=sa*Math.cos(lng);}
   let X=cx+r*x,Y=cy+r*(b*y+tilt*z),depth=b*z-tilt*y;
   if((depth>=0)===front)piece.push([X,Y]);else flush();
  }
  flush()
 }
 return g;
}
const sphere=(x,y,r,inside='')=>circle(x,y,r,'url(#shell)')+mesh(x,y,r,false)+inside+mesh(x,y,r,true)+circle(x,y,r,'none','#3786c1',2.6)+'<path d="M'+pt(x-r*.8,y-r*.52)+' A'+r*.95+' '+r*.95+' 0 0 1 '+pt(x-r*.05,y-r*.95)+'" stroke="white" stroke-width="4" opacity=".93" fill="none" stroke-linecap="round"/>';

 function globeCharge(x,y,sign,id,name){
  if(!sign)return '';
  const c=sign>0?ORANGE:BLUE,px=CX+x*SCALE,py=CY-y*SCALE,tx=px+(id==='in'?-37:37);
  return '<g class="draggable" data-charge="'+id+'">'+circle(px,py,29,sign>0?'#f8e2ca':'#d1e6f8','none')+
   circle(px,py,22,sign>0?'url(#charge)':'url(#neg)',c,1.7)+line(px-10,py,px+10,py,'white',4)+
   (sign>0?line(px,py-10,px,py+10,'white',4):'')+diagramText(tx,py+(py<61?37:-23),name,28,c)+'</g>';
 }
 function fieldSlice(charges){
  let g='';
  const bounds={xmin:-CX/SCALE,xmax:(880-CX)/SCALE,ymin:(CY-490)/SCALE,ymax:CY/SCALE};
  for(const q of charges)for(let j=0;j<12;j++){
   const a=PI*(j+.11)/6,seed=[q.x+.128*Math.cos(a),q.y+.128*Math.sin(a)];
   const {hit,points}=P.pointFieldLine(charges,seed,Math.sign(q.q),bounds);
   if(hit&&hit.q>0&&q.q<0)continue;
   const pts=points.map(([x,y])=>[CX+x*SCALE,CY-y*SCALE]);
   g+=poly(pts,'#5486a8',2,'none','',.72);
   for(let i=11;i<pts.length-2;i+=27){
    const [x,y]=pts[i-2],[u,v]=pts[i+2];
    g+=diagramTip((x+u)/2,(y+v)/2,(u-x)*q.q,(v-y)*q.q,'#437797',12);
   }
  }
  return g;
 }
 function patchView(e,nx,ny){
  const dot=e.x*nx+e.y*ny,normal=dot/(e.magnitude||1),tangent=(e.y*nx-e.x*ny)/(e.magnitude||1);
  const x=177,y=132,dx=107*(normal*nx-tangent*ny),dy=-107*(normal*ny+tangent*nx);
  const shift=Math.abs(tangent)<.34?18:0;
  const ox=x-shift*ny,oy=y-shift*nx,ex=x+shift*ny,ey=y+shift*nx;
  let g='<rect x="4" y="4" width="872" height="256" fill="#edf6fe" rx="17"/>'+
   '<g transform="translate('+x+' '+y+') rotate('+(-Math.atan2(ny,nx)*180/PI)+')"><path d="M-35 -47L35 -87L35 47L-35 87Z" fill="#badff2" fill-opacity=".8" stroke="#3d93c6" stroke-width="2"/></g>'+
   vectorArrow(ox,oy,nx*96,-ny*96,BLUE,4)+circle(ox,oy,5,BLUE,BLUE)+diagramText(ox+nx*122,oy-ny*122+7,'n',27,BLUE);
  if(e.magnitude>1e-10)g+=vectorArrow(ex,ey,dx,dy,GREEN,5)+circle(ex,ey,5,GREEN,GREEN)+diagramText(ex+dx*1.21,ey+dy*1.21+9,'E',27,GREEN);
  const note=sense(dot,'电场穿出，局部通量为正','电场穿入，局部通量为负',e.magnitude<1e-10?'P 点场强为零，局部通量为零':'电场沿切面，局部通量为零');
  g+=line(353,30,353,234,'#c2ddef',2)+label(391,63,'P 点面元   ·   n 为外法向单位矢量',25,INK,'start')+
   label(391,135,'dΦE = (E · n) dS '+sense(dot,'> 0','< 0','= 0'),31,GREEN,'start')+label(391,202,note,26,INK,'start');
  return g;
 }
 function fluxDraw(){
  const charges=[];if(s.qi)charges.push({x:s.inside,y:s.iy,q:s.qi});if(s.qe)charges.push({x:s.external,y:s.ey,q:s.qe});
  const a=.62,nx=Math.cos(a),ny=Math.sin(a),px=CX+nx*SCALE,py=CY-ny*SCALE,e=P.field(charges,nx,ny);
  let fig=glassDefs+sphere(CX,CY,SCALE)+fieldSlice(charges);
  const sx=CX-.75*SCALE,sy=CY-Math.sqrt(1-.75*.75)*SCALE;
  fig+=line(sx,sy,sx-31,sy-24,BLUE,2)+diagramText(sx-45,sy-27,'S',30,BLUE);
  if(s.showPatch){
   const arc=Array.from({length:14},(_,i)=>[CX+SCALE*Math.cos(a-.13+i*.02),CY-SCALE*Math.sin(a-.13+i*.02)]);
   fig+=poly(arc,'white',15)+poly(arc,GREEN,10);
  }
  const ux=e.x/(e.magnitude||1),uy=-e.y/(e.magnitude||1);
  let len=38+54*relativeSize(e.magnitude,12);
  for(const q of charges){
   const dx=CX+q.x*SCALE-px,dy=CY-q.y*SCALE-py,along=dx*ux+dy*uy,perp=Math.abs(dx*uy-dy*ux);
   if(along>0&&perp<33)len=Math.min(len,along-Math.sqrt(33*33-perp*perp));
  }
  const occupied=charges.map(q=>[CX+q.x*SCALE,CY-q.y*SCALE]);
  const tagAt=(x,y,angles,word,offset)=>{
   const options=angles.map(b=>[x+offset*Math.cos(b),y+offset*Math.sin(b)]);
   const [X,Y]=options.find(([u,v])=>u>22&&v>22&&u<852&&v<470&&occupied.every(([h,k])=>Math.hypot(h-u,k-v)>43))||options[0];
   occupied.push([X,Y]);return diagramText(X,Y+9,word,29,GREEN);
  };
  const dir=Math.atan2(uy,ux);
  if(e.magnitude>1e-10){
   const u=px+len*ux,v=py+len*uy;
   fig+=vectorArrow(px,py,u-px,v-py,GREEN,5.6);
   occupied.push([px,py],[px+.7*len*ux,py+.7*len*uy]);
   fig+=tagAt(u,v,[dir,dir+1.4,dir-1.4,dir+2.1,dir-2.1],'E',28);
   occupied.splice(charges.length,2,[u,v],[px+.57*(u-px),py+.57*(v-py)]);
  }
  fig+=circle(px,py,9,GREEN,'white',3)+tagAt(px,py,[dir+1.65,dir-1.65,dir+PI,1.55,0,-1.55],'P',36);
  fig+=globeCharge(s.inside,s.iy,s.qi,'in','q₁')+globeCharge(s.external,s.ey,s.qe,'ex','q₂');
  $('#stage').innerHTML=extraFigure(fig,490,'透明球形高斯面 S、面内外点电荷和 P 点合场')+
   (s.showPatch?extraFigure(patchView(e,nx,ny),264,'P 点面元、外法线和电场方向与局部通量'):'');
  $('#g-patch-toggle').textContent=s.showPatch?'收起面元图':'放大 P 点面元';
  $('#g-patch-toggle').setAttribute('aria-expanded',String(!!s.showPatch));
  $('#results').hidden=false;
  relations(['面内净电荷',s.qi?'Q内 = q₁':'Q内 = 0'],['净电通量',s.qi?'ΦE = q₁ / ε₀':'ΦE = 0'],['P 点合场',e.magnitude<1e-9?'E = 0':s.qi&&s.qe?'E⃗ = E⃗₁ + E⃗₂':s.qi?'E⃗ = E⃗₁':'E⃗ = E⃗₂'],['通量符号',sense(s.qi,'向外为正','向内为负')]);
  syncRange('g-in',s.inside,2,' m');syncRange('g-ex',s.external,2,' m');$('#g-qi').value=s.qi;$('#g-qe').value=s.qe;
 }
 function enclosureExpression(){
  if(s.model==='sphere')return s.radius<1?'Q内 = Q(r/R)³':'Q内 = Q';
  if(s.model==='shell')return s.radius<1?'Q内 = 0':'Q内 = Q';
  if(s.model==='line')return 'Q内 = λL';
  if(s.model==='cylinder')return s.radius<1?'Q内 = ρπr²L':'Q内 = ρπR²L';
  return 'Q内 = σA';
 }
 function symmetryDraw(){
  const x=215,y=247,u=656,plane=s.model==='plane',axial=['line','cylinder'].includes(s.model),hollow=s.model==='shell';
  const R=plane?62:axial?70:74,d=R*s.radius;
  const edge=correct?BLUE:'#b34a39',guide='#6c9abf';
  const ellipse=(cx,cy,rx,ry,fill,c,w=2,dash='')=>'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+(dash||'none')+'"/>';
  const plus=(a,b)=>line(a-6,b,a+6,b,ORANGE,2.6)+line(a,b-6,a,b+6,ORANGE,2.6);
  const body=(r,h,metal)=>{
   const k=.245*r,c=metal?ORANGE:edge,wash=metal?'url(#g-metal)':correct?'#89cafa':'#ffad95';
   return '<g opacity="'+(metal?1:.96)+'"><path d="M'+pt(x-r,y-h)+'v'+2*h+'a'+r+' '+k+' 0 0 0 '+(2*r)+' 0v-'+(2*h)+'Z" fill="'+wash+'" fill-opacity="'+(metal?1:.27)+'" stroke="'+c+'" stroke-width="2.5"/>'+
    ellipse(x,y+h,r,k,'none',c,1.6,'5 6')+ellipse(x,y-h,r,k,metal?'#ffdfaa':correct?'#b3ddfa88':'#ffb39a88',c,2.6)+'</g>';
  };
  let fig=glassDefs+line(435,31,435,466,'#d5e5f0',2)+label(x,43,'空间示意',27,INK)+label(u,43,plane?'垂直于带电面的截面':axial?'垂直于轴线的截面':'过球心截面',27,INK);
  let object='';
  if(plane){
   object+=poly([[37,y+53],[103,y-53],[394,y-53],[328,y+53],[37,y+53]],ORANGE,2,'#ffdfac');
   for(let i=-1;i<=1;i++)for(let j=-2;j<=2;j++)object+=plus(x+j*52-i*19,y+i*32);
  }else if(axial){
   if(s.model==='line'){
    object+=line(x,y-172,x,y+172,ORANGE,6);
    for(let j=-5;j<=5;j++)object+=plus(x,y+j*31);
   }else{
    object+=body(R,152,true);
    for(let j=-3;j<=3;j++)for(let i=-1;i<=1;i++)object+=plus(x+36*i,y+j*40+7*(1-i*i));
   }
  }else{
   object+=circle(x,y,R,hollow?'#ffe4bd99':'url(#solid)',ORANGE,hollow?4:2)+ellipse(x,y,R,R*.32,'none','#c46e28',1.5,hollow?'5 4':'');
   for(let i=0;i<8;i++){
    const a=i*PI/4+.2,z=hollow?R:.67*R;
    object+=plus(x+z*Math.cos(a),y+z*Math.sin(a));
   }
   if(!hollow)object+=plus(x,y);
  }
  if(placed==='sphere'&&correct)fig+=d>=R?sphere(x,y,d,object):'<g opacity=".57">'+object+'</g>'+sphere(x,y,d);
  else{
   fig+=object;
   if(!placed)fig+=circle(x,y,111,'none','#7a9fbd',2.4,'8 6');
   else if(placed==='sphere')fig+=circle(x,y,118,'#fff0eb55',edge,3,'9 6')+ellipse(x,y,118,37,'none',edge,2,'7 5');
   else if(placed==='cylinder')fig+=body(plane?97:correct?d:102,plane?d:113,false);
   else{
    const h=plane?d:97;
    fig+=poly([[x-114,y-h+17],[x-77,y-h-17],[x+114,y-h-17],[x+114,y+h-17],[x+77,y+h+17],[x-114,y+h+17],[x-114,y-h+17],[x+77,y-h+17],[x+114,y-h-17]],edge,2.6,correct?'#86c8ff44':'#ffbda944')+
     line(x+77,y-h+17,x+77,y+h+17,edge,2.6)+line(x-77,y-h-17,x-77,y+h-17,edge,1.8,'5 6')+line(x-77,y+h-17,x+114,y+h-17,edge,1.8,'5 6')+line(x-114,y+h+17,x-77,y+h-17,edge,1.8,'5 6');
   }
  }
  const obs=correct?d:placed?102:0;
  if(plane){
   fig+=line(u-185,y,u+185,y,'#f3b779',14);
   for(let i=-4;i<=4;i++){
    const X=u+42*i;
    fig+=plus(X,y);
    if(i===0&&correct)continue;
    for(const dir of [-1,1])fig+=vectorArrow(X,y+dir*16,0,dir*135,guide,2.4);
   }
   if(placed==='sphere')fig+=circle(u,y,118,'none',edge,3,'8 6');
   if(correct){
    fig+='<rect x="'+(u-97)+'" y="'+(y-d)+'" width="194" height="'+2*d+'" fill="#8cc8f51c" stroke="'+edge+'" stroke-width="3" stroke-dasharray="9 6"/>';
    fig+=line(u,y,u,y-d,BLUE,3)+diagramText(u-22,y-Math.max(25,d/2)+6,'r',27,BLUE);
    const l=Math.min(69,177-d);
    fig+=vectorArrow(u,y-d,0,-l,GREEN,4.5)+circle(u,y-d,7,GREEN,'white',2)+diagramText(u+19,y-d-12,'P',26,GREEN)+diagramText(u-19,y-d-l+8,'E',25,GREEN);
   }
  }else{
   if(s.model==='line')fig+=circle(u,y,10,'#f9c37f',ORANGE,2)+plus(u,y);
   else{
    fig+=circle(u,y,R,hollow?'none':'#ffdfb7',ORANGE,hollow?5:2.4);
    if(hollow){
     for(let j=0;j<12;j++)fig+=circle(u+R*Math.cos(j*PI/6),y+R*Math.sin(j*PI/6),4,ORANGE,'none');
    }else for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)if(Math.hypot(i,j)<3.5)fig+=circle(u+16*i,y+16*j,2.7,'#dc9648','none');
   }
   for(let j=0;j<12;j++){
    if(correct&&[0,3,7,11].includes(j))continue;
    const a=j*PI/6,c=Math.cos(a),b=Math.sin(a),start=hollow?R+8:28;
    fig+=line(u+c*start,y+b*start,u+c*171,y+b*171,guide,1.9);
    for(const h of (hollow?[128]:[54,133]))fig+=diagramTip(u+c*h,y+b*h,c,b,guide,13);
   }
   if(placed){
    if(placed==='box'||(!axial&&placed==='cylinder'))fig+='<rect x="'+(u-102)+'" y="'+(y-113)+'" width="204" height="226" fill="none" stroke="'+edge+'" stroke-width="3" stroke-dasharray="8 6"/>';
    else fig+=circle(u,y,placed==='sphere'&&!correct?118:obs,'none',edge,3,'8 6');
   }
   if(correct){
    fig+=line(u,y,u+d,y,BLUE,3)+circle(u,y,5,INK,INK)+diagramText(u-24,y-13,'O',26,INK);
    if(s.model!=='line')fig+=line(u,y+4,u,y+R,ORANGE,3)+diagramText(u+20,y+49,'R',26,ORANGE);
    fig+=diagramText(u+Math.max(5,d*.54),y-(d<80?48:19),'r',27,BLUE)+circle(u+d,y,7,GREEN,'white',2)+diagramText(u+d+(d<80?13:0),y-14,'P',26,GREEN);
    if(!hollow||s.radius>1){
     const len=Math.min(77,205-d);
     fig+=vectorArrow(u+d+6,y,len-6,0,GREEN,4.7)+diagramText(u+d+len-3,y+31,'E',25,GREEN);
    }
   }
  }
  const note=correct?(plane?'端面与带电面平行':s.model==='line'?'高斯面与直线同轴':s.radius<1?'r < R，观测点在内部':s.radius>1?'r > R，观测点在外部':'r = R，观测点在表面'):placed?'比较场线与曲面的夹角':'观察电场方向';
  fig+=label(x,464,modelNames[s.model],24,ORANGE)+label(u,464,note,24,correct?BLUE:INK);
  const status=placed?(correct?'高斯面已放置：调整观测位置，先确定面内电荷量。':'选面不合适：比较场线与曲面的方向关系。'):'观察截面内的电场线，选择与对称性相符的高斯面。';
  const target='<button class="surface-drop-target" id="g-drop-target" aria-label="把选中的高斯面放在带电体中心" style="left:24.43%;top:50.4%"></button>';
  $('#stage').innerHTML='<div class="gauss-diagram-scroll"><div class="gauss-stage-frame">'+svg(fig,'空间图与截面对照，包含电荷分布、电场线和所选高斯面')+target+'</div></div><div class="surface-stage-note"><p>'+status+'</p><button class="button" id="g-place">'+(placed?'更换所选高斯面':'放置所选高斯面')+'</button></div>';
  const placeSelected=function(){if(chosen)place(chosen);else toast('请先选择或拖动一个高斯面。');};
  $('#g-drop-target').onclick=placeSelected;$('#g-place').onclick=placeSelected;
  $('#results').classList.add('enclosed-results');$('#results').hidden=!correct;
  const m=correct?P.gaussModel(s.model,s.radius):null;
  results(correct?'<div class="enclosed-charge"><span>包围电荷</span><strong>'+enclosureExpression()+'</strong></div>':'');
  $('#g-position-control').hidden=!correct;
  if(correct)syncRange('g-radius',s.radius,2,' m');
  if(correct&&['shell','sphere','cylinder'].includes(s.model))describeSetting('g-radius',s.radius<1?'r < R':s.radius>1?'r > R':'r = R');
 }
 function derivationSteps(){
  const type=s.model,r=s.radius,axial=type==='line'||type==='cylinder';
  const symmetry=type==='plane'?'平面对称：电场垂直于平面，两侧对称位置的场强大小相等。':axial?'柱对称：电场沿径向，同一半径处场强等大。':'球对称：电场沿径向，同一半径处场强等大。';
  const surface=type==='plane'?'选取跨面的'+(placed==='box'?'闭合方盒':'闭合柱形面')+'，两端面平行于带电平面，各面积为 A；侧面通量为零。':axial?'选取半径 r、长度 L 的同轴闭合圆柱面；侧面通量为 E·2πrL，两个端面通量为零。':'选取半径 r 的同心球面，其面积为 4πr²。';
  const equation=type==='plane'?'2EA = σA / ε₀':axial?'E·2πrL = Q内 / ε₀':'E·4πr² = Q内 / ε₀';
  let final;
  if(type==='sphere')final='r ≤ R：E = Qr/(4πε₀R³)；r ≥ R：E = Q/(4πε₀r²)。';
  else if(type==='shell')final='r &lt; R：E = 0；r &gt; R：E = Q/(4πε₀r²)。球壳表面不取值。';
  else if(type==='line')final='E = λ/(2πε₀r)，方向沿径向向外。';
  else if(type==='cylinder')final='r ≤ R：E = ρr/(2ε₀)；r ≥ R：E = ρR²/(2ε₀r)。';
  else final='E = σ/(2ε₀)，两侧方向均背离正带电平面；场强大小不随距离改变。';
  const m=P.gaussModel(type,r);
  return symbolicSteps([['分析对称性',symmetry],['选择高斯面',surface],['确定包围电荷',enclosureExpression()],['代入高斯定理',equation],['得到场强',final]]);
 }
 function curveFigure(){
  const type=s.model,m=P.gaussModel(type,s.radius),max=m.reference*(type==='line'?8:1.25),X=110,Y=360,W=620,H=260;
  const px=function(r){return X+r/2.5*W;},py=function(e){return Y-e/max*H;};
  let fig='<defs><clipPath id="gauss-curve-clip"><rect x="'+X+'" y="'+(Y-H)+'" width="'+W+'" height="'+H+'"/></clipPath></defs>';
  for(let k=0;k<=4;k++){const e=max*k/4;fig+=line(X,py(e),X+W,py(e),'#dfe9f1',1);}
  fig+=arrow(X,Y,X+W+30,Y,INK,2)+arrow(X,Y,X,65,INK,2)+label(X,43,'E',26,BLUE,'start');
  fig+=label(X-15,Y+29,'O',24,MUTED);
  fig+=label(805,Y+91,'r',26,INK,'end');
  function segment(a,b){const points=[];for(let r=a;r<=b+.00001;r+=.01){const e=P.gaussModel(type,r).field;if(Number.isFinite(e)&&e<=max)points.push([px(r),py(e)]);}return path(points,BLUE,3.5);}
  fig+='<g clip-path="url(#gauss-curve-clip)">';
  if(type==='shell'){fig+=segment(.01,.999)+segment(1.001,2.5)+circle(px(1),py(0),5,'white',BLUE,2)+circle(px(1),py(m.reference),5,'white',BLUE,2);}
  else fig+=segment(type==='line'?.13:.01,2.5);
  if(['sphere','shell','cylinder'].includes(type))fig+=line(px(1),Y,px(1),85,'#b3c9d9',1.4,'5 5');
  fig+=line(px(s.radius),Y,px(s.radius),py(m.field),ORANGE,1.7,'5 5')+circle(px(s.radius),py(m.field),7,ORANGE,ORANGE)+'</g>';
  if(['sphere','shell','cylinder'].includes(type))fig+=gaussLabel(px(1),Y+91,'R',24,MUTED);
  return svg(fig,'电场强度 E 随观测距离 r 变化的关系曲线');
 }
 function updateDerivation(){
  const ready=tab==='symmetry'&&correct,show=ready&&revealed;
  solutionArea.hidden=!ready;
  deriveButton.hidden=!ready;
  $('#g-derive-title').textContent=show?'收起推导结果':'查看推导结果';
  $('#g-derive-hint').textContent=show?'点击收起':'点击展开';
  deriveButton.setAttribute('aria-expanded',String(show));
  solution.hidden=!show;
  solution.innerHTML='';
  if(!show)return;
  solution.innerHTML='<div class="derivation-heading"><h2>'+modelNames[s.model]+' · 推导与结果</h2></div><p class="derivation-givens">'+givens[s.model]+'</p><div class="derivation-grid"><div>'+derivationSteps()+'</div><div class="curve-panel"><h3>场强—距离关系</h3><div id="g-curve">'+curveFigure()+'</div><p class="curve-note">'+(s.model==='plane'?'r 为端面到带电平面的距离；两侧电场方向相反，大小相等。':'橙点标记当前观测位置。')+'</p></div></div>';
 }
 function draw(){
  if(conclusionTab!==tab){
   const conclusion=$('.gauss-conclusion');
   if(tab==='symmetry')solutionArea.insertAdjacentElement('afterend',conclusion);
   else $('.gauss-rail').append(conclusion);
   conclusionTab=tab;
  }
  setBanner();
  if(tab==='flux'){
   $('#results').classList.remove('enclosed-results');fluxDraw();
  }else{
   setMeta('对称性与求解','空间图与截面同步变化','以正电荷分布为例，箭头表示场的方向。无限长、无限大的带电体仅画出局部。','<span><i></i>所选高斯面</span><span><i class="orange"></i>电荷分布</span><span><i style="background:'+GREEN+'"></i>观测点 P</span>');symmetryDraw();
  }
  updateDerivation();
 }
 clearConclusion();controls();draw();
 const stopChargeDrag=attachDrag(function(p){if(tab!=='flux')return null;if(s.qi&&Math.hypot(p[0]-CX-s.inside*SCALE,p[1]-CY+s.iy*SCALE)<32)return'in';if(s.qe&&Math.hypot(p[0]-CX-s.external*SCALE,p[1]-CY+s.ey*SCALE)<32)return'ex';return null;},function(id,p){let x=(p[0]-CX)/SCALE,y=(CY-p[1])/SCALE;if(id==='in'){const r=Math.hypot(x,y);if(r>.7){x*=.7/r;y*=.7/r;}s.inside=x;s.iy=y;}else{s.external=Math.max(1.4,Math.min(2.8,x));s.ey=Math.max(-1.25,Math.min(1.25,y));}draw();});
 cleanup=function(){stopChargeDrag();clearDrag();};
}

function mountAmpere(ctx){
 const s={model:'wire',radius:1.3};
 let placed=null,correct=false,revealed=false,drag=null,ghost=null;
 const names={wire:'无限长载流直导线',shell:'无限长载流圆柱面',solid:'无限长均匀载流圆柱体',coax:'同轴载流导体',solenoid:'无限长密绕螺线管',toroid:'理想密绕螺绕环',sheet:'无限大均匀电流平面'};
 const givens={wire:'直导线中通有沿轴线向上的恒定电流 I。',shell:'电流 I 沿轴向均匀分布在半径为 R 的柱面上。',solid:'电流 I 均匀分布在半径为 R 的圆截面内。',coax:'内导体半径为 R₁，外导体的内外半径为 R₂、R₃。两导体各自均匀载流，电流等大反向。',solenoid:'单位长度匝数为 n，管半径为 R，忽略端部效应。',toroid:'内外半径分别为 R₁、R₂，绕组共 N 匝。',sheet:'面电流密度为 K，电流在截面图中垂直纸面向外。'};
 const solutionArea=document.createElement('section');
 solutionArea.setAttribute('id','a-derivation-area');
 solutionArea.setAttribute('aria-label','安培环路定理推导与结果');
 solutionArea.className='gauss-derivation-area';
 solutionArea.hidden=true;
 solutionArea.innerHTML='<button type="button" class="gauss-derive-toggle" id="a-derive" aria-controls="a-derivation-panel" aria-expanded="false" hidden>'+
  '<span class="gauss-derive-copy"><strong id="a-derive-title">查看推导结果</strong><span>符号推导、磁场表达式和 B–r 曲线</span></span>'+
  '<span class="gauss-derive-action" aria-hidden="true"><span id="a-derive-hint">点击展开</span>'+
  '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 7.5 5 5 5-5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'+
  '</button><section class="derivation-panel" id="a-derivation-panel" hidden></section>';
 $('.gauss-bottom').prepend(solutionArea);
 const deriveButton=$('#a-derive'),solution=$('#a-derivation-panel');
 solutionArea.insertAdjacentElement('afterend',$('.gauss-conclusion'));
 function arcArrow(cx,cy,r,angle,direction,color){const a=angle,b=a+direction*.16;return arrow(cx+r*Math.cos(a),cy-r*Math.sin(a),cx+r*Math.cos(b),cy-r*Math.sin(b),color||BLUE,2.3);}
 function banner(){const el=$('#lesson-banner');el.classList.add('theorem-banner');el.innerHTML='<div class="banner-formulas"><span>Γ<sub>B</sub> = ∮<sub>L</sub> <span class="vec">B</span> · d<span class="vec">l</span> = μ₀ I<sub>穿</sub></span></div><p>在真空稳恒磁场中，磁感应强度沿任意闭合路径的环流，等于 μ₀ 乘以穿过该路径所围曲面的电流代数和。</p>';}
 function clearConclusion(){const e=$('#a-conclusion'),b=$('#a-reveal');e.textContent='';b.hidden=false;b.onclick=function(){e.textContent='根据对称性选择安培环路。沿磁场方向取磁场大小不变的路径，垂直于磁场的路径对环流没有贡献。按右手螺旋定则确定穿过电流的正负，再求出磁感应强度。';this.hidden=true;};}
 function clearDrag(){if(ghost){ghost.remove();ghost=null;}drag=null;}
 function pathIcon(kind){return '<svg viewBox="0 0 100 70" aria-hidden="true">'+(kind==='circle'?circle(50,35,25,'none',BLUE,2,'5 4')+arcArrow(50,35,25,0,1,BLUE):'<rect x="13" y="17" width="74" height="38" fill="none" stroke="'+BLUE+'" stroke-width="2" stroke-dasharray="5 4"/>'+arrow(35,55,62,55,BLUE,2))+'</svg>';}
 function choose(kind){$$('[data-ampere-path]').forEach(function(b){const yes=b.dataset.amperePath===kind;b.classList.toggle('selected',yes);b.setAttribute('aria-pressed',String(yes));});}
 function place(kind){clearDrag();placed=kind;choose(kind);correct=P.amperePathFits(s.model,kind);revealed=false;$('#a-path-feedback').className='surface-feedback '+(correct?'correct':'incorrect');$('#a-path-feedback').textContent=correct?(['solenoid','sheet'].includes(s.model)?'沿磁场方向取一对边，另一对边垂直于磁场。':'同一圆周上 B 大小相等，有磁场时方向沿切线。'):'这条环路仍满足安培环路定理，但不便直接化简积分。请比较磁场方向和路径切线，重新选路。';draw();}
 function wirePaths(){
  $$('[data-ampere-path]').forEach(function(b){
   b.onclick=function(e){if(!e.detail)place(b.dataset.amperePath);};
   b.addEventListener('pointerdown',function(e){if(e.button!==0)return;choose(b.dataset.amperePath);drag={owner:b,kind:b.dataset.amperePath,x:e.clientX,y:e.clientY,moved:false};b.setPointerCapture(e.pointerId);e.preventDefault();});
   b.addEventListener('pointermove',function(e){if(!drag||drag.owner!==b)return;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>5)drag.moved=true;if(!drag.moved)return;if(!ghost){ghost=document.createElement('div');ghost.className='surface-drag-ghost';ghost.innerHTML=pathIcon(drag.kind);document.body.append(ghost);}ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';});
   b.addEventListener('pointerup',function(e){if(!drag||drag.owner!==b)return;const saved=drag,r=$('.gauss-stage-frame').getBoundingClientRect();const hit=e.clientX>=r.left-35&&e.clientX<=r.right+35&&e.clientY>=r.top-35&&e.clientY<=r.bottom+35;clearDrag();if(!saved.moved||hit)place(saved.kind);else {choose(placed);toast('将环路拖到图中，或直接点击环路卡片。');}});
   b.addEventListener('pointercancel',clearDrag);b.addEventListener('lostpointercapture',function(){if(drag&&drag.owner===b)clearDrag();});
  });
 }
 function controls(){
   $('#controls').innerHTML='<h2 class="instruction-heading">选环路 → 调整位置 → 判断穿过电流</h2>'+select('a-model','电流分布',Object.keys(names).map(function(k){return[k,names[k]];}),s.model)+'<p class="model-givens">'+givens[s.model]+'</p><p class="surface-help">点击环路，或将它拖到图中。</p><div class="surface-tray ampere-path-tray">'+[['circle','同心圆形环路'],['rectangle','矩形环路']].map(function(k){return '<button type="button" class="surface-card" data-ampere-path="'+k[0]+'" aria-pressed="false">'+pathIcon(k[0])+'<span>'+k[1]+'</span></button>';}).join('')+'</div><div class="surface-feedback" id="a-path-feedback" aria-live="polite">尚未放置安培环路。</div><div id="a-position-control" hidden>'+range('a-radius',s.model==='sheet'?'距平面距离 r':'距轴线距离 r',s.radius,s.model==='sheet' ? .6 : .15,3.2,.05,'')+'<button type="button" class="gauss-derivation-jump" id="a-jump-derive">前往下方的推导区 ↓</button></div><button class="button" id="a-path-reset">重新选环路</button>';
   $('#a-model').onchange=function(){s.model=this.value;s.radius=s.model==='solenoid' ? .6 : s.model==='toroid' ? 1.5 : 1.3;placed=null;correct=false;revealed=false;clearDrag();clearConclusion();controls();draw();};
   $('#a-radius').oninput=function(){const prev=s.radius;s.radius=+this.value;if(['shell','solenoid','toroid'].includes(s.model)&&Math.abs(s.radius-1)<.025)s.radius=prev>1?.95:1.05;if(s.model==='toroid'&&Math.abs(s.radius-2)<.025)s.radius=prev>2?1.95:2.05;revealed=false;draw();};
   $('#a-derive').onclick=function(){if(!correct)return;revealed=!revealed;draw();};
   $('#a-jump-derive').onclick=function(){deriveButton.focus({preventScroll:true});deriveButton.scrollIntoView({block:'center'});};
   $('#a-path-reset').onclick=function(){placed=null;correct=false;revealed=false;clearDrag();clearConclusion();controls();draw();};wirePaths();
 }
 // The left picture is an oblique projection. On the right the same loop is
 // viewed in its own plane. The two views share the physical radius s.radius.
 function symmetryDraw(){
  const t=s.model,coil=t==='solenoid',sheet=t==='sheet',ring=t==='toroid',cable=t==='coax';
  const blue='#176abd',cu='#c25b19',teal='#007d70',bad='#b63240',dim='#5c788e',ink='#133e64',pi=Math.PI;
  const x=270,y=249,h=710,v=228,k=.415,scale=74,scale2=43,r=s.radius;
  const rc=correct?teal:bad,loop=placed&&correct;
  const gauge=(u,b)=>line(u,383,u+b,383,teal,2.8)+line(u,375,u,391,teal,2.6)+line(u+b,375,u+b,391,teal,2.6)+label(u-20,391,'r',27,teal);
  const shape=(d,fill,stroke='none',w=1,op=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" opacity="'+op+'" stroke-linejoin="round"/>';
  const fade=(a,op)=>'<g opacity="'+op+'">'+a+'</g>';
  const oval=(u,w,b,c,fill='none',stroke='none',sw=2,dash='')=>'<ellipse cx="'+u+'" cy="'+w+'" rx="'+b+'" ry="'+c+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'" stroke-dasharray="'+(dash||'none')+'"/>';
  const grad=(name,colors)=>'<linearGradient id="am-'+name+'">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
  const metal='url(#am-cu)',silver='url(#am-steel)';
  let fig='<defs>'+grad('cu',['#974219','#f29953','#ffe4be','#ed974d','#b85721','#873816'])+grad('steel',['#456780','#94b8d3','#e7f5ff','#99bfd9','#496983'])+
   '<radialGradient id="am-halo"><stop stop-color="#c1ddee"/><stop offset="1" stop-color="#e2f3ff" stop-opacity="0"/></radialGradient></defs>'+
   '<rect x="5" y="6" width="532" height="478" rx="23" fill="#f4f9fe" stroke="#d9e7f2"/><rect x="550" y="6" width="324" height="478" rx="23" fill="#edf5fc" stroke="#d9e7f2"/>'+
   oval(x,430,248,52,'url(#am-halo)')+label(34,51,'立体示意',25,ink,'start')+label(h,51,sheet?'垂直电流的截面':coil?'轴向剖面':'横截面 · 俯视',25,ink);
  function tip(u,w,dx,dy,col,len=14){
   const a=Math.atan2(dy,dx);
   return '<path d="M'+len*.62+' 0 L-'+len*.62+' '+len*.46+' L-'+len*.38+' 0 L-'+len*.62+' -'+len*.46+'Z" transform="translate('+u+' '+w+') rotate('+(a*180/pi)+')" fill="'+col+'"/>';
  }
  function orbit(u,w,b,f,isPath=false){
   const col=isPath?rc:blue,sw=isPath?4:2.8;
   let a=isPath?oval(u,w,b,b*f,'none','white',6.5):'';
   a+=oval(u,w,b,b*f,'none',col,sw,isPath?'11 7':'');
   if(b>(isPath?14:15))for(const ang of (isPath?[.68,pi+.68]:[2.18,pi+2.18])){
    a+=tip(u+b*Math.cos(ang),w-b*f*Math.sin(ang),-Math.sin(ang),-f*Math.cos(ang),col,Math.min(16,b*.36));
   }
   return a;
  }
  function box(l,top,right,bottom,vertical=false){
   const z=(l+right)/2,m=(top+bottom)/2;
   const d=[[l,top],[right,top],[right,bottom],[l,bottom],[l,top]];
   return path(d,'#fff',7)+path(d,rc,4,'11 7')+(vertical?
    tip(l,m,0,-1,rc)+tip(right,m,0,1,rc):
    tip(z,top,-1,0,rc)+tip(z,bottom,1,0,rc));
  }
  const dot=(a,b)=>circle(a,b,coil||sheet?7:Math.min(7,16*r),rc,'white',2.2);
  function key(outward,num,txt){
   return normalSymbol(num,439,outward,cu,12)+label(num+22,448,txt,24,ink,'start');
  }
  function axial(){
   const rad=t==='wire'?9:cable?scale*2.5:scale,dy=rad*k;
   const depth=132,top=y-depth,bot=y+depth;
   const body=(b,j,z,fill,stroke)=>shape('M'+(x-b)+' '+j+'a'+b+' '+b*k+' 0 0 0 '+2*b+' 0 V'+z+'a'+b+' '+b*k+' 0 0 1 -'+2*b+' 0Z',fill,stroke,1.6);
   const shell=t==='shell';
   if(ring){
    // A cutaway of the upper winding exposes the equatorial section.
    const R=2*scale,H=65;
    fig+=oval(x,y,R,R*k,'#f7d6ae','#ae5e2c',2)+oval(x,y,scale,scale*k,'#8a532f','#904418',2);
    fig+=body(R,y,y+H,metal,'#ad5b23');
    const turn=(ang,b,d)=>[x+b*Math.cos(ang),y-b*k*Math.sin(ang)+d];
    for(let i=0;i<32;i++){
     const a=i*2*pi/32,pt=turn(a,R,0),inPt=turn(a,scale,0);
     fig+=path([inPt,pt],'#b7632a',5)+path([inPt,pt],'#ffe0aa',2);
     if(Math.sin(a)<=0)fig+=path([pt,turn(a,R,H)],'#743b20',5)+path([pt,turn(a,R,H)],'#ffc483',2.5);
    }
    fig+=oval(x,y,scale-2,scale*k-1,'#a56134')+oval(x,y+15,scale-17,scale*k-16,'#f4f9fe');
    for(const ang of [.74,1.57,2.40]){
     const p=turn(ang,scale,0);
     fig+=vectorArrow(p[0],p[1]+25,0,-24,'#fff',4.5);
    }
    for(const xx of [x-97,x,x+97]){
     const yy=y+k*Math.sqrt(R*R-(xx-x)**2);
     fig+=vectorArrow(xx,yy+5,0,50,'#fff',5);
    }
    fig+=diagramText(x+175,y+105,'I',29,cu)+diagramText(x,y-127,'绕组剖开示意',24,dim);
    fig+=oval(h,v,scale2*2,scale2*2,'#ffe3c1','#ba7138')+oval(h,v,scale2,scale2,'#edf5fc','#ba7138');
    for(let i=0;i<8;i++){
     const a=(i+.5)*pi/4;
     fig+=normalSymbol(h+2*scale2*Math.cos(a),v+2*scale2*Math.sin(a),false,cu,9);
     fig+=normalSymbol(h+scale2*Math.cos(a),v+scale2*Math.sin(a),true,cu,9);
    }
   }else{
    // The upper segment is translucent so that the cut face stays legible.
    fig+=body(rad,y,bot,cable?silver:metal,cable?'#507596':'#a45929')+oval(x,y,rad,dy,cable?'#c4d8e9':'#ffcf98',cable?'#507596':'#b46127');
    if(shell)fig+=oval(x,y,rad-6,dy-3,'#8b4a2b')+oval(x,y+6,rad-13,dy-10,'#e9b48a');
    if(cable)fig+=oval(x,y,scale*2,scale*k*2,'#eef7fd','#6384a1')+oval(x,y,scale,scale*k,'#ffcd97','#b46127');
    fig+=fade(body(rad,top,y,cable?silver:metal,dim),t==='wire'?1:.20)+oval(x,top,rad,dy,t==='wire'?'#f8bd82':'none',cable?'#587e9f':'#bf733d',2.5);
    if(cable)fig+=oval(x,top,scale*2,scale*k*2,'none','#789db7')+fade(body(scale,top,y,metal,'#ae6333'),.32)+oval(x,top,scale,scale*k,'#fdce99','#b46127');
    if(shell)fig+=oval(x,top,rad-5,dy-3,'none','#c27d42');
    if(!shell)fig+=vectorArrow(x,top+46,0,-116,'#fff',9)+vectorArrow(x,top+46,0,-116,cu,5)+diagramText(x+25,top-43,'I',31,cu);
    if(shell)for(const a of [-1,0,1])fig+=vectorArrow(x+a*53,top+66,0,-76,cu,5);
    if(t==='solid')for(const a of [-1,1])fig+=vectorArrow(x+a*46,top+78,0,-74,cu,4.5);
    if(cable)for(const a of [-1,1])fig+=vectorArrow(x+a*163,top-17,0,75,cu,5);
    if(shell)fig+=diagramText(x+106,top+30,'I',30,cu);
    if(t==='wire')fig+=normalSymbol(h,v,true,cu,loop?Math.min(12,Math.max(3,r*scale2-5)):12);
    else{
     if(cable)fig+=oval(h,v,scale2*2.5,scale2*2.5,'#c8dceb','#507596')+oval(h,v,scale2*2,scale2*2,'#edf5fc','#668ba6');
     fig+=oval(h,v,scale2,scale2,shell?'#edf5fc':'#ffdfb7',cu,shell?4:2);
     for(let i=0;i<12;i++){
      const a=(i+.5)*pi/6,rr=shell?scale2:scale2*(loop&&Math.abs(r-.69)<.26?.40:.72);
      if(i%2===0)fig+=normalSymbol(h+rr*Math.cos(a),v+rr*Math.sin(a),true,cu,rr<20?5.6:8);
      if(cable){const ro=scale2*(loop&&r>=2&&r<=2.5?(r<=2.25?2.38:2.12):2.25);fig+=normalSymbol(h+ro*Math.cos(a),v+ro*Math.sin(a),false,cu,loop&&r>=2&&r<=2.5?5:8);}
     }
    }
   }
   if(loop){
    fig+=fade(oval(x,y,r*scale,r*scale*k,teal)+oval(h,v,r*scale2,r*scale2,teal),.1);
   }
   const fields=ring?[1.34,1.66]:cable?[.38,1.66]:shell?[1.7,2.8]:t==='wire'?[.74,1.95,2.89]:[.38,1.73,2.85];
   for(let f of fields){
    if(loop&&Math.abs(r-f)<(ring?.145:.23))continue;
    if(f===.38&&loop&&Math.abs(r-.69)<.26){fig+=orbit(x,y,.46*scale,k);continue;}
    fig+=orbit(x,y,f*scale,k)+orbit(h,v,f*scale2,1);
   }
   if(loop)fig+=orbit(x,y,r*scale,k,true)+orbit(h,v,r*scale2,1,true)+dot(x+r*scale,y)+line(h,v,h+r*scale2,v,teal,2.8,'4 4')+dot(h+r*scale2,v)+gauge(h,r*scale2);
   else if(placed)fig+=box(x-182,y-68,x+182,y+68)+box(h-111,v-92,h+111,v+92);
   if(t==='wire')fig+=body(rad,top,y-3,metal,'#a45929')+oval(x,top,rad,dy,'#f8bd82','#b46127')+vectorArrow(x,top+46,0,-116,'#fff',9)+vectorArrow(x,top+46,0,-116,cu,5);
   if(loop&&(ring||shell)){
    for(const b of (ring?[1,2]:[1])){
     if(Math.abs(r-b)>.25)continue;
     const n=ring?8:6;
     for(let i=0;i<n;i++){
      const a=(i+(ring ? .5 : .25))*2*pi/n;
      fig+=normalSymbol(h+b*scale2*Math.cos(a),v+b*scale2*Math.sin(a),b===1,cu,ring?9:8);
     }
    }
   }
   fig+=ring||cable?key(true,592,'向外')+key(false,733,'向里'):key(true,612,'电流垂直向外');
  }
 function solenoid(){
   const cx=190,cy=245,b=83,b2=48,u=633;
   fig+=oval(cx,108,b,30,'#dfecf7','#96afc4');
   function half(j,front){
    const ps=[];
    for(let i=0;i<=36;i++){
     const a=(front?1:0)*pi+i*pi/36;
     ps.push([cx+b*Math.cos(a),99+j*18-30*Math.sin(a)+a/pi*9]);
    }
    return path(ps,'#9e4e22',8)+path(ps,front?'#f19e53':'#f7b46d',5)+path(ps,'#ffdea6',1.5);
   }
   for(let j=0;j<16;j++)fig+=fade(half(j,false),.6);
   fig+=fade('<rect x="'+(cx-b)+'" y="102" width="'+2*b+'" height="276" fill="url(#am-steel)"/>',.23);
   for(let j=0;j<16;j++)fig+=fade(half(j,true),.87);
   for(const a of [-1,0,1]){
    const X=cx+a*48;if(loop&&Math.abs(cx+b*r-X)<15)continue;
    fig+=vectorArrow(X,345,0,-221,'#fff',8)+vectorArrow(X,345,0,-221,blue,4.5);
   }
   fig+=diagramText(cx,58,'B',27,blue)+vectorArrow(cx-36,414,67,4,cu,5)+diagramText(cx+57,417,'I',30,cu);
   fig+=line(u,v-129,u,v+129,dim,1.6,'6 6');
   for(let i=-4;i<=4;i++)fig+=normalSymbol(u-b2,v+i*28,true,cu,10)+normalSymbol(u+b2,v+i*28,false,cu,10);
   for(const a of [-1,1])if(!loop||Math.abs(r*b2-a*20)>14)fig+=vectorArrow(u+a*20,v+91,0,-182,blue,4);
   if(loop){
    const l=cx+r*b,l2=u+r*b2;
    fig+=box(l,145,498,345,true)+box(l2,v-98,852,v+98,true)+dot(l,245)+gauge(u,l2-u)+diagramText(515,253,'L',25,teal);
    if(Math.abs(r-1)<.28)for(let i=-4;i<=4;i++)fig+=normalSymbol(u+b2,v+i*28,false,cu,10);
   }else if(placed)fig+=orbit(276,cy,132,1,true)+orbit(h,v,112,1,true);
   fig+=key(true,592,'向外')+key(false,733,'向里');
  }
  function plane(){
   fig+=shape('M112 192 L517 192 L426 306 L21 306 Z','#ffe2be','#b56424',2);
   for(let i=0;i<7;i++)fig+=vectorArrow(138+i*59,200,-78,98,cu,4.3);
   fig+=diagramText(495,298,'K',29,cu)+line(576,v,844,v,cu,4);
   for(let i=-3;i<=3;i++)fig+=normalSymbol(h+i*38,v,true,cu,10);
   for(const a of [-1,1]){
    for(const d of [95,161]){
     if(loop&&Math.abs(d-51*r)<22)continue;
     const yy=y+a*d,zz=v+a*d*.69;
     fig+=vectorArrow(x-169*a,yy,338*a,0,blue,4)+vectorArrow(h-75*a,zz,150*a,0,blue,4);
    }
   }
   if(loop){
    const dy=51*r,dd=35*r;
    fig+=box(77,y-dy,463,y+dy)+box(h-94,v-dd,h+94,v+dd)+dot(463,y-dy)+line(840,v,840,v-dd,teal,2.5)+line(833,v,847,v,teal,2.5)+line(833,v-dd,847,v-dd,teal,2.5)+label(840,v+33,'r',26,teal)+diagramText(x,454,'L',25,teal)+line(77,444,246,444,teal,2)+line(294,444,463,444,teal,2)+line(77,437,77,451,teal,2)+line(463,437,463,451,teal,2);
   }else if(placed)fig+=orbit(x,y,152,1,true)+orbit(h,v,115,1,true);
   fig+=key(true,612,'电流垂直向外');
  }
  if(coil)solenoid();else if(sheet)plane();else axial();
  $('#stage').innerHTML='<div class="gauss-diagram-scroll"><div class="gauss-stage-frame">'+svg(fig,names[t]+'的立体示意、截面图与磁场方向'+(placed?(placed==='circle'?'，圆形环路':'，矩形环路'):'，待选环路'))+'</div></div>';
  $('#results').classList.add('enclosed-results');$('#results').hidden=!correct;
  results(correct?'<div class="enclosed-charge"><span>穿过环路所围曲面的电流</span><strong>'+derivation(true)+'</strong></div>':'');
  $('#a-position-control').hidden=!correct;$('#a-derive').hidden=!correct;
  if(correct){
   syncRange('a-radius',s.radius);
   const r=s.radius,t=s.model;
   if(['solid','shell','solenoid'].includes(t))describeSetting('a-radius',r<1?'r < R':r===1?'r = R':'r > R');
   if(t==='wire')describeSetting('a-radius',r<1?'靠近导线':r<2?'中间':'远离导线');
   if(t==='sheet')describeSetting('a-radius',r<1?'靠近平面':r<2?'中间':'远离平面');
   if(t==='coax')describeSetting('a-radius',r<1?'内导体内':r===1?'r = R₁':r<2?'导体之间':r===2?'r = R₂':r<2.5?'外导体内':r===2.5?'r = R₃':'电缆外');
   if(t==='toroid')describeSetting('a-radius',r<1?'中心空腔':r<2?'环体内':'环体外');
  }
 }
 function derivation(onlyCurrent=false){
  const t=s.model,x=s.radius,m=P.ampereModel(t,x);let symmetry,pathDesc,current,equation,answer;
  if(['wire','shell','solid','coax','toroid'].includes(t)){
   symmetry=t==='toroid'?'理想密绕模型具有轴对称性，环体内磁场沿同心圆切线。内侧电流向上，外侧向下，环路同时包围两侧时，穿过电流相互抵消。':'分布关于轴线对称，磁场沿同心圆切线；同一 r 处的 B 大小相等。';pathDesc='取半径 r 的同心圆形环路，有磁场时，磁场沿路径切线且与绕向同向，环流 = B·2πr。';equation='B·2πr = μ₀I穿。';
   if(t==='wire'){current='I穿 = I';answer='B = μ₀I/(2πr)，方向与电流成右手螺旋。';}
   if(t==='shell'){current=x<1?'r < R：I穿 = 0':'r > R：I穿 = I';answer='r < R：B = 0；r > R：B = μ₀I/(2πr)。理想电流层表面不取值。';}
   if(t==='solid'){current=x<1?'r < R：I穿 = I·r²/R²':x===1?'r = R：I穿 = I':'r > R：I穿 = I';answer='r ≤ R：B = μ₀Ir/(2πR²)；r ≥ R：B = μ₀I/(2πr)。';}
   if(t==='coax'){current=x<=1?'I穿 = I·r²/R₁²':x<=2?'I穿 = I':x<2.5?'I穿 = I·(R₃²−r²)/(R₃²−R₂²)':'I穿 = 0';answer='r ≤ R₁：B = μ₀Ir/(2πR₁²)；R₁ ≤ r ≤ R₂：B = μ₀I/(2πr)；R₂ ≤ r ≤ R₃：B = μ₀I(R₃²−r²)/[2πr(R₃²−R₂²)]；r ≥ R₃：B = 0。';}
   if(t==='toroid'){current=x<1?'r < R₁：I穿 = 0':x<2?'R₁ < r < R₂：I穿 = NI':'r > R₂：I穿 = NI − NI = 0';answer='R₁ < r < R₂：B = μ₀NI/(2πr)；理想模型的空心区域与环体外部 B = 0。电流层边界不取值。';}
  }else if(t==='solenoid'){
   symmetry='理想无限长密绕模型中，管内磁场沿轴向；管外磁场为零。管内任意径向位置的 B 相同。';pathDesc='取两边平行于轴线的矩形，两边各长 L，一边距轴线 r，参考边位于管外。另两边垂直于轴线。图中沿环路顺时针绕行，向纸内的电流为正。';current=x<1?'r < R：I穿 = nLI':'r > R：I穿 = 0';equation=x<1?'BL = μ₀nLI':'BL = 0（管外参考边的磁场为零）';answer='r < R：B = μ₀nI；r > R：B = 0。结果使用无限长近似，有限螺线管存在端部和外部磁场。';
  }else{
   symmetry='无限大均匀电流平面两侧的磁场平行于平面，大小相等，方向相反。';pathDesc='矩形跨过电流平面，与磁场平行的两边各长 L，另两边垂直于磁场，对环流的贡献为零。沿环路逆时针绕行，向纸外的电流为正。';current='I穿 = KL';equation='2BL = μ₀KL';answer='B = μ₀K/2，大小与到平面的距离无关。按图示电流向外，上侧 B 向左，下侧 B 向右。';
  }
  if(onlyCurrent)return current;
  return symbolicSteps([['分析对称性',symmetry],['选择环路，化简环流',pathDesc],['确定穿过电流',current],['代入安培环路定理',equation],['得到磁感应强度',answer]]);
 }
 function curve(){
  const t=s.model,X=110,Y=360,W=620,H=260,base=P.MU0*5/(2*Math.PI*.1)*1e6,max=t==='wire'?base*8:t==='toroid'?base*40*1.25:t==='solenoid'?P.MU0*200*5*1e6*1.25:t==='sheet'?P.MU0*40/2*1e6*1.25:base*1.25;
  const px=function(x){return X+x/3.2*W;},py=function(b){return Y-b/max*H;};let f='';
  for(let k=0;k<=4;k++){const e=max*k/4;f+=line(X,py(e),X+W,py(e),'#dfe9f1',1);}
  f+=arrow(X,Y,X+W+30,Y,INK,2)+arrow(X,Y,X,65,INK,2)+label(X,43,'B',26,BLUE,'start')+label(805,Y+52,'r',26,INK,'end')+label(X-20,Y+29,'O',24,MUTED);
  const radii=t==='coax'?[1,2,2.5]:t==='toroid'?[1,2]:['solid','shell','solenoid'].includes(t)?[1]:[];
  radii.forEach((r,i)=>{f+=label(px(r),Y+45,'R'+(radii.length===1?'':'₁₂₃'[i]),24,MUTED);});
  function segment(a,b){const ps=[];for(let x=a;x<=b+.0001;x+=.01){const m=P.ampereModel(t,x),B=m.field*1e6;if(m.valid&&B<=max)ps.push([px(x),py(B)]);}return path(ps,BLUE,3.5);}
  if(['shell','solenoid'].includes(t))f+=segment(.01,.999)+segment(1.001,3.2);else if(t==='toroid')f+=segment(.01,.999)+segment(1.001,1.999)+segment(2.001,3.2);else f+=segment(t==='wire'?.13:.01,3.2);
  const bounds=t==='coax'?[[1,'R₁'],[2,'R₂'],[2.5,'R₃']]:t==='toroid'?[[1,'R₁'],[2,'R₂']]:['shell','solid','solenoid'].includes(t)?[[1,'R']]:[];
  bounds.forEach(function(k){f+=line(px(k[0]),Y,px(k[0]),90,'#b4c9d9',1.2,'5 5');});
  if(['shell','solenoid','toroid'].includes(t)){const xs=t==='toroid'?[1,2]:[1];xs.forEach(function(x){const a=P.ampereModel(t,x-.00001).field*1e6,b=P.ampereModel(t,x+.00001).field*1e6;f+=circle(px(x),py(a),5,'white',BLUE,2)+circle(px(x),py(b),5,'white',BLUE,2);});}
  const value=P.ampereModel(t,s.radius).field*1e6;f+=line(px(s.radius),Y,px(s.radius),py(value),ORANGE,1.6,'5 5')+circle(px(s.radius),py(value),7,ORANGE,ORANGE);
  return learningSvg(f,'磁感应强度大小 B 随观测位置 r 变化的关系曲线',428);
 }
 function draw(){
  banner();
  const marks=[['#c25b19','电流方向'],['#176abd','磁场方向']];if(placed)marks.push([correct?'#007d70':'#b63240',correct?'安培环路及绕向':'所选环路']);
  setMeta('对称性与求解',names[s.model],s.model==='sheet'?(correct?'矩形沿磁场方向的两边各长 L，距平面均为 r。':'对比电流平面两侧的磁场方向。'):s.model==='solenoid'?(correct?'两条轴向边各长 L，右边始终在管外。':'沿管轴剖开线圈，比较绕组两侧的电流方向。'):s.model==='toroid'?'沿环体中面剖开绕组。内侧电流向上，外侧向下。':'从上向下观察横截面。蓝色箭头表示磁场方向，疏密不代表强弱。',plotLegend(marks));symmetryDraw();
  solution.hidden=!(correct&&revealed);solution.innerHTML='';solutionArea.hidden=!(correct);
  $('#a-derive-title').textContent=solution.hidden?'查看推导结果':'收起推导结果';
  $('#a-derive-hint').textContent=solution.hidden?'点击展开':'点击收起';
  deriveButton.setAttribute('aria-expanded',String(!solution.hidden));
  if(!solution.hidden){solution.innerHTML='<div class="derivation-heading"><h2>'+names[s.model]+' · 推导与结果</h2></div><p class="derivation-givens">'+givens[s.model]+'</p><div class="derivation-grid"><div>'+derivation()+'</div><div class="curve-panel"><h3>磁感应强度—距离关系</h3><div id="a-curve">'+curve()+'</div><p class="curve-note">橙点为当前观测位置；B 表示磁感应强度大小。理想电流层的边界取两侧极限。</p></div></div>';}
 }
 clearConclusion();controls();draw();
 cleanup=clearDrag;
}

function learningSvg(content,description,height){height=height||490;return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 '+height+'" role="img" aria-label="'+esc(description)+'"><rect width="880" height="'+height+'" fill="#fbfdff"/>'+content+'</svg>';}
function learningBadge(x,y,text,size,color,anchor){size=size||26;anchor=anchor||'middle';const width=Array.from(text).reduce(function(a,c){return a+size*(/[^\x00-\xff]/.test(c)?1:.64);},0),left=anchor==='start'?x:anchor==='end'?x-width:x-width/2;return '<g class="learning-label"><rect x="'+(left-10)+'" y="'+(y-size-5)+'" width="'+(width+20)+'" height="'+(size+15)+'" rx="6" fill="#fbfdff" stroke="#d7e4ed"/>'+label(x,y,text,size,color,anchor)+'</g>';}
// Orthographic projection. The plates stay aligned. At fixed depth their common width is proportional to S.
function capacitorGeometry(s){
 const width=380*s.area/200,left=378-width/2,top=205-50*s.gap;
 return {width,left,lower:left,span:width,top,bottom:410-top,handle:left+width*s.fill};
}
function capacitorFigures(s,m,g){
 const {width,left,lower,span,top,bottom,handle}=g;
 const wired=s.constraint==='u',dx=76,dy=42,edge=24,front=205,h=100*s.thickness,lo=front-h/2,hi=front+h/2;
 const metal='#496e90',wire='#46637e',blue='#1a619e',orange='#ad510a';
 const poly=(p,fill,edge,stroke=1.4)=>'<polygon points="'+p.map(([x,y])=>x+','+y).join(' ')+'" fill="'+fill+'" stroke="'+edge+'" stroke-width="'+stroke+'" stroke-linejoin="round"/>';
 const face=(x,y,w,c,b)=>poly([[x,y],[x+dx,y-dy],[x+dx+w,y-dy],[x+w,y]],c,b);
 const side=(x,y,h,c,b)=>poly([[x,y],[x+dx,y-dy],[x+dx,y+h-dy],[x,y+h]],c,b);
 const box=(x,y,w,h,fill,stroke,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.4"/>';
 const sym=(x,y,s,c)=>'<text class="cp-symbol" x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" style="font:italic 600 27px Cambria,Georgia,serif;fill:'+c+'">'+s+'</text>';
 const paint=(id,cs,vertical=false)=>'<linearGradient id="cap-'+id+'" x2="'+(vertical?0:1)+'" y2="'+(vertical?1:0)+'">'+cs.map((c,i)=>'<stop offset="'+i/(cs.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
 let a='<defs>'+paint('face',['#9ab8cf','#d4e8f6','#f7fcff','#b8d3e9','#d9e9f5','#8eafcd'])+
  paint('edge',['#91adc7','#e6f1fa','#f8fbff','#d5e5f4','#8baac5'],true)+paint('side',['#789abc','#456b92','#749ab9'])+
  paint('glass',['#ffdc8c','#f9b950','#ffcf76','#f3a039'])+paint('honey',['#fff1c5','#ffc468'],true)+
  '<radialGradient id="cap-shadow"><stop stop-color="#476a96" stop-opacity=".22"/><stop offset="1" stop-color="#476a96" stop-opacity="0"/></radialGradient></defs>';
 a+='<ellipse cx="'+(lower+width/2+42)+'" cy="'+(bottom+22)+'" rx="253" ry="25" fill="url(#cap-shadow)"/>';
 const y=top-edge/2,Y=bottom+edge/2;
 a+='<g fill="none" stroke="'+wire+'" stroke-width="4" stroke-linejoin="round"><path d="M94 '+y+' H48 V193 M48 217 V'+Y+' H'+lower+' M156 '+y+' H'+left+'"/></g>';
 a+=line(22,193,74,193,orange,5)+line(34,217,62,217,blue,6)+label(92,198,'+',27,orange)+label(92,226,'−',27,blue);
 a+='<g class="cp-source">'+label(143,214,'电源',25,wire)+'</g>';
 // A true switch in the circuit, with an accessible hit area.
 a+='<g id="c-switch" tabindex="0" role="switch" aria-checked="'+wired+'" aria-label="电源开关"><rect x="78" y="'+(y-49)+'" width="98" height="72" rx="12" fill="transparent" stroke="transparent"/>'+
  '<path d="M94 '+y+' l'+(wired?'62 0':'50 -36')+'" stroke="#136cb6" stroke-width="7" stroke-linecap="round"/>'+
  circle(94,y,7,'white',wire,3)+circle(156,y,7,'white',wire,3)+'<g class="cp-switch-label">'+label(125,y+36,wired?'已接通':'已断开',22,blue)+'</g></g>';
 const count=3+Math.round(8*relativeSize(m.Q,1.4e-9));
 function plate(x,y,plus){
  const right=x+width;
  let v=side(right,y,edge,'url(#cap-side)',metal)+face(x,y,width,'url(#cap-face)',metal);
  if(plus)v+=sym(x+width/2+dx/2,y-12,'S','#174f80');
  v+=line(x+3,y-1,right,y-1,'#fff',2)+box(x,y,width,edge,'url(#cap-edge)',metal,2);
  v+=line(x+1,y+2,right-1,y+2,'#f8fcff',1.6);
  // Paired signs show the total charge qualitatively, not the local surface density.
  for(let i=0;i<count;i++){
   const u=left+(i+.5)*span/count,b=y+edge/2,w=Math.min(7,span/(count*2.75)),c=plus?'#be490c':'#1261aa';
   v+=line(u-w,b,u+w,b,c,3.4);
   if(plus)v+=line(u,b-w,u,b+w,c,3.4);
  }
  return v;
 }
 a+=plate(lower,bottom,false);
 const present=s.fill>0&&s.thickness>0;
 if(present){
  const w=handle-left;
  a+='<g class="c-slab draggable" opacity="'+(.68+.056*(s.kappa-1))+'">'+
   side(handle,lo,h,'#e58d26','#af640d')+face(left,lo,w,'url(#cap-honey)','#c3781c')+
   box(left,lo,w,h,'url(#cap-glass)','#bd6b11',1);
  if(h>=10&&w>10)a+=line(left+3,lo+3,handle-3,lo+3,'#fff1c9',2);
  a+='</g>';
 }
 // Direction only. Draw in the front section to keep arrows visible through the dielectric.
 if(s.field){
  const n=Math.max(3,Math.round(span/48));
  a+='<g pointer-events="none" stroke-linecap="round">';
  for(let i=0;i<n;i++){
   const x=left+(i+.5)*span/n;
   if(Math.abs(x-handle)<23){a+=line(x,top+6,x,front-24,'#236eac',2,'6 5')+arrow(x,front+23,x,bottom-7,'#1c639e',2.3);continue;}
   a+=line(x,top+6,x,bottom-7,'#236eac',2,'6 5')+arrow(x,front-16,x,front+9,'#1c639e',2.8);
  }
  a+='</g>';
 }
 a+=plate(left,top-edge,true);
 // Dimension lines are outside the device, in separate lanes. t vanishes with the slab.
 const end=left+span;
 const dim=(x,y,Y,c,t)=>{
  const q=Math.min(9,(Y-y)/2);
  let v=line(x,y,x,Y,c,1.9)+line(x-8,y,x+8,y,c,2)+line(x-8,Y,x+8,Y,c,2);
  if(Y-y>15)for(const [b,d] of [[y,1],[Y,-1]])v+=poly([[x,b],[x-4,b+d*q],[x+4,b+d*q]],c,c);
  return v+sym(x+22,front+9,t,c);
 };
 a+=line(left+width+2,top,750,top,'#7a9ab7',1.5,'5 5')+line(end+2,bottom,750,bottom,'#7a9ab7',1.5,'5 5')+dim(747,top,bottom,blue,'d');
 if(present){
  if(h<bottom-top-.1){
   a+=line(handle+2,lo,645,lo,'#bd781f',1.6,'5 5')+line(handle+2,hi,645,hi,'#bd781f',1.6,'5 5');
  }
  a+=dim(644,lo,hi,orange,'t');
 }
 a+='<g class="draggable" id="c-grip" aria-hidden="true">'+circle(handle,front,20,'#fffdf8','#c07017',2.3)+
  '<path d="M'+(handle-9)+' 205 h18 m-13 -6 l-6 6 6 6 m8 -12 l6 6 -6 6" fill="none" stroke="#a64f06" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></g>';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 354" role="group" aria-label="平行板电容器，开关'+(wired?'闭合':'断开')+'。上板带正电，下板带负电。拖动橙色手柄调节介质覆盖面积。">'+a+'</svg>';
}

// Keep physical level spacings on the left. Isolate the chosen pair at right.
function bohrFigures(s,m){
 const {add,ln,lab,mid,math,rect,dot,arrow,path,blue,green,orange,ink,white,muted,svg}=cpCanvas(880,548,'氢原子 n = '+s.ni+' 与 n = '+s.nf+' 之间的发射与吸收');
 const top=59,bottom=282,hi=s.ni,lo=s.nf;
 const y=n=>top+(bottom-top)/(n*n);
 const u=y(hi),v=y(lo),gap=v-u,upper='#ac4907',lower='#057764';
 const band=m.lambda<380?'紫外':m.lambda<=750?'可见光':'红外';
 const visible=band==='可见光';
 const colour=visible?P.wavelengthColor(m.lambda):band==='红外'?'#ffb888':'#c6b1ff';
 const label=(x,y,t,color,font=24)=>mid(x,y,t,font,color,600);
 add('<defs><linearGradient id="hs-bg" x2="0.3" y2="1"><stop stop-color="#122339"/><stop offset="1" stop-color="#152e4e"/></linearGradient>'+
 '<linearGradient id="hs-wid" x1="0" x2="1"><stop stop-color="#c6dbef"/><stop offset="1" stop-color="#edf5fc"/></linearGradient>'+
 '<linearGradient id="hs-grad">');
 for(let t=380;t<=750;t+=5)add('<stop offset="'+(t-380)/370+'" stop-color="'+P.wavelengthColor(t)+'"/>');
 add('</linearGradient></defs>');
 rect(9,4,334,309,15,'#f2f7fc');rect(358,4,513,309,15,'#f4f8fd');
 label(178,37,'实际能级间距',ink);label(614,37,'所选跃迁 · 局部放大',ink);
 arrow(79,bottom+16,79,42,muted,2.3,12);
 math(43,49,'E',24,ink);math(57,top+10,'0',21,muted);
 ln(84,top,320,top,muted,1.3,'5 5');
 for(let i=1;i<=8;i++){
  if(i!==hi&&i!==lo)ln(90,y(i),300,y(i),'#89a8c7',1.9);
 }
 path('M300 '+u+'L371 91H400V248H371L300 '+v+'Z','url(#hs-wid)');
 for(const [n,clr,ty] of [[hi,upper,91],[lo,lower,248]]){
  const cy=y(n);
  ln(89,cy,300,cy,clr,gap<2?1.2:3.6);
  ln(300,cy,371,ty,clr,1.7,'5 5');
  if(gap>=3)dot(286,cy,3.5,clr);
  ln(371,ty,839,ty,clr,4.2);
  dot(395,ty,5,clr);
  label(455,n===hi?78:283,(n===hi?'上能级':'下能级')+'  n = '+n,clr,23);
 }
 if(gap>25){arrow(229,u+2,229,v-2,upper,3);arrow(261,v-2,261,u+2,lower,3);}
 for(const [n,ty] of [[1,282],[2,126],[3,93]]){
  const color=n===hi?upper:n===lo?lower:muted;
  ln(78,ty,96,y(n),color,1.6);lab(68,ty+7,'n='+n,21,color,500,'end');
 }
 math(198,302,'−E₀',20,muted);
 lab(101,177,'高能级逐渐',22,muted);lab(101,208,'趋近电离限',22,muted);
 const left=463,right=756;
 arrow(left,101,left,238,upper,5.8,18);arrow(right,238,right,101,lower,5.8,18);
 label(411,177,'发射',upper,24);label(806,177,'吸收',lower,24);
 const cycles=2.2+Math.min(3.2,Math.max(0,Math.log(2100/m.lambda)*.85));
 const wave=(xx,yy,direction,c)=>{
  let d='';for(let i=0;i<=140;i++){
   const t=i/140,amp=14*Math.sin(Math.PI*t)**1.15;
   d+=(i?'L':'M')+(xx+direction*i)+' '+(yy-amp*Math.sin(t*Math.PI*2*cycles)).toFixed(2);
  }
  path(d,'none',c,3.5);arrow(xx+direction*140,yy,xx+direction*171,yy,c,3,12);
 };
 wave(492,132,1,upper);wave(554,208,1,lower);
 math(610,178,'hν = ΔE',29,ink);
 lab(848,282,'同一能级差',21,muted,400,'end');
 // UV and IR are compressed separately to keep visible lines distinguishable.
 const min=127,ultra=306,red=620,max=859;
 const toX=w=>w<380?min+(ultra-min)*Math.log(w/80)/Math.log(380/80):
  w<=750?ultra+(red-ultra)*(w-380)/370:red+(max-red)*Math.log(w/750)/Math.log(24000/750);
 const pos=toX(m.lambda);
 rect(9,325,862,216,15,'url(#hs-bg)');
 const plain=(x,y,t,size=22,c='#fff',anchor='middle')=>add('<text x="'+x+'" y="'+y+'" font-size="'+size+'" style="fill:'+c+'" text-anchor="'+anchor+'">'+t+'</text>');
 plain(68,365,'波段',22,'#c2d9ec');
 for(const [t,a,b] of [['紫外',min,ultra],['可见光',ultra,red],['红外',red,max]]){
  if(t===band)rect((a+b)/2-56,336,112,36,10,'#305478');
  plain((a+b)/2,362,t,22,t===band?white:'#b0cce3');
 }
 plain(68,417,'发射谱',23);plain(68,474,'吸收谱',23);
 rect(min,386,max-min,42,5,'#060f1c','#526d87',1);
 rect(min,443,max-min,42,5,'#6e819f');
 rect(ultra,443,red-ultra,42,0,'url(#hs-grad)');
 for(const a of [ultra,red])ln(a,345,a,491,'#92acc0',1.4,'4 6');
 for(let n=lo+1;n<=8;n++){
  if(n===hi)continue;
  const w=P.levelPair(n,lo).lambda,X=toX(w);
  if(Math.abs(pos-X)<4)continue;
  ln(X,390,X,424,w<380||w>750?'#acbdd6':P.wavelengthColor(w),2.6);
  ln(X,445,X,483,'#091428',2.5);
 }
 for(const [w,opacity] of [[20,.13],[12,.24],[6,.6]]){
  add('<path stroke="'+colour+'" stroke-width="'+w+'" opacity="'+opacity+'" d="M'+pos+' 388v38"/>');
 }
 ln(pos,388,pos,426,colour,4.6);
 ln(pos,445,pos,483,'#040912',6);
 for(const d of ['M-9 -10L0 0L9 -10Z','M-9 10L0 0L9 10Z'])add('<path transform="translate('+pos+' '+(d.includes('-10')?384:487)+')" d="'+d+'" fill="#fff"/>');
 plain(30,522,'短波',21,'#c5d9ee','start');plain(848,522,'长波',21,'#c5d9ee','end');
 plain(454,522,'同一条谱线　·　亮线与暗线的波长相同',22);
 return svg();
}

function capacitorAnalysis(s){
 const empty=!s.fill||!s.thickness,fullArea=s.fill===1,fullDepth=s.thickness===s.gap;
 const vacuum=empty||s.kappa===1;
 const series=!vacuum&&!fullDepth,split=!vacuum&&!fullArea;
 let title,reason,formula;
 if(vacuum){
  title=empty?'极板间未填入介质':'介质与真空的介电常数相同';
  reason='忽略边缘效应，电容与面积 S 成正比，与极板间距 d 成反比。';
  formula='C = C₀ = ε₀S/d';
 }else if(!split&&!series){
  title='介质填满板间空间';reason='电介质占据整个板间空间，板间的介电常数由 ε₀ 变为 κε₀。';
  formula='C = κC₀';
 }else if(!split){
  title='沿厚度方向串联';reason='介质覆盖全部极板面积。把两侧真空间隙合为厚度 d − t 的一层，与厚度为 t 的介质层串联。';
  formula='C = ε₀S / (d − t + t/κ)';
 }else if(!series){
  title='按面积分区并联';reason='介质贯穿板间，覆盖比例为 f。未覆盖区和覆盖区的电压相同，两部分电容相加。';
  formula='C = C₀(1 − f) + κC₀ f';
 }else{
  title='覆盖区先串联，再与未覆盖区并联';
  reason='介质覆盖的面积占极板面积的比例为 f。覆盖区内，厚度为 t 的介质层与总厚度为 d − t 的真空层串联。两区接在同一对极板上。';
  formula='C = ε₀(1 − f)S/d + ε₀ f S / (d − t + t/κ)';
 }
 if(split)reason+='这里忽略极板边缘和介质分区交界附近的非均匀场。';
 // A branch represents the empty area or the covered part, in matching colours.
 const wire='#507391',metal='#236bab',dielectric='#bd650f',low=split?106:63;
 let svg='<svg viewBox="0 0 270 142" role="img" aria-label="等效电路，蓝色表示真空部分，橙色表示电介质部分">'+line(14,63,42,63,wire,3)+line(228,63,256,63,wire,3);
 const element=(x,y,c)=>line(x-7,y-17,x-7,y+17,c,4)+line(x+7,y-17,x+7,y+17,c,4);
 const branch=(y,c)=>line(42,y,128,y,wire,3)+element(135,y,c)+line(142,y,228,y,wire,3);
 if(split)svg+=branch(24,metal)+line(42,24,42,low,wire,3)+line(228,24,228,low,wire,3)+circle(42,63,4,wire)+circle(228,63,4,wire);
 svg+=series?line(42,low,89,low,wire,3)+element(96,low,metal)+line(103,low,167,low,wire,3)+element(174,low,dielectric)+line(181,low,228,low,wire,3):branch(low,vacuum?metal:dielectric);
 svg+=circle(14,63,5,'white',wire,2)+circle(256,63,5,'white',wire,2)+'</svg>';
 return '<div class="cp-etc">'+svg+'<div><i></i>真空部分　<i></i>介质部分</div></div><div class="cp-proof"><h3>'+title+'</h3><p>'+reason+'</p><div class="cp-math">'+formula+'</div><p>'+
  (s.constraint==='u'?'<b>接通电源</b>　U 不变，由 Q = CU 可知，Q 与 C 成正比。':'<b>断开电源</b>　Q 保持断开瞬间的值，由 U = Q/C 可知，U 与 C 成反比。')+'</p></div>';
}

function mountCapacitor(ctx){
 const initial=()=>({gap:1.6,area:170,fill:.6,thickness:.9,kappa:4,constraint:'u',fixedQ:0,field:true});
 let s=initial(),startT=s.thickness,base=P.capacitor(s),active='',dragging=false,keyHeld=false,compared=false,clipped=false;
 const vars=[['gap','极板间距 d',1.2,2.1,.01],['area','面积 S',90,200,1],['fill','介质覆盖比例 f',0,1,.01],['thickness','介质厚度 t',0,s.gap,.01],['kappa','相对介电常数 κ',1,6,.1]];
 const controls=$('#controls'),stage=$('#stage'),resultsEl=$('#results');
 $('.workspace').classList.add('cp-workspace');
 $('#lesson-banner').classList.add('cp-banner');
 $('#visual-title').textContent='平行板电容器';
 $('#visual-subtitle').innerHTML='<button type="button" id="c-field"></button>';
 $('#legend').hidden=true;$('#stage-caption').hidden=true;
 controls.innerHTML='<div class="cp-heading"><h2>外部约束</h2><button type="button" id="c-reset">复位</button></div>'+
  '<div class="cp-modes" role="group" aria-label="外部约束"><button type="button" id="c-u"><b>恒压</b><span>接通电源</span></button><button type="button" id="c-q"><b>恒电荷</b><span>断开电源</span></button></div>'+
  '<div class="cp-sliders">'+vars.map(([key,name,a,b,step])=>range('c-'+key,name,s[key],a,b,step)).join('')+'</div>'+
  '<div class="cp-fill"><button type="button" id="c-empty">移去介质</button><button type="button" id="c-cover">全部覆盖</button><button type="button" id="c-full">填满板间</button></div>';
 const below=document.createElement('section');
 below.className='cs-lower cp-lower';
 below.innerHTML='<div class="study-panel cs-review"><button type="button" id="c-explain" aria-controls="c-analysis" aria-expanded="false"><strong>电容器的等效与计算</strong><span id="c-toggle">查看分析　⌄</span></button><div id="c-analysis" hidden></div></div>'+
  '<div class="study-panel cs-conclusion"><div class="cs-heading"><h2>观察结论</h2><button class="button" id="c-reveal" type="button" aria-controls="c-conclusion" aria-expanded="false">点击得到结论</button></div>'+
  '<div id="c-conclusion" hidden><p>在线性介质中，电容取决于电容器的几何结构与板间介质，与所带电荷量及两极板间的电压无关。</p><p><b>恒压时</b>　电荷量与电容成正比。　<b>恒电荷时</b>　电压与电容成反比。</p></div></div>';
 $('.below-workspace').prepend(below);
 const analysis=$('#c-analysis'),reveal=$('#c-reveal'),explain=$('#c-explain');
 function showAnalysis(open){
  analysis.hidden=!open;explain.setAttribute('aria-expanded',String(open));
  $('#c-toggle').textContent=open?'收起分析　⌃':'查看分析　⌄';
  analysis.innerHTML=open?capacitorAnalysis(s):'';
 }
 function conclusion(open){
  $('#c-conclusion').hidden=!open;reveal.setAttribute('aria-expanded',String(open));
  reveal.textContent=open?'收起结论':'点击得到结论';
 }
 explain.onclick=()=>showAnalysis(analysis.hidden);
 reveal.onclick=()=>conclusion($('#c-conclusion').hidden);
 const lock='<svg width="17" height="18" viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="10" width="14" height="10" rx="2"/><path d="M6 10V6a4 4 0 0 1 8 0v4m-4 0v4"/></svg>';
 const meters=[['C','电容',1.2e-10],['Q','电荷量',1.44e-9],['U','电压',12]];
 resultsEl.setAttribute('aria-live','polite');
 resultsEl.innerHTML=meters.map(([k,name])=>'<div class="cp-meter" id="c-meter-'+k+'"><div><b><em>'+k+'</em> '+name+'</b><strong id="c-trend-'+k+'"></strong></div><div class="cp-bar" aria-hidden="true"><i id="c-bar-'+k+'"></i><u id="c-mark-'+k+'"></u></div></div>').join('')+'<p id="c-note"></p>';
 function compare(m){
  for(const [k,,ref] of meters){
   const fixed=s.constraint===k.toLowerCase(),ratio=m[k]/base[k],direction=Math.abs(ratio-1)<1e-9?0:Math.sign(ratio-1);
   const word=fixed?lock+'不变':direction>0?'↑ 增大':direction<0?'↓ 减小':compared?'不变':'初始';
   $('#c-meter-'+k).setAttribute('data-trend',fixed?'lock':direction>0?'up':direction<0?'down':'same');
   const label=$('#c-trend-'+k);if(label.innerHTML!==word)label.innerHTML=word;
   $('#c-bar-'+k).style.width=100*relativeSize(m[k],ref)+'%';
   $('#c-mark-'+k).style.left=100*relativeSize(base[k],ref)+'%';
  }
  $('#c-note').textContent=s.fill&&!s.thickness?'介质厚度为零。增大厚度后，极板间才有电介质。':clipped&&s.fill?'板间距小于原介质厚度，已将厚度调整为板间距。':
   compared?'竖线标出本次操作前的位置，色条只比较同一物理量。':'拖动橙色手柄改变覆盖面积，点击开关切换电源状态。';
 }
 function draw(){
  const m=P.capacitor(s),wired=s.constraint==='u';
  stage.innerHTML=capacitorFigures(s,m,capacitorGeometry(s));
  $('#c-u').setAttribute('aria-pressed',String(wired));$('#c-q').setAttribute('aria-pressed',String(!wired));
  $('#c-field').textContent=s.field?'隐藏电场线':'显示电场线';
  $('#c-field').setAttribute('aria-pressed',String(s.field));
  const sw=$('#c-switch');
  sw.onclick=()=>changeMode(wired?'q':'u');
  sw.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();sw.onclick();$('#c-switch').focus();}};
  $('#c-thickness').setAttribute('max',String(s.gap));
  for(const [key,,min,max] of vars){
   const id='c-'+key,v=s[key],hi=key==='thickness'?s.gap:max;
   $('#'+id).value=v;
   let txt=settingText(id,v,min,hi);
   if(key==='gap')txt=v<1.5?'较近':v>1.8?'较远':'适中';
   if(key==='fill')txt=v===0?'未覆盖':v===1?'全部覆盖':v<.34?'少量覆盖':v<.67?'部分覆盖':'大部覆盖';
   if(key==='thickness')txt=v===0?'无':v===hi?'与板间距相同':v/hi<.33?'较薄':v/hi<.67?'适中':'较厚';
   describeSetting(id,txt);
  }
  compare(m);
  if(!analysis.hidden)analysis.innerHTML=capacitorAnalysis(s);
 }
 // The reference stays fixed for the entire drag, including a reversal of direction.
 function start(key){active=key;startT=s.thickness;base=P.capacitor(s);clipped=false;compared=true;}
 function finish(){active='';dragging=keyHeld=false;}
 function changeMode(mode){
  if(mode===s.constraint)return;
  finish();start('mode');
  if(mode==='q')s.fixedQ=base.Q;
  s.constraint=mode;draw();finish();
 }
 $('#c-u').onclick=()=>changeMode('u');$('#c-q').onclick=()=>changeMode('q');
 $('#c-field').onclick=()=>{s.field=!s.field;draw();};
 $('#c-reset').onclick=()=>{finish();s=initial();base=P.capacitor(s);compared=clipped=false;showAnalysis(false);conclusion(false);draw();};
 for(const [key] of vars){
  const el=$('#c-'+key);
  el.addEventListener('pointerdown',()=>{start(key);dragging=true;});
  el.addEventListener('keydown',e=>{if(/^(Arrow|Home|End|Page)/.test(e.key)&&!keyHeld){start(key);keyHeld=true;}});
  for(const type of ['pointerup','pointercancel','lostpointercapture','blur','keyup'])el.addEventListener(type,finish);
  el.oninput=()=>{
   if(active!==key)start(key);
   s[key]=+el.value;
   if(key==='gap'){clipped=startT>s.gap;s.thickness=Math.min(s.gap,startT);}

   draw();
   if(!dragging&&!keyHeld)finish();
  };
 }
 for(const [id,fill,full] of [['empty',0,false],['cover',1,false],['full',1,true]]){
  $('#c-'+id).onclick=()=>{start(id);s.fill=fill;if(full)s.thickness=s.gap;draw();finish();};
 }
 draw();
 cleanup=attachDrag((p,target)=>{
  const g=capacitorGeometry(s);
  if(Math.hypot(p[0]-g.handle,p[1]-205)<=25||target.closest?.('.c-slab')){
   start('slab');return {delta:p[0]-g.handle};
  }
  return null;
 },(grab,p)=>{
  const g=capacitorGeometry(s);
  s.fill=Math.max(0,Math.min(1,Math.round(100*(p[0]-grab.delta-g.left)/g.span)/100));

  draw();
 });
}

function scientificHtml(value,digits){if(value===0)return '0';const parts=value.toExponential(digits===undefined?4:digits).split('e');return parts[0]+' × 10<sup>'+String(+parts[1]).replace('-','−')+'</sup>';}
function mountParticle(ctx){
 const defaults=()=>({angle:45,speed:1,field:.2,sign:1,time:0,yaw:-69,roll:-48,disk:true,split:false});
 const s=defaults(),stage=$('#stage'),controls=$('#controls'),workspace=$('.workspace');
 const pi=Math.PI,blue='#125dba',warm='#dc631c',green='#008160',sky='#4786b8',navy='#163f67',aqua='#007a87',faint='#91b9d9';
 let playing=false,expanded=false,frame=0,last=0,angleHold=null,scene=null;
 const views=[['space','立体',-69],['axial','沿磁场看',-90],['side','侧视',0]];
 const motion=()=>s.angle===0?'匀速直线运动':s.angle===90?'匀速圆周运动':'螺旋运动';
 const clamp=(value,lo,hi)=>Math.max(lo,Math.min(hi,value));
 const btn=(id,txt,cls='')=>'<button type="button" class="button '+cls+'" id="p-'+id+'">'+txt+'</button>';
 workspace.classList.add('particle-lab');
 $('#visual-title').textContent='空间轨迹';
 $('#visual-subtitle').textContent=motion();
 const tools=document.createElement('div');tools.className='p-toolbar';
 tools.innerHTML='<div class="p-replay">'+btn('play','播放运动','primary')+btn('reset','复位')+'</div>'+
  '<div class="p-views" role="group" aria-label="观察视角">'+views.map(([key,name])=>btn(key,name)).join('')+'</div>';
 stage.insertAdjacentElement('afterend',tools);
 stage.setAttribute('tabindex','0');stage.setAttribute('aria-label','拖动或按方向键旋转轨迹，按 Home 恢复立体视角');
 $('#results').hidden=true;
 controls.innerHTML='<div class="p-angle-head"><h2>初速度方向</h2><strong id="p-degree">45°</strong></div>'+
  '<div id="p-dial" title="拖动橙色速度箭头改变夹角"></div>'+
  '<div class="p-adjust"><label for="p-angle">拖动箭头或滑块，改变夹角 θ</label>'+
  '<input type="range" min="0" max="90" step="1" value="45" id="p-angle" aria-label="速度与磁场的夹角 θ">'+
  '<div class="p-angles">'+[0,45,90].map(deg=>btn('at-'+deg,deg+'°')).join('')+'</div></div>'+
  '<div class="p-options">'+range('p-speed','速率 v',s.speed,.6,1.2,.02)+range('p-field','磁感应强度 B',s.field,.17,.3,.005)+
  '<div class="p-charge"><strong>电荷符号</strong><div>'+btn('pos','+q')+btn('neg','−q')+'</div></div></div>'+
  '<div class="p-checks"><label><input type="checkbox" id="p-disk" checked>辅助圆面</label><label><input type="checkbox" id="p-split">速度分解</label></div>';
 const section=document.createElement('div');section.className='p-study';
 section.innerHTML='<div class="p-relations" aria-label="速度分解与运动形式">'+
  [['平行于磁场','v<sub>∥</sub> = v cos θ','along'],['垂直于磁场','v<sub>⊥</sub> = v sin θ','across']].map(([title,formula,key])=>
   '<div><span>'+title+'</span><strong>'+formula+'</strong><div class="p-scale"><i id="p-bar-'+key+'"></i></div></div>').join('')+
  '<div><span>合运动</span><strong id="p-type"></strong><p id="p-why"></p></div></div>'+
  '<button type="button" id="p-derive" class="gauss-derive-toggle" aria-expanded="false" aria-controls="p-derivation"><span class="gauss-derive-copy"><strong id="p-derive-title">展开推导</strong><span>速度分解、回旋半径、周期与螺距</span></span><span class="gauss-derive-action"><span id="p-action">点击展开</span><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M5 7.5 10 13 15 7.5"/></svg></span></button>'+
  '<section class="derivation-panel" id="p-derivation" hidden></section>'+
  '<section class="study-panel p-conclusion"><h3>观察结论</h3><div id="p-conclusion" aria-live="polite"></div>'+btn('reveal','点击得到结论','reveal-button')+'</section>';
 $('.below-workspace').prepend(section);
 const degree=$('#p-degree'),dial=$('#p-dial'),derive=$('#p-derive'),solution=$('#p-derivation'),play=$('#p-play');
 const pressed=(id,on)=>{const el=$('#p-'+id);el.setAttribute('aria-pressed',String(on));el.classList.toggle('active',on);};
 const number=n=>Math.round(n*100)/100;
 const pt=(x,y)=>number(x)+','+number(y);
 function dialDraw(){
  const x=48,y=143,r=105,a=s.angle*pi/180,u=x+r*Math.cos(a),v=y-r*Math.sin(a);
  const vx=number(u),vy=number(v),arc=36;
  let f='<rect x="1" y="1" width="262" height="175" rx="13" fill="#f3f8fd" stroke="#deebf5"/>';
  f+='<path d="M48 38 A105 105 0 0 1 153 143" stroke="#a0bad3" fill="none" stroke-width="2" stroke-dasharray="4 5"/>';
  f+=line(x,16,x,y,faint,1.8,'4 4')+vectorArrow(x,y,182,0,sky,3.4)+label(243,150,'B',20,navy);
  if(s.angle>0&&s.angle<90){
   f+='<path d="M'+pt(x,y)+' L'+pt(x+arc,y)+' A36 36 0 0 0 '+pt(x+arc*Math.cos(a),y-arc*Math.sin(a))+' Z" fill="#fbe0b8"/>';
   f+=line(vx,y,vx,vy,'#81a5c2',1.8,'4 4')+line(x,vy,vx,vy,'#81a5c2',1.8,'4 4');
   if(s.angle>=37)f+=label(x+53*Math.cos(a/2),y-53*Math.sin(a/2)+6,'θ',19,'#965015');
  }
  if(s.angle<90)f+=vectorArrow(x,y,vx-x,0,blue,3.5);
  if(s.angle>0)f+=vectorArrow(x,y,0,vy-y,aqua,3.5);
  f+=label(107,167,s.angle===90?'v∥ = 0':'v∥',18,blue)+label(s.angle===0?86:24,s.angle===0?87:91,s.angle===0?'v⊥ = 0':'v⊥',18,aqua);
  f+=vectorArrow(x,y,vx-x,vy-y,warm,4)+circle(x,y,4,navy,navy,1);
  f+=circle(vx,vy,13,'#fae1ca',warm,1.5)+circle(vx,vy,7,warm,'#fff',2)+label(vx+21,vy-14,'v₀',21,'#a9420f','start');
  dial.innerHTML='<svg viewBox="0 0 264 177" role="img" aria-label="初速度与磁场夹角 '+s.angle+' 度，可拖动橙色圆点">'+f+'</svg>';
  degree.textContent=s.angle+'°';$('#p-angle').value=s.angle;$('#p-angle').setAttribute('aria-valuetext',s.angle+'°');
  for(const deg of [0,45,90])pressed('at-'+deg,s.angle===deg);
 }
 function dialSet(e){
  const svg=dial.querySelector('svg'),p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;
  const pos=p.matrixTransform(svg.getScreenCTM().inverse()),dx=Math.max(0,pos.x-48),dy=Math.max(0,143-pos.y);
  if(Math.hypot(dx,dy)<9)return;
  let theta=Math.round(Math.atan2(dy,dx)*180/pi);
  if(theta<2)theta=0;if(theta>88)theta=90;
  setAngle(theta);
 }
 dial.addEventListener('pointerdown',e=>{if(e.button!==0)return;stopSweep();angleHold=e.pointerId;dial.setPointerCapture(e.pointerId);dialSet(e);e.preventDefault();});
 dial.addEventListener('pointermove',e=>{if(angleHold===e.pointerId)dialSet(e);});
 for(const name of ['pointerup','pointercancel','lostpointercapture'])dial.addEventListener(name,()=>{angleHold=null;});
 function derivation(){
  const t=s.angle;
  derive.setAttribute('aria-expanded',String(expanded));solution.hidden=!expanded;
  $('#p-derive-title').textContent=expanded?'收起推导':'展开推导';$('#p-action').textContent=expanded?'点击收起':'点击展开';
  if(!expanded){solution.innerHTML='';return;}
  const steps=[['沿磁场与垂直磁场分解速度','v∥ = v cos θ，v⊥ = v sin θ。磁力沿磁场方向的分量为零，v∥ 保持不变。']];
  if(t===0)steps.push(['平行入射','v∥ = v，v⊥ = 0。此时 F = |q|v⊥B = 0，粒子沿磁场做匀速直线运动，没有实际的回旋周期和螺距。']);
  else steps.push(['磁力提供向心力','|q|v⊥B = mv⊥²/r，得到 r = mv sin θ / (|q|B)。'+(t===90?'此时 v⊥ = v，半径达到最大。':'')],
   ['绕行一周所需的时间','T = 2πr/v⊥ = 2πm/(|q|B)。质量、电荷量绝对值和磁感应强度 B 的大小固定时，只要 v⊥ ≠ 0，周期就与入射角无关。'],
   ['一周内沿磁场前进的距离','h = v∥T = 2πmv cos θ / (|q|B)。'+(t===90?'此时 v∥ = 0，h = 0，轨迹为圆周。':'保持速率与磁场不变，夹角增大时螺距减小。')]);
  solution.innerHTML='<div class="derivation-heading"><h2>'+motion()+' · '+t+'°</h2></div>'+symbolicSteps(steps);
 }
 const cx=440,cy=232;
 const defs='<defs>'+
 '<linearGradient id="p-bg" x2="0" y2="1"><stop stop-color="#edf6ff"/><stop offset=".55" stop-color="#fbfdff"/><stop offset="1" stop-color="#edf6fc"/></linearGradient>'+
 '<linearGradient id="p-shell" x2="0" y2="1"><stop stop-color="#b4d5f3" stop-opacity=".45"/><stop offset=".24" stop-color="#cee5fa" stop-opacity=".10"/><stop offset=".67" stop-color="#c3e1fc" stop-opacity=".2"/><stop offset="1" stop-color="#94bde5" stop-opacity=".48"/></linearGradient>'+
 '<radialGradient id="p-glass" cx=".34" cy=".27" r=".8"><stop stop-color="#e4fcff" stop-opacity=".73"/><stop offset=".78" stop-color="#89d5ea" stop-opacity=".42"/><stop offset="1" stop-color="#5bb2cf" stop-opacity=".60"/></radialGradient>'+
 '<radialGradient id="p-bead" cx=".31" cy=".26" r=".76"><stop stop-color="#fff5cd"/><stop offset=".29" stop-color="#ffbf5c"/><stop offset=".65" stop-color="#ef761f"/><stop offset="1" stop-color="#ac3b0b"/></radialGradient>'+
 '<radialGradient id="p-shadow"><stop stop-color="#a5c6e5" stop-opacity=".38"/><stop offset="1" stop-color="#96badd" stop-opacity="0"/></radialGradient></defs>';
 const oval=(x,y,a,b,fill,stroke='none',w=1,dash='')=>'<ellipse cx="'+number(x)+'" cy="'+number(y)+'" rx="'+number(a)+'" ry="'+number(b)+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
 const screen=p=>[cx+p[0],cy-p[1]];
 function fieldArt(g){
  let f=defs+'<rect width="880" height="464" fill="url(#p-bg)"/>';
  const end=g.cs<.0001;
  f+=oval(cx,422,310,27,'url(#p-shadow)');
  if(end){
   for(let i=-4;i<=4;i++)for(let j=-2;j<=2;j++){
    if((Math.abs(i)<2&&Math.abs(j)<2)||(j===-2&&i< -2))continue;
    f+=normalSymbol(cx+93*i,cy+87*j,g.sn>0,'#b8cee1',9);
   }
   f+=normalSymbol(38,35,g.sn>0,sky,13)+label(67,43,g.sn>0?'B 向外':'B 向里',24,navy,'start');
  }else{
   for(const yy of [54,120,344,410]){
    f+=line(25,yy,850,yy,'#cfdfef',2);
    for(const x of [103,271,440,609,777])f+=vectorArrow(x-21,yy,42,0,'#98bdda',2.5);
   }
   f+=vectorArrow(30,27,92,0,sky,3.5)+label(143,35,'B',26,navy);
   f+=line(23,cy,857,cy,'#8ba5bd',2.2,'10 8');
  }
  const r=g.radius,d=r*Math.abs(g.sn),w=g.half*g.pitch*g.cs;
  if(r>.25&&w>.2&&s.disk){
   const opacity=Math.min(.83,r/16,w/34);
   f+='<g opacity="'+opacity+'"><path d="M'+pt(cx-w,cy-r)+'H'+number(cx+w)+' a'+pt(Math.max(.01,d),r)+' 0 0 1 0 '+number(2*r)+' H'+number(cx-w)+' a'+pt(Math.max(.01,d),r)+' 0 0 1 0 -'+number(2*r)+'Z" fill="url(#p-shell)"/>';
   for(const z of [cx-w,cx+w])f+=oval(z,cy,d,r,'none','#9abddd',1.7,'6 7');
   f+=line(cx-w,cy-r,cx+w,cy-r,'#b2cde3',1.6)+line(cx-w,cy+r,cx+w,cy+r,'#aac6df',1.6)+'</g>';
  }
  return f;
 }
 function guide(g,now){
  const r=g.radius,c=cx+now.axis,w=r*Math.abs(g.sn);
  if(!s.disk||r<.1)return '';
  const [x,y]=screen(now.p);
  const disk=w>1?oval(c,cy,w,r,'url(#p-glass)','#428fae',2.5):line(c,cy-r,c,cy+r,'#5baccb',4);
  return '<g opacity="'+Math.min(1,r/9)+'">'+disk+line(c,cy,x,y,'#34728d',2.5,'5 5')+circle(c,cy,5,'#447897','white',2)+'</g>';
 }
 // Draw short continuous sections of the same orbit from far to near.
 // The blue stroke and its highlight narrow at the back of each turn.
 function orbitArt(g){
  const segments=[],n=Math.max(8,Math.ceil(2*g.half*32));
  const end=g.cs<.0001,extent=end||s.angle===90 ? .5 : g.half;
  if(s.angle===0){
   if(end)return ['',''];
   const hw=g.half*g.pitch*g.cs;
   return ['',line(cx-hw,cy,cx+hw,cy,blue,6)];
  }
  for(let i=0;i<n;i++){
   const u=-extent+2*extent*i/n,b=u+2*extent/n,mid=(u+b)/2;
   const sample=g.at(mid),points=[];
   for(let j=0;j<=5;j++)points.push(screen(g.at(u+(b-u)*j/5).p));
   const strength=.5+.5*sample.depth*Math.min(1,g.radius/17);
   const col='rgb('+Math.round(128-123*strength)+','+Math.round(185-115*strength)+','+Math.round(230-79*strength)+')';
   const weight=4.2+6*strength;
   const z=sample.p[2];
   const d=points.map((p,j)=>(j?'L':'M')+pt(...p)).join('');
   const stroke='<path d="'+d+'" fill="none" stroke="#f3f9ff" stroke-opacity=".9" stroke-width="'+number(weight+2.2)+'" stroke-linecap="butt"/><path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+number(weight)+'" stroke-linecap="round" stroke-linejoin="round"/>';
   const shine='<path d="'+d+'" fill="none" stroke="#bbeaff" opacity=".40" stroke-width="1.6" transform="translate(0,-1.3)" stroke-linecap="round"/>';
   segments.push({z,stroke,shine});
  }
  segments.sort((a,b)=>a.z-b.z);
  return segments;
 }
 function orbitLayers(g,now){
  const segments=g.segments;
  if(!s.angle)return segments;
  const z=g.sn*now.axis/Math.max(.00001,g.cs);
  let back='',front='';
  for(const it of segments){
   if(it.z<z)back+=it.stroke+it.shine;else front+=it.stroke+it.shine;
  }
  return [back,front];
 }
 function sizeMarks(g,now){
  if(!expanded||s.angle===0)return '';
  let f='';
  const r=g.radius,h=g.pitch*g.cs;
  if(r>=32){
   const x=40;
   f+=line(x,cy-r,x,cy,navy,2.2)+line(x-9,cy-r,x+9,cy-r,navy,2.4)+line(x-9,cy,x+9,cy,navy,2.4)+diagramText(x,cy-r/2+7,'r',27,navy);
  }
  if(h>48&&h<704){
   const l=cx-h/2,b=cx+h/2,y=437;
   f+=line(l,y,b,y,navy,2.2)+line(l,y-9,l,y+9,navy,2.5)+line(b,y-9,b,y+9,navy,2.5)+diagramText(cx,y+7,'h',27,navy);
  }
  return f;
 }
 function movingArt(g){
  const a=g.at(s.time),[x,y]=screen(a.p),[back,front]=orbitLayers(g,a);
  let f=sizeMarks(g,a);
  const vec=(p,len,col,width=5)=>{
   let dx=p[0]*len,dy=-p[1]*len;
   const d=Math.hypot(dx,dy);if(d<2)return '';
   if(d<37&&col===warm&&!s.split){const size=Math.min(37,d*1.9);dx*=size/d;dy*=size/d;}
   return vectorArrow(x,y,dx,dy,'#fff',width+3)+vectorArrow(x,y,dx,dy,col,width);
  };
  const len=84*s.speed;
  if(s.split&&s.angle!==0&&s.angle!==90){
   const X=x+a.velocity[0]*len,Y=y-a.velocity[1]*len;
   f+=line(x+a.along[0]*len,y-a.along[1]*len,X,Y,'#46839e',2.5,'5 5')+
    line(x+a.across[0]*len,y-a.across[1]*len,X,Y,'#46839e',2.5,'5 5')+
    vec(a.along,len,'#713cbe',4.4)+vec(a.across,len,'#08819a',4.4);
  }
  f+=vec(a.velocity,len,warm)+vec(a.force,Math.min(78*s.speed*s.field/.2,Math.max(18,g.radius*.91)),green);
  f+=circle(x+2,y+4,15,'#17304924','none',1)+circle(x,y,14,'url(#p-bead)','#fff',2.3);
  const middle=guide(g,a);
  return {back,front,middle,f};
 }
 function render(advance=false){
  const g=scene,layers=movingArt(g);
  if(advance&&g.previous){
   const prev=g.previous;
   for(const key of ['back','middle','front','f']){
    if(layers[key]!==prev[key])$('#p-frame-'+key).innerHTML=layers[key];
   }
   g.previous=layers;return;
  }
  const name='带电粒子在匀强磁场中做'+motion()+'，入射角 '+s.angle+'°';
  stage.innerHTML=learningSvg(g.base+['back','middle','front','f'].map(key=>'<g id="p-frame-'+key+'">'+layers[key]+'</g>').join(''),name,464);
  g.previous=layers;
 }
 function updateView(){
  scene=P.particleScene(s,s.yaw,s.roll);
  s.time=clamp(s.time,-scene.half,scene.half);
  scene.base=fieldArt(scene);scene.segments=orbitArt(scene);
  for(const [key,name,yaw] of views)pressed(key,s.yaw===yaw&&s.roll===(key==='space'?-48:0));
  const axial=scene.cs<.0001;
  $('#stage-caption').textContent=axial?(s.angle===0?'沿磁场轴线看，直线运动投影为一个点。':'沿磁场轴线看，轨迹投影为圆，圆的半径就是回旋半径。'):
   s.yaw===0?(s.angle===90?'侧视圆周运动，轨迹投影为一条线段。':s.angle===0?'速度与磁场平行，磁力为零。':'从侧面观察，螺旋轨迹投影为正弦曲线。'):
   s.angle===0?'速度与磁场平行，磁力为零。':s.angle===90?'斜看圆周时投影呈椭圆，沿磁场看可见完整的圆。':
   '拖动主图可旋转视角。'+(s.disk?'观察圆面怎样沿磁场方向移动。':'沿磁场看回旋，侧视看沿轴方向的移动。');
  render();
 }
 function change(){
  const kind=motion(),rad=s.angle*pi/180;
  $('#visual-subtitle').textContent=kind;
  $('#p-type').textContent=kind;
  $('#p-why').textContent=s.angle===0?'只沿磁场前进':s.angle===90?'只在垂直于磁场的平面内回旋':'一边回旋，一边沿磁场前进';
  $('#p-bar-along').style.width=number(s.speed*Math.cos(rad)/1.2*100)+'%';
  $('#p-bar-across').style.width=number(s.speed*Math.sin(rad)/1.2*100)+'%';
  $('#p-field').value=s.field;$('#p-speed').value=s.speed;
  describeSetting('p-speed',s.speed<.8?'较慢':s.speed>1.04?'较快':'适中');
  describeSetting('p-field',s.field<.19?'较弱':s.field>.235?'较强':'适中');
  pressed('pos',s.sign===1);pressed('neg',s.sign===-1);
  $('#p-disk').checked=s.disk;$('#p-split').checked=s.split;
  $('#legend').innerHTML=plotLegend([[blue,'运动轨迹'],[warm,'速度'],[green,'洛伦兹力'],[sky,'磁场']].concat(s.split?[['#713cbe','平行分量'],['#08819a','垂直分量']]:[]));
  dialDraw();derivation();updateView();
 }
 // Presets sweep the actual incidence angle. Direct manipulation always wins.
 let sweep=0;
 function stopSweep(){cancelAnimationFrame(sweep);sweep=0;}
 function setAngle(angle){stopSweep();if(angle===s.angle)return;s.angle=angle;change();}
 function sweepTo(target){
  stopSweep();
  if(typeof window.matchMedia!=='function'||window.matchMedia('(prefers-reduced-motion: reduce)').matches||Math.abs(target-s.angle)<4){setAngle(target);return;}
  const start=s.angle,duration=320+Math.abs(target-start)*12;
  let begin;
  function step(now){
   if(begin===undefined)begin=now;
   const u=Math.min(1,(now-begin)/duration);
   const angle=Math.round(start+(target-start)*(.5-.5*Math.cos(Math.PI*u)));
   if(s.angle!==angle){s.angle=angle;change();}
   sweep=u<1?requestAnimationFrame(step):0;
  }
  sweep=requestAnimationFrame(step);
 }
 function camera(yaw,roll){s.yaw=clamp(yaw,-90,90);s.roll=roll%360;updateView();}
 const detach=attachDrag(p=>({from:p,yaw:s.yaw,roll:s.roll}),(start,p)=>{
  camera(start.yaw+(p[0]-start.from[0])*.28,start.roll+(p[1]-start.from[1])*.56);
 });
 stage.addEventListener('keydown',e=>{
  const delta={ArrowLeft:[-4,0],ArrowRight:[4,0],ArrowUp:[0,-6],ArrowDown:[0,6]}[e.key];
  if(delta){e.preventDefault();camera(s.yaw+delta[0],s.roll+delta[1]);}
  else if(e.key==='Home'){e.preventDefault();camera(-69,-48);}
 });
 for(const [key,name,yaw] of views)$('#p-'+key).onclick=()=>camera(yaw,key==='space'?-48:0);
 $('#p-angle').addEventListener('pointerdown',stopSweep);
 $('#p-angle').oninput=function(){setAngle(+this.value);};
 for(const deg of [0,45,90])$('#p-at-'+deg).onclick=()=>sweepTo(deg);
 for(const key of ['speed','field'])$('#p-'+key).oninput=function(){s[key]=+this.value;change();};
 for(const key of ['disk','split'])$('#p-'+key).onchange=function(){s[key]=this.checked;change();};
 for(const sign of [1,-1])$(sign>0?'#p-pos':'#p-neg').onclick=()=>{s.sign=sign;change();};
 derive.onclick=()=>{expanded=!expanded;derivation();render();};
 $('#p-reveal').onclick=function(){
  $('#p-conclusion').textContent='洛伦兹力不做功。沿磁场的速度分量保持不变，垂直于磁场的速度分量使粒子回旋。两个分量都不为零时，轨迹是螺旋线。只剩平行分量时，轨迹是直线；只剩垂直分量时，轨迹是圆周。';
  this.hidden=true;
 };
 function tick(stamp){
  if(!playing)return;
  if(last&&!document.hidden){
   s.time+=Math.min(.05,(stamp-last)/1000)*.25*s.field/.2;
   if(s.time>scene.half)s.time-=2*scene.half;
   render(true);
  }
  last=stamp;frame=requestAnimationFrame(tick);
 }
 function run(on){
  playing=on;last=0;cancelAnimationFrame(frame);play.textContent=on?'暂停运动':'播放运动';
  if(on)frame=requestAnimationFrame(tick);
 }
 play.onclick=()=>run(!playing);
 $('#p-reset').onclick=()=>{
  stopSweep();run(false);Object.assign(s,defaults());expanded=false;$('#p-conclusion').textContent='';$('#p-reveal').hidden=false;change();
 };
 change();cleanup=()=>{stopSweep();run(false);detach();};
}

function mountBohr(ctx){
 const spectrum={upper:3,lower:2};
 const quantum={n:2,ell:1,m:0,spin:.5};
 const tabs=$('#scene-tabs');
 tabs.setAttribute('aria-label','氢原子小节');
 buildLessonSwitch('<button type="button" id="b-spectrum-tab">能级与光谱</button><button type="button" id="b-quantum-tab">电子量子态</button>');
 function show(isQuantum){
  $('#main').classList.toggle('quantum-lesson',isQuantum);
  $('.workspace').classList.toggle('hs-lab',!isQuantum);
  $('#b-spectrum-tab').setAttribute('aria-pressed',String(!isQuantum));
  $('#b-quantum-tab').setAttribute('aria-pressed',String(isQuantum));
  $('#lesson-banner').innerHTML=isQuantum
   ? '<div class="banner-formulas"><span>E<sub>n</sub> = −E₀/n²</span><span>L = √[ℓ(ℓ + 1)] ℏ</span><span>L<sub>z</sub> = m<sub>ℓ</sub>ℏ</span><span>S<sub>z</sub> = m<sub>s</sub>ℏ</span></div><p>在无外场、忽略精细结构的氢原子模型中，能量只由 n 决定。ℓ 决定轨道角动量的大小，m<sub>ℓ</sub> 和 m<sub>s</sub> 决定两种角动量沿 z 轴的投影。</p>'
   : lessonIntroduction(ctx.topic);
  ctx.figureSelector=null;
  const old=$('#hq-rail');if(old)old.remove();
  ctx.setQuiz(isQuantum?'bohr/quantum':'bohr');
  if(isQuantum)mountBohrQuantum(quantum);
  else mountBohrSpectrum(spectrum);
 }
 $('#b-spectrum-tab').onclick=()=>show(false);
 $('#b-quantum-tab').onclick=()=>show(true);
 show(location.hash==='#bohr/quantum');
}

function hydrogenQuantized(s){
 const a=P.hydrogenState(s.n,s.ell,s.m,s.spin),L=a.angularMomentum;
 const ink='#153f64',muted='#55748e',blue='#176abc',teal='#008374',orange='#c45621',plum='#734ca2';
 
 const mult=v=>v===0?'0':(v>0?'+':'−')+(Math.abs(v)>1?Math.abs(v):'')+'ℏ';
 const Ltext=['0','√2 ℏ','√6 ℏ','√12 ℏ'][s.ell];
 const rect=(x,y,w,h,r,fill,stroke='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'"/>';
 const head=(x,y,t,c=ink,n=24)=>label(x,y,t,n,c,'start');
 const spacer=(x,y,x2,y2)=>line(x,y,x2,y2,'#bfd3e4',1.5);
 const oval=(x,y,w,h,fill,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+fill+'" stroke="'+c+'" stroke-width="2" stroke-dasharray="6 5"/>';
 const dot=(x,y,c,r=6)=>circle(x,y,r,c,'white',2);
 let f=rect(4,4,265,438,16,'#f2f7fd')+rect(281,4,555,438,16,'#f4f9fd');
 f+=head(23,41,'氢原子能级',ink,25)+head(302,41,'轨道角动量',ink,25)+label(794,42,'L = '+Ltext,26,teal,'end');
 f+=vectorArrow(109,415,0,-358,muted,2.3)+label(85,74,'E',24,muted);
 f+=line(110,77,246,77,muted,1.6,'5 5')+label(231,66,'0',20,muted);
 for(let n=1;n<=4;n++){
  const y=77+320/(n*n),ty=[0,397,169,130,97][n],is=s.n===n,c=is?blue:muted;
  if(is)f+=rect(13,ty-16,78,33,7,'#dcecff');
  f+=label(52,ty+8,'n = '+n,22,c)+line(92,ty,119,y,c,is?2.4:1.6)+line(119,y,247,y,c,is?5.5:2);
  if(is)f+=dot(184,y,blue,8);
  f+='<rect x="117" y="'+(y-7)+'" width="132" height="14" fill="transparent" style="cursor:pointer" data-h-n="'+n+'"/>';
  f+='<rect x="15" y="'+(ty-16)+'" width="80" height="32" fill="transparent" style="cursor:pointer" data-h-n="'+n+'"/>';
 }
 f+=rect(119,227,143,112,13,'#ffffff','#cddeef')+label(190,264,'KLMN'[s.n-1]+' 层 · '+s.n+'spdf'[s.ell]+' 态',21,ink);
 f+=label(190,312,'E'+['','₁','₂','₃','₄'][s.n]+' = −E₀'+['','','/4','/9','/16'][s.n],22,blue);
 const x=488,y=247,k=47,r=k*L;
 const endY=y-k*s.m,width=k*Math.sqrt(Math.max(0,L*L-s.m*s.m));
 if(L){
  f+=circle(x,y,r,'none','#acc4da',1.9,'5 6');
  if(s.m)f+='<path d="M'+x+' '+y+' L'+(x-width)+' '+endY+' H'+(x+width)+'Z" fill="#bee9e3" opacity=".63"/>';
  f+=oval(x,endY,width,12,'#bce8e95c','#4caba0');
 }
 f+=vectorArrow(x,425,0,-360,muted,2.5)+label(x-21,79,'z',23,muted);
 for(let m=-s.ell;m<=s.ell;m++){
  const yy=y-k*m,ex=x+k*Math.sqrt(L*L-m*m),is=s.m===m,clr=is?orange:muted;
  if(L&&m!==s.m)f+=line(x,y,ex,yy,'#c3d3e0',2,'5 5')+dot(ex,yy,'#abc2d6',5);
  f+=line(x,yy,665,yy,is?orange:'#bccede',is?2.3:1.5,'6 5');
  f+=line(x-6,yy,x+6,yy,clr,2);
  f+=rect(670,yy-19,147,38,8,is?'#ffebd9':'#e7eff8');
  f+=label(744,yy+8,'Lz = '+mult(m),23,clr);
  f+='<rect x="670" y="'+(yy-19)+'" width="147" height="38" fill="transparent" data-h-m="'+m+'" style="cursor:pointer"/>';
 }
 if(L){
  if(s.m)f+=vectorArrow(x,y,0,-k*s.m,orange,6);
  f+=line(x,y,x+width,endY,'white',9)+vectorArrow(x,y,width,-k*s.m,teal,6);
  f+=diagramText(x+width*.69-7,y-k*s.m*.69+(s.m<0?32:-13),'L',25,teal);
  f+=dot(x,y,ink,6);
 }else f+=dot(x,y,teal,9)+rect(337,274,287,44,8,'#f4f9fd')+label(480,305,'s 态的轨道角动量为零',23,teal);
 f+=rect(4,455,832,85,14,'#f3f2fb')+head(25,506,'自旋投影',ink,25);
 for(const j of [1,-1]){
  const left=j>0?180:420,active=2*s.spin===j,c=active?plum:'#8294aa';
  f+=rect(left,469,217,55,10,active?'#e2ddf8':'#fff',active?plum:'#d9e3ed')+vectorArrow(left+30,497+17*j,0,-34*j,c,4.5)+label(left+126,505,'S_z = '+(j>0?'+':'−')+'ℏ/2',25,c);
  f+='<rect x="'+left+'" y="469" width="217" height="55" fill="transparent" data-h-spin="'+j*.5+'" style="cursor:pointer"/>';
 }
 f+=label(736,505,'s = ½',26,plum);
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 546" role="img" aria-label="氢原子 '+s.n+'spdf'[s.ell]+' 态。轨道角动量 '+Ltext+'，轨道投影 '+mult(s.m)+'，自旋投影 '+(s.spin>0?'正':'负')+'二分之一 ℏ">'+f.replace(/>Lz = /g,'>L<tspan baseline-shift="sub" font-size="17">z</tspan> = ').replace(/>S_z = /g,'>S<tspan baseline-shift="sub" font-size="18">z</tspan> = ')+'</svg>';
}
function mountBohrQuantum(s){
 const integers=(lo,hi)=>Array.from({length:hi-lo+1},(_,i)=>lo+i);
 const signed=v=>v>0?'+'+v:v<0?'−'+Math.abs(v):'0';
 const spinName=v=>v>0?'↑ +½':'↓ −½';
 const shellNames='KLMN';
 const groups=[
  {key:'n',label:'主量子数 n',desc:'能级与壳层',values:integers(1,4),format:v=>v+' '+shellNames[v-1]},
  {key:'ell',label:'副量子数 ℓ',desc:'轨道角动量大小',values:integers(0,3),format:v=>v+' '+'spdf'[v]},
  {key:'m',label:'磁量子数 m<sub>ℓ</sub>',desc:'轨道角动量投影',values:integers(-3,3),format:signed},
  {key:'spin',label:'自旋磁量子数 m<sub>s</sub>',desc:'自旋投影',values:[.5,-.5],format:spinName}
 ];
 const b=(k,t)=>'<button class="button" type="button" id="hq-'+k+'">'+t+'</button>';
 const el=k=>$('#hq-'+k);
 $('#controls').innerHTML='<h2>选择四个量子数</h2><div class="hq-pickers">'+groups.map(g=>'<fieldset><legend>'+g.label+'<small>'+g.desc+'</small></legend><div>'+g.values.map(v=>'<button type="button" data-b-quantum="'+g.key+'" data-q-value="'+v+'" aria-pressed="false">'+g.format(v)+'</button>').join('')+'</div></fieldset>').join('')+'</div>'+
  '<p id="b-state-readout" aria-live="polite"></p><div class="hq-pair">'+b('reset','恢复初始态')+'</div>';
 $('#results').hidden=true;results('');
 setMeta('能级与角动量量子化','点选能级、投影或自旋箭头','箭头与圆锥示意角动量的大小和允许投影。横向方位未确定，虚线圆不代表电子运动轨迹。','');
 const rail=document.createElement('div');rail.className='hq-rail';rail.setAttribute('id','hq-rail');
 rail.innerHTML='<section class="study-panel hq-shell"><div class="hq-head"><h2>一个壳层能容纳多少电子？</h2><strong id="hq-total"></strong></div>'+
  '<div class="hq-shell-picks">'+integers(1,4).map(n=>b('layer'+n,shellNames[n-1]+' 层 · n = '+n)).join('')+'</div>'+
  '<p>每个方框对应一个空间轨道，框内标出 m<sub>ℓ</sub>。点击方框，上图会切换到相应的量子态。</p>'+
  '<div id="hq-orbits"></div><div class="hq-count" id="hq-count"></div>'+
  '<div class="hq-rule">'+b('sum','查看容量推导')+'<div hidden id="hq-why">给定 n，ℓ 可取 0 到 n − 1。每个亚层有 2ℓ + 1 个轨道，每个轨道容纳两种自旋态。<strong>轨道数为 1 + 3 + … + (2n − 1) = n²，计入自旋后共有 2n² 个单电子态。</strong></div></div></section>'+
  '<section class="study-panel hq-atoms"><div class="hq-head"><h2>多电子原子的基态排布</h2><strong id="hq-element"></strong></div>'+
  '<p>选择中性原子，观察电子怎样依次占据 1s、2s、2p、3s 和 3p 亚层。</p>'+
  '<div class="hq-period">'+b('prev','上一元素')+'<select id="hq-atom" aria-label="选择中性原子"></select>'+b('next','下一元素')+'</div>'+
  '<div class="hq-quick">'+[2,6,7,8,10,11,18].map((z,i)=>b('z'+z,['氦 He','碳 C','氮 N','氧 O','氖 Ne','钠 Na','氩 Ar'][i])).join('')+'</div>'+
  '<div class="hq-config"><strong id="hq-config"></strong><span id="hq-shells"></span></div><div id="hq-boxes"></div>'+
  '<div id="hq-electron" aria-live="polite"></div><p id="hq-explain"></p><p class="hq-small">每支箭头表示一个电子，点击可读出四个量子数。等能轨道的先后顺序和第一支自旋箭头的朝向只示范一种选法。</p></section>'+
  '<section class="study-panel hq-end"><h3>观察结论</h3>'+b('reveal','点击得到结论')+'<p id="hq-conclusion" hidden>无外场的氢原子在此近似下，同一 n 的各态能量相同。ℓ 确定轨道角动量大小，m<sub>ℓ</sub> 和 m<sub>s</sub> 分别确定轨道与自旋的轴向投影。多电子原子还要考虑电子间相互作用，同一主壳层的不同亚层通常不再等能。</p></section>';
 $('.below-workspace').prepend(rail);
 const inputButtons=$$('[data-b-quantum]');
 function update(k,v){
  s[k]=v;s.ell=Math.min(s.ell,s.n-1);s.m=Math.max(-s.ell,Math.min(s.ell,s.m));
  draw();
 }
 function draw(){
  const shell=P.atomicShell(s.n);
  $('#stage').innerHTML=hydrogenQuantized(s);
  for(const [attr,k] of [['data-h-n','n'],['data-h-m','m'],['data-h-spin','spin']]){
   for(const node of $$('#stage ['+attr+']'))node.onclick=()=>update(k,+node.getAttribute(attr));
  }
  for(const btn of inputButtons){
   const k=btn.dataset.bQuantum,v=+btn.dataset.qValue;
   btn.hidden=(k==='ell'&&v>=s.n)||(k==='m'&&Math.abs(v)>s.ell);
   btn.setAttribute('aria-pressed',String(v===s[k]));
  }
  $('#b-state-readout').innerHTML='<b>'+s.n+'spdf'[s.ell]+' 态</b>　('+[s.n,s.ell,signed(s.m),s.spin>0?'+½':'−½'].join(', ')+')<br>ℓ = 0, …, n − 1　 |m<sub>ℓ</sub>| ≤ ℓ';
  for(const n of integers(1,4))el('layer'+n).setAttribute('aria-pressed',String(s.n===n));
  el('total').textContent=shellNames[s.n-1]+' 层 · 最多 '+2*s.n*s.n+' 个电子';
  el('orbits').innerHTML=shell.map(sub=>'<div class="hq-sub"><b>'+sub.sub+'</b><span class="hq-sub-index">ℓ = '+sub.l+'</span><div>'+sub.orbitals.map(m=>'<button type="button" class="hq-cell" data-sub="'+sub.l+'" data-mag="'+m+'" aria-pressed="'+(sub.l===s.ell&&m===s.m)+'" aria-label="'+sub.sub+' 轨道，磁量子数 '+signed(m)+'">'+signed(m)+'</button>').join('')+'</div><span>最多 '+sub.capacity+' 个电子</span></div>').join('');
  for(const node of $$('[data-sub]'))node.onclick=()=>{s.ell=Number(node.dataset.sub);update('m',Number(node.dataset.mag));};
  el('count').textContent='共 '+s.n*s.n+' 个轨道，每个轨道最多容纳 2 个电子。'+(s.n>1?'本层容量为 '+shell.map(o=>o.capacity).join(' + ')+' = '+2*s.n*s.n+'。':'本层只有 1s 亚层。');
 }
 for(const btn of inputButtons)btn.onclick=()=>{if(!btn.hidden)update(btn.dataset.bQuantum,+btn.dataset.qValue);};
 el('sum').setAttribute('aria-expanded','false');
 el('sum').onclick=()=>{el('why').hidden=!el('why').hidden;el('sum').setAttribute('aria-expanded',String(!el('why').hidden));el('sum').textContent=el('why').hidden?'查看容量推导':'收起容量推导';};
 el('reveal').onclick=()=>{el('conclusion').hidden=false;el('reveal').hidden=true;};
 const names=['氢 H','氦 He','锂 Li','铍 Be','硼 B','碳 C','氮 N','氧 O','氟 F','氖 Ne','钠 Na','镁 Mg','铝 Al','硅 Si','磷 P','硫 S','氯 Cl','氩 Ar'];
 el('atom').innerHTML=names.map((word,i)=>'<option value="'+(i+1)+'">'+(i+1)+'　'+word+'</option>').join('');
 let currentZ=6;
 function atom(z){
  currentZ=z;const a=P.groundAtom(z);
  el('atom').value=z;el('prev').disabled=z===1;el('next').disabled=z===18;
  for(const k of [2,6,7,8,10,11,18])el('z'+k).setAttribute('aria-pressed',String(z===k));
  el('element').textContent=names[z-1]+' · '+z+' 个电子';
  el('config').innerHTML=a.subs.filter(v=>v.count).map(v=>v.sub+'<sup>'+v.count+'</sup>').join('　');
  el('shells').textContent=a.shells.map((n,i)=>n?shellNames[i]+' 层 '+n:'').filter(Boolean).join('　');
  let last=0,num=0;
  const electrons=[];
  el('boxes').innerHTML=a.subs.map(v=>{
   const slots=v.slots.map(slot=>{
    const fill=slot.spins.map(spin=>{
     const index=num++;
     if((v.count>v.orbitals.length?spin<0:spin>0))last=index;
     electrons.push({n:v.n,l:v.l,m:slot.m,spin,sub:v.sub});
     return '<button type="button" data-elec="'+index+'" aria-label="'+v.sub+'，磁量子数 '+signed(slot.m)+'，自旋磁量子数 '+spinName(spin)+'">'+(spin>0?'↑':'↓')+'</button>';
    }).join('');
    return '<div class="hq-orb"><div>'+fill+'</div><span>'+signed(slot.m)+'</span></div>';
   }).join('');
   return '<div class="hq-block"><b>'+v.sub+'</b><div>'+slots+'</div></div>';
  }).join('');
  function selectElectron(i){
   const e=electrons[i];
   for(const item of $$('[data-elec]'))item.setAttribute('aria-pressed',String(+item.dataset.elec===i));
   el('electron').innerHTML='<b>选中的电子 · '+e.sub+'</b><span>n = '+e.n+'</span><span>ℓ = '+e.l+'</span><span>m<sub>ℓ</sub> = '+signed(e.m)+'</span><span>m<sub>s</sub> = '+(e.spin>0?'+½':'−½')+'</span>';
  }
  for(const item of $$('[data-elec]'))item.onclick=()=>selectElectron(+item.dataset.elec);
  selectElectron(last);
  const outer=a.subs.filter(v=>v.count).at(-1);
  el('explain').textContent=z===1?'氢原子只有一个电子，基态为 1s。':z===2?'两个电子占据同一 1s 轨道，自旋投影必须相反。':z===10?'2s 和 2p 都已填满，L 层共有 8 个电子。下一个元素的新增电子进入 3s。':z===18?'3s 和 3p 均已填满。M 层还允许 3d 轨道，壳层最大容量与当前电子数不同。':outer.l===0?'在这些基态原子中，电子优先占据能量较低的轨道。一个 s 亚层只有一个轨道。':outer.count<=3?'按洪特规则，等能的 p 轨道先分别容纳自旋平行的电子。':'三个 p 轨道各有一个电子后，后续电子才依次配对。同一轨道内的两支箭头方向相反。';
 }
 el('prev').onclick=()=>atom(Math.max(1,currentZ-1));el('next').onclick=()=>atom(Math.min(18,currentZ+1));el('atom').onchange=()=>atom(+el('atom').value);
 for(const z of [2,6,7,8,10,11,18])el('z'+z).onclick=()=>atom(z);
 el('reset').onclick=()=>{Object.assign(s,{n:2,ell:1,m:0,spin:.5});draw();el('reveal').hidden=false;el('conclusion').hidden=true;if(!el('why').hidden)el('sum').click();atom(6);};
 draw();atom(6);
}
function mountBohrSpectrum(s){
 const list=(first,last)=>Array.from({length:last-first+1},(_,j)=>[first+j,'n = '+(first+j)]);
 function controls(){
  $('#controls').innerHTML='<h2>选择上能级和下能级</h2><div class="hs-pickers">'+select('b-upper','上能级 n上',list(2,8),s.upper)+select('b-lower','下能级 n下',list(1,s.upper-1),s.lower)+'</div><section id="b-conversion" aria-live="polite"></section>';
  $('#b-upper').onchange=function(){
   s.upper=+this.value;s.lower=Math.min(s.lower,s.upper-1);
   $('#b-lower').innerHTML=list(1,s.upper-1).map(([v,t])=>'<option value="'+v+'">'+t+'</option>').join('');
   draw();
  };
  $('#b-lower').onchange=function(){s.lower=Math.min(+this.value,s.upper-1);draw();};
 }
 function draw(){
  const m=P.levelPair(s.upper,s.lower);
  $('#stage').innerHTML=bohrFigures({ni:s.upper,nf:s.lower},m);$('#results').hidden=true;results('');
  $('#b-upper').value=s.upper;$('#b-lower').value=s.lower;
  const series=['','莱曼系','巴耳末系','帕邢系','布拉开系','普丰德系','汉弗莱系','下能级 n = 7'][s.lower];
  const w=m.lambda,band=w<380?'紫外区':w>750?'红外区':w>620?'红光':w>500?'绿光':w>480?'蓝绿色光':w>450?'蓝光':w>420?'蓝紫光':'紫光';
  $('#b-conversion').innerHTML='<div class="hs-pair"><b>'+series+'</b><strong>'+band+'</strong></div>'+
    '<p><b>发射</b>　'+s.upper+' → '+s.lower+'　　 <b>吸收</b>　'+s.lower+' → '+s.upper+'</p>'+
    '<dl><dt>能级差</dt><dd>ΔE = E₀ (1/'+s.lower+'² − 1/'+s.upper+'²)</dd>'+
    '<dt>光子频率</dt><dd>ν = ΔE / h</dd><dt>光谱波数</dt><dd>1 / λ = ΔE / (hc)</dd>'+
    '<dt>波长</dt><dd>λ = hc / ΔE</dd></dl>';
 }
 controls();
 setMeta('能级与跃迁','对照同一跃迁的发射谱和吸收谱。','白色标记指向所选谱线。按能级差画出同一谱系中上能级 n ≤ 8 的谱线，未区分跃迁选择定则与谱线强度。紫外与红外区压缩显示，波形与颜色仅作示意。','');
 draw();
}

// Shared presentation helpers for the seven additional topics.
function extraButtons(){return '<button class="button primary extra-derive" id="x-derive" aria-controls="x-derivation" aria-expanded="false">展开推导</button><section class="extra-observation"><h3>观察结论</h3><div id="x-conclusion" class="conclusion-space" aria-live="polite"></div><button class="button reveal-button" id="x-reveal">点击得到结论</button></section>';}
function extraReveal(){
 const box=document.createElement('section');box.setAttribute('id','x-derivation');box.className='derivation-panel';box.hidden=true;$('.below-workspace').prepend(box);
 let steps,conclusion;
 function close(){box.hidden=true;box.innerHTML='';if($('#x-derive')){$('#x-derive').textContent='展开推导';$('#x-derive').setAttribute('aria-expanded','false');}}
 return {bind:function(a,b){steps=a;conclusion=b;dockDerivation('x-derive',box);$('#x-derive').onclick=function(){if(!box.hidden){close();return;}box.hidden=false;this.textContent='收起推导';this.setAttribute('aria-expanded','true');box.innerHTML='<h2>公式推导</h2><ol class="derivation-steps">'+steps().map(function(v){return '<li><b>'+v[0]+'</b><p class="step-math">'+v[1]+'</p></li>';}).join('')+'</ol>';};$('#x-reveal').onclick=function(){$('#x-conclusion').textContent=conclusion();this.hidden=true;};},reset:function(){close();if($('#x-conclusion'))$('#x-conclusion').textContent='';if($('#x-reveal'))$('#x-reveal').hidden=false;},close};
}
function extraBind(s,ids,draw,reveal){ids.forEach(function(p){const el=$('#'+p[0]);el[el.tagName==='SELECT'?'onchange':'oninput']=function(){s[p[1]]=p[2]?this.value:+this.value;reveal.reset();draw();};});}
function extraTabs(items,mode,callback){buildLessonSwitch(items.map(function(p){return '<button data-extra-tab="'+p[0]+'" class="'+(p[0]===mode?'active':'')+'">'+p[1]+'</button>';}).join(''));$$('[data-extra-tab]').forEach(function(b){b.onclick=function(){callback(b.dataset.extraTab);};});}
function extraFigure(fig,height,title){return '<div class="gauss-diagram-scroll">'+learningSvg(fig,title,height||460)+'</div>';}
function extraChart(series,opt){
 const w=880,h=310,L=120,R=790,T=52,B=218,x0=opt.xmin||0,x1=opt.xmax,y0=opt.ymin,y1=opt.ymax;
 const xx=x=>L+(x-x0)/(x1-x0)*(R-L),yy=y=>B-(y-y0)/(y1-y0)*(B-T);
 const xt=opt.xticks||(opt.xlabel.startsWith('θ')?(x0<0?['−π','−π/2','0','π/2','π']:['0','π/2','π','3π/2','2π']):[]);
 let f=label(L,30,opt.ylabel.split(' / ')[0],24,INK,'start')+line(L,T,L,B,INK,1.5)+line(L,B,R,B,INK,1.5);
 for(let i=0;i<=4;i++){const x=x0+(x1-x0)*i/4,y=y0+(y1-y0)*i/4;f+=line(xx(x),T,xx(x),B,'#e5edf3',1)+line(L,yy(y),R,yy(y),'#e5edf3',1)+label(xx(x),253,xt[i]||'',24,MUTED)+label(L-14,yy(y)+8,Math.abs(y)<1e-10&&x0>=0?'0':'',24,MUTED,'end');}
 if(x0<0&&x1>0)f+=line(xx(0),T,xx(0),B,'#a1b4c6',1.5,'6 5');
 if(y0<0&&y1>0)f+=line(L,yy(0),R,yy(0),'#8ba4be',1.7,'6 5');
 for(const s of series){f+=path(s.points.map(p=>[xx(p[0]),yy(p[1])]),s.color||BLUE,2.8,s.dash);if(s.dot)f+=circle(xx(s.dot[0]),yy(s.dot[1]),6,s.color||ORANGE,'white',2);}
 f+=label(455,294,opt.xlabel.split(' / ')[0],25,INK);
 return '<section class="inline-figure"><h3>'+opt.title+'</h3>'+extraFigure(f,h,opt.title)+'</section>';
}
function extraGrid(){let s='';for(let x=80;x<=800;x+=80)s+=line(x,65,x,390,'#edf2f7',1);for(let y=70;y<400;y+=65)s+=line(70,y,810,y,'#edf2f7',1);return s;}
function extraSource(x,y,q,name){return circle(x,y,15,q?'white':'#edf2f7',q>=0?ORANGE:BLUE,2)+label(x,y+8,q>0?'+':q<0?'−':'0',25,q>=0?ORANGE:BLUE)+learningBadge(x,y-31,name,24,q>=0?ORANGE:BLUE);}
function extraFieldArrows(field,project,bounds){let f='';for(let x=bounds[0];x<=bounds[1];x+=.48)for(let y=bounds[2];y<=bounds[3];y+=.48){const e=field(x,y),mag=Math.hypot(e.x,e.y);if(!Number.isFinite(mag)||mag<1e-8)continue;const p=project(x,y),len=Math.min(25,8+7*Math.log1p(mag));f+=arrow(p[0]-len*e.x/mag/2,p[1]+len*e.y/mag/2,p[0]+len*e.x/mag/2,p[1]-len*e.y/mag/2,'#b0c8d9',1.2);}return f;}

const electricPointView={xmin:-3.04,xmax:3.04,ymin:-1.5,ymax:1.65};
const electricLineColor='#5e8cab';
function combinedFieldLines(charges,project){
 const b=electricPointView,clip='efield-plane-clip';
 const top=project(b.xmin,b.ymax),bottom=project(b.xmax,b.ymin);
 let drawing='<defs><clipPath id="'+clip+'"><rect x="'+top[0]+'" y="'+top[1]+'" width="'+(bottom[0]-top[0])+'" height="'+(bottom[1]-top[1])+'"/></clipPath></defs>';
 let curves='';
 for(const q of charges){
  const direction=Math.sign(q.q),streams=Math.max(5,Math.min(12,Math.round(6+2*Math.abs(q.q))));
  for(let j=0;j<streams;j++){
   const angle=2*Math.PI*(j+.16)/streams;
   const seed=[q.x+.151*Math.cos(angle),q.y+.151*Math.sin(angle)];
   const {points,hit}=P.pointFieldLine(charges,seed,direction,b);
   if(points.length<5||(direction<0&&hit&&hit.q>0))continue;
   const start=project(q.x+.115*Math.cos(angle),q.y+.115*Math.sin(angle));
   const coords=[start,...points.map(p=>project(...p))];
   curves+=path(coords,electricLineColor,1.9,'7 6');
   const middle=points[Math.floor(points.length*.47)];
   const e=P.field(charges,...middle);
   if(e.magnitude>1e-7&&Number.isFinite(e.magnitude)){
    const tangent=[e.x/e.magnitude*.077,e.y/e.magnitude*.077];
    curves+=arrow(...project(middle[0]-tangent[0],middle[1]-tangent[1]),
                  ...project(middle[0]+tangent[0],middle[1]+tangent[1]),electricLineColor,1.8);
   }
  }
 }
 return drawing+'<g id="efield-streamlines" clip-path="url(#'+clip+')">'+curves+'</g>';
}

// Project the source and invert the *same* projection when picking its elements.
function electricSourceView(s,mode){
 const rod=mode==='line',cx=299,cy=339,scale=rod?102:132,tilt=.46,cos=Math.sqrt(1-tilt*tilt);
 const proj=(x,y,z=0)=>{const a=scale*11/(11-y*cos-z*tilt);return [cx+x*a,cy+(y*tilt-z*cos)*a];};
 const pp=rod?[cx,cy-scale*s.height]:proj(0,0,s.height);
 const pos=(r,a,z=0)=>proj(r*Math.cos(a),r*Math.sin(a),z);
 function height(y){
  const h=cy-y,z=rod?h/scale:11*h/(scale*11*cos+h*tilt);
  return Math.max(mode==='ring'?0:.4,Math.min(rod?2.2:1.8,Math.round(z*20)/20));
 }
 function pick([x,y],held=false){
  if(rod){
   const f=(x-cx)/(s.size*scale)+.5;
   if(!held&&(Math.abs(y-cy)>23||f<0||f>1))return null;
   const i=Math.min(s.count-1,Math.max(0,Math.floor(f*s.count)));
   return i<s.count/2?s.count/2-1-i:i-s.count/2;
  }
  if(mode==='ring'){
   const a=ringPick([x,y],cx,cy,theta=>pos(s.size,theta),held);
   return a===null?null:Math.floor(a*s.count/(2*Math.PI))%(s.count/2);
  }
  const X=x-cx,Y=y-cy,den=scale*11*tilt+Y*cos;
  if(den<=0)return held?s.count-1:null;
  const radius=11*Math.hypot(X*tilt,Y)/den;
  if(!held&&radius>s.size+.0001)return null;
  return Math.min(s.count-1,Math.floor(s.count*radius/s.size));
 }
 return {cx,cy,scale,proj,pp,pos,height,pick};
}
// Closest point on the projected centreline, even near a foreshortened edge.
function ringPick([x,y],cx,cy,pos,held){
 if(Math.hypot(x-cx,y-cy)<8)return null;
 const tau=Math.PI*2,delta=tau/72;
 const distance=a=>{const [u,v]=pos(a);return (u-x)**2+(v-y)**2;};
 let best=0,min=Infinity;
 for(let i=0;i<72;i++){
  const d=distance(i*delta);
  if(d<min){min=d;best=i*delta;}
 }
 let left=best-delta,right=best+delta;
 for(let n=0;n<20;n++){
  const third=(right-left)/3;
  if(distance(left+third)<distance(right-third))right-=third;else left+=third;
 }
 const angle=(left+right)/2;
 return !held&&distance(angle)>21**2?null:(angle+tau)%tau;
}
function biotRingView(s){
 const cx=265,cy=284,R=10.7*s.radius,depth=.42,scale=10.7*Math.sqrt(1-depth*depth),dy=scale*s.z;
 const pos=(a,d=0)=>[cx+R*Math.cos(a),cy-R*depth*Math.sin(a)+d];
 const pp=[cx,cy-dy];
 const height=y=>Math.max(0,Math.min(20,Math.round((cy-y)/scale)));
 const pick=(p,held=false)=>{
  const a=ringPick(p,cx,cy,pos,held);
  if(a===null)return null;
  const half=s.count/2,i=Math.round(a*s.count/(2*Math.PI))%half;
  return i>half/2?i-half:i; // A is on the right or at the far pole, B is opposite.
 };
 return {cx,cy,R,depth,dy,pos,pp,height,pick};
}
function ringTarget(pos){
 const pts=Array.from({length:145},(_,i)=>pos(Math.PI*i/72));
 return '<polyline class="micro-pick" points="'+pts.map(p=>p.join(',')).join(' ')+'" stroke="transparent" fill="none" stroke-width="42" pointer-events="stroke"/>';
}
function pointTarget(p){
 return '<circle class="micro-axis" cx="'+p[0]+'" cy="'+p[1]+'" r="26" fill="transparent" stroke="transparent" stroke-width="2"/>';
}
// If the projected rim passes under P, a tap selects the rim and a drag moves P.
function bindElementPick(view,setElement,setHeight){
 const stage=$('#stage');
 let pending=null;
 function finish(){if(pending!==null)setElement(pending);pending=null;}
 const cancel=()=>{pending=null;};
 const detach=attachDrag(p=>{
  pending=null;
  const g=view(),i=g.pick(p);
  if(Math.hypot(p[0]-g.pp[0],p[1]-g.pp[1])<=26){
   pending=i;
   return {axis:true,start:p[1],offset:p[1]-g.pp[1]};
  }
  if(i===null)return null;
  setElement(i);
  return {axis:false};
 },(grab,p)=>{
  if(grab.axis){
   if(!grab.moved&&Math.abs(p[1]-grab.start)<2)return;
   pending=null;grab.moved=true;
   setHeight(view().height(p[1]-grab.offset));
  }else{
   const i=view().pick(p,true);
   if(i!==null)setElement(i);
  }
 });
 stage.addEventListener('pointerup',finish);stage.addEventListener('pointercancel',cancel);
 return ()=>{detach();pending=null;stage.removeEventListener('pointerup',finish);stage.removeEventListener('pointercancel',cancel);};
}

function mountElectricField(ctx){
 const pointInitial=()=>({q1:1,q2:-1,x1:-.8,y1:0,x2:.8,y2:0,px:0,py:.8,preset:'dipole'});
 const s=pointInitial();
 const continuous={
  line:{size:3.2,density:5,height:1.15,count:16,element:4},
  ring:{size:1.2,density:5,height:1.15,count:16,element:2},
  disk:{size:1.3,density:5,height:1.15,count:16,element:9}
 };
 const tabs=$('#scene-tabs');$('.workspace').classList.add('ef-workspace');
 const pointBanner=lessonIntroduction(ctx.topic);
 tabs.setAttribute('aria-label','电场与电场叠加的学习页面');
 buildLessonSwitch('<button type="button" id="e-point-tab">点电荷</button><button type="button" id="e-continuous-tab">连续电荷</button>');
 let detach=function(){},source='line';
 function show(mode){
  detach();detach=function(){};
  results('');
  const point=mode==='point';
  $('#e-point-tab').setAttribute('aria-pressed',String(point));
  $('#e-continuous-tab').setAttribute('aria-pressed',String(!point));
  ctx.setQuiz(point?'efield':'efield/continuous');
  if(point){
   $('#lesson-banner').innerHTML=pointBanner;
   detach=mountPointElectricField(s,pointInitial);
  }else{
   detach=mountContinuousElectricField(continuous,source,value=>{source=value;show('continuous');$('#ec-source').focus();});
  }
 }
 $('#e-point-tab').onclick=()=>show('point');
 $('#e-continuous-tab').onclick=()=>show('continuous');
 show(location.hash==='#efield/continuous'?'continuous':'point');
 cleanup=()=>detach();
}

function mountPointElectricField(s,initial){
 const project=(x,y)=>[440+130*x,250-130*y];
 const charges=()=>[{q:s.q1,x:s.x1,y:s.y1},{q:s.q2,x:s.x2,y:s.y2}].filter(q=>q.q!==0);
 const presets={like:[1,1],dipole:[1,-1],single:[1,0]};
 $('#controls').innerHTML='<h2>选择分布，再拖动 q₁、q₂ 或 P</h2>'+
   select('e-distribution','点电荷分布',[['like','等量同号'],['dipole','等量异号'],['single','单个电荷'],['custom','自定义']],s.preset)+
   '<p class="subline">拖动电荷或 P，比较虚线分场和绿色合场。电荷滑块的中点表示不带电。</p>'+
   range('e-q1','电荷 q₁',s.q1,-3,3,.5,' nC')+range('e-q2','电荷 q₂',s.q2,-3,3,.5,' nC')+
   range('e-px','P 的 x 坐标',s.px,-2.4,2.4,.05,' m')+range('e-py','P 的 y 坐标',s.py,-1.2,1.2,.05,' m')+
   '<div class="ef-actions">'+lessonButton('e-middle','P 移到中点',true)+lessonButton('e-reset','复位')+'</div>'+observationButton();
 const refresh=symbolicActions(()=>{
  function part(q,i){
   const expression=q?'<span class="ef-frac"><span>|q'+i+'|</span><span>4πε₀ r'+i+'²</span></span>':'0';
   return '<div class="ef-part-card"><div class="ef-math">E'+i+' = '+expression+'</div></div>';
  }
  const vector='<span class="vec">E</span>';
  return '<h3>从分场到合场</h3><div class="ef-rule">库仑定律求分场大小</div>'+
   '<div class="ef-parts">'+part(s.q1,'₁')+part(s.q2,'₂')+'</div>'+
   '<div class="ef-combined"><span>分场矢量相加</span><div class="ef-math" role="math" aria-label="合场矢量等于两个分场矢量之和">'+
   vector+' = '+vector+'₁ + '+vector+'₂</div></div>';
 },()=>'电场线的切线方向给出合场方向。分场等大反向时，P 点的合场为零。',true);
 function safe(){
  if(s.q1&&s.q2&&Math.hypot(s.x1-s.x2,s.y1-s.y2)<.4){
   s.x2=s.x1>0?-.8:.8;s.y2=0;
  }
  for(const q of charges())if(Math.hypot(s.px-q.x,s.py-q.y)<.18)s.py=q.y<=1?q.y+.2:q.y-.2;
 }
 function model(){
  return {
   e1:P.field(s.q1?[{q:s.q1,x:s.x1,y:s.y1}]:[],s.px,s.py),
   e2:P.field(s.q2?[{q:s.q2,x:s.x2,y:s.y2}]:[],s.px,s.py),
   e:P.field(charges(),s.px,s.py)
  };
 }
 let lastSources='',fieldFigure='';
 function draw(){
  safe();
  const current=charges(),key=JSON.stringify(current);
  if(key!==lastSources){
   fieldFigure=combinedFieldLines(current,project);
   lastSources=key;
  }
  const m=model(),p=project(s.px,s.py);
  const maximum=Math.max(m.e1.magnitude,m.e2.magnitude,m.e.magnitude,1);
  let scale=119/(maximum+2);
  for(const e of [m.e1,m.e2,m.e]){
   if(e.x>0)scale=Math.min(scale,(840-p[0])/e.x);
   if(e.x<0)scale=Math.min(scale,(p[0]-40)/(-e.x));
   if(e.y>0)scale=Math.min(scale,(p[1]-42)/e.y);
   if(e.y<0)scale=Math.min(scale,(449-p[1])/(-e.y));
  }
  let f=extraGrid()+fieldFigure;
  const vectors=[];
  for(const [e,c] of [[m.e1,ORANGE],[m.e2,BLUE],[m.e,GREEN]]){
   const dx=e.x*scale,dy=-e.y*scale;
   if(Math.hypot(dx,dy)<3)continue;
   for(let j=1;j<=8;j++)vectors.push([p[0]+dx*j/8,p[1]+dy*j/8]);
   let v=vectorArrow(...p,dx,dy,c,c===GREEN?5.5:4);
   if(c!==GREEN)v=v.replace('<line ','<line class="ef-part" stroke-dasharray="9 6" ');
   f+=v;
  }
  const labelRects=[];
  function badge(x,y,text,color,horizontal){
   const offsets=[[0,-31],[0,38],[horizontal*47,7],[-horizontal*47,7],[horizontal*42,-27],[-horizontal*42,35],[0,75],[0,-71],[85,7],[-85,7]];
   const candidates=offsets.map(([dx,dy])=>[x+dx,y+dy]);
   const targets=[p,...vectors,...current.map(q=>project(q.x,q.y))];
   const at=candidates.find(([cx,cy])=>cx>38&&cx<842&&cy>36&&cy<454&&
    targets.every(([tx,ty])=>Math.abs(tx-cx)>35||ty<cy-37||ty>cy+18)&&
    labelRects.every(([lx,ly])=>Math.abs(lx-cx)>63||Math.abs(ly-cy)>38))||candidates[0];
   labelRects.push(at);
   return learningBadge(...at,text,24,color);
  }
  function source(index){
   const q=s['q'+index],x=project(s['x'+index],s['y'+index]);
   if(!q)return '';
   const color=q>0?ORANGE:BLUE;
   return '<g class="draggable">'+circle(...x,15,'white',color,2)+
    label(x[0],x[1]+8,q>0?'+':'−',26,color)+badge(...x,index===1?'q₁':'q₂',color,index===1?-1:1)+'</g>';
  }
  f+=source(1)+source(2)+'<g class="draggable">'+circle(...p,7,GREEN,'white',2)+badge(...p,'P',GREEN,1)+'</g>';
  if(!current.length)f+=learningBadge(440,393,'没有源电荷',25,INK);
  $('#stage').innerHTML=extraFigure(f,468,'合电场线与 P 点的分场虚线、合场实线');
  $('#e-middle').disabled=current.length!==2;
  refresh();
  $('#e-distribution').value=s.preset;
  for(const [id,v]of [['e-q1',s.q1],['e-q2',s.q2],['e-px',s.px],['e-py',s.py]])
   syncRange(id,v,2,id.includes('q')?' nC':' m');
 }
 $('#e-middle').onclick=()=>{s.px=(s.x1+s.x2)/2;s.py=(s.y1+s.y2)/2;draw();};
 for(const key of ['q1','q2','px','py'])$('#e-'+key).oninput=function(){
  s[key]=+this.value;
  if(key.startsWith('q'))s.preset='custom';
  draw();
 };
 $('#e-distribution').onchange=function(){
  s.preset=this.value;
  if(presets[s.preset])[s.q1,s.q2]=presets[s.preset];
  draw();
 };
 $('#e-reset').onclick=function(){Object.assign(s,initial());draw();};
 const stop=attachDrag(p=>{
  const handles=[['p',project(s.px,s.py)]];
  for(const i of [1,2])if(s['q'+i])handles.push([String(i),project(s['x'+i],s['y'+i])]);
  const hit=handles.find(v=>Math.hypot(v[1][0]-p[0],v[1][1]-p[1])<24);
  return hit?hit[0]:null;
 },(k,p)=>{
  const x=Math.max(-2.4,Math.min(2.4,(p[0]-440)/130)),y=Math.max(-1.2,Math.min(1.2,(250-p[1])/130));
  if(k==='p'){s.px=x;s.py=y;}
  else{
   const other=k==='1'?2:1;
   if(s['q'+other]&&Math.hypot(x-s['x'+other],y-s['y'+other])<.4)return;
   s['x'+k]=x;s['y'+k]=y;
  }
  draw();
 });
 setMeta('合电场线与 P 点的矢量','拖动电荷或 P 点','场线箭头指向合场方向。分场用虚线，合场用绿色实线。方向相同时箭头可重合。',
  '<span class="efield-line-legend"><i></i>合电场线</span><span class="ef-stroke"><i style="border-color:'+ORANGE+'"></i>分场 E₁</span><span class="ef-stroke"><i style="border-color:'+BLUE+'"></i>分场 E₂</span><span><i style="background:'+GREEN+'"></i>合场 E</span>');
 draw();
 return stop;
}


// Pinhole view of the ring or disk. Both rims and the chosen elements share one camera.
function chargeBody(s,m,mode){
 const disk=mode==='disk',rod=mode==='line',R=s.size,h=s.height;
 const {cx,cy,scale,proj,pp,pos}=electricSourceView(s,mode);
 const curve=(r,a=0,b=2*Math.PI,n=100,z=0)=>Array.from({length:n+1},(_,j)=>pos(r,a+(b-a)*j/n,z));
 const poly=(pts,color)=>'<polygon points="'+pts.map(([x,y])=>fmt(x,2)+','+fmt(y,2)).join(' ')+'" fill="'+color+'"/>';
 const gradient=(id,a,b)=>'<linearGradient id="'+id+'" x1="0" y1="0" x2=".25" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
 let f='<defs>'+gradient('ec-face','#f0faff','#a0c9ee')+gradient('ec-wall','#397eb9','#194e82')+'</defs>';
 f+=diagramBox(580,18,283,446,'#eef6fc');
 const side=721,sign=Math.sign(s.density),shade=Math.abs(s.density)/10;
 const lightAxis="#9eb4c5";let a,b,transverse;
 if(rod){
  const dx=scale*m.dl;
  for(const [i,e] of m.elements.entries()){
   const active=i===s.count/2+s.element||i===s.count/2-1-s.element,x=cx+e.x*scale;
   if(active){if(e.x<0)a=[x,cy];else b=[x,cy];}
   f+='<rect x="'+(x-dx/2+.5)+'" y="'+(cy-11)+'" width="'+(dx-1)+'" height="22" rx="1" fill="'+(active?'#ffc188':'url(#ec-face)')+'" stroke="'+(active?ORANGE:'#8bb2d4')+'"/>';
   f+=circle(x,cy,Math.min(dx*.23,4),active?ORANGE:BLUE,'none');
  }
  const w=scale*R/2;
  f+=line(cx-w,407,cx+w,407,MUTED,2)+line(cx-w,399,cx-w,415,MUTED,2)+line(cx+w,399,cx+w,415,MUTED,2)+label(cx,445,'L',27,INK);
  f+=label(b[0],386,'dℓ',25,ORANGE);
  transverse=(b[0]-cx)/scale;
 }else{
  const top=curve(R),bottom=curve(R,0,Math.PI,70,-.085);
  if(disk){
   f+=poly([...bottom,...curve(R,Math.PI,0,70)],'url(#ec-wall)')+poly(top,'url(#ec-face)');
   const r=m.elements[s.element].r;
   const outer=curve(r+m.dr/2),inner=curve(r-m.dr/2);
   for(let j=1;j<=s.count;j++)f+=path(curve(m.dr*j),j===s.count?BLUE:'#84b1da',j===s.count?2.6:1);
   f+=poly([...outer,...inner.slice().reverse()],'#ffb569')+path(outer,ORANGE,2.4)+path(inner,ORANGE,2.4);
   a=pos(r,Math.PI);b=pos(r,0);
   f+=line(cx,cy,...pos(R,.6),INK,2,'6 4');
   const end=pos(R,.6);f+=learningBadge(end[0]+27,end[1]+20,'R',24,INK);
   transverse=r;
  }else{
   const arc=m.angleStep;
   f+=path(curve(R,0,Math.PI*2,96,-.055),'#235a8c',15);
   for(let i=0;i<s.count;i++){
    const seg=curve(R,(i+.025)*arc,(i+.975)*arc,14);
    const on=i===s.element||i===s.element+s.count/2;
    f+=path(seg,on?ORANGE:'#3d87be',16)+path(seg,on?'#ffc584':'#aad7f9',7);
   }
   const angle=m.elements[s.element].angle;
   a=pos(R,angle);b=pos(R,angle+Math.PI);transverse=R;
   const end=pos(R,0);
   f+=line(cx,cy,...end,INK,2,'5 5')+learningBadge(end[0]+39,cy+9,'R',24,INK);
  }
 }
 f+=line(cx,cy,cx,46,'#7a9bb4',2,'8 6')+label(cx,32,'z',25,INK);
 for(const p of [a,b])f+=line(...p,...pp,ORANGE,2.4,'8 5')+circle(...p,5,ORANGE,'white',1.5);
 if(h>0){
  f+=circle(cx,cy,5,INK,'white',1.5);
  f+=line(34,pp[1],34,cy,MUTED,2)+line(26,pp[1],42,pp[1],MUTED,2)+line(26,cy,42,cy,MUTED,2);
  if(cy-pp[1]>44)f+=learningBadge(34,(cy+pp[1])/2+7,'z',24,INK);
 }
 const field=Math.abs(m.exact),mag=field?22+54*field/(field+48):0;
 if(sign&&h)f+=vectorArrow(...pp,0,-sign*Math.min(mag,sign<0?cy-pp[1]-3:pp[1]-52),GREEN,5);
 // Hold the point above the drawing and keep its label out of the active area.
 const rim=rod?cy:pos(R,1.5*Math.PI)[1];
 const near=!rod&&pp[1]>rim-18;
 const tx=cx+(near?71:49),ty=near?rim-26:pp[1]-5;
 if(near)f+=line(cx+10,pp[1]-7,tx-16,ty+6,GREEN,1.8,'5 4');
 f+=circle(...pp,15,'white',GREEN,2.6)+circle(...pp,7,GREEN,GREEN,1)+learningBadge(tx,ty,h?'P':'P = O',25,GREEN);
 const density=rod?'λ':disk?'σ':'λ';
 f+=label(85,62,density+(sign>0?' > 0':sign<0?' < 0':' = 0'),26,sign<0?BLUE:sign?ORANGE:MUTED,'start');
 if(!disk){
  const r=Math.hypot(transverse,h),x=sign*105*transverse/r,y=-sign*105*h/r;
  f+=label(side,66,'一对微元的分场',25,INK);
  f+=line(side,98,side,335,lightAxis,2,'6 6')+line(600,215,843,215,lightAxis,1.8);
  if(sign){
   for(const d of [-1,1]){
    f+=line(side+d*x,215,side+d*x,215+y,lightAxis,2,'6 5')+line(side,215+y,side+d*x,215+y,lightAxis,2,'6 5');
    f+=vectorArrow(side,215,d*x,y,ORANGE,4.5);
   }
  }
  f+=circle(side,215,6,INK,'white',1.5);
  f+=label(side,381,sign?'横向分量抵消':'微元不带电',25,INK)+label(side,429,sign?(h?'轴向分量同向':'轴向分量为零'):'分场为零',25,GREEN);
 }else{
  f+=label(side,65,'窄环带放大图',25,INK);
  const ann=(r)=>Array.from({length:71},(_,i)=>[side+r*Math.sin((i-35)*.017),321-r*Math.cos((i-35)*.017)]);
  f+=poly([...ann(200),...ann(165).reverse()],'#ffc487')+path(ann(200),ORANGE,3)+path(ann(165),ORANGE,3);
  f+=line(side,321,side,139,INK,2.5)+circle(side,321,5,INK,INK)+label(side-20,250,'r',26,INK)+label(side,356,'O',24,INK);
  f+=line(side+43,126,side+35,160,INK,2.3)+label(side+77,161,'dr',25,INK);
  f+=label(side,418,'dS = 2πr dr',28,ORANGE);
 }
 if(rod)f+='<rect class="micro-pick" fill="transparent" x="'+(cx-scale*R/2)+'" y="'+(cy-23)+'" width="'+scale*R+'" height="46"/>';
 else if(disk)f+='<polygon class="micro-pick" fill="transparent" points="'+curve(R).map(p=>p.join(',')).join(' ')+'"/>';
 else f+=ringTarget(a=>pos(R,a));
 f+=pointTarget(pp);
 return extraFigure(f,484,rod?'有限长直线上的对称小段':disk?'圆盘斜视图与窄环带放大图':'带电圆环斜视图与相对弧元的分场');
}
function mountContinuousElectricField(models,source,changeSource){
 const s=models[source],rod=source==='line',ring=source==='ring',wire=rod||ring;
 const eq=rod?'dq = λ dℓ':ring?'dℓ = R dθ，dq = λ dℓ':'dS = 2πr dr，dq = σ dS';
 const intro=rod?'把有限长直线分成小段，在中垂线上观察对称小段的电场。':ring?'把圆环分成弧元，比较相对弧元在轴线上产生的电场。':'把薄圆盘分成同心窄环带，先求一个环带的电场，再沿半径积分。';
 $('#lesson-banner').innerHTML='<div class="banner-formulas"><span>'+eq+'</span><span><span class="vec">E</span> = ∫ d<span class="vec">E</span></span></div><p>'+intro+'</p>';
 const elementCount=()=>wire?s.count/2:s.count;
 $('#controls').innerHTML='<h2>选择电荷分布与微元</h2>'+
   select('ec-source','连续电荷分布',[['line','均匀带电直线（有限长）'],['ring','均匀带电圆环'],['disk','均匀带电薄圆盘']],source)+
   range('ec-size',rod?'直线长度 L':ring?'圆环半径 R':'圆盘半径 R',s.size,rod?1.2:.5,rod?4.8:1.6,.05)+
   range('ec-density',wire?'线电荷密度 λ':'面电荷密度 σ',s.density,-10,10,.5)+
   range('ec-height','P 到中心的距离 z',s.height,ring?0:.4,rod?2.2:1.8,.05)+
   (ring?lessonButton('ec-center','P 移到圆心'):'')+
   select('ec-count','划分疏密',[[8,'较粗'],[16,'适中'],[32,'较细'],[64,'很细']],s.count)+
   range('ec-element',rod?'对称小段的位置':ring?'相对弧元的位置':'窄环带的位置',s.element+1,1,elementCount(),1)+
   '<div class="insight electric-element-note" id="ec-element-note"></div>'+observationButton();
 const frames={
  line:[['取线元','以直线中点为原点，沿线取坐标 x。电荷元 dq = λ dx，距 P 为 √(x² + z²)。'],['分解电场','两侧的横向分量成对抵消。每个线元的轴向贡献为 dE<sub>z</sub> = kλz dx / (x² + z²)<sup>3/2</sup>。'],['沿直线积分','E<sub>z</sub> = kλz '+integral('−L/2','L/2')+' dx / (x² + z²)<sup>3/2</sup><br> = kλL / [z√(z² + L²/4)]。']],
  ring:[['取弧元','dq = λR dθ，圆环总电荷 Q = 2πRλ。'],['利用对称性','相对弧元的横向分量抵消。每个弧元的轴向分量为 dE<sub>z</sub> = kz dq / (R² + z²)<sup>3/2</sup>。'],['沿圆周积分','E<sub>z</sub> = kz ∮ dq / (R² + z²)<sup>3/2</sup><br> = kQz / (R² + z²)<sup>3/2</sup>。']],
  disk:[['取窄环带','环带周长为 2πr，宽度为 dr。环带电荷 dq = σ dS = 2πσr dr。'],['先求薄环的场','面内分量相互抵消。薄环的轴向贡献为 dE<sub>z</sub> = 2πkσzr dr / (r² + z²)<sup>3/2</sup>。'],['沿半径积分','E<sub>z</sub> = 2πkσz '+integral('0','R')+' r dr / (r² + z²)<sup>3/2</sup><br> = σ/(2ε₀) [1 − z/√(z² + R²)]，z > 0。']]
 };
 const refresh=symbolicActions(()=>symbolicSteps(frames[source])+'<p class="ef-outcome">'+
  (!s.density?'电荷密度为零，E = 0。':!s.height?'P 在圆心，z = 0，故 E = 0。':(s.density>0?'E<sub>z</sub> > 0，合场沿正轴。':'E<sub>z</sub> < 0，合场沿负轴。'))+'  k = 1/(4πε₀)。</p>',
  ()=>!s.density?'电荷密度为零，所有微元都不带电，轴上各点的合场强都为零。':rod?'对称小段的横向分量相消。当最大分段长度趋于零时，各段贡献之和趋于电场积分。':ring?'在圆心，相对弧元的电场完全抵消。固定圆环半径与非零电荷量，沿轴线离开圆心，场强大小先增大再减小。':'同宽环带的面积随半径增大。决定轴向贡献的还有环带到 P 的距离和投影夹角。');
 function draw(){
  const params={density:s.density,height:s.height,count:s.count,radius:s.size,length:s.size};
  const m=(rod?P.lineChargeField:ring?P.ringChargeField:P.diskChargeField)(params);
  $('#stage').innerHTML=chargeBody(s,m,source);
  for(const key of ['size','height','density','element'])syncRange('ec-'+key,key==='element'?s.element+1:s[key]);
  const portion=(s.element+.5)/elementCount();
  describeSetting('ec-element',ring?(portion<.33?'前段':portion<.67?'中段':'后段'):portion<.33?'靠近中心':portion<.67?'中部':'靠近边缘');
  $('#ec-element-note').textContent=rod?'对称小段各带电 dq = λ dℓ。':ring?'每个弧元带电 dq = λR dθ。':'环带面积 dS = 2πr dr。';
  if(ring)$('#ec-center').textContent=s.height?'P 移到圆心':'P 移回轴上';
  refresh();
 }
 $('#ec-source').onchange=function(){changeSource(this.value);};
 for(const key of ['size','density','height'])$('#ec-'+key).oninput=function(){s[key]=+this.value;draw();};
 if(ring)$('#ec-center').onclick=()=>{s.height=s.height?0:1.15;draw();};
 $('#ec-count').onchange=function(){
  const t=(s.element+.5)/elementCount();s.count=+this.value;
  s.element=Math.min(elementCount()-1,Math.floor(t*elementCount()));
  $('#ec-element').setAttribute('max',elementCount());draw();
 };
 $('#ec-element').oninput=function(){s.element=+this.value-1;draw();};
 setMeta(rod?'有限长直线':ring?'均匀带电圆环':'均匀带电薄圆盘',(rod?'点选线元':ring?'点选弧元':'点选环带')+'，沿轴线拖动 P',
  rod?'橙色标出一对对称小段，右图单独比较它们的分场。':ring?'左图斜视圆环，右图在所选直径与轴线构成的平面内比较分场。':'斜视图中橙色区域为窄环带，右图放大了它的径向宽度。',
  plotLegend([[ORANGE,rod?'对称线元':ring?'相对弧元':'所选环带'],[GREEN,'P 点合场方向']]));
 draw();
 return bindElementPick(()=>electricSourceView(s,source),
  index=>{if(index!==s.element){s.element=index;draw();}},
  height=>{if(height!==s.height){s.height=height;draw();}});
}
function integral(low,high){return '<span class="bs-integral">∫<span><sup>'+high+'</sup><sub>'+low+'</sub></span></span>';}



const plateWalkPath=[[1,2.37],[3,2.37],[3,.63],[1,.63],[1,2.37]];
const plateWalkLabels=['A','B','C','D','A'];
const plateWalkColors=[ORANGE,GREEN,'#6e5098',GREEN];
const platePlot={spacing:4,left:100,right:780,top:78,bottom:426,height:3};
function plateProject(x,y){
 const p=platePlot;
 return [p.left+(p.right-p.left)*x/p.spacing,p.bottom-(p.bottom-p.top)*y/p.height];
}
function diagramText(x,y,word,size,color,align){
 return '<g stroke="white" stroke-width="7" stroke-linejoin="round" paint-order="stroke" font-weight="650">'+label(x,y,word,size,color,align)+'</g>';
}
function platePotentialFigure(s){
 const {left,right,top,bottom}=platePlot, spots=plateWalkPath.map(p=>plateProject(...p));
 const [x,y]=plateProject(...s.pos), edges=[...new Set([270,440,610,x])];
 let g='<defs><linearGradient id="plateFill"><stop stop-color="#ffe2bb"/><stop offset=".5" stop-color="#eff7fa"/><stop offset="1" stop-color="#c7e4ff"/></linearGradient></defs>'+
  '<rect x="100" y="78" width="680" height="348" fill="url(#plateFill)" opacity="'+(.29+.09*s.strength)+'"/>'+
  label(100,50,'高电势',26,ORANGE)+label(780,50,'低电势',26,BLUE)+label(399,51,'E',28,BLUE)+vectorArrow(428,42,69,0,BLUE,4);
 for(const X of edges)if(X===x||Math.abs(X-x)>16)g+=line(X,top,X,bottom,X===x?'#168776':'#6ab1a0',X===x?3:2.5,'10 7');
 const w=1.6+.42*s.strength;
 for(const Y of [101,195,252,309,403]){
  for(const X of [115,342,568])g+=vectorArrow(X,Y,191,0,'#80b4de',w);
  g+=label(66,Y+9,'+',29,ORANGE)+label(814,Y+9,'−',29,BLUE);
 }
 g+=line(left,top-4,left,bottom+4,'#d98541',13)+line(right,top-4,right,bottom+4,BLUE,13);
 for(let i=0;i<4;i++){
  const [u,v]=spots[i],[U,V]=spots[i+1],done=!s.free&&i<s.step,c=done?plateWalkColors[i]:'#7895ac';
  const dx=Math.sign(U-u),dy=Math.sign(V-v),mx=(u+U)/2,my=(v+V)/2;
  g+=line(u,v,U,V,c,done?6:4,done?'':'11 9')+diagramTip(mx,my,dx,dy,c,done?20:17);
  if(done)g+=diagramText(mx+dy*33,my+(i%2?-13:-15),['−Eℓ','0','+Eℓ','0'][i],26,c);
 }
 if(s.free){
  const [u,v]=plateProject(...s.start),d=Math.hypot(u-x,v-y);
  if(d>39)g+=line(u,v,x,y,GREEN,4,'5 6')+circle(u,v,10,'white',GREEN,4);
 }
 for(let i=0;i<4;i++){
  const [u,v]=spots[i],off=u<440?-46:46,near=Math.hypot(x-u-off,y-v)<41;
  g+=circle(u,v,9,'white',INK,3)+diagramText(u+(near?-off:off),v+9,plateWalkLabels[i],27,INK);
 }
 g+=line(270,460,610,460,MUTED,1.8)+line(270,451,270,469,MUTED,2)+line(610,451,610,469,MUTED,2)+diagramText(440,469,'ℓ',28,INK);
 g+='<g class="plate-probe" style="cursor:grab">'+circle(x,y,28,'#a3e8d9','none')+circle(x,y,21,GREEN,'white',3)+'<g font-weight="bold">'+label(x,y+9,'P',26,'white')+'</g></g>';
 return extraFigure(g,487,'向右的匀强电场、竖直等势面截线与矩形路径 ABCDA。绿色 P 为观测点。');
}
function mountPotential(ctx){
 const s={strength:3.5,charge:1,step:0,pos:plateWalkPath[0],free:false,start:plateWalkPath[0]};
 const stage=$('#stage'), below=$('.below-workspace');
 $('.workspace').classList.add('plate-bench');
 $('#results').hidden=true;
 $('#lesson-banner').innerHTML='<div class="banner-formulas"><span>ΔV = −E Δx</span></div><p>取向右为 x 正方向。拖动 P，比较向右、竖直和向左移动时的电势变化。</p>';
 setMeta('平行板间的电场','拖动 P 或沿虚线走一圈','',
  '<span><i></i>电场线</span><span class="potential-equip-legend"><i></i>等势面截线</span><span class="plate-route"><i></i>待走路径</span>');
 $('#controls').innerHTML='<div class="v-heading"><h2>逐段观察</h2><strong id="v-location"></strong></div>'+
   '<div class="v-walk-actions"><button type="button" class="button primary" id="v-next"></button>'+
   '<div class="button-row"><button type="button" class="button" id="v-back">退回一段</button>'+
   '<button type="button" class="button" id="v-reset">回到起点</button></div></div>'+
   '<table class="v-segment-table" id="v-ledger"><caption class="sr-only">已走过路段的电势变化与累计值</caption>'+
   '<thead><tr><th scope="col">路段</th><th scope="col">本段 ΔV</th><th scope="col">累计 ΔV</th></tr></thead>'+
   '<tbody>'+plateWalkLabels.slice(0,-1).map((point,i)=>'<tr id="v-segment-'+i+'"><th scope="row">'+
   point+' → '+plateWalkLabels[i+1]+'</th><td id="v-delta-'+i+'">—</td><td id="v-total-'+i+'">—</td></tr>').join('')+
   '</tbody></table><div id="v-free" hidden><p>本次拖动 <b id="v-leg-change"></b></p><p>相对 A <b id="v-all-change"></b></p><span>沿竖直虚线拖动，比较同一等势面上两点的电势。</span></div>'+
   range('v-strength','板间场强 E',s.strength,1,6,.5)+select('v-q0','试验电荷 q₀',[[1,'正电荷'],[-1,'负电荷']],s.charge);
 const detail=document.createElement('section');
 detail.className='study-panel v-work';
 below.prepend(detail);
 detail.innerHTML='<div class="v-work-line"><h2>电场力的功</h2><b>W = −q₀ ΔV</b><strong id="v-work-value"></strong>'+
 '<button class="button primary" type="button" id="x-reveal" aria-expanded="false" aria-controls="v-conclusion">点击得到结论</button></div>'+
 '<div id="v-conclusion" hidden><p>沿电场线方向，电势降低。垂直于电场线的平面是这里的等势面，沿面移动时电场力不做功。</p>'+
 '<p>从 A 到 C，先向右再向下与先向下再向右，电势变化都是 −Eℓ。静电场力做功只取决于电荷量和始末两点的电势差。走完闭合路径，总电势变化和总功都为零。</p>'+
 '<button class="button" id="x-derive" aria-expanded="false" aria-controls="x-derivation">展开推导</button>'+
 '<div id="x-derivation" hidden><p>在图示匀强电场中，沿任意一段移动，ΔV = −∫ <span class="vec">E</span> · d<span class="vec">l</span> = −E Δx。</p>'+
 '<p>沿 A → B → C → D → A，各段相加得到 ΣΔV = −Eℓ + 0 + Eℓ + 0 = 0，因此 W<sub>总</sub> = −q₀ ΣΔV = 0。</p></div></div>';
 for(const [id,body,open,close] of [['x-reveal','v-conclusion','点击得到结论','收起结论'],['x-derive','x-derivation','展开推导','收起推导']]){
  $('#'+id).onclick=function(){const panel=$('#'+body);panel.hidden=!panel.hidden;this.setAttribute('aria-expanded',String(!panel.hidden));this.textContent=panel.hidden?open:close;};
 }
 const notes=['从 A 出发，先沿电场方向走到 B。也可直接拖动绿色的 P。','A → B 顺着电场移动，电势降低。','B → C 沿等势面移动，C 与 B 的电势相同。','C → D 逆着电场移动，电势升高。D 与 A 等势，路径还没有闭合。','D → A 沿等势面回到起点，四段电势变化之和为零。'];
 const symbol=v=>sense(v,'+Eℓ','−Eℓ','0'),sign=v=>sense(v,'ΔV > 0','ΔV < 0','ΔV = 0');
 function draw(){
  stage.innerHTML=platePotentialFigure(s);
  const legs=P.parallelPlateWalk(s.strength,4,plateWalkPath),i=s.step;
  const V=p=>P.parallelPlatePotential(s.strength,4,p[0]);
  const delta=s.free?V(s.pos)-V(s.start):i?legs[i-1].delta:0,total=V(s.pos)-V(plateWalkPath[0]);
  $('#v-ledger').hidden=s.free;$('#v-free').hidden=!s.free;
  $('#v-location').textContent=s.free?'自由拖动':(i===4?'已回到 ':i?'当前到达 ':'起点 ')+plateWalkLabels[i];
  $('#v-next').disabled=!s.free&&i===4;
  $('#v-next').textContent=s.free?'返回逐段观察':i===4?'已走完一圈':'走下一段　'+plateWalkLabels[i]+' → '+plateWalkLabels[i+1];
  $('#v-back').disabled=s.free||!i;
  for(let k=0;k<4;k++){
   $('#v-segment-'+k).classList.toggle('is-latest',k===i-1);
   $('#v-delta-'+k).textContent=k<i?symbol(legs[k].delta):'—';
   $('#v-total-'+k).textContent=k<i?symbol(legs[k].total):'—';
  }
  $('#v-leg-change').textContent=sign(delta);$('#v-all-change').textContent=sign(total);
  $('#stage-caption').textContent=s.free?sense(delta,'P 向左移动，电势升高。','P 向右移动，电势降低。','横坐标不变，P 仍在同一等势面上。'):notes[i];
  $('#v-work-value').textContent=!s.free&&!i?'尚未移动':(s.free?'本次':'本段')+sense(-s.charge*delta,'做正功','做负功','不做功')+(!s.free&&i===4?'，总功为零':'');
  syncRange('v-strength',s.strength,1);
 }
 function walk(step){s.step=step;s.free=false;s.pos=plateWalkPath[step];draw();}
 $('#v-next').onclick=()=>walk(s.free?s.step:Math.min(4,s.step+1));
 $('#v-back').onclick=()=>walk(Math.max(0,s.step-1));
 $('#v-reset').onclick=()=>walk(0);
 $('#v-q0').onchange=function(){s.charge=+this.value;draw();};
 $('#v-strength').oninput=function(){s.strength=+this.value;draw();};
 function snap(v,stops){return stops.find(z=>Math.abs(v-z)<.085)??v;}
 cleanup=attachDrag(([x,y])=>{
  const [u,v]=plateProject(...s.pos);
  return Math.hypot(x-u,y-v)<36?{x:x-u,y:y-v,start:s.pos}:null;
 },(hold,[x,y])=>{
  s.start=hold.start;s.free=true;
  s.pos=[snap(Math.max(.2,Math.min(3.8,(x-hold.x-100)/170)),[s.start[0],1,2,3]),snap(Math.max(.25,Math.min(2.75,(426-y+hold.y)/116)),[s.start[1],.63,2.37])];
  draw();
 });
 draw();
}

const dipolePlot={cx:380,cy:230,scale:75,left:77,right:682,top:42,bottom:425};
const dipoleTrialAngle=12;
const normalizedDegrees=angle=>((angle%360)+360)%360;
function dipoleFigure(s,m){
 const a=dipolePlot,project=(x,y)=>[a.cx+a.scale*x,a.cy-a.scale*y];
 const arcColor='#765395',fdColor='#94b9d8';
 const p=project(s.x,s.y),plus=project(m.plus.x,m.plus.y),minus=project(m.minus.x,m.minus.y);
 let f='<rect x="'+a.left+'" y="'+a.top+'" width="'+(a.right-a.left)+'" height="'+(a.bottom-a.top)+'" rx="12" fill="#f1f7fc" stroke="#d9e6f1"/>'+
   '<rect x="705" y="42" width="144" height="383" rx="12" fill="#f5f1fb" stroke="#ded5e9"/>';
 const [px,py]=p,ux=(plus[0]-px),uy=(plus[1]-py),arm=Math.hypot(ux,uy);
 const dx=ux/arm,dy=uy/arm,nx=dy,ny=-dx;
 for(const y of [75,151,229,307,385])for(let x=106;x<=608;x+=147){
  const horizontal=Math.max(x-px,px-x-93,0),vertical=Math.abs(y-py);
  if(horizontal<80&&vertical<80||horizontal<168&&vertical<68)continue;
  f+=vectorArrow(x,y,93,0,fdColor,1.4+.075*s.strength);
 }
 // Draw the two forces along their true lines of action even when opposed.
 for(const [spot,sign,c] of [[plus,1,ORANGE],[minus,-1,BLUE]]){
  const [x,y]=spot,len=37+2.7*s.strength;
  const start=x+sign*(dx<-.0001?-len-21:21);
  f+=vectorArrow(start,y,sign*len,0,c,5.3);
 }
 f+=line(...minus,...plus,'#36536f',8)+line(...minus,...plus,'#b7d4e4',3);
 const vx=px+nx*39,vy=py+ny*39;
 f+=vectorArrow(vx-dx*31,vy-dy*31,dx*62,dy*62,GREEN,5);
 for(const [spot,positive] of [[minus,false],[plus,true]]){
  const [x,y]=spot,c=positive?ORANGE:BLUE;
  f+=circle(x,y,20,positive?'#fff0da':'#e0f1ff',c,3)+line(x-9,y,x+9,y,c,3.6);
  if(positive)f+=line(x,y-9,x,y+9,c,3.6);
 }
 f+=diagramText(px+nx*66,py+ny*66+8,'p',27,GREEN);
 f+='<g class="draggable" style="touch-action:none;cursor:grab">'+circle(px,py,7,INK,'white',2)+circle(px,py,24,'transparent','none')+'</g>';
 f+=label(777,92,'力矩方向',25,arcColor);
 const torqueSign=Math.abs(m.torque)<1e-8?0:Math.sign(m.torque);
 if(torqueSign){
  const pts=Array.from({length:49},(_,i)=>{
   const ang=-.7+torqueSign*i*1.62*Math.PI/48;
   return [777+41*Math.cos(ang),198-41*Math.sin(ang)];
  });
  const [x,y]=pts.at(-1),[px,py]=pts.at(-4);
  const heading=Math.atan2(y-py,x-px),dx=Math.cos(heading),dy=Math.sin(heading);
  f+=path(pts.slice(0,-3),arcColor,4)+
   '<polygon fill="'+arcColor+'" points="'+x+','+y+' '+(x-16*dx-8*dy)+','+(y-16*dy+8*dx)+' '+(x-16*dx+8*dy)+','+(y-16*dy-8*dx)+'"/>';
 }else f+=circle(777,198,40,'none','#ac9abf',2,'5 6')+label(777,208,'0',32,arcColor);
 f+=label(777,279,torqueSign>0?'逆时针':torqueSign<0?'顺时针':'力矩为零',23,arcColor)+
  line(722,303,832,303,'#d1c6df',1)+label(777,334,'外电场',23,INK)+
  arrow(777-23*Math.cos(m.fieldAngle),377+23*Math.sin(m.fieldAngle),
        777+29*Math.cos(m.fieldAngle),377-29*Math.sin(m.fieldAngle),BLUE,3.3);
 const main=extraFigure(f,459,'匀强电场中电偶极子的两端受力与力矩方向');
 return window.matchMedia?.('(max-width: 650px)').matches?main.replace('0 0 880 459','63 29 633 410'):main;
}
function mountElectricDipole(ctx){
 const initial={x:0,y:0,angle:60,strength:10,trial:''};
 const settings={...initial},q=2,spacing=1.28,reveal=extraReveal();
 $('.workspace').classList.add('uniform-dipole');
 const theory=document.createElement('section');
 theory.className='study-panel dipole-explanation';
 theory.setAttribute('id','dp-explanation');
 theory.setAttribute('aria-label','电偶极子的推导与观察结论');
 theory.innerHTML=extraButtons();
 $('.visual-panel').append(theory);
 const state=()=>settings;
 function model(angle=state().angle){
  const s=state();
  return P.electricDipole({kind:'uniform',x:s.x,y:s.y,angle:angle*Math.PI/180,q,spacing,strength:s.strength});
 }
 function equilibrium(m){
  const degrees=Math.abs(m.relative)*180/Math.PI;
  return degrees<.01?'aligned':180-degrees<.01?'opposed':'tilted';
 }
 let curveKey='',energyPoints=[];
 function energyChart(m){
  const s=state();
  const key=s.strength;
  if(key!==curveKey){
   energyPoints=Array.from({length:145},(_,i)=>{
    const theta=-180+i*2.5;
    return [theta,model(theta+m.fieldAngle*180/Math.PI).energy];
   });
   curveKey=key;
  }
  const bound=Math.max(...energyPoints.map(p=>Math.abs(p[1])))*1.15;
  return extraChart([{points:energyPoints,dot:[m.relative*180/Math.PI,m.energy]}],{
   title:'固定中心时的取向势能',xmin:-180,xmax:180,ymin:-bound,ymax:bound,xlabel:'θ / °（相对当地电场）',ylabel:'U / nJ'
  });
 }
 function draw(){
  const s=state(),m=model();
  $('#stage').innerHTML=dipoleFigure(s,m)+energyChart(m);
  $('#visual-subtitle').textContent=window.matchMedia?.('(max-width: 650px)').matches?
   '外场向右 · '+sense(m.torque,'逆时针力矩','顺时针力矩','力矩为零'):'拖动中心或调整取向';
  relations(['正端受力','𝐅₊ = q𝐄'],['负端受力','𝐅₋ = −q𝐄'],['合力','为零'],['绕中心力矩',sense(m.torque,'逆时针','顺时针','为零')]);
  syncRange('dp-angle',normalizedDegrees(s.angle),0,'°');
   syncRange('dp-x',s.x,2,' m');
   syncRange('dp-y',s.y,2,' m');
   syncRange('dp-strength',s.strength,0,' N/C');
  const eq=equilibrium(m);
  const status=eq==='aligned'?'取向稳定：同向，势能最低。':
   eq==='opposed'?'取向不稳定：反向，势能最高。':
   Math.abs(m.torque)<1e-8?'力矩接近零。':(m.torque>0?'趋向逆时针转动。':'趋向顺时针转动。');
 $('#dp-readout').textContent=status;
  $('#dp-trial-note').hidden=!s.trial;
  $('#dp-trial-note').textContent=s.trial;
 }
 function refresh(clearTrial=true){
  if(clearTrial)state().trial='';
  reveal.reset();
  draw();
 }
 const turn=(m)=>m.torque<0?'顺时针':'逆时针';
 function buildControls(){
  const s=state();
  const where=range('dp-strength','匀强场 E',s.strength,4,18,1,' N/C')+
   range('dp-x','中心的水平位置',s.x,-1.7,1.7,.05,' m')+range('dp-y','中心的竖直位置',s.y,-1,1,.05,' m');
  $('#controls').innerHTML='<h2>移动中心，改变取向</h2><p class="subline">固定两端电荷为 ±q，间距为 d。拖动连杆中央的深色圆点，观察两端受力。</p>'+
   where+range('dp-angle','偶极矩相对电场的角度 θ',s.angle,0,359,1,'°')+
   '<div class="button-row"><button type="button" class="button" id="dp-parallel">与电场同向</button>'+
   '<button type="button" class="button" id="dp-antiparallel">设为反向</button></div>'+
   '<div class="insight" id="dp-readout" aria-live="polite"></div>'+
   '<button type="button" class="button primary dp-perturb" id="dp-perturb">逆时针轻偏一个小角度</button>'+
   '<p class="insight dp-trial" id="dp-trial-note" role="status" hidden></p>';
  for(const key of ['strength','x','y','angle']){
   $('#dp-'+key).oninput=function(){s[key]=+this.value;refresh();};
  }
  for(const [name,angle] of [['parallel',0],['antiparallel',180]]){
   $('#dp-'+name).onclick=function(){s.angle=normalizedDegrees(model().fieldAngle*180/Math.PI+angle);refresh();};
  }
  $('#dp-perturb').onclick=function(){
   const start=equilibrium(model());
   s.angle=normalizedDegrees(s.angle+dipoleTrialAngle);
   const m=model();
   s.trial=start==='aligned'?'从同向逆时针偏转一个小角度。现在的力矩为'+turn(m)+'，有把偶极子拉回同向的趋势。'
    :start==='opposed'?'从反向逆时针偏转一个小角度。现在的力矩为'+turn(m)+'，使它继续偏离原来的反向取向。'
    :'已将偶极矩逆时针偏转一个小角度。先设为同向或反向，再偏转一次，可比较两种平衡。';
   refresh(false);
  };
 }
 buildControls();
 reveal.bind(()=>[
  ['两端受力','𝐅₊ = q𝐄，𝐅₋ = −q𝐄，两力等大反向，合力为零。'],
  ['以中心为参考点','两力构成的力矩为 𝛕 = 𝐩 × 𝐄，大小为 pE |sinθ|。'],
  ['取向势能','U = −pE cosθ。同向时势能最低，反向时势能最高，两处的力矩都为零。']
 ],()=> '匀强电场中，平移不改变偶极子的力矩。轻微偏转后，同向排列会受到回复力矩，反向排列则会继续偏离。');
 reveal.reset();
 setMeta('匀强电场中的电偶极子','拖动中心或调整取向',
  '绿色箭头从负端指向正端。橙、蓝箭头分别表示正、负电荷所受的力。θ 从外电场方向逆时针量起。',
  '<span><i class="orange"></i>正端受力</span><span><i></i>负端受力</span><span><i style="background:'+GREEN+'"></i>偶极矩 p</span><span><i style="background:#765395"></i>力矩方向</span>');
 draw();
 const stopDrag=attachDrag(point=>{
  const s=state(),a=dipolePlot;
  return Math.hypot(point[0]-a.cx-a.scale*s.x,point[1]-a.cy+a.scale*s.y)<30?'center':null;
 },(_,point)=>{
  const s=state(),a=dipolePlot;
  const x=(point[0]-a.cx)/a.scale,y=(a.cy-point[1])/a.scale;
   s.x=Math.max(-1.7,Math.min(1.7,Math.round(x*20)/20));
   s.y=Math.max(-1,Math.min(1,Math.round(y*20)/20));
  refresh();
 });
 const screen=window.matchMedia?.('(max-width: 650px)');
 screen?.addEventListener?.('change',draw);
 cleanup=()=>{stopDrag();screen?.removeEventListener?.('change',draw);};
}
// Shared layout for the magnetism and scattering lessons.
function studyTools(title){
 const reveal=extraReveal();
 const panel=document.createElement('section');
 panel.className='study-panel physics-notes';
 panel.setAttribute('aria-label',title+'的推导与结论');
 panel.innerHTML=extraButtons();
 $('.visual-panel').append(panel);
 $('.workspace').classList.add('physics-bench');
 return reveal;
}
function studyTabs(title,attr,entries){
 const tabs=$('#scene-tabs');
 tabs.setAttribute('aria-label',title);
 buildLessonSwitch(entries.map(([key,text])=>'<button type="button" '+attr+'="'+key+'">'+text+'</button>').join(''));
 return active=>{
  for(const tab of tabs.querySelectorAll('button'))tab.setAttribute('aria-pressed',String(tab.getAttribute(attr)===active));
 };
}
function diagramBox(x,y,w,h,fill='#f2f7fb',edge='#d9e6ef'){
 return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="11" fill="'+fill+'" stroke="'+edge+'"/>';
}
function vectorArrow(x,y,dx,dy,color,width=4){
 const length=Math.hypot(dx,dy);
 if(length<.01)return '';
 const ux=dx/length,uy=dy/length,head=Math.min(14,.45*length);
 const tx=x+dx,ty=y+dy,bx=tx-head*ux,by=ty-head*uy;
 return line(x,y,bx+ux,by+uy,color,Math.min(width,length*.17))+
  '<polygon points="'+tx+','+ty+' '+(bx-.44*head*uy)+','+(by+.44*head*ux)+' '+(bx+.44*head*uy)+','+(by-.44*head*ux)+'" fill="'+color+'"/>';
}
function normalSymbol(x,y,outward,color,r=15){
 const a=r*.48;
 return circle(x,y,r,'white',color,2.8)+(outward?circle(x,y,r*.32,color,color):
  line(x-a,y-a,x+a,y+a,color,3)+line(x-a,y+a,x+a,y-a,color,3));
}
function plotLegend(entries){
 return entries.map(([color,text])=>'<span><i style="background:'+color+'"></i>'+text+'</span>').join('');
}
function lessonButton(id,text,primary=false){
 return '<button type="button" class="button'+(primary?' primary':'')+'" id="'+id+'">'+text+'</button>';
}
// The circuit segment and the midpoint rectangles share the same abscissa.
function biotWireFigure(s,m){
 const x=u=>440+840*u,y=208,foot=420,w=672/s.count;
 const px=x(s.x/100),py=y-8.4*s.rho,part=m.segments[s.index],u=x(part.u);
 const sign=Math.sign(s.current),h=(density)=>Math.abs(density/m.density(s.x/100))*135*Math.sqrt(Math.abs(s.current)/10);
 const gray='#819eb6',light='#bed3e5',hot='#d26a20',cold='#357eb5';
 const bar=(l,t,width,height,c,stroke)=>'<rect x="'+l+'" y="'+t+'" width="'+width+'" height="'+height+'" rx="1" fill="'+c+'" stroke="'+stroke+'" stroke-width="1"/>';
 let f='<defs><linearGradient id="bs-wire" x2="0" y2="1"><stop stop-color="#27649c"/><stop offset=".38" stop-color="#c5e6fc"/><stop offset="1" stop-color="#4680b5"/></linearGradient></defs>';
 f+=label(44,61,'I',30,BLUE)+vectorArrow(sign>0?67:139,52,72*sign,0,BLUE,5);
 f+=line(px,py,px,y,gray,2.4,'6 5');
 // Keep the distance on the opposite side of the perpendicular from the selected segment.
 const away=u<px?1:-1;
 f+=label(px+away*36,(py+y)/2+12,'ρ',26,MUTED);
 if(Math.abs(px-u)>32)f+=path([[px,190],[px+away*16,190],[px+away*16,y-11]],gray,2);
 const r=Math.hypot(px-u,py-y),rx=(px-u)/r,ry=(py-y)/r;
 const ray=vectorArrow(u,y,rx*(r-28),ry*(r-28),hot,3.6);
 if(s.done!==s.count&&r>104&&Math.abs(u-px)>68){
  const side=Math.sign(rx);
  f+=label((px+u)/2+side*ry*25,(py+y)/2-Math.abs(rx)*25+6,'rᵢ',26,hot);
 }
 f+='<g class="draggable">'+circle(px,py,27,'#e5f6f3',GREEN,1.6)+normalSymbol(px,py,sign>0,GREEN,18)+label(px+away*43,py+6,'P',28,GREEN)+'</g>';
 // A neutral outline is a pending segment, green marks the included terms.
 const full=s.done===s.count;
 for(const [i,e] of m.segments.entries()){
  const a=x(e.u)-w/2,t=h(e.field/m.dx),on=i===s.index&&!full,added=i<s.done;
  f+=bar(a+.6,y-11,w-1.2,22,on?'#ffb874':added?'#65c6b0':'url(#bs-wire)',on?hot:added?GREEN:'#5289af');
  f+=bar(a+.55,foot-t,w-1.1,t,on?'#ffb875':added?'#69c4b4':'#e5f1fa',on?hot:added?'#2c988a':light);
 }
 if(!full)f+=ray;
 f+=vectorArrow(104,foot,722,0,gray,2)+vectorArrow(104,foot,0,-143,gray,2);
 f+=label(56,303,'dB',25,INK)+line(28,310,85,310,INK,2)+label(56,337,'dℓ',25,INK);
 f+=label(844,428,'x',26,INK)+label(105,455,'−L/2',24,INK)+label(775,455,'L/2',24,INK);
 f+=line(440,420,440,428,gray,2)+label(440,455,'O',24,INK);
 const curve=Array.from({length:241},(_,i)=>{const a=-.4+.8*i/240;return [x(a),foot-h(m.density(a))];});
 f+=path(curve,cold,3);
 if(!full){
  const dy=h(part.field/m.dx);
  f+=circle(u,y,5,hot,'white',1.5)+line(u,y+13,u,foot-dy,hot,1.8,'4 5')+circle(u,foot-dy,5,hot,'white',1.2);
  f+=label(u,258,'Δℓ',25,hot).replace('<text ','<text stroke="#fbfdff" stroke-width="7" paint-order="stroke" ');
 }
 for(const [top,height] of [[190,42],[277,145]])f+='<rect class="bs-hit" x="104" y="'+top+'" width="672" height="'+height+'" fill="transparent"/>';
 return learningSvg(f,'电流向'+(sign>0?'右':'左')+'，P 点磁场垂直纸面向'+(sign>0?'外':'内')+'。所选导线段与下方同色矩形一一对应。',468);
}


// Oblique view at left. The section at right rotates with the chosen diameter.
function biotLoopFigure(s,m){
 const {cx,cy,R,depth,dy,pos}=biotRingView(s);
 const sign=Math.sign(s.current),step=2*Math.PI/s.count,angle=s.element*step;
 const arc=(a,b,d=0,n=18)=>Array.from({length:n+1},(_,i)=>pos(a+(b-a)*i/n,d));
 const p=[cx,cy-dy],A=pos(angle),B=pos(angle+Math.PI);
 const warm='#cd611f',cool='#1f74b8',axis='#91acc1';
 let f=diagramBox(534,12,332,446,'#f3f8fc','#d4e4f1');
 f+=line(cx,cy+10,cx,36,axis,2.4,'7 6')+label(cx,27,'z',26,INK);
 f+=label(24,48,sign>0?'I  ↺':'I  ↻',32,BLUE,'start');
 f+=path(arc(0,Math.PI*2,6,132),'#234d77',18);
 for(let i=0;i<s.count;i++){
  const k=i*step,points=arc(k-.478*step,k+.478*step);
  const first=i===(s.element+s.count)%s.count,second=i===s.element+s.count/2;
  const c=first?warm:second?cool:s.step===2?'#198779':'#6b96bb';
  f+=path(points,c,19)+path(points,first?'#ffc17c':second?'#83caff':s.step===2?'#86d6c6':'#c8e2f5',9);
 }
 // Arrowheads along the tangent are oriented as seen looking down the positive axis.
 for(const [a,c] of [[angle,warm],[angle+Math.PI,cool]]){
  const [x,y]=pos(a),vx=-Math.sin(a)*sign,vy=-depth*Math.cos(a)*sign,scale=30/Math.hypot(vx,vy);
  f+=line(x,y,...p,c,2.7,'7 5');
  f+='<g stroke="white" stroke-width="4" stroke-linejoin="round" paint-order="stroke">'+vectorArrow(x-vx*scale,y-vy*scale,2*vx*scale,2*vy*scale,a===angle?'#ac4703':'#114b91',5.5)+'</g>';
  const ox=Math.cos(a),oy=-Math.sin(a);
  const ax=Math.abs(ox)<.32?x+(c===warm?52:-52):x+36*ox;
  const ay=Math.abs(ox)<.32?y+24*oy+8:y+36*oy+8;
  f+=label(ax,ay,c===warm?'A':'B',26,c).replace('<text ','<text stroke="#fbfdff" stroke-width="7" paint-order="stroke" ');
 }
 f+=line(cx,cy+R*depth+18,cx,413,'#bdcddd',1.6,'4 6')+line(cx+R,cy+38,cx+R,413,'#bdcddd',1.6,'4 6');
 f+=line(cx,417,cx+R,417,axis,2.3)+line(cx,409,cx,425,axis,2)+line(cx+R,409,cx+R,425,axis,2)+label(cx+R/2,449,'R',25,INK);
 if(dy>19)f+=circle(cx,cy,5,INK,'#fff',1);
 const totalLen=32+64*relativeSize(m.total,1.5e-5);
 if(s.step===2)f+=vectorArrow(...p,0,-sign*Math.min(totalLen,sign===1?p[1]-41:401-p[1]),GREEN,5);
 f+='<g class="draggable">'+circle(...p,13,'white',GREEN,3)+circle(...p,6,GREEN,GREEN)+'</g>';
 // Put the point label on the free side if the selected diameter runs close to the axis.
 const side=A[1]<cy?-1:1;
 const nearRim=dy>0&&dy<R*depth+22;
 const labelX=cx+side*(nearRim?48:36);
 const labelY=nearRim?cy-R*depth-29:p[1]-(dy===0?12:17);
 if(nearRim)f+=line(cx+side*9,p[1]-11,labelX-side*5,labelY+7,GREEN,1.8,'4 4');
 f+=label(labelX,labelY,'P',26,GREEN).replace('<text ','<text stroke="#fbfdff" stroke-width="7" paint-order="stroke" ');
 // dB_A, dB_B are shown in an unforeshortened plane with A on its positive transverse side.
 const u=700,v=219;
 f+=label(u,52,s.step===2?'整圈的合磁场':s.step?'一对弧元的分量':'P 点的两个分场',26,INK);
 f+=line(u,78,u,361,axis,2,'6 6')+line(560,v,840,v,axis,1.6,'5 5');
 if(s.step===2){
  const length=43+105*relativeSize(m.total,1.5e-5);
  f+=vectorArrow(u,v,0,-sign*length,GREEN,6)+label(u+34,v-sign*length+9,'B',27,GREEN);
 }else{
  const mag=Math.hypot(m.axial,m.transverse);
  const k=Math.min((86+22*relativeSize(mag,.000001))/mag,69/Math.abs(m.axial));
  const dx=m.transverse*k,dy=-m.axial*k;
  for(const [d,c] of [[1,warm],[-1,cool]]){
   const xx=d*dx,at=s.z?u:u+d*sign*20;
   if(s.step&&s.z){
    f+=line(at+xx,v,at+xx,v+dy,c,2.6,'5 5')+line(at,v+dy,at+xx,v+dy,c,2.6,'5 5');
    f+=vectorArrow(at,v,xx,0,c,3.4);
   }
   f+=vectorArrow(at,v,xx,dy,c,4.8);
   if(!s.z)f+=circle(at,v,4,c,c);
  }
  if(s.step)f+=vectorArrow(u,v,0,2*dy,GREEN,4.8);
  for(const d of [-1,1]){
   const first=d===sign;
   f+=label(u+86*d,sign>0?339:110,first?'dB(A)':'dB(B)',25,first?warm:cool);
  }
 }
 f+=circle(u,v,6,INK,'white',1.4);
 f+=label(u,399,s.step===2?'轴向分量同向相加':!s.z?'横向分量为零':s.step?'横向分量相互抵消':'取相对的等长弧元',24,INK);
 f+=label(u,435,s.step===2?(sign>0?'B 沿 +z 方向':'B 沿 −z 方向'):s.step?'绿色为两段合场':'比较两个分场的方向',24,GREEN);
 f+=ringTarget(pos)+pointTarget(p);
 return learningSvg(f,'圆形电流的斜视图，A、B 为相对的两段。右图在所选直径和轴线构成的平面内显示磁场方向。',470);
}
function mountBiot(ctx){
 const defaults=mode=>mode==='wire'?{current:7,rho:15,x:0,count:16,index:5,done:0}:{current:6,radius:15,z:14,step:0,count:24,element:1};
 const wire=defaults('wire'),loop=defaults('loop');
 const tabs=studyTabs('电流的形状','data-biot',[['wire','直导线'],['loop','圆形电流']]);
 $('.workspace').classList.add('bs-lab');
 $('#lesson-banner').classList.add('bs-law');
 let drag=()=>{};
 let mode='wire',frame=0,repaint=()=>{};
 const wireModel=()=>P.biotWire(wire.current,.8,wire.x/100,wire.rho/100,wire.count);
 const loopModel=()=>P.biotLoop(loop.current,loop.radius/100,loop.z/100,loop.count);
 function pause(){cancelAnimationFrame(frame);frame=0;}
 function wireSteps(){
  const direction=wire.current>0?'向外':'向内';
  return symbolicSteps([
   ['取一个电流元','以导线中点 O 为原点，P 的横坐标为 xₚ。第 i 段中点到 P 的距离满足 rᵢ² = (xᵢ − xₚ)² + ρ²。<br>ΔBᵢ ≈ μ₀ |I| ρ Δℓ / (4πrᵢ³)。'],
   ['把小段的贡献相加','各段的磁场均垂直纸面'+direction+'，可以直接将大小相加。当最大分段长度趋于零时，矩形面积之和趋于积分值。<br>B = (μ₀ |I| / 4π) '+integral('−L/2','L/2')+' ρ dx / [(x − xₚ)² + ρ²]³ᐟ²。'],
   ['对整段积分','令 u = x − xₚ，F(u) = u / √(u² + ρ²)。<br>B = μ₀ |I| [F(L/2 − xₚ) − F(−L/2 − xₚ)] / (4πρ)。<br>导线向两端无限延伸时，B = μ₀ |I| / (2πρ)。']
  ]);
 }
 function loopSteps(){
  return symbolicSteps([
   ['取弧元','从 +z 方向看，取逆时针电流为正。弧元 dℓ = R dφ 与指向 P 的径矢垂直。<br>r = √(R² + z²)，dB = μ₀ |I| dℓ / (4πr²)。'],
   ['沿轴线投影','相对弧元的横向分量抵消。每个弧元的轴向分量为 dB<sub>z</sub> = μ₀ I R dℓ / (4πr³)，一对弧元共贡献 2 dB<sub>z</sub>。'],
   ['沿圆周积分','圆环上各弧元到 P 等距，∮ dℓ = 2πR。<br>B<sub>z</sub> = μ₀ I R² / [2(R² + z²)³ᐟ²]。<br>圆心处 z = 0，B<sub>z</sub> = μ₀ I / (2R)。']
  ]);
 }
 function measure(name,value,ref,expr,color){
  $('#legend').innerHTML='<div class="bs-meter"><b>'+name+'</b><span aria-hidden="true"><i style="width:'+100*relativeSize(value,ref)+'%;background:'+color+'"></i></span><strong>'+expr+'</strong></div>';
 }
 function drawWire(){
  const m=wireModel(),part=m.segments[wire.index],last=wire.done===wire.count;
  $('#stage').innerHTML=biotWireFigure(wire,m);
  $('#bs-advance').textContent=frame?'暂停累加':last?'重新累加':wire.done?'继续累加':'逐段累加';
  $('#bs-next').disabled=last;$('#bs-back').disabled=!wire.done;$('#bs-total').disabled=last;
  $('#bs-selected').setAttribute('max',wire.count);
  syncRange('bs-selected',wire.index+1);syncRange('bs-rho',wire.rho);syncRange('bs-x',wire.x);
  $('#visual-subtitle').textContent=wire.current>0?'⊙  磁场垂直纸面向外':'⊗  磁场垂直纸面向内';
  $('#stage-caption').textContent=last?'整段已累加。把导线分得更细，观察矩形如何贴近曲线。':wire.done?'橙色是刚加入的一段，绿色是此前各段。':'点选导线或矩形，拖动 P。橙色矩形的面积近似表示该段的贡献。';
  const current=wire.done?m.segments[wire.done-1].sum:part.field;
  measure(last?'整段求和':wire.done?'已累加':'所选段',current,.0000016,last?'Σ ΔBᵢ ≈ ∫ dB':wire.done?'Σ ΔBᵢ':'ΔBᵢ ∝ |I| ρ Δℓ / rᵢ³',wire.done?GREEN:ORANGE);
 }
 function drawLoop(){
  const m=loopModel(),k=loop.step;
  $('#stage').innerHTML=biotLoopFigure(loop,m);
  for(const key of ['z','radius','element'])syncRange('bs-'+key,loop[key]);
  describeSetting('bs-z',!loop.z?'圆心':loop.z<7?'较近':loop.z<15?'适中':'较远');
  describeSetting('bs-element',loop.element===0?'水平直径':loop.element>0?'A 在后侧':'A 在前侧');
  $('#visual-subtitle').textContent='从 +z 方向看，电流'+(loop.current>0?'逆时针':'顺时针');
  $('#stage-caption').textContent='点选圆环，沿轴线拖动 P。'+(!loop.z?'P 在圆心，每个弧元的磁场都沿轴线，且方向相同。':k===2?'绿色箭头表示整圈电流的合磁场。':'右图随所选直径转动，比较 A、B 两段的分场。');
  for(const [i,id] of ['pair','split','whole'].entries())$('#bs-'+id).setAttribute('aria-pressed',String(k===i));
  measure(['单个弧元','两段合场','整圈磁场'][k],[Math.hypot(m.transverse,m.axial),2*m.axial,m.total][k],[.0000005,.0000008,.000011][k],['dB','2 |dB<sub>z</sub>|','|B<sub>z</sub>|'][k],k?GREEN:ORANGE);
 }
 function advance(n){
  wire.done=Math.max(0,Math.min(wire.count,n));wire.index=Math.max(0,wire.done-1);
  if(wire.done===wire.count)pause();
  drawWire();
 }
 function refresh(){
  pause();
  const s=mode==='wire'?wire:loop;
  syncRange('bs-current',Math.abs(s.current));
  if(mode==='wire')drawWire();else drawLoop();
  repaint();
 }
 function choose(i){
  wire.index=Math.max(0,Math.min(wire.count-1,i));wire.done=0;refresh();
 }
 function play(){
  if(frame){pause();drawWire();return;}
  repaint();
  if(wire.done===wire.count)wire.done=0;
  let lastTime;
  function tick(now){
   if(lastTime===undefined)lastTime=now;
   if(now-lastTime>=Math.max(65,6500/wire.count)){lastTime=now;advance(wire.done+1);}
   if(frame)frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);advance(wire.done+1);
 }
 function show(next){
  drag();pause();mode=next;tabs(mode);
  const straight=mode==='wire',s=straight?wire:loop;
  ctx.setQuiz(straight?'biot':'biot/loop');
  $('#visual-title').textContent=straight?'直导线与微元求和':'圆环的轴上磁场';
  $('#controls').innerHTML='<div class="bs-head"><h2>'+(straight?'选取电流元':'选取一对弧元')+'</h2>'+lessonButton('bs-reset','复位')+'</div>'+
    (straight?'<div class="bs-walk">'+lessonButton('bs-advance','逐段累加',true)+lessonButton('bs-next','加一段')+lessonButton('bs-back','退一段')+lessonButton('bs-total','全部累加')+'</div>'+
      select('bs-count','划分疏密',[[8,'较粗'],[16,'适中'],[32,'较细'],[64,'很细'],[128,'极细']],s.count)+
      range('bs-selected','电流元位置',s.index+1,1,s.count,1)+range('bs-rho','P 到导线的距离 ρ',s.rho,7,20,1)+range('bs-x','P 的水平位置',s.x,-25,25,1):
      '<div class="bs-phases">'+lessonButton('bs-pair','一对弧元')+lessonButton('bs-split','分解矢量')+lessonButton('bs-whole','叠加整圈')+'</div>'+
      range('bs-element','弧元位置',s.element,-5,6,1)+range('bs-radius','圆环半径 R',s.radius,10,20,1)+range('bs-z','P 到圆心的距离 z',s.z,0,20,1)+
      lessonButton('bs-center','P 移到圆心'))+
   range('bs-current','电流大小 |I|',Math.abs(s.current),2,10,1)+lessonButton('bs-direction','反转电流')+observationButton();
  repaint=symbolicActions(straight?wireSteps:loopSteps,()=>straight?'等长的小段越靠近垂足，贡献越大。各段磁场同向，对整段积分即得合场。':'相对弧元的横向分量抵消，轴向分量相加。在轴线上，圆心处的磁场最强。');
  $('#bs-reset').onclick=()=>{Object.assign(s,defaults(mode));show(mode);};
  $('#bs-direction').onclick=()=>{s.current=-s.current;refresh();};
  $('#bs-current').oninput=function(){s.current=Math.sign(s.current)*+this.value;refresh();};
  for(const key of straight?['x','rho']:['z','radius','element'])$('#bs-'+key).oninput=function(){s[key]=+this.value;refresh();};
  if(straight){
   $('#bs-advance').onclick=play;
   for(const [id,inc] of [['next',1],['back',-1],['total',s.count]])$('#bs-'+id).onclick=()=>{pause();repaint();advance(id==='total'?s.count:s.done+inc);};
   $('#bs-selected').oninput=function(){choose(+this.value-1);};
   $('#bs-count').onchange=function(){
    const n=+this.value;
    s.done=Math.round(s.done*n/s.count);
    s.index=s.done?s.done-1:Math.floor((s.index+.5)*n/s.count);
    s.count=n;refresh();
   };
  }else{
   for(const [i,id] of ['pair','split','whole'].entries())$('#bs-'+id).onclick=()=>{s.step=i;refresh();};
   $('#bs-center').onclick=()=>{s.z=0;refresh();};
  }
  refresh();
  drag=straight?bindWire():bindElementPick(()=>biotRingView(loop),
   i=>{if(i!==loop.element){loop.element=i;refresh();}},
   z=>{if(z!==loop.z){loop.z=z;refresh();}});
 }
 for(const tab of $$('[data-biot]'))tab.onclick=()=>{if(tab.dataset.biot!==mode)show(tab.dataset.biot);};
 show('wire');
 function bindWire(){return attachDrag(([x,y])=>{
  if(Math.hypot(x-440-8.4*wire.x,y-208+8.4*wire.rho)<32)return 'point';
  if(x>=104&&x<=776&&(Math.abs(y-208)<23||(y>=277&&y<=422))){
   choose(Math.floor((x-104)*wire.count/672));return 'segment';
  }
  return null;
 },(kind,[x,y])=>{
  if(kind==='segment'){choose(Math.floor((x-104)*wire.count/672));return;}
  wire.x=Math.min(25,Math.max(-25,Math.round((x-440)/8.4)));wire.rho=Math.min(20,Math.max(7,Math.round((208-y)/8.4)));
  refresh();
 });}
 cleanup=()=>{pause();drag();};
}

function mountMagneticCoil(ctx){
 const defaults=()=>({angle:60,current:2,field:.3,turns:20,dir:1,camera:1,edge:-1,forces:true,normal:true,plane:true});
 const s=defaults(),pi=Math.PI,C=440,D=275,K=.56,H=.58,scale=3200;
 const names=['AB','BC','CD','DA'],letters='ABCD';
 const ink='#153d62',blue='#3578b3',muted='#5b748c',copper='#af571f',green='#007c6c',orange='#d34917',plum='#784ba5';
 const stage=$('#stage'),controls=$('#controls'),rail=$('.below-workspace');
 const norm=t=>((t%360)+360)%360,rad=deg=>deg*pi/180,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const model=()=>P.magneticCoil(s.turns,s.current,s.field,s.angle,s.dir);
 const base=P.magneticCoil(20,2,.3,0),dirText=m=>m.torque>0?'逆时针':m.torque<0?'顺时针':'力矩为零';
 const mag=m=>m.limit/base.limit;
 const button=(id,word,extra='')=>'<button type="button" class="button '+extra+'" id="mc-'+id+'">'+word+'</button>';
 const checked=(id,word)=>'<label><input type="checkbox" id="mc-'+id+'" checked>'+word+'</label>';
 const el=id=>$('#mc-'+id);
 const selected=(b,yes)=>{b.setAttribute('aria-pressed',String(yes));b.classList.toggle('active',yes);};
 let trial='',hold=null,anim=0,open=false;
 $('.workspace').classList.add('mc-lab');
 ctx.figureSelector='.mc-view svg';
 $('#visual-title').textContent='矩形线圈的空间受力';
 $('#visual-subtitle').textContent='拖动转向 · 点击导线看受力';
 $('#results').hidden=true;
 $('#stage-caption').hidden=true;
 $('#legend').innerHTML=plotLegend([[ink,'电流 I'],[orange,'安培力 F'],[green,'磁矩 m'],[blue,'外磁场 B'],[plum,'力矩 τ']]);
 stage.setAttribute('tabindex','0');stage.setAttribute('aria-label','拖动线圈转动，或用左右方向键调整取向。点选导线分析受力。');
 const options=document.createElement('div');options.className='mc-under';
 options.innerHTML='<div class="mc-tools">'+checked('forces','各边受力')+checked('normal','磁矩')+checked('plane','辅助平面')+button('camera','换个视角')+'</div>'+
  '<div class="mc-pick" aria-label="选择导线">'+button('all','全部')+names.map((name,i)=>button('edge-'+i,name)).join('')+'<span id="mc-edge-tag"></span></div>'+
  '<p id="mc-edge-info" aria-live="polite"></p>';
 $('.visual-panel').append(options);
 controls.innerHTML='<div class="mc-panel-head"><h2>俯视力臂</h2><strong id="mc-degree"></strong></div>'+
  '<div id="mc-top" class="mc-view"></div><div class="mc-note">⊙ 电流向外　⊗ 电流向里</div>'+
  '<div class="mc-direction"><label for="mc-angle">磁矩相对磁场的取向 θ</label><input type="range" id="mc-angle" min="0" max="360" step="1" value="60" aria-label="磁矩相对磁场的取向 θ">'+
  '<div class="mc-ticks">'+[0,90,180,270,360].map(x=>button(x,x+'°')).join('')+'</div></div>'+
  '<div class="mc-action">'+button('reverse','反转电流')+button('turn','轻微偏转','primary')+'</div>'+
  '<div id="mc-status" role="status"></div><div class="mc-settings">'+
  range('mc-current','电流 I',s.current,1.6,2.4,.05)+range('mc-field','磁场 B',s.field,.24,.36,.01)+range('mc-turns','匝数 N',s.turns,16,24,1)+'</div>'+button('reset','恢复初始状态');
 const study=document.createElement('section');study.className='mc-study';
 study.innerHTML='<div class="mc-summary">'+[['合力','net'],['两力作用线间距','arm'],['绕轴力矩','torque'],['磁势能','energy']].map(([word,id])=>'<div><span>'+word+'</span><strong id="mc-'+id+'"></strong></div>').join('')+'</div>'+
  '<section class="study-panel mc-pair"><div class="mc-caption"><h2>力矩与磁势能</h2><span>在任一曲线上点击或拖动，改变线圈取向</span></div>'+
  '<div class="mc-graphs">'+['力矩','磁势能'].map((name,i)=>'<div class="mc-view mc-chart" id="mc-chart-'+i+'" role="slider" tabindex="0" aria-label="沿'+name+'曲线调整取向" aria-valuemin="0" aria-valuemax="360"></div>').join('')+'</div>'+
  '<p id="mc-slope"></p></section>'+
  '<button type="button" class="gauss-derive-toggle" id="mc-derive" aria-expanded="false" aria-controls="mc-derivation"><span class="gauss-derive-copy"><strong id="mc-title">展开推导</strong><span>各边安培力、力偶矩与磁势能</span></span><span class="gauss-derive-action"><span id="mc-action">点击展开</span><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M5 7.5 10 13 15 7.5"/></svg></span></button>'+
  '<section class="derivation-panel" id="mc-derivation" hidden></section>'+
  '<section class="study-panel mc-observe"><h3>观察结论</h3>'+button('reveal','点击得到结论','reveal-button')+'<div id="mc-conclusion" hidden></div></section>';
 rail.prepend(study);
 function theory(){
  el('title').textContent=open?'收起推导':'展开推导';el('action').textContent=open?'点击收起':'点击展开';
  el('derive').setAttribute('aria-expanded',String(open));el('derivation').hidden=!open;
  el('derivation').innerHTML=open?symbolicSteps([
   ['逐边分析安培力','设线圈有 N 匝，每匝宽 a、高 b。沿实际电流取长度矢量 ℓ，每边所受合力为 <span class="vec">F</span> = NI <span class="vec">ℓ</span> × <span class="vec">B</span>。AB、CD 的受力大小均为 NIbB，BC、DA 的受力大小均为 NIaB|cos θ|。对边受力等大反向，线圈的合力为零。'],
   ['找出力偶与力臂','BC、DA 的力平行于转轴，对转轴的力矩为零。AB、CD 的作用线间距 d = a|sin θ|。两力对转轴的力矩同向，总力矩大小为 NIbB · d。'],
   ['从磁矩求力矩','S = ab，m = NIS。俯视逆时针为正（+z）。<span class="vec">τ</span> = <span class="vec">m</span> × <span class="vec">B</span>，故 τ<sub>z</sub> = −NIabB sin θ = −mB sin θ。'],
   ['从力矩求磁势能','恒流时，dU = −τ<sub>z</sub> dθ（θ 用弧度）。取磁矩与磁场垂直时 U = 0，得到 U = −mB cos θ = −<span class="vec">m</span> · <span class="vec">B</span>。']
  ]):'';
 }
 function conclusion(visible){
  el('reveal').hidden=visible;el('conclusion').hidden=!visible;
  el('conclusion').innerHTML=visible?'<p>在匀强磁场中，闭合线圈所受的合力为零。两条竖直边上的安培力可以形成力偶，使磁矩趋向外磁场方向。同向和反向时力矩都为零，轻偏后只有同向取向产生回复力矩。</p>'+
   '<div class="mc-compare"><table><caption>电偶极子与磁偶极子</caption><thead><tr><th>物理量</th><th>电偶极子</th><th>磁偶极子</th></tr></thead><tbody>'+
   [['偶极矩','<span class="vec">p</span> = q<span class="vec">d</span>','<span class="vec">m</span> = NIS<span class="vec">n</span>'],['外场','<span class="vec">E</span>','<span class="vec">B</span>'],['力矩','<span class="vec">p</span> × <span class="vec">E</span>','<span class="vec">m</span> × <span class="vec">B</span>'],['取向势能','−<span class="vec">p</span> · <span class="vec">E</span>','−<span class="vec">m</span> · <span class="vec">B</span>'],['稳定平衡','电偶极矩与电场同向','磁矩与磁场同向'],['不稳定平衡','电偶极矩与电场反向','磁矩与磁场反向']].map(row=>'<tr>'+row.map((cell,i)=>i?'<td>'+cell+'</td>':'<th scope="row">'+cell+'</th>').join('')+'</tr>').join('')+
   '</tbody></table></div>':'';
 }
 const svgBox=(w,h,fig,title)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(title)+'">'+fig+'</svg>';
 const fade=(f,v)=>'<g opacity="'+v+'">'+f+'</g>';
 const polygon=(ps,fill,stroke='none',width=1)=>'<polygon points="'+ps.map(p=>p.join(',')).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'"/>';
 const ellipse=(x,y,a,b,fill,stroke='none',w=1,dash='none')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>';
 const delta=(a,b)=>[b[0]-a[0],b[1]-a[1]];
 const point=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
 const axis=(x,y,z)=>[x+s.camera*K*y,-z-H*y];
 const project=p=>{const [x,y]=axis(...p);return [C+scale*x,D+scale*y];};
 const onaxis=v=>[v[0]+s.camera*K*v[1],-v[2]-H*v[1]];
 const arrowTip=(a,b,size,c)=>{
  const [x,y]=b,[dx,dy]=delta(a,b),t=Math.atan2(dy,dx);
  return '<path d="M0 0 L-'+size+' '+size*.48+' L-'+size*.75+' 0 L-'+size+' -'+size*.48+'Z" transform="translate('+x+' '+y+') rotate('+t*180/pi+')" fill="'+c+'"/>';
 };
 function vector(start,v,color,w=6){
  const len=Math.hypot(...v);if(len<1)return '';
  const end=[start[0]+v[0],start[1]+v[1]];
  const size=Math.min(19,len*.48),base=point(start,end,1-.74*size/len);
  return '<g stroke-linecap="round">'+line(...start,...base,'#ffffff',w+3)+line(...start,...base,color,w)+arrowTip(start,end,size,color)+'</g>';
 }
 function arc(x,y,r,b,start,sweep,col,width,head=15){
  const pts=Array.from({length:55},(_,i)=>[x+r*Math.cos(start+sweep*i/54),y-b*Math.sin(start+sweep*i/54)]);
  return path(pts.slice(0,-2),col,width)+arrowTip(pts.at(-4),pts.at(-1),head,col);
 }
 function coilPicture(m){
  const pts=m.nodes.map(project),dx=pts[0][0]-C,sign=dx>=0?1:-1;
  const near=m.nodes[0][1]>0?2:0,far=2-near;
  const tight=Math.abs(dx)<45,focus=s.edge;
  let f='<defs><linearGradient id="mc-bg" x2="0" y2="1"><stop stop-color="#ebf5fe"/><stop offset=".6" stop-color="#fbfdff"/><stop offset="1" stop-color="#e8f2fb"/></linearGradient>'+
   '<linearGradient id="mc-glass" x1="0" x2=".85" y1="0" y2="1"><stop stop-color="#74bddb" stop-opacity=".57"/><stop offset=".45" stop-color="#d8f4ff" stop-opacity=".38"/><stop offset="1" stop-color="#6cacda" stop-opacity=".58"/></linearGradient>'+
   '<radialGradient id="mc-shadow"><stop stop-color="#739cc1" stop-opacity=".33"/><stop offset="1" stop-color="#aec8e0" stop-opacity="0"/></radialGradient>'+
   '<radialGradient id="mc-joint" cx=".28" cy=".25" r=".76"><stop stop-color="#ffefca"/><stop offset=".5" stop-color="#e39649"/><stop offset="1" stop-color="#8d3c13"/></radialGradient></defs>'+
   '<rect width="880" height="550" fill="url(#mc-bg)"/>'+ellipse(C,498,220,28,'url(#mc-shadow)');
  // A fixed oblique view keeps the axle vertical and +x horizontal.
  for(const y of [69,173,277,381,485]){
   const x0=y<200?170:26;
   f+=line(x0,y,848,y,'#d0e0ef',1.9);
   for(let x=78;x<=810;x+=153)if(x>x0+40)f+=vectorArrow(x-27,y,54,0,'#94b9d9',2.6);
  }
  f+=vectorArrow(718,34,76,0,blue,4)+label(820,43,'B',29,ink);
  f+=line(C,25,C,522,'#849db1',2.7,'9 7')+vectorArrow(C,35,0,-23,muted,3)+diagramText(C+24,34,'z',25,muted);
  f+=ellipse(C,504,78,13,'#adc9df42','#b9cfe1',1.7);
  if(s.plane&&Math.abs(dx)>1){
   f+=polygon(pts,'url(#mc-glass)','#8ab5ce',2);
   for(const q of [.25,.5,.75])f+=line(...point(pts[0],pts[3],q),...point(pts[1],pts[2],q),'#92bdd459',1.6,'5 7');
  }
  const copperWire=(i)=>{
   const p=pts[i],q=pts[(i+1)%4],v=delta(p,q),len=Math.hypot(...v);
   const xo=v[1]/len,yo=-v[0]/len;
   const nx=yo>0?-xo:xo,ny=yo>0?-yo:yo;
   const track=(z,w,color)=>line(p[0]+z*nx,p[1]+z*ny,q[0]+z*nx,q[1]+z*ny,color,w);
   const lit=focus<0||i===focus;
   let art='<g stroke-linecap="round">'+(i===focus?track(0,33,'#ffbd6799'):'')+
    track(0,21,'#843d1b')+track(.6,18,'#c56e30')+track(2,13,'#e49952')+track(3,7,'#ffc888')+track(4,2.6,'#fff1d0')+'</g>';
   const at=(t)=>point(p,q,s.dir>0?t:1-t);
   if(len>48){
    const mid=at(.26),end=at(.26+Math.min(.23,42/len));
    art+=line(...mid,...point(mid,end,.64),ink,5)+arrowTip(mid,end,19,ink);
   }
   return fade(art,lit?(i===far?.85:1):.52);
  };
  f+=copperWire(far)+copperWire(1)+copperWire(3)+copperWire(near);
  for(const p of pts)f+=circle(...p,10.5,'url(#mc-joint)','#a45221',1.3);
  const avoid=pts.map((p,i)=>[p,pts[(i+1)%4],26]);
  avoid.push([[C,12],[C,522],18]);
  // The magnetic moment is normal to the moving plane. The handle is part
  // of the same projection and can be dragged without changing the current.
  const [mx,my]=onaxis(m.normal),mr=143+20*(m.moment/base.moment);
  const tip=[C+mx*mr,D+my*mr];
  if(s.normal){
   f+=vector([C,D],[mx*mr,my*mr],green,7.6)+circle(C,D,7,ink,'white',2);
   avoid.push([[C,D],tip,21],[tip,tip,39]);
   f+=circle(...tip,22,'#00ac8d0c','#008572',2,'4 6');
  }else f+=circle(C,D,6,ink,'white',2);
  if(s.forces){
   // Apply NI dl × B at each midpoint. A common length scale is used on all sides.
   const l=(15+70*mag(m)/(.52+mag(m)))/m.force;
   for(const i of [far,1,3,near]){
    const e=m.edges[i],p=project(e.mid),vec=onaxis(e.F).map(v=>v*l);
    avoid.push([p,[p[0]+vec[0],p[1]+vec[1]],Math.hypot(...vec)?22:32]);
    let mark='';
    if(!Math.hypot(...vec)){
     mark=circle(...p,16,'#fff6ed',orange,2.7)+label(p[0],p[1]+8,'0',23,orange);
    }else{
     mark=vector(p,vec,orange,6.4)+circle(...p,5,orange,'white',1.5);
    }
    f+=fade(mark,focus<0||i===focus?1:.16);
   }
  }
  // Choose label anchors in the projected view, clear of wires and arrows.
  function tag([x,y],word,color,offsets){
   let best=-Infinity,pos;
   for(const [dx,dy] of offsets){
    const a=x+dx,b=y+dy;
    if(b<19||b>530||(a<175&&b<207))continue;
    let score=0;
    for(const [[p,q],[u,v],gap] of avoid){
     const i=u-p,j=v-q;
     const t=clamp(((a-p)*i+(b-q)*j)/(i*i+j*j||1),0,1);
     score=Math.min(score,Math.hypot(a-p-i*t,b-q-j*t)-gap);
    }
    if(score>best){best=score;pos=[a,b];}
    if(score>=0)break;
   }
   if(!pos||best<-4&&word==='m')return;
   avoid.push([pos,pos,36]);f+=diagramText(pos[0],pos[1]+9,word,28,color);
  }
  pts.forEach((p,i)=>{
   const k=(i<2?1:-1)*sign,h=i===0||i===3?1:-1;
   tag(p,letters[i],ink,[[30*k,0],[30*k,23*h],[30*k,-23*h],[0,32*h],[42*k,0],[43*k,32*h],[-26*k,33*h],[47*k,-32*h]]);
  });
  if(s.normal){
   const k=mx<0?-1:1,h=my>0?1:-1;
   tag(tip,'m',green,[[36*k,17*h],[40*k,0],[31*k,-27*h],[0,41*h],[0,-41*h],[-29*k,32*h],[-34*k,-24*h]]);
  }
  const turn=Math.sign(m.torque);
  f+=diagramBox(19,18,139,171,'#f5f1fb','#dbd1e9')+label(88,53,'俯视转向',24,plum);
  f+=circle(88,104,31,'none','#dfd6ed',4);
  if(turn)f+=arc(88,104,31,31,-turn*.7,turn*1.64*pi,plum,3+3*Math.abs(m.sin),14);
  f+=label(88,113,turn?'τ':'0',28,plum)+label(88,169,dirText(m),24,plum);
  if(tight)f+=diagramText(104,529,'近侧视 · 可换视角',22,muted);
  return svgBox(880,550,f,'斜视矩形载流线圈，磁矩与磁场的有向角为 '+s.angle+'°，'+dirText(m));
 }
 function topView(m){
  const x=178,y=113,r=60,d=r*m.u[0],q=-r*m.u[1],arm=Math.abs(d);
  const a=[x+d,y+q],b=[x-d,y-q],u=[m.cos,-m.sin],phase=rad(s.angle);
  let f=diagramBox(1,1,354,247,'#f2f8fe','#dce9f2')+vectorArrow(19,26,60,0,blue,3)+label(95,32,'B',19,ink);
  f+=line(x,y,318,y,'#7aafd6',1.9,'5 4')+arrowTip([300,y],[318,y],12,blue);
  for(const px of arm<.01?[x]:[x-arm,x+arm])f+=line(px,15,px,224,'#d9855e',1.6,'4 4');
  if(arm>.01){
   f+=line(x-arm,220,x+arm,220,ink,1.9);
   for(const z of [-1,1])f+=line(x+z*arm,214,x+z*arm,226,ink,2.2);
  }
  f+=line(...a,...b,'#995223',7)+line(...a,...b,'#f5b16d',3);
  if(s.angle>0&&s.angle<360){
   const points=Array.from({length:97},(_,i)=>[x+26*Math.cos(i*phase/96),y-26*Math.sin(i*phase/96)]);
   f+=path(points,plum,2.7);
  }
  if(s.normal)f+=vector([x,y],[52*u[0],52*u[1]],green,4.5);
  f+=circle(x,y,4.4,ink,'white',1.5);
  for(const [p,i,k] of [[a,0,s.dir],[b,2,-s.dir]]){
   const dx=p[0]-x,off=(Math.abs(dx)<.1?(i===0?-1:1):Math.sign(dx));
   if(s.forces){
    const length=36+6*(mag(m)-1);
    f+=fade(vector(p,[0,-k*length],orange,4.5),s.edge<0||s.edge===i?1:.25);
   }
   f+=normalSymbol(...p,k>0,ink,10.4)+diagramText(p[0]+off*31,p[1]+6,names[i],20,ink);
  }
  f+=label(x,242,arm<.01?'d = 0':arm>=59.99?'d = a':'d',19,ink);
  return svgBox(356,249,f,'俯视图。两竖直边的作用线间距 '+(m.sin===0?'为零':Math.abs(m.sin)===1?'最大':'为 d')+'。拖动调整取向。');
 }
 const gx=76,gw=442,gy=148;
 function graph(m,isEnergy){
  const title=isEnergy?'磁势能 U':'绕轴力矩 τz',col=isEnergy?green:plum;
  const amp=78*Math.sqrt(mag(m));
  const pointAt=t=>[gx+gw*t/360,gy+amp*(isEnergy?Math.cos(rad(t)):Math.sin(rad(t)))];
  const [x,y]=pointAt(s.angle);
  let f=diagramBox(1,1,558,308,'#f6fafe','#e1ecf6')+label(19,32,title,21,col,'start')+
   label(535,32,isEnergy?'U = −mB cos θ':'τz = −mB sin θ',20,ink,'end');
  for(const sign of [-1,1])f+=line(gx,gy+sign*amp,gx+gw,gy+sign*amp,'#c9d9e8',1.35,'5 5')+label(gx-11,gy+sign*amp+7,sign===1?'−mB':'mB',19,muted,'end');
  for(const t of [0,90,180,270,360]){
   const px=pointAt(t)[0];
   f+=line(px,45,px,261,'#dae5ef',1.4)+label(px,286,t+'°',19,muted);
  }
  f+=vectorArrow(gx,gy,gx+gw+18-gx,0,muted,1.9)+label(545,gy+7,'θ',19,ink)+line(gx,44,gx,262,muted,1.9)+label(gx-14,gy+7,'0',19,muted,'end');
  f+=path(Array.from({length:181},(_,i)=>pointAt(i*2)),col,4.6);
  f+=line(x,45,x,263,'#bc621c',2.2,'7 5');
  if(isEnergy){
   const slope=-amp*m.sin*2*pi/gw;
   const l=clamp(x-42,gx,gx+gw),right=clamp(x+42,gx,gx+gw);
   f+=line(l,y+(l-x)*slope,right,y+(right-x)*slope,plum,3,'6 4');
  }
  f+=circle(x,y,9.2,orange,'white',3);
  return svgBox(560,310,f,title+'与取向的关系，当前角度 '+s.angle+'°');
 }
 function readEdge(m){
  const e=m.edges[s.edge],tag=el('edge-tag'),info=el('edge-info');
  selected(el('all'),!e);names.forEach((n,i)=>selected(el('edge-'+i),i===s.edge));
  if(!e){
   tag.textContent='四边受力';info.textContent=m.cos===0?'上下两边平行于磁场，安培力为零。两条竖直边所受的力等大反向，作用线相距最远。':m.sin===0?'四条边都受到安培力。两条竖直边的力在同一直线上，绕轴力矩为零。':'点选导线，比较各边的电流方向与受力。AB、CD 的力沿水平方向，BC、DA 的力平行于转轴。';
   return;
  }
  const vertical=s.edge%2===0,flow=s.dir===1?e.name:e.name[1]+e.name[0];
  tag.textContent='电流 '+flow[0]+' → '+flow[1];
  info.textContent=vertical?
   e.name+' 边长 b，始终垂直于磁场，F = NIbB。俯视图中受力向'+(e.F[1]>0?'上':'下')+'，'+(m.sin===0?'作用线经过转轴，力矩为零。':'绕轴力矩为'+dirText(m)+'方向。'):
   e.name+' 边长 a，F = NIaB |cos θ|。'+(m.cos===0?'此时电流平行或反平行于磁场，安培力为零。':'此时沿转轴向'+(e.F[2]>0?'上':'下')+'，对转轴的力矩为零。');
 }
 function draw(){
  const m=model(),a=norm(s.angle),atZero=a===0,opposed=a===180,max=a===90||a===270;
  stage.innerHTML=coilPicture(m);
  el('top').innerHTML=topView(m);
  el('degree').textContent='θ = '+s.angle+'°';el('angle').value=s.angle;el('angle').setAttribute('aria-valuetext',s.angle+'°');
  for(const deg of [0,90,180,270,360])selected(el(deg),deg===s.angle);
  for(const key of ['forces','plane','normal'])el(key).checked=s[key];
  for(const key of ['field','current','turns']){
   const range=el(key);range.value=s[key];describeSetting('mc-'+key,settingText('mc-'+key,s[key],+range.getAttribute('min'),+range.getAttribute('max')));
  }
  readEdge(m);
  el('net').textContent='始终为零';el('arm').textContent=m.sin===0?'d = 0':max?'d = a，最大':'d = a |sin θ|';
  el('torque').textContent=m.sin===0?'为零':dirText(m)+(max?' · 最大':'');
  el('energy').textContent=atZero?'最低 · −mB':opposed?'最高 · mB':max?'为零':m.energy>0?'正':'负';
  el('status').textContent=trial||(atZero?'稳定平衡 · 磁矩与外场同向。':opposed?'不稳定平衡 · 磁矩与外场反向。':max?'力矩大小达到最大，磁势能为零。':dirText(m)+'力矩使磁矩趋向外磁场方向。');
  for(const j of [0,1]){
   const box=el('chart-'+j);box.innerHTML=graph(m,j===1);
   box.setAttribute('aria-valuenow',s.angle);box.setAttribute('aria-valuetext',s.angle+'°');
  }
  el('slope').textContent=(atZero?'势能处在最低点，稍微偏转就会出现回复力矩。':opposed?'势能处在最高点，稍微偏转就会继续偏离原取向。':
   m.torque<0?'势能曲线在此处向右上升，力矩为负，指向顺时针方向。':'势能曲线在此处向右下降，力矩为正，指向逆时针方向。')+'　τz = −dU/dθ（θ 用弧度）';
 }
 function stop(){cancelAnimationFrame(anim);anim=0;}
 function update(deg,note=''){
  stop();trial=note;s.angle=clamp(Math.round(deg),0,360);draw();
 }
 function sweep(goal,note=''){
  stop();const start=s.angle;
  if(Math.abs(goal-start)<3||typeof window.matchMedia!=='function'||window.matchMedia('(prefers-reduced-motion: reduce)').matches){update(goal,note);return;}
  let t0;trial='';
  const duration=Math.min(1250,270+Math.abs(goal-start)*4);
  function frame(t){
   if(t0===undefined)t0=t;
   const u=Math.min(1,(t-t0)/duration),deg=Math.round(start+(goal-start)*(.5-.5*Math.cos(u*pi)));
   if(u===1)trial=note;
   if(deg!==s.angle||u===1){s.angle=deg;draw();}
   anim=u===1?0:requestAnimationFrame(frame);
  }
  anim=requestAnimationFrame(frame);
 }
 function choose(index){
  s.edge=index===s.edge?-1:index;if(s.edge>=0)s.forces=true;draw();
 }
 function perturb(){
  const a=norm(s.angle);
  const desc=a===0?'轻偏后出现顺时针回复力矩，趋向原来的同向取向。':a===180?'轻偏后力矩逆时针，继续偏离反向取向。':'已逆时针轻偏。比较同向与反向附近的转动趋势。';
  if(a===0&&s.angle===360)s.angle=0;
  if(s.angle+10>360)update(norm(a+10),desc);else sweep(a+10,desc);
 }
 function local(box,e){
  const svg=box.querySelector('svg'),p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;
  const q=p.matrixTransform(svg.getScreenCTM().inverse());return [q.x,q.y];
 }
 function hit(p,m){
  let dist=25,which=-1;
  m.edges.forEach((e,i)=>{
   const a=project(e.from),b=project(e.to),[x,y]=delta(a,b),[u,v]=delta(a,p);
   const f=clamp((u*x+v*y)/(x*x+y*y),0,1);
   const d=Math.hypot(u-x*f,v-y*f);if(d<dist){dist=d;which=i;}
  });
  return which;
 }
 function bearing(box,p){
  if(box===stage){
   const y=(D-p[1])/H,x=p[0]-C-s.camera*K*y;
   return Math.hypot(x,y)>25?Math.atan2(y,x)*180/pi:null;
  }
  const x=p[0]-178,y=113-p[1];return Math.hypot(x,y)>8?Math.atan2(y,x)*180/pi:null;
 }
 function graphAngle(x){return clamp(Math.round((x-gx)*360/gw),0,360);}
 const boxes=[stage,el('top'),el('chart-0'),el('chart-1')];
 for(const box of boxes){
  const isGraph=box===el('chart-0')||box===el('chart-1');
  const down=e=>{
   if(e.button!==0||hold)return;
   stop();const p=local(box,e);
   hold={box,start:p,angle:s.angle,edge:box===stage?hit(p,model()):-1,alpha:bearing(box,p),moved:false,pointer:e.pointerId};
   box.setPointerCapture(e.pointerId);e.preventDefault();
   if(isGraph)update(graphAngle(p[0]));
  };
  const move=e=>{
   if(!hold||hold.box!==box||hold.pointer!==e.pointerId)return;
   const p=local(box,e),[dx,dy]=delta(hold.start,p);
   if(Math.hypot(dx,dy)>4)hold.moved=true;if(!hold.moved)return;
   if(isGraph){update(graphAngle(p[0]));return;}
   const a=bearing(box,p);
   if(box===stage){
    const m=P.magneticCoil(s.turns,s.current,s.field,hold.angle,s.dir);
    const [vx,vy]=onaxis(m.normal),mr=143+20*m.moment/base.moment;
    const atArrow=s.normal&&Math.hypot(hold.start[0]-C-mr*vx,hold.start[1]-D-mr*vy)<42;
    if(!atArrow){update(norm(hold.angle+dx*.52-dy*.12));return;}
   }
   if(a!==null&&hold.alpha!==null)update(norm(hold.angle+a-hold.alpha));
  };
  const end=e=>{
   if(!hold||hold.box!==box||hold.pointer!==e.pointerId)return;
   if(e.type==='pointerup'&&hold.moved)move(e);
   const h=hold;hold=null;
   if(e.type==='pointercancel'||e.type==='lostpointercapture')return;
   if(!h.moved&&box===stage)choose(h.edge);
   if(!h.moved&&box===el('top')&&h.alpha!==null)update(norm(h.alpha));
  };
  box.addEventListener('pointerdown',down);box.addEventListener('pointermove',move);
  for(const name of ['pointerup','pointercancel','lostpointercapture'])box.addEventListener(name,end);
  box.addEventListener('keydown',e=>{
   const k=e.key,step=e.shiftKey?10:1;
   const diff={ArrowLeft:-step,ArrowDown:-step,ArrowRight:step,ArrowUp:step,PageUp:10,PageDown:-10}[k];
   if(diff!==undefined){e.preventDefault();update(s.angle+diff);}
   if(k==='Home'||k==='End'){e.preventDefault();update(k==='Home'?0:360);}
  });
 }
 el('angle').oninput=function(){update(+this.value);};
 el('angle').addEventListener('pointerdown',stop);
 for(const key of ['turns','current','field'])el(key).oninput=function(){s[key]=+this.value;update(s.angle);};
 for(const a of [0,90,180,270,360])el(a).onclick=()=>sweep(a);
 for(const key of ['forces','normal','plane'])el(key).onchange=function(){s[key]=this.checked;if(key==='forces'&&!s.forces)s.edge=-1;draw();};
 el('camera').onclick=()=>{s.camera*=-1;draw();};
 el('all').onclick=()=>choose(-1);
 names.forEach((_,i)=>el('edge-'+i).onclick=()=>choose(i));
 el('reverse').onclick=()=>{s.dir*=-1;update(norm(s.angle+180),'线圈位置不变，电流、磁矩和各边非零安培力反向。');};
 el('turn').onclick=perturb;
 el('reset').onclick=()=>{stop();Object.assign(s,defaults());trial='';open=false;theory();conclusion(false);draw();};
 el('derive').onclick=()=>{open=!open;theory();};
 el('reveal').onclick=()=>conclusion(true);
 draw();cleanup=()=>{stop();hold=null;};
}

// Projection of a horizontal scattering plane. The detector and the two
// outgoing directions share the same geometry as the unforeshortened inset.
const cpTable={x:440,y:221,k:.445,R:292,by:255};
function cpCanvas(W,H,title){
const ink='#193551',muted='#4c6880',blue='#2567bc',orange='#ca5b12',green='#008477',line='#d5e1ee',white='#fff',teal='#037d80';
let f='<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+title+'" viewBox="0 0 '+W+' '+H+'"><title>'+title+'</title>';
const add=v=>{f+=v};
const rect=(x,y,w,h,r,c=white,stroke='none',s=1)=>add('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+s+'"/>');
const ell=(x,y,rx,ry,c,st='none',w=1)=>add('<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="'+st+'" stroke-width="'+w+'"/>');
const dot=(x,y,r,c,st='none',w=1)=>ell(x,y,r,r,c,st,w);
const path=(d,c='none',st='none',w=1,dash='')=>add('<path d="'+d+'" fill="'+c+'" stroke="'+st+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="'+dash+'"/>');
const ln=(x,y,a,b,c=line,w=1,dash='')=>path('M'+x+' '+y+' L'+a+' '+b,'none',c,w,dash);
const lab=(x,y,t,size=20,c=ink,b=400,align='start',font='Microsoft YaHei UI, sans-serif')=>add('<text x="'+x+'" y="'+y+'" style="fill:'+c+';paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round" font-family="'+font+'" font-weight="'+b+'" text-anchor="'+align+'" font-size="'+size+'">'+t+'</text>');
const mid=(x,y,t,size=20,c=ink,b=400)=>lab(x,y,t,size,c,b,'middle');
const math=(x,y,t,size=24,c=ink,align='middle')=>lab(x,y,t,size,c,400,align,'Cambria, Microsoft YaHei UI, serif');
const arrow=(x,y,u,v,c,w=4,h=15)=>{let l=Math.hypot(u-x,v-y);if(l<.01)return;h=Math.min(h,.42*l);let a=(u-x)/l,b=(v-y)/l;ln(x,y,u-.72*h*a,v-.72*h*b,c,w);path('M'+u+' '+v+' l'+(-h*a-h*.41*b)+' '+(-h*b+h*.41*a)+' l'+(.82*h*b)+' '+(-.82*h*a)+'Z',c)};
const group=(x,y,a=0)=>add('<g transform="translate('+x+' '+y+') rotate('+a+')">'),end=()=>add('</g>');
const grad=(id,colors,side=0)=>'<linearGradient id="'+id+'" x1="0" y1="0" x2="'+side+'" y2="'+(1-side)+'">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
const col=id=>'url(#'+id+')';

return {add,rect,ell,dot,path,ln,lab,mid,math,arrow,group,end,grad,col,ink,muted,blue,orange,green,line,white,teal,svg:()=>f+'</svg>'};
}
function cpGeometry(s,m){
 const {x,y,R,k,by}=cpTable,a=s.angle*Math.PI/180,c=Math.cos(a),sn=Math.sin(a);
 const u=x+R*c,v=y-R*k*sn,tilt=Math.atan2(-k*sn,c),q=Math.hypot(c,k*sn);
 const source=210-164*Math.max(0,Math.min(1,(s.angle-137)/24));
 const recoil=-m.recoilAngle,eu=x+225*Math.cos(recoil),ev=y+225*k*Math.sin(recoil);
 return {x,y,k,R,by,a,c,sn,u,v,tilt,q,source,eu,ev};
}
function comptonDiagram(s,m){
 const {add,rect,ell,dot,path,ln,lab,mid,math,arrow,group,end,grad,col,ink,muted,blue,orange,green,line,white,svg}=cpCanvas(880,420,'斜视实验台。蓝色入射，橙色散射，绿色为反冲电子。散射角 '+s.angle+'°');
 const {x,y,k,R,by,a,c,sn,u,v,tilt,q,source,eu,ev}=cpGeometry(s,m);
 const rad=Math.PI/180,at=s.angle;
add('<defs>'+grad('cp-metal',['#708aa2','#e4edf6','#fbfdff','#c2d3e3','#92abc4','#65839f','#34516c'])+grad('cp-brass',['#a8480a','#f6923a','#ffd598','#ffad52','#e07924','#b8520f','#8c370c'])+grad('cp-base',['#748fa7','#b5cadb','#d4e1ec','#a1b6ca','#668099'],1)+grad('cp-tube',['#294660','#476583','#6d8eaa','#466482','#2b4863','#172c46'])+grad('cp-top',['#eef5fb','#e0edf7','#f9fcff'])+grad('cp-light',['#acbfce','#ecf4fc','#95adbf'],1)+'<radialGradient id="cp-e" cx=".32" cy=".22" r=".82"><stop offset="0" stop-color="#faffff"/><stop offset=".28" stop-color="#7ae1d7"/><stop offset=".74" stop-color="#079382"/><stop offset="1" stop-color="#005948"/></radialGradient></defs>');

const pt=(a,r=R,z=by)=>[x+r*Math.cos(a*rad),z-k*r*Math.sin(a*rad)];
const arc=(from,to,r,z=by)=>{const n=Math.max(1,Math.ceil(Math.abs(to-from)/3));return Array.from({length:n+1},(_,i)=>pt(from+i*(to-from)/n,r,z).join(' ')).join(' L');};
ell(x,by+18,334,142,'#eff4f9');
function disc(cx,cy,r,ry,h,side,face,edge){
 path('M'+(cx-r)+' '+cy+'v'+h+'a'+r+' '+ry+' 0 0 0 '+(2*r)+' 0v-'+h+'Z',side,edge,.9);
 ell(cx,cy,r,ry,face,edge,1.15);
}
disc(x,by,327,146,11,col('cp-base'),col('cp-top'),'#a1b7cb');
ell(x,by,266,118,'#f5f9fe','#cfdeeb',1.3);
for(let i=0;i<360;i+=30)ln(...pt(i,57),...pt(i,260),'#d7e3ef',1.35,'5 7');
ell(x,by,183,183*k,'none','#dce7f2',1.2);
path('M'+arc(180,0,R,by-2),'none','#7491ae',27);
path('M'+arc(180,0,R,by-8),'none','#b9cee1',25);
path('M'+arc(180,0,R,by-8),'none','#f2f7fb',12);
path('M'+arc(180,0,R,by-8),'none','#7995b1',3);
for(let a=0;a<=180;a+=5){
 const start=pt(a,304,by-6),stop=pt(a,a%30?310:320,by-6);
 ln(...start,...stop,a%30?'#63839e':'#2d536f',a%30?1.3:2.5);
}
for(let a of [0,90,180]){let p=pt(a,R,by-8);dot(...p,4,'#375c83',white,1)}

disc(x,by,53,25,7,col('cp-base'),'#d5e3ee','#879fb6');disc(x,by-9,40,19,8,col('cp-base'),'#edf5fc','#93abc1');
rect(x-15,y+4,30,22,1,col('cp-light'));ell(x,y+26,15,7,'#94adbf');ell(x,y+4,15,7,'#e8f5ff','#718ea6',1.3);

function cyl(start,len,r,rx,body,cap,edge='#4a6780'){
 rect(start,-r,len,2*r,0,body);
 ell(start+len,0,rx,r,body,edge,1);
 path('M'+start+' '+(-r)+'h'+len+'a'+rx+' '+r+' 0 0 1 0 '+(2*r)+'h-'+len+'Z',body,edge,1.1);
 ell(start,0,rx,r,cap,edge,1.2);
}
function band(l,d,r,rx,body,st='#536e89'){
 path('M'+l+' '+(-r)+'h'+d+'a'+rx+' '+r+' 0 0 0 0 '+(2*r)+'h-'+d+'a'+rx+' '+r+' 0 0 1 0 '+(-2*r)+'Z',body,st,.72);
}


 const hoist=pt(at,R,by-9);
 disc(hoist[0],hoist[1],31,14,6,col('cp-base'),'#93adbf','#587597');
 rect(u-12,v,24,hoist[1]-v,2,col('cp-light'));
 ln(x,y,x+276,y,'#7996b2',2,'8 6');
 if(at>0){
  path('M'+x+' '+y+'L'+arc(0,at,85,y)+'Z','#ffe8c6','none');
  path('M'+arc(0,at,85,y),'none','#b76524',2);
  if(at>=72)math(x+47*Math.cos(a/2),y-24*Math.sin(a/2)+6,'θ',25,'#924d10');
 }
 // A cutaway source near backscatter leaves the return beam collinear.
 const stand=source-91;
 rect(stand-27,y+7,54,33,4,col('cp-light'));ell(stand,y+40,27,7,'#7790a9');
 group(source,y,180);
 cyl(47,107,32,11,col('cp-tube'),'#8ca7c1');band(115,18,32,11,col('cp-metal'));cyl(44,14,33,10,col('cp-metal'),'#cfdeee');
 cyl(15,34,22,7,col('cp-metal'),'#647e97');cyl(0,23,14,5,col('cp-tube'),'#6988a2');ell(-2,0,3.3,8,'#153962');end();
 ln(source,y,x-14,y,'#b7d6fa',10);arrow(source,y,x-25,y,blue,4.4,18);
 const dl=R*q,cr=Math.max(6,26*Math.sqrt(1-q*q)),sx=Math.cos(tilt),sy=Math.sin(tilt);
 const dist=dl-cr-16,bx=x+dist*sx,by2=y+dist*sy;
 add('<g id="cp-rays">');
 if(at>0){
  ln(x,y,eu,ev,'#b2e9e1',9);arrow(x,y,eu,ev,green,5,18);
  dot(x+.77*(eu-x),y+.77*(ev-y),11,col('cp-e'),white,1.5);
 }
 if(at===180){
  ln(x-9,y,bx,y,orange,4.5,'13 10');
  arrow(bx+60,y,bx,y,orange,4.5,17);
 }else{
  ln(x,y,bx,by2,'#ffddb9',10);arrow(x,y,bx,by2,orange,4.6,17);
 }
 end();
 dot(x,y,11,white,ink,2);dot(x,y,4,ink);
 add('<g id="cp-detector" style="cursor:grab" data-angle="'+at+'">');
 group(u,v,tilt/rad);
 const length=77*q;
 cyl(-7,length+7,29,cr,col('cp-tube'),'#132f46');band(.51*length,Math.max(8,16*q),29,cr,col('cp-brass'),'#a7551a');
 cyl(-12,14,30,cr,col('cp-brass'),'#ffd49a','#ad5616');
 ell(-13,0,.80*cr,23,'#563325','#ffe0b7',2);ell(-14,0,.67*cr,19,'#173147','#415362',1.4);ell(-15,-4,.41*cr,11,'#55809d');
 rect(-40,-40,length+94,80,25,'transparent');end();end();
 // Place the short callouts around the free perimeter, away from the moving arm.
 const high=at>=90,tx=high?21:859;
 const leaderY=Math.max(33,v-92),elbow=u+sx*length*.52;
 const left=high?124:756;
 const baseY=Math.max(19,v+sy*length*.52-24);
 const bend=high?Math.max(134,elbow-38):Math.min(746,elbow+38);
 path('M'+elbow+' '+baseY+'L'+((elbow+bend)/2)+' '+leaderY+'H'+left,'none','#ad6029',1.8);
 lab(tx,leaderY+8,'探测器',24,orange,600,high?'start':'end');
 if(at<61||at>119)mid(x,49,'90°',23,muted,600);
 mid(790,286,'0°',23,muted,600);mid(95,305,'180°',23,muted,600);
 if(at<118)mid(103,166,'X 射线源',23,ink,600);
 else if(at>=139)lab(20,372,'射线源局部剖示',22,muted);
 if(at<118)mid(308,199,'入射光子',24,blue,600);
 else mid(300,258,'入射光子',24,blue,600);
 const side=c>=0?1:-1;
 if(at>=54&&at<=126){
  const tx=x-side*110,ty=155;
  ln(tx+side*57,ty-7,x+.51*(bx-x)-side*8,y+.51*(by2-y)-6,'#c67138',1.55);
  mid(tx,ty,'散射光子',24,orange,600);
 }else{
  const tx=x+side*122;
  mid(tx,77,'散射光子',24,orange,600);
  ln(tx,86,x+.47*(bx-x),y+.47*(by2-y)-10,'#ce814b',1.55);
 }
 if(at>0){
  const titleX=Math.min(655,Math.max(545,eu+25)),titleY=Math.max(320,ev+16);
  ln(eu+4,ev+9,titleX-29,titleY-15,'#177d72',1.7);
  mid(titleX,titleY+9,'反冲电子',24,green,600);
 }else mid(600,324,'无反冲',24,green,600);
 ln(x-11,y+12,x-45,y+74,'#567086',1.8);ln(x-45,y+74,x-79,y+74,'#567086',1.8);
 lab(x-86,y+82,'散射点',23,muted,500,'end');
 add('<g id="cp-motion" visibility="hidden"><circle id="cp-flash" fill="#f3b05e" r="15" cx="'+x+'" cy="'+y+'"/><circle id="cp-photon" r="11" fill="'+blue+'" stroke="white" stroke-width="3"/><circle id="cp-electron" r="12" fill="url(#cp-e)" stroke="white" stroke-width="2"/></g>');
 return svg();
}
function comptonSpectrum(s,m){
 const {add,end,ln,lab,mid,math,path,arrow,ink,muted,blue,orange,teal,svg}=cpCanvas(880,197,'多次散射光谱，横轴固定。'+(s.angle?'橙色峰位在原波长右侧':'两种成分的峰位重合'));
 // Both centres use the same fixed scale (pm internally). Heights are illustrative.
 const p=163+(s.lambda-17)*60,d=m.shift*60,r=p+d,base=149,sigma=18;
 const gauss=(x,centre)=>Math.exp(-.5*((x-centre)/sigma)**2);
 ln(55,28,55,base,muted,1.8);arrow(55,base,848,base,muted,1.8,11);
 lab(15,23,'相对强度',22,muted);lab(863,182,'波长 λ',23,muted,400,'end');

 let max=0;for(let i=0;i<=Math.min(41,d);i+=1)max=Math.max(max,gauss(p+i,p)+.86*gauss(p+i,r));
 const h=91/Math.max(max,1);
 let first='',second='',sum='';
 for(let j=Math.floor(p-77);j<=r+78;j+=1.5){
  const a=gauss(j,p)*h,b=.86*gauss(j,r)*h;
  first+=(first?'L':'M')+j+' '+(base-a).toFixed(2);
  second+=(second?'L':'M')+j+' '+(base-b).toFixed(2);
  sum+=(sum?'L':'M')+j+' '+(base-a-b).toFixed(2);
 }
 add('<g data-peak="'+p.toFixed(4)+'" data-shifted="'+r.toFixed(4)+'">');
 for(const [x,c,curve] of [[p,blue,first],[r,orange,second]]){
  path(curve+'Z',c+'24');ln(x,42,x,base,c,1.8,'5 5');path(curve,'none',c,3);
 }
 if(d<65)path(sum,'none',ink,2.8,'6 5');
 if(!s.angle){
  mid(p,33,'Δλ = 0',25,teal,600);math(p,183,'λ₀ = λ′',26,ink);
 }else{
  const center=(p+r)/2;
  if(d>=68){
   arrow(center-21,27,p,27,teal,2.5,11);arrow(center+21,27,r,27,teal,2.5,11);math(center,35,'Δλ',27,teal);
  }else{
   arrow(p-33,27,p,27,teal,2.3,10);arrow(r+33,27,r,27,teal,2.3,10);math(r+65,35,'Δλ',26,teal);
  }
  if(d<49){math(p-12,182,'λ₀',26,blue,'end');math(r+12,182,'λ′',26,orange,'start');}
  else{math(p,182,'λ₀',26,blue);math(r,182,'λ′',26,orange);}
 }
 end();return svg();
}
function cpPlan(s,m){
 const {dot,lab,mid,math,path,ln,arrow,ink,blue,orange,green,white,svg}=cpCanvas(350,190,'俯视散射角 '+s.angle+'°');
 const a=s.angle*Math.PI/180,t=-m.recoilAngle,x=175,y=100;
 const ray=(ang,l)=>[x+l*Math.cos(ang),y-l*Math.sin(ang)];
 const [u,v]=ray(a,83),[ex,ey]=ray(-t,72);
 ln(x,y,317,y,'#8aa2b8',1.6,'5 4');
 arrow(21,y,x-6,y,blue,3.6,12);
 if(s.angle>0){
  arrow(x,y,ex,ey,green,3.8,12);
  const [a1,a2]=ray(a,35);
  path('M'+(x+35)+' '+y+' A35 35 0 0 0 '+a1+' '+a2,'none','#b96720',2);
  if(s.angle>=55)math(...ray(a*.5,51),'θ',20,'#a45518');
  math(ex+13,ey+8,'e⁻',21,green);
 }
 arrow(x,y,u,v,orange,3.7,13);dot(x,y,4.6,ink,white,1.2);
 math(43,y-11,'λ₀',21,blue);math(u+(s.angle>90?-16:16),Math.max(22,v-9),'λ′',22,orange);
 return svg();
}
function cpTriangle(s,m){
 const {ln,dot,lab,mid,math,arrow,ink,blue,orange,green,white,svg}=cpCanvas(570,223,'蓝色入射动量等于橙色散射动量与绿色反冲动量之和');
 const a=s.angle*Math.PI/180,r=m.outgoing/m.incoming,c=r*Math.cos(a),h=r*Math.sin(a);
 const L=Math.min(420/(1-Math.min(c,0)),134/Math.max(.01,h)),x=(570-L*(1+Math.min(c,0)))/2;
 const y=111+63*Math.min(1,2*h),u=x+L*c,v=y-L*h;
 // At either collinear limit separate the vector rows for legibility.
 if(h<.125){
  arrow(x,163,x+L,163,blue,4.7);math(x+L/2,195,'p₀',24,blue);
  arrow(x,48,u,48-L*h,orange,4.4);math((x+u)/2,39,'p′',23,orange);
  if(s.angle){
   arrow(u,103-L*h,x+L,103,green,4.2);
   math((u+x+L)/2,134,'pₑ',23,green);
  }else mid(300,110,'反冲动量为零',21,green);
  ln(x,55,x,155,'#91aac2',1.4,'4 5');ln(x+L,110,x+L,155,'#91aac2',1.4,'4 5');ln(u,51-L*h,u,99-L*h,'#91aac2',1.4,'4 5');
 }else{
  arrow(x,y,x+L,y,blue,4.5);arrow(x,y,u,v,orange,4.6);arrow(u,v,x+L,y,green,4.7);
  dot(x,y,4,ink);dot(u,v,3,orange);math(x+L/2,y+30,'p₀',25,blue);
  mid(u,v-13,'p′',23,orange,600);math((u+x+L)/2+25,(v+y)/2-9,'pₑ',24,green);
 }
 return svg();
}
function mountCompton(ctx){
 const s={angle:60,lambda:19},stage=$('#stage'),panel=$('#controls'),workspace=$('.workspace');
 let raf=0,drag=null;
 workspace.classList.add('cp-lab');
 ctx.figureSelector='#cp-plan svg';
 setMeta('散射实验台','拖动橙色探测器，观察下方光谱。','','');
 $('#results').hidden=true;$('#legend').hidden=true;$('#stage-caption').hidden=true;
 $('#lesson-banner').innerHTML='<div class="banner-formulas"><span>Δλ = λ′ − λ₀ = '+ 
 '<span class="cp-expression">[h/(mₑc)] (1 − cos θ)</span></span></div><p>光子与初始静止的自由电子碰撞，波长增量由散射角 θ 决定。</p>';
 stage.innerHTML='<div id="cp-bench"></div><div class="cp-plot-head"><h3>散射光谱</h3><span class="cp-labels"><b>原波长峰</b><b>长波峰</b></span></div><div id="cp-plot"></div>';
 panel.innerHTML='<h2>转动探测器</h2><div class="cp-plane"><span>俯视图</span><div id="cp-plan"></div></div>'+
  range('cp-angle','散射角 θ',s.angle,0,180,1)+
  '<div class="cp-row">'+[0,90,180].map(a=>lessonButton('cp-'+a,a+'°')).join('')+'</div>'+
  range('cp-lambda','入射波长 λ₀',s.lambda,17,21,.02)+
  '<div class="cp-row">'+lessonButton('cp-play','▶ 演示碰撞',true)+lessonButton('cp-example','复位')+'</div><p id="cp-reading" aria-live="polite"></p>';
 const lower=document.createElement('section');lower.className='study-panel cp-below';
 lower.innerHTML='<p class="cp-note">装置图示意一次散射的方向，光谱来自多次散射。峰高和峰宽仅作示意，谱峰接近时用深色虚线标出合成谱。</p>'+
 '<div class="cp-summary"><h3>观察结论</h3>'+lessonButton('x-reveal','点击得到结论')+'<p id="x-conclusion" aria-live="polite" hidden></p></div>'+
 '<button class="button" id="x-derive" aria-expanded="false" aria-controls="x-derivation">展开推导</button>'+
 '<div id="x-derivation" class="cp-math" hidden><div><h3>光子能量与动量</h3><p>E₀ = hc/λ₀，E′ = hc/λ′。光子动量大小为 p = E/c。</p><h3>能量守恒</h3><p>E₀ + mₑc² = E′ + Eₑ，电子动能 K = E₀ − E′。</p>'+
 '<h3>动量守恒</h3><p><span class="vec">p</span>₀ = <span class="vec">p</span>′ + <span class="vec">p</span>ₑ</p><p>pₑ²c² = E₀² + E′² − 2E₀E′ cos θ。</p></div>'+
 '<div class="cp-vector"><h3>动量矢量相加</h3><div id="cp-triangle"></div><p id="cp-arrow-note"></p></div>'+
 '<div class="cp-solve"><h3>消去反冲电子的能量和动量</h3><p>将 Eₑ = mₑc² + K 代入 Eₑ² = mₑ²c⁴ + pₑ²c²，整理得到 mₑc²(E₀ − E′) = E₀E′(1 − cos θ)。</p><p>两边除以 E₀E′，代入光子能量与波长的关系，得到 <strong>Δλ = λ′ − λ₀ = [h/(mₑc)] (1 − cos θ)</strong>。</p></div></div>';
 $('.below-workspace').prepend(lower);
 const bench=$('#cp-bench'),plot=$('#cp-plot'),plan=$('#cp-plan'),play=$('#cp-play'),reading=$('#cp-reading');
 const reveal=$('#x-reveal'),conclusion=$('#x-conclusion'),derive=$('#x-derive'),derivation=$('#x-derivation');
 function triangle(){
  if(derivation.hidden)return;
  const model=P.compton(s.lambda,s.angle);
  $('#cp-triangle').innerHTML=cpTriangle(s,model);
  $('#cp-arrow-note').textContent='蓝色为入射动量，橙色为散射动量，绿色为反冲动量。'+(model.outgoing/model.incoming*Math.sin(s.angle*Math.PI/180)<.125?'矢量上下错开显示，方向与长度不变。':'橙色与绿色矢量首尾相接，合矢量为蓝色矢量。');
 }
 function observe(){
  conclusion.hidden=false;reveal.hidden=true;
  conclusion.textContent='散射角从 0° 增至 180°，波长增量从零增至 2h/(mₑc)。保持 θ 不变时，两峰随入射波长一起移动，间距不变。原波长附近的成分主要来自原子整体的相干散射，长波成分来自光子与近自由电子的碰撞。';
 }
 reveal.onclick=observe;
 derive.onclick=function(){derivation.hidden=!derivation.hidden;this.textContent=derivation.hidden?'展开推导':'收起推导';this.setAttribute('aria-expanded',String(!derivation.hidden));triangle();};
 const hint=()=>s.angle===0?'两种成分的峰位重合，电子不反冲。':s.angle===180?'光子沿原路返回，波长增量最大。':s.angle<29?'两峰接近，试着增大散射角。':'固定散射角，改变入射波长。两峰间距会变吗？';
 function stop(){
  if(raf)cancelAnimationFrame(raf);
  raf=0;play.textContent='▶ 演示碰撞';reading.textContent=hint();
  const pulse=$('#cp-motion');
  if(pulse)pulse.setAttribute('visibility','hidden');
  const rays=$('#cp-rays');if(rays)rays.setAttribute('opacity','1');
 }
 function draw(){
  if(raf)stop();
  const m=P.compton(s.lambda,s.angle);
  $('#visual-title').textContent='散射实验台 · '+s.angle+'°';
  bench.innerHTML=comptonDiagram(s,m);plot.innerHTML=comptonSpectrum(s,m);plan.innerHTML=cpPlan(s,m);
  $('#cp-angle').value=s.angle;describeSetting('cp-angle',s.angle+'°');
  $('#cp-lambda').value=s.lambda;describeSetting('cp-lambda',settingText('cp-lambda',s.lambda,17,21));
  for(const v of [0,90,180])$('#cp-'+v).setAttribute('aria-pressed',String(s.angle===v));
  reading.textContent=hint();triangle();
 }
 $('#cp-angle').oninput=function(){s.angle=+this.value;draw();};
 $('#cp-lambda').oninput=function(){s.lambda=+this.value;draw();};
 for(const v of [0,90,180])$('#cp-'+v).onclick=()=>{s.angle=v;draw();};
 $('#cp-example').onclick=()=>{s.angle=60;s.lambda=19;conclusion.hidden=true;reveal.hidden=false;if(!derivation.hidden)derive.click();draw();};
 play.onclick=()=>{
  if(raf){stop();return;}
  const m=P.compton(s.lambda,s.angle),{x,y,u,v,q,source,eu,ev}=cpGeometry(s,m);
  const pulse=$('#cp-motion'),flash=$('#cp-flash'),e=$('#cp-electron'),p=$('#cp-photon'),rays=$('#cp-rays');
  let start=null,phase=-1;
  play.textContent='■ 停止演示';
  const pos=(el,cx,cy)=>{el.setAttribute('cx',cx);el.setAttribute('cy',cy);};
  const inbound=x-source,reach=292-(Math.max(6,26*Math.sqrt(1-q*q))+13)/q;
  const speed=m.momentum/(m.kinetic+511);
  function frame(t){
   if(start===null)start=t;
   const travel=(t-start)*.20-inbound,out=Math.max(0,travel),frac=Math.min(1,out/reach);
   const next=travel<0?0:out<reach?1:2;
   if(next!==phase){
    phase=next;reading.textContent=phase===0?'入射光子接近静止电子。':!s.angle?'光子方向不变，电子保持静止。':phase===1?'光子改变方向，电子反冲。':'散射光子到达探测器。';
    p.setAttribute('fill',phase===0?'#226abf':'#e97a19');rays.setAttribute('opacity',phase===0?'.10':'.32');
   }
   if(travel<0)pos(p,x+travel,y);else pos(p,x+(u-x)*frac*reach/292,y+(v-y)*frac*reach/292);
   const fracE=Math.min(1,speed*out/225);
   pos(e,x+fracE*(eu-x),y+fracE*(ev-y));
   flash.setAttribute('r',14+Math.min(30,out*.6));flash.setAttribute('opacity',travel<0?0:Math.max(0,1-out/55)*.7);pulse.setAttribute('visibility','visible');
   if(out>=reach+93)stop();else raf=requestAnimationFrame(frame);
  }
  raf=requestAnimationFrame(frame);
 };
 // Invert the projection, retaining the grab offset anywhere on the barrel.
 function point(e){
  const root=bench.querySelector('svg'),p=root.createSVGPoint();p.x=e.clientX;p.y=e.clientY;
  return p.matrixTransform(root.getScreenCTM().inverse());
 }
 function angle(p,dy){return Math.round(Math.atan2(Math.max(0,(cpTable.y-p.y+dy)/cpTable.k),p.x-cpTable.x)*180/Math.PI);}
 function down(e){
  if(drag||e.button!==0)return;
  const p=point(e),{u,v,by,x,y,k,R}=cpGeometry(s,P.compton(s.lambda,s.angle));
  if(e.target.closest('#cp-detector')||Math.hypot(p.x-u,p.y-v)<45){
   drag={id:e.pointerId,dx:p.x-u,dy:p.y-v};
  }else{
   const a=angle(p,by-8-y)*Math.PI/180;
   const rail=Math.hypot(p.x-x-R*Math.cos(a),p.y-by+8+k*R*Math.sin(a))<44;
   if(!rail)return;
   drag={id:e.pointerId,dx:0,dy:by-8-y};s.angle=angle(p,drag.dy);draw();
  }
  bench.setPointerCapture(e.pointerId);e.preventDefault();bench.classList.add('cp-grab');
 }
 function move(e){
  if(!drag||drag.id!==e.pointerId)return;
  const p=point(e);p.x-=drag.dx;
  const v=angle(p,drag.dy);if(v!==s.angle){s.angle=v;draw();}
  e.preventDefault();
 }
 function up(e){if(drag&&drag.id===e.pointerId){if(e.type==='pointerup')move(e);drag=null;bench.classList.remove('cp-grab');}}
 bench.addEventListener('pointerdown',down);bench.addEventListener('pointermove',move);
 for(const event of ['pointerup','pointercancel','lostpointercapture'])bench.addEventListener(event,up);
 cleanup=()=>{if(raf)cancelAnimationFrame(raf);drag=null;};
 draw();
}

// For the shell in an applied field, sample the external field on the field axis.
// Radial sign refers to the sphere's centre at every probe.
const conductorCases=[
 {id:'solid',label:'带电实心球',title:'带电实心导体',note:'导体带正电 +Q，无外加电场。',solid:true,
  conclusion:'静电平衡时，实心导体的净电荷分布在外表面。金属内的场强为零，电势却可以不为零。'},
 {id:'empty',label:'空腔无电荷',title:'带电球壳 · 空腔内无电荷',note:'球壳带正电 +Q，封闭空腔内无电荷，无外加电场。',
  conclusion:'空腔内没有电荷，腔壁又是等势面，因此整个空腔等势，腔内没有电场。球壳的净电荷都在外表面。'},
 {id:'inside',label:'空腔有电荷',title:'带电球壳 · 球心有正电荷',note:'孤立球壳本身带电 +Q，球心另放 +q，无外加电场。',core:true,
  conclusion:'内表面感应出 −q，金属内部的合场为零。孤立球壳自身的电荷仍为 +Q，所以外表面共有 Q + q，空腔内和壳外都有电场。'},
 {id:'ground',label:'球壳接地',title:'空腔导体接地',note:'保留球心的 +q，将球壳接地。外部没有其他场源。',core:true,grounded:true,
  conclusion:'接地允许球壳与大地交换电荷。内表面仍有 −q，外表面的电荷为零。在没有其他外部场源时，腔内电荷在壳外不产生电场，腔内仍有电场。'},
 {id:'external',label:'空腔置于外场',title:'外电场中的空腔导体',note:'中性球壳未接地，封闭空腔内无电荷。外加匀强电场沿水平方向。',external:true,
  conclusion:'反转外加电场，外表面的正、负感应电荷随之对调。金属与空腔内的合场始终为零。封闭导体能屏蔽外部静电场，即使没有接地。'}
];
const conductorPoints=[
 {tag:'P₁',short:'空腔内',where:'空腔内',r:.252},
 {tag:'P₂',short:'金属内',where:'导体材料内部',r:-.595},
 {tag:'P₃',short:'球外',where:'球外',r:1.15}
];
function conductorReading(c,i,direction){
 const x=conductorPoints[i].r;
 if(c.solid&&!i)return null;
 if(c.external)return Math.sign(x*P.conductingSphere(direction,.75,x,0).ex)||0;
 if(c.solid)return Math.abs(x)<.75?0:1;
 const m=P.conductingShell({q:c.core?1:0,Q:1,grounded:!!c.grounded},Math.abs(x));
 return Math.sign(m.field)||0;
}
function conductorReason(c,i,dir){
 if(i===0)return c.core?'球心的正电荷在腔内产生径向向外的电场。':'腔壁等势，封闭空腔内又没有电荷，因此腔内的合场为零。';
 if(i===1)return 'P₂ 在金属中。若这里仍有电场，自由电荷就会定向运动，导体还没有达到静电平衡。';
 if(c.grounded)return '球壳接地，外部没有其他场源。内壁电荷 −q 与球心的 +q 相抵，外表面不带电，壳外合场为零。';
 if(c.external)return 'P₃ 在外加电场的轴线上，此处合场与外加电场同向，'+(dir>0?'背离球心。':'指向球心。');
 return (c.core?'外表面的总电荷为 Q + q。':'外表面的总电荷为 +Q。')+'球外电场沿径向向外。';
}
function conductorBadge(c){
 let g='<circle cx="21" cy="21" r="15" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="2"/>';
 if(!c.solid)g+='<circle cx="21" cy="21" r="9.5" fill="none" stroke="currentColor" stroke-width="1.7"/>';
 if(c.core||c.solid)g+='<path d="M17 21h8M21 17v8"/>';
 if(c.grounded)g+='<path d="M31 32l4 4v2m-5 0h10m-8 3h6m-4 3h2"/>';
 if(c.external)g+='<path d="M1 5h11L9 2M32 37h11l-3-3M1 13h5m30 15h7"/>';
 return '<svg aria-hidden="true" viewBox="0 0 45 46" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">'+g+'</svg>';
}
function conductorPrinciples(){
 const three=[
  ['<rect x="4" y="6" width="40" height="36" rx="9" fill="#c7e2f9"/><path d="M14 17h8m-8 0v14h8m-8-7h6m6-2h5m-5 4h5"/><ellipse cx="36" cy="24" rx="3" ry="6"/>','静电平衡时，导体材料内部的电场强度处处为零。'],
  ['<path d="M4 38Q24 24 44 38v6H4Z" fill="#c7e2f9"/><path d="M24 31V5m-6 7 6-7 6 7M24 24h7v7"/>','导体表面紧外侧的电场若不为零，方向必与表面垂直。'],
  ['<ellipse cx="24" cy="24" rx="21" ry="16" fill="#c7e2f9"/><path d="M16 16l8 16 8-16"/><circle cx="3" cy="24" r="2"/><circle cx="45" cy="24" r="2"/>','导体是等势体，导体表面是等势面。']
 ];
 return three.map(([icon,t])=>'<div><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icon+'</svg><p>'+t+'</p></div>').join('');
}
// For a neutral shell in a uniform field, the axisymmetric stream
// function is proportional to y²(1 + 2R³/r³) in a meridional plane.
function shieldStreamlines(cx,cy,R,dir){
 let lines='';
 const trace=(pts,indices)=>{
  lines+=path(pts,'#568fc3',2.6);
  for(const k of indices){
   if(k<1||k>=pts.length-1)continue;
   const [x,y]=pts[k],[a,b]=pts[k-1],[u,v]=pts[k+1];
   if(x>12&&x<868&&y>9&&y<2*cy-9)lines+=diagramTip(x,y,dir*(u-a),dir*(v-b),'#316da4',15);
  }
 };
 for(const side of [-1,1])for(const sign of [-1,1]){
  for(const degrees of [12,25,39,55,70]){
   const impact=Math.sqrt(3)*R*Math.sin(degrees*Math.PI/180);
   const pts=Array.from({length:131},(_,j)=>{
    const r=R+3.6*j,y=impact/Math.sqrt(1+2*(R/r)**3);
    return [cx+side*Math.sqrt(Math.max(0,r*r-y*y)),cy+sign*y];
   });
   if(side<0)pts.reverse();
   trace(pts,(side<0?[111,69]:[19,61]));
  }
 }
 for(const sign of [-1,1])for(const clearance of [21,55]){
  const r0=R+clearance,impact=r0*Math.sqrt(1+2*(R/r0)**3);
  const half=Array.from({length:70},(_,j)=>{
   const r=r0+j*j*.09,y=impact/Math.sqrt(1+2*(R/r)**3);
   return [Math.sqrt(Math.max(0,r*r-y*y)),cy+sign*y];
  });
  const pts=half.slice(1).reverse().map(([x,y])=>[cx-x,y]).concat(half.map(([x,y])=>[cx+x,y]));
  trace(pts,[69]);
 }
 for(const side of [-1,1]){
  lines+=line(cx+side*R,cy,cx+side*465,cy,'#568fc3',2.6);
  for(const t of [263,387])lines+=diagramTip(cx+side*t,cy,dir,0,'#316da4',15);
 }
 return lines;
}
function conductorFigure(s,c){
 const cx=426,cy=263,scale=232,R=.75*scale,A=.45*scale;
 const ray=(r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];
 const gfield='#4a86b9',pale='#e0edf8',gold='#c36020';
 let art='<defs>'+
  '<radialGradient id="cs-silver" cx=".27" cy=".16" r=".86"><stop stop-color="#f9fcff"/><stop offset=".32" stop-color="#d6e2ee"/><stop offset=".73" stop-color="#a8bdcf"/><stop offset="1" stop-color="#617f99"/></radialGradient>'+
  '<linearGradient id="cs-rim" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#ffffff"/><stop offset=".22" stop-color="#9db6ca"/><stop offset=".48" stop-color="#f6fbff"/><stop offset=".78" stop-color="#708fa9"/><stop offset="1" stop-color="#415e7d"/></linearGradient>'+
  '<radialGradient id="cs-cavity" cx=".65" cy=".73" r=".8"><stop stop-color="#fff"/><stop offset=".7" stop-color="#eaf6ff"/><stop offset=".94" stop-color="#bad2e8"/><stop offset="1" stop-color="#7998b4"/></radialGradient>'+
  '<radialGradient id="cs-q" cx=".28" cy=".2" r=".8"><stop stop-color="#ffdb99"/><stop offset=".6" stop-color="#ed873c"/><stop offset="1" stop-color="#b34914"/></radialGradient>'+
  '<pattern id="cs-metal" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(42)"><path d="M0 0V11" stroke="white" stroke-width="2" opacity=".35"/></pattern></defs>';
 if(s.lines&&c.external)art+=shieldStreamlines(cx,cy,R,s.dir);
 if(s.lines&&!c.external&&!c.grounded){
  for(let j=0;j<24;j++){
   const a=j*Math.PI/12,dx=Math.cos(a),dy=Math.sin(a);
   const length=Math.min((dx>0?864-cx:cx-16)/Math.max(.001,Math.abs(dx)),(cy-14)/Math.max(.001,Math.abs(dy)));
   art+=line(...ray(R,a),...ray(length,a),gfield,2.4)+diagramTip(...ray(Math.min(263,length-20),a),dx,dy,gfield,15);
  }
 }
 if(c.grounded){
  const [x,y]=ray(R,.72);
  art+=line(x,y,718,y,INK,4)+line(718,y,718,435,INK,4)+line(683,435,753,435,INK,4)+line(694,447,742,447,INK,4)+line(706,459,730,459,INK,4)+label(718,498,'接地',26,INK);
 }
 art+=circle(cx,cy,R,'url(#cs-rim)','#577994',2.8)+circle(cx,cy,R-10,'url(#cs-silver)','#f4fbff',1.7)+circle(cx,cy,R-12,'url(#cs-metal)','none');
 art+='<path d="M'+(cx-R+11)+' '+(cy-23)+' A164 164 0 0 1 '+(cx+81)+' '+(cy-143)+'" stroke="#fff" opacity=".87" fill="none" stroke-width="5" stroke-linecap="round"/>';
 if(!c.solid){
  art+=circle(cx,cy,A+8,'url(#cs-rim)','#e2f0fa',2)+circle(cx,cy,A,'url(#cs-cavity)','#476a87',2.4);
  art+='<path d="M'+(cx-A+14)+' '+(cy+48)+'A103 103 0 0 0 '+(cx+91)+' '+(cy+44)+'" fill="none" stroke="white" stroke-width="4" opacity=".85"/>';
 }
 if(c.core){
  if(s.lines)for(let j=0;j<12;j++){
   const a=j*Math.PI/6;
   art+=line(...ray(23,a),...ray(A,a),gfield,2.2)+diagramTip(...ray(51,a),Math.cos(a),Math.sin(a),gfield,13);
  }
  art+=circle(cx,cy,24,'url(#cs-q)',gold,1.8)+label(cx,cy+8,'+q',23,'white');
 }
 function surfaceSign(r,a,positive){
  const [x,y]=ray(r,a),color=positive?gold:'#1263ab';
  return circle(x,y,11,positive?'#fff4df':'#e4f4ff',color,1.5)+line(x-6,y,x+6,y,color,2.8)+(positive?line(x,y-6,x,y+6,color,2.8):'');
 }
 if(s.charges){
  if(c.core)for(let j=0;j<12;j++)art+=surfaceSign(A,(j+.5)*Math.PI/6,false);
  if(c.external){
   // Equal jumps in sin(theta) give a projected density proportional to |cos(theta)|.
   for(const sign of [-1,1])for(const half of [-1,1])for(const h of [.16,.34,.52,.70,.88]){
    art+=surfaceSign(R,(sign<0?Math.PI:0)+half*Math.asin(h),sign*s.dir>0);
   }
  }else if(!c.grounded)for(let j=0;j<18;j++)art+=surfaceSign(R,(j+.5)*Math.PI/9,true);
 }
 if(c.external&&!s.lines)art+=diagramText(94,69,'外加场',25,BLUE)+vectorArrow(s.dir>0?43:145,98,102*s.dir,0,BLUE,4);
 if(!c.external){
  const tag=c.solid?'实心金属':c.grounded?'金属球壳':'带电 +Q';
  art+=diagramText(cx,cy+145,tag,23,'#274864');
 }
 conductorPoints.forEach((p,i)=>{
  if(c.solid&&i===0)return;
  const x=cx+p.r*scale,y=cy,active=i===s.point,done=s.record[i]!==undefined;
  const answer=Math.sign(p.r)*conductorReading(c,i,s.dir);
  if(done&&answer)art+=vectorArrow(x+answer*14,y,(i===0?26:68)*answer,0,GREEN,5);
  const textColor=active?GREEN:done?'#167967':'#3f5971';
  art+='<g data-c-probe="'+i+'" role="button" aria-label="选中图中 '+p.tag+'，'+p.short+'" aria-pressed="'+active+'" tabindex="0" class="cs-probe">';
  if(active)art+=circle(x,y,21,'#9be3d3cc','white',2.5);
  art+=circle(x,y,active?12:9,active||done?GREEN:'#fbfdff',active?'white':textColor,3)+
    diagramText(x,y-28,p.tag,28,textColor);
  if(done&&!answer)art+=diagramText(x+(i===0?-29:i===1?7:0),y+47,'E = 0',23,GREEN);
  art+='<rect x="'+(x-29)+'" y="'+(y-54)+'" width="62" height="82" rx="22" fill="transparent"/></g>';
 });
 const main=extraFigure(art,2*cy,c.title+'的过球心剖面。观测点均在水平直线上。');
 return window.matchMedia?.('(max-width: 650px)').matches?main.replace('0 0 880 526','45 0 748 526'):main;
}
function mountConductor(ctx){
 const s={mode:0,point:1,dir:1,choice:null,record:{},lines:false,charges:false};
 const ws=$('.workspace'),banner=$('#lesson-banner'),stage=$('#stage');
 ws.classList.add('cs-workspace');banner.classList.add('cs-laws');banner.innerHTML=conductorPrinciples();
 const strip=document.createElement('section');
 strip.className='cs-cases';
 strip.setAttribute('aria-label','选择导体情况');
 strip.innerHTML=conductorCases.map((c,i)=>'<button type="button" data-c-case="'+i+'" aria-pressed="false">'+conductorBadge(c)+'<span>'+c.label+'</span></button>').join('');
 banner.insertAdjacentElement('afterend',strip);
 $('#results').hidden=true;
 $('#legend').innerHTML='<div class="cs-tools"><button type="button" class="button" id="cs-charges" aria-pressed="false">显示电荷分布</button><button type="button" class="button" id="cs-lines" aria-pressed="false">显示电场线</button><button type="button" class="button" id="cs-reverse" hidden>反转外电场</button></div>';
 const controls=$('#controls');
 controls.innerHTML='<div class="cs-heading"><h2>判断各处的场强</h2><button id="cs-reset" type="button">重置</button></div>'+
  '<div class="cs-points">'+conductorPoints.map((p,i)=>'<button type="button" data-c-point="'+i+'"><b>'+p.tag+'</b> '+p.short+'<span aria-hidden="true"></span></button>').join('')+'</div>'+
  '<p class="cs-question" id="cs-question"></p><div class="cs-answers" role="group" aria-labelledby="cs-question">'+
  [[1,'向外'],[-1,'向内'],[0,'零']].map(([d,t])=>'<button type="button" data-c-pick="'+d+'" aria-pressed="false">'+t+'</button>').join('')+'</div>'+
  '<div class="cs-actions"><button type="button" class="button primary" id="cs-verify">验证判断</button><button type="button" class="button" id="cs-next">下一位置</button></div>'+
  '<div class="cs-feedback" role="status"><b id="cs-answer"></b><p id="cs-why"></p></div>';
 const below=document.createElement('section');
 below.className='cs-lower';
 below.innerHTML='<div class="study-panel cs-review"><button type="button" id="cs-explain" aria-expanded="false" aria-controls="cs-analysis"><strong id="cs-analysis-title"></strong><span id="cs-explain-text">查看分析　⌄</span></button><div id="cs-analysis" hidden></div></div>'+
  '<div class="study-panel cs-conclusion"><div class="cs-heading"><h2>观察结论</h2><button class="button" type="button" id="x-reveal" aria-expanded="false" aria-controls="x-conclusion">点击得到结论</button></div><p id="x-conclusion" hidden></p></div>';
 $('.below-workspace').prepend(below);
 const currentCase=()=>conductorCases[s.mode];
 function renderAnalysis(){
  const c=currentCase();
  let charges,field;
  if(c.solid){
   charges='导体带有的正电荷 +Q 全部均匀分布在球面上。';
   field='金属内的电场为零。球外的电场沿径向向外，等效于球心有一个点电荷 +Q。';
  }else if(c.external){
   charges='球壳保持电中性。靠近 P₃ 的外表面带'+(s.dir>0?'正':'负')+'电，另一侧带'+(s.dir>0?'负':'正')+'电，内表面不带电。';
   field='感应电荷的电场抵消了金属和空腔内的外加电场。球外的场线发生弯曲，轴线上 P₃ 处的合场'+(s.dir>0?'向外。':'向内。');
  }else if(c.grounded){
   charges='接地后，球壳可以与大地交换电荷。内表面仍带 −q，外表面不带电。';
   field='球心的 +q 使腔内电场向外。金属内的电场为零。没有其他外部场源时，球外的电场也为零。';
  }else if(c.core){
   charges='球心的 +q 使内表面感应出 −q。球壳自身的净电荷仍为 +Q，因此外表面带 Q + q。';
   field='腔内电场由球心向外。金属内的电场为零。外表面带正电，球外电场也向外。';
  }else{
   charges='空腔内没有电荷，内表面不带电。球壳的正电荷 +Q 全部分布在外表面。';
   field='腔壁等势，空腔内也处处等势。空腔和金属内的电场均为零，球外电场向外。';
  }
  $('#cs-analysis').innerHTML='<div><b>电荷分布</b><p>'+charges+'</p></div><div><b>电场</b><p>'+field+'</p></div>';
 }
 function figure(){
  const c=currentCase();
  $('#visual-title').textContent=c.title;
  $('#visual-subtitle').textContent=c.external?'外加电场 '+(s.dir>0?'→':'←'):'过球心剖面';
  $('#stage-caption').textContent=c.note;
  stage.innerHTML=conductorFigure(s,c);
  for(const b of $$('[data-c-probe]')){
   const i=+b.dataset.cProbe;
   b.onclick=()=>point(i);
   b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();point(i);$('[data-c-probe="'+i+'"]').focus();}};
  }
  for(const [id,flag,label] of [['cs-lines',s.lines,'电场线'],['cs-charges',s.charges,'电荷分布']]){
   const b=$('#'+id);b.setAttribute('aria-pressed',String(flag));b.textContent=(flag?'隐藏':'显示')+label;
  }
  $('#cs-reverse').hidden=!c.external;
 }
 function panel(){
  const c=currentCase(),i=s.point,probe=conductorPoints[i],right=conductorReading(c,i,s.dir),checked=s.record[i]!==undefined;
  for(const b of $$('[data-c-point]')){
   const n=+b.dataset.cPoint;
   b.disabled=!!(c.solid&&!n);b.setAttribute('aria-pressed',String(n===i));
   b.querySelector('span').textContent=s.record[n]===undefined?'':s.record[n]===conductorReading(c,n,s.dir)?'✓':'·';
  }
  $('#cs-question').textContent=probe.tag+' 在'+probe.where+'，此处的合电场如何？';
  for(const b of $$('[data-c-pick]')){
   const pick=+b.dataset.cPick;
   b.setAttribute('aria-pressed',String(s.choice===pick));
   b.classList.toggle('cs-correct',checked&&pick===right);
   b.classList.toggle('cs-retry',checked&&pick!==right&&pick===s.choice);
  }
  $('#cs-verify').disabled=s.choice===null||checked;
  $('#cs-verify').textContent=checked?'已验证':'验证判断';
  $('#cs-next').textContent=i===conductorPoints.length-1?'回到首点':'下一位置';
  $('#cs-answer').textContent=checked?(s.choice===right?'判断正确':'再看一看')+'　'+probe.tag+' 处场强'+(right?right>0?'向外':'向内':'为零'):'';
  $('#cs-why').textContent=checked?conductorReason(c,i,s.dir):s.choice===null?'以球心为参照。远离球心为向外，指向球心为向内。':'点击“验证判断”，在图中查看该点的场强。';
  $('.cs-feedback').classList.toggle('cs-revealed',checked);
 }
 function point(i){
  if(currentCase().solid&&i===0)return;
  s.point=i;s.choice=s.record[i]??null;panel();figure();
 }
 function closeAnalysis(){
  $('#cs-analysis-title').textContent=currentCase().title;
  $('#cs-analysis').innerHTML='';
  $('#cs-analysis').hidden=true;$('#cs-explain').setAttribute('aria-expanded','false');$('#cs-explain-text').textContent='查看分析　⌄';
  $('#x-conclusion').hidden=true;$('#x-conclusion').textContent='';$('#x-reveal').textContent='点击得到结论';$('#x-reveal').setAttribute('aria-expanded','false');
 }
 function reset(index,keepLayers=false){
  const lines=keepLayers&&s.lines,charges=keepLayers&&s.charges;
  Object.assign(s,{mode:index,dir:1,lines,charges,choice:null,record:{}});
  for(const b of $$('[data-c-case]'))b.setAttribute('aria-pressed',String(+b.dataset.cCase===index));
  closeAnalysis();setQuizExpanded(false);point(currentCase().solid?1:0);
 }
 for(const b of $$('[data-c-case]'))b.onclick=()=>{const index=+b.dataset.cCase;if(index!==s.mode)reset(index,true);};
 for(const b of $$('[data-c-point]'))b.onclick=()=>point(+b.dataset.cPoint);
 for(const b of $$('[data-c-pick]'))b.onclick=()=>{
  if(s.choice===+b.dataset.cPick)return;
  s.choice=+b.dataset.cPick;delete s.record[s.point];panel();figure();
 };
 $('#cs-verify').onclick=()=>{if(s.choice===null)return;s.record[s.point]=s.choice;panel();figure();};
 $('#cs-next').onclick=()=>point(s.point===conductorPoints.length-1?(currentCase().solid?1:0):s.point+1);
 $('#cs-reset').onclick=()=>reset(s.mode);
 $('#cs-lines').onclick=()=>{s.lines=!s.lines;figure();};
 $('#cs-charges').onclick=()=>{s.charges=!s.charges;figure();};
 $('#cs-reverse').onclick=()=>{
  if(!currentCase().external)return;
  s.dir=-s.dir;
  delete s.record[2];
  if(s.point===2)s.choice=null;
  if(!$('#cs-analysis').hidden)renderAnalysis();
  panel();figure();
 };
 $('#cs-explain').onclick=function(){
  const box=$('#cs-analysis');box.hidden=!box.hidden;
  if(!box.hidden)renderAnalysis();this.setAttribute('aria-expanded',String(!box.hidden));$('#cs-explain-text').textContent=box.hidden?'查看分析　⌄':'收起分析　⌃';
 };
 $('#x-reveal').onclick=function(){
  const box=$('#x-conclusion');box.hidden=!box.hidden;box.textContent=box.hidden?'':currentCase().conclusion;
  this.textContent=box.hidden?'点击得到结论':'收起结论';this.setAttribute('aria-expanded',String(!box.hidden));
 };
 const screen=window.matchMedia?.('(max-width: 650px)');
 screen?.addEventListener?.('change',figure);
 cleanup=()=>screen?.removeEventListener?.('change',figure);
 reset(0);
}
function mountInduction(ctx){electromagneticLab(ctx,'induction');}
function mountEmf(ctx){electromagneticLab(ctx,'emf');}
function mountInductance(ctx){electromagneticLab(ctx,'inductance');}
function electromagneticLab(ctx,group){
 const pi=Math.PI,abs=Math.abs,sg=Math.sign,lim=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,f)=>a+(b-a)*f;
 const blue='#1568ad',ink='#173d60',sea='#008473',rust='#c55320',red='#c43f33',muted='#506c86',violet='#724da0',pale='#b5cfe2';
 const stage=$('#stage'),panel=$('#controls'),el=k=>$('#em-'+k),txt=(k,t)=>el(k).textContent=t;
 const btn=(k,t,cls='')=>'<button type="button" class="button '+cls+'" id="em-'+k+'">'+t+'</button>';
 const row=(...a)=>'<div class="em-row">'+a.join('')+'</div>';
 const choose=(title,...a)=>'<div class="em-choice"><b>'+title+'</b>'+row(...a.map(([k,t])=>btn(k,t)))+'</div>';
 const press=(k,fn)=>el(k).onclick=fn;
 const active=(k,v)=>el(k).setAttribute('aria-pressed',String(!!v));
 const slider=(k,title,val,lo=0,hi=100,step=1)=>range('em-'+k,title,val,lo,hi,step);
 const hint=(k,val,word)=>{el(k).value=val;describeSetting('em-'+k,word);};
 const input=(k,fn)=>el(k).oninput=()=>fn(Number(el(k).value));
 const marks=(v,a,b,c)=>v<.34?a:v>.66?c:b;
 const sign=(v)=>abs(v)<1e-7?'为零':v>0?'正向':'负向';
 const box=(x,y,w,h,r,fill,stroke='none',sw=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
 const op=(a,f)=>'<g opacity="'+a+'">'+f+'</g>';
 const groupAt=(x,y,f,extra='')=>'<g transform="translate('+x+' '+y+') '+extra+'">'+f+'</g>';
 const wire=(p,c=ink,w=4,dash='')=>'<path d="'+p+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-dasharray="'+(dash||'none')+'"/>';
 const oval=(x,y,a,b,c,stroke='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
 const grad=(id,colors,horizontal=false)=>'<linearGradient id="emG'+id+'" x2="'+(+horizontal)+'" y2="'+(+!horizontal)+'">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
 const paint=id=>'url(#emG'+id+')';
 const def='<defs>'+grad('bg',['#eaf4fc','#fbfdff','#f1f7fc'])+grad('copper',['#84421f','#f3b676','#ffddaa','#b66426','#80330f'])+grad('brass',['#993715','#ed9853','#ffcf8a','#ba5b20','#782d0c'],true)+grad('red',['#e87360','#ff9377','#d74339','#ae2827'])+grad('blue',['#61a3df','#77b8ed','#2a73bd','#174884'])+grad('silver',['#7194ab','#d7e4f0','#f7fcff','#829caf','#4d6985'])+grad('rim',['#6b88a3','#304d6b','#122f4c'])+grad('dial',['#faffff','#e4eef6'])+'</defs>';
 const tag=(x,y,t,c=ink,n=24)=>diagramText(x,y,t,n,c);
 const head=(x,y,t,c=ink,n=24)=>label(x,y,t,n,c,'start');
 const vect=vectorArrow;
 const point=(x,y,r=6,c=blue)=>circle(x,y,r,c,'white',2);
 const bg=(height)=>box(0,0,880,height,16,paint('bg'));
 const scene=(h,f,desc)=>{stage.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 880 '+h+'" aria-label="'+esc(desc)+'">'+def+f+'</svg>';};
 const dpr=(evt)=>{const svg=stage.querySelector('svg'),p=svg.createSVGPoint();p.x=evt.clientX;p.y=evt.clientY;const v=p.matrixTransform(svg.getScreenCTM().inverse());return [v.x,v.y];};
 // Keep event capture on the stationary container, never on a replaced SVG element.
 function drag(start,move,end){
  let id=null;
  stage.onpointerdown=e=>{
   if(e.button!==0||id!==null||start(...dpr(e),e)===false)return;
   id=e.pointerId;stage.setPointerCapture(id);e.preventDefault();
  };
  stage.onpointermove=e=>{if(id!==null&&id===e.pointerId)move(...dpr(e),e);};
  stage.onpointerup=stage.onlostpointercapture=stage.onpointercancel=e=>{
   if(id===null||id!==e.pointerId)return;id=null;end();
  };
 }
 let frame=null,serial=0;
 function stop(){serial++;if(frame!==null)cancelAnimationFrame(frame);frame=null;}
 function run(fn){
  stop();let last=null;const token=serial;
  function tick(ms){
   if(token!==serial)return;
   const dt=last===null?0:lim((ms-last)/1000,0,.07);last=ms;
   if(fn(dt)!==false&&token===serial)frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
 }
 const footer=document.createElement('div');footer.className='em-notes';$('.below-workspace').prepend(footer);
 $('.workspace').classList.add('em-lab');$('#results').hidden=true;$('#stage-caption').hidden=true;
 stage.setAttribute('tabindex','0');
 function setup(title,sub,controls,legend,quiz){
  stop();ctx.setQuiz(quiz);
  stage.onpointerdown=stage.onpointermove=stage.onpointerup=stage.onlostpointercapture=stage.onpointercancel=stage.onkeydown=null;
  stage.setAttribute('aria-label',title+'。'+sub);
  $('#visual-title').textContent=title;$('#visual-subtitle').textContent=sub;
  $('#legend').innerHTML=plotLegend(legend);
  panel.innerHTML=controls+'<div class="em-state" id="em-state"></div>'+btn('reset','恢复初始状态','em-reset');
  press('reset',()=>show(view));footer.innerHTML='';
 }
 function notes(heading,steps,conclusion,extra=''){
  footer.innerHTML=extra+'<button type="button" class="gauss-derive-toggle" id="em-derive" aria-controls="em-math" aria-expanded="false"><span class="gauss-derive-copy"><strong id="em-label">展开推导</strong><span>'+heading+'</span></span><span class="gauss-derive-action" id="em-cue">点击展开 ↓</span></button><section class="derivation-panel" id="em-math" hidden></section>'+
  '<div class="study-panel em-conclusion"><h3>观察结论</h3>'+btn('reveal','点击得到结论','reveal-button')+'<div id="em-answer" hidden></div></div>';
  press('derive',()=>{
   const open=el('math').hidden;
   el('math').hidden=!open;el('derive').setAttribute('aria-expanded',String(open));
   txt('label',open?'收起推导':'展开推导');txt('cue',open?'点击收起 ↑':'点击展开 ↓');
   el('math').innerHTML=open?symbolicSteps(steps):'';
   if(onMath)onMath();
  });
  press('reveal',()=>{el('answer').innerHTML=conclusion;el('answer').hidden=false;el('reveal').hidden=true;});
 }
 function spool(x,y,len,r,n,back,tilt=0){
  let f='';const a=r*.33,w=Math.min(11,len/n*.57);
  for(let j=n-1;j>=0;j--){
   const at=len*(j/(n-1)-.5),d='M'+at+' '+(-r)+'a'+a+' '+r+' 0 0 '+(back?1:0)+' 0 '+2*r;
   f+=wire(d,back?'#8f4a26':'#743815',w+2.6)+wire(d,back?'#ad6530':paint('copper'),w);
   if(!back)f+=wire('M'+(at-1.7)+' '+(-r)+'a'+a+' '+r+' 0 0 0 0 '+2*r,'#ffdfaa',w*.2);
  }
  return groupAt(x,y,back?op(.76,f):f,'rotate('+tilt+')');
 }
 function instrument(x,y,val,letter='G',scale=1){
  const needle=lim(val,-1,1);
  let f=box(-123,-93,246,190,19,'#182f48')+box(-123,-101,246,190,19,paint('rim'),'#2e516b',2)+box(-109,-94,218,146,11,paint('dial'),'#09233a',3);
  const p=(a,r)=>[r*Math.sin(a),35-r*Math.cos(a)];
  const edge=Array.from({length:49},(_,i)=>p(-.97+1.94*i/48,96));
  f+=path(edge,muted,2);
  for(let i=-10;i<=10;i++)if(i)f+=line(...p(i*.097,96),...p(i*.097,i%5?103:110),ink,i%5?1.7:3.3);
  f+=label(0,-69,'0',21,ink)+label(-89,18,'−',29,blue)+label(89,18,'+',29,rust);
  f+=line(0,35,...p(needle*.97,98),red,4.8)+circle(0,35,9,ink,'white',2)+label(0,80,letter,26,'white');
  for(const [i,c] of [[-1,'#223241'],[1,'#cf4236']])f+=circle(i*79,70,12,c,'#99b6ca',3)+circle(i*79,70,5,'#142b44','none',1);
  return groupAt(x,y,f,'scale('+scale+')');
 }
 // Stacked traces have one time axis and fixed gains. A cursor reads the SAME sample in both.
 function traces(data,at,tMax,y,names,colors,domain,tangent=false){
  const x0=120,w=716,h=53,X=t=>x0+w*t/tMax;
  let f=box(9,y,862,268,14,'#ffffff','#d3e3ef',1.6);
  for(let i=0;i<2;i++){
   const z=y+70+125*i,c=colors[i],Y=v=>z-h*lim(v/domain[i],-1.05,1.05);
   for(const q of [-1,1])f+=line(x0,z+h*q,x0+w,z+h*q,'#dbe8f3',1.5,'6 6');
   f+=line(x0,z-h-1,x0,z+h+1,pale,2)+vect(x0,z,w+11,0,'#718ea8',2)+label(857,z+8,'t',23,muted);
   f+=label(61,z-11,names[i][0],names[i][0].length>3?21:23,ink)+label(61,z+24,names[i][1],28,c);
   const sets=[[]];
   for(const p of data){if(p.cut&&sets.at(-1).length)sets.push([]);sets.at(-1).push([X(p.t),Y(p.v[i])]);}
   for(const pts of sets)if(pts.length>1)f+=path(pts,c,4.7);
   const xx=X(at.t),yy=Y(at.v[i]);
   f+=line(xx,z-h,xx,z+h,violet,2,'6 4');
   if(!i&&tangent&&data.length>1){
    const k=-h*at.slope*tMax/(domain[0]*w),dx=62/Math.hypot(1,k);
    let left=Math.min(dx,xx-x0),right=Math.min(dx,x0+w-xx);
    if(k>0){left=Math.min(left,(yy-z+h+4)/k);right=Math.min(right,(z+h+4-yy)/k);}
    if(k<0){left=Math.min(left,(z+h+4-yy)/-k);right=Math.min(right,(yy-z+h+4)/-k);}
    f+=line(xx-left,yy-left*k,xx+right,yy+right*k,violet,3.5,'8 4');
   }
   f+=point(xx,yy,7.8,c);
  }
  return f;
 }
 function timePick(data,t){
  let a=0,b=data.length-1;
  while(b>a){const j=Math.floor((a+b)/2);if(data[j].t<t)a=j+1;else b=j;}
  return data[a];
 }
 function keys(fn){stage.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();fn(e.key==='ArrowLeft'?-1:1);}};}

 function faraday(){
  let x=179,pole=1,n=2,closed=true,induced=true,history=[],now,mode='',clock=0,hold=0,offset=0,part='',pTime=0;
  const left=179,right=482,graphY=312,amp=4.8;
  setup('磁铁、线圈与电流计','左右拖动磁铁 · 拖动曲线回看',
   choose('靠近线圈的磁极',['north','N 极'],['south','S 极'])+
   slider('turns','线圈匝数 N',2,1,3)+choose('回路状态',['closed','闭合'],['open','断开'])+
   '<label class="em-check"><input type="checkbox" id="em-induced" checked>显示感应磁场</label>'+
   '<b>自动演示</b>'+row(btn('slow','慢速靠近'),btn('fast','快速靠近'),btn('cycle','往复'))+
   row(btn('pause','暂停'),btn('replay','回放实验'))+slider('seek','回看时间',0,0,1000),
   [[blue,'每匝磁通量 Φ'],[rust,'感应电动势 ℰ'],[violet,'磁通量曲线的切线'],[sea,'感应磁场']],'induction');
  notes('从磁通量曲线读出感应电动势',[
   ['选定正方向','取向右为线圈的正法线方向，按右手定则确定正绕向。从右端看，逆时针为正，正向电流使指针向右偏转。'],
   ['从每匝磁通量到磁通链','用 Φ 表示各匝磁通量的平均值，磁通链 Ψ = NΦ。图中磁通量曲线的切线斜率是 dΦ/dt。'],
   ['从变化率到指针偏转','ℰ = −dΨ/dt = −N dΦ/dt。忽略自感，闭合时 I = ℰ/R。断开后仍可产生感应电动势，但没有持续电流。比较匝数时保持总电阻不变。']
  ],'<p>磁铁停在线圈中时，磁通量可以很大，电流计仍指零。让磁铁以不同速度经过同一位置，运动越快，磁通量曲线越陡，电动势的绝对值越大。</p><p>闭合回路中，感应电流的磁场总是阻碍引起感应电流的磁通量变化。反向运动或调换磁极，指针的偏转方向也随之改变。</p>');
  function render(){
   const {v,slope}=now,emf=v[1],i=closed?emf:0;
   let f=bg(592),m=x+99*pole,u=x-99*pole;
   f+=oval(480,239,122,14,'#9cbacf38')+oval(x,212,127,11,'#9cbacf36');
   f+=wire('M408 214 V279 H634 M712 279 H798 V212 M634 279 L'+(closed?'712 279':'700 251'),ink,4)+wire('M556 214 V246 H654 V212',ink,4);
   // The right lead enters the red terminal. Route it outside the return wire.
   f+=circle(634,279,6,ink,'white',2)+circle(712,279,6,ink,'white',2);
   const loops=5+2*n;
   f+=spool(482,128,148,86,loops,true);
   for(const a of [46,71,99]){
    for(const side of [-1,1]){
     const h=a*side;
     f+=wire('M'+m+' 128 C'+(m+pole*a*.79)+' 128 '+(m+pole*a*.69)+' '+(128+h)+' '+x+' '+(128+h)+' C'+(u-pole*a*.69)+' '+(128+h)+' '+(u-pole*a*.79)+' 128 '+u+' 128','#669ac6',2.1);
     f+=vect(x+pole*17,128+h,-pole*34,0,'#4483b7',3.1);
    }
   }
   const side=pole>0?'red':'blue',other=pole>0?'blue':'red';
   let mag=box(-99,-32,100,64,2,paint(other))+box(0,-32,99,64,2,paint(side))+
   '<path d="M-99 -32 l15 -12 h198 l-15 12Z" fill="'+(pole>0?'#f48774':'#83b9ec')+'"/><path d="M-99 -32 l15 -12 h99 l-15 12Z" fill="'+(pole>0?'#83b9ec':'#f48774')+'"/>'+
   '<path d="M99 -32 l15 -12 v64 l-15 12Z" fill="'+(pole>0?'#ab332b':'#165692')+'"/>'+
   line(-98,-31,98,-31,'#ffffffac',2)+line(0,-31,0,31,'#ffffff99',2)+label(-69,11,pole>0?'S':'N',33,'white')+label(69,11,pole>0?'N':'S',33,'white');
   mag+=vect(-17,0,-22,0,'white',3.5)+vect(17,0,22,0,'white',3.5);
   f+=groupAt(x,128,mag)+spool(482,128,148,86,loops,false);
   if(i&&induced)f+=vect(482-72*sg(i),13,144*sg(i),0,sea,5)+tag(591,20,'B感',sea,22);
   if(i)f+=vect(461,128-32*sg(i),0,64*sg(i),'white',9)+vect(461,128-32*sg(i),0,64*sg(i),sea,5);
   f+=instrument(726,149,i/amp,'G',.91)+label(725,37,'电流计',24,ink);
   f+=head(28,284,mode==='scrub'||mode==='replay'?'回看实验':now.speed>0?'磁铁靠近':now.speed<0?'磁铁远离':'磁铁静止',ink,24);
   f+=head(194,284,abs(slope)<1e-7?'Φ 不变':slope>0?'Φ 增大':'Φ 减小',blue,24);
   f+=traces(history,now,duration(),graphY,[['磁通量','Φ'],['电动势','ℰ']],[blue,rust],[1.04,amp],true);
   scene(592,f,'磁铁与线圈。磁通量'+sign(v[0])+'，电动势'+sign(emf)+'，电流计'+(i>0?'右偏':i<0?'左偏':'指零'));
   for(const [id,t] of [['north',pole===1],['south',pole<0],['closed',closed],['open',!closed],['fast',mode==='fast'],['slow',mode==='slow'],['cycle',mode==='cycle']])active(id,t);
   el('induced').checked=induced;hint('turns',n,['','较少','适中','较多'][n]);
   const done=history.at(-1).t,progress=done?now.t/done:0;
   hint('seek',Math.round(1000*progress),done?progress===1?'末尾':progress===0?'起点':'回看中':'待记录');
   el('seek').disabled=!done;el('replay').disabled=!done;
   el('pause').disabled=!['slow','fast','cycle','replay','pause'].includes(mode);
   txt('pause',mode==='pause'?'继续':'暂停');
   txt('state',(mode==='pause'?'定格 · ':mode==='scrub'||mode==='replay'?'回看 · ':'')+'ℰ '+sign(emf)+'，'+(i>0?'指针右偏':i<0?'指针左偏':'指针归零')+'。'+(closed?'右偏为正。':'回路已断开。'));
  }
  function duration(){return Math.max(fixedWindow,history.at(-1).t);}
  function reset(pos){
   fixedWindow=4;
   stop();mode='';x=pos;clock=0;now={x,t:0,speed:0,v:[P.barFlux(x,pole),0],slope:0};history=[now];render();
  }
  function sample(next,dt){
   next=lim(next,left,right);const prev=history.at(-1);
   dt=Math.max(.001,dt,abs(next-x)/286);
   const phi=P.barFlux(next,pole),slope=(phi-prev.v[0])/dt;
   now={x:next,t:prev.t+dt,speed:(next-x)/dt,v:[phi,-n*slope,slope],slope};
   x=next;history.push(now);
   if(history.length>1200){history=history.slice(-900);const t0=history[0].t;history.forEach(a=>a.t-=t0);}
   render();
  }
  function read(t){now=timePick(history,t);x=now.x;render();}
  let was='',fixedWindow=4;
  function play(){
   run(dt=>{
    if(!dt)return;
    clock+=dt;
    if(mode==='replay'){
     if(clock>=history.at(-1).t){mode='scrub';read(history.at(-1).t);return false;}
     read(clock);return;
    }
    const period=mode==='fast'?1.7:mode==='slow'?4.9:2.55;
    const u=lim((clock-.28)/period,0,mode==='cycle'?2:1);
    const finish=clock>(mode==='cycle'?2:1)*period+.85;
    if(finish)mode='';
    sample(left+(right-left)*(.5-.5*Math.cos(pi*u)),dt);
    if(finish)return false;
   });
  }
  for(const k of ['slow','fast','cycle'])press(k,()=>{reset(left);fixedWindow=6.35;mode=k;play();});
  press('pause',()=>{if(mode==='pause'){mode=was;play();}else{was=mode;mode='pause';stop();}render();});
  press('replay',()=>{stop();mode='replay';clock=0;read(0);play();});
  function scrub(t){stop();mode='scrub';read(lim(t,0,history.at(-1).t));}
  input('seek',v=>scrub(v/1000*history.at(-1).t));
  for(const k of ['north','south','closed','open'])press(k,()=>{
   if(k==='north'||k==='south'){pole=k==='north'?1:-1;reset(x);}else{closed=k==='closed';render();}
  });
  input('turns',v=>{n=v;reset(x);});
  el('induced').onchange=()=>{induced=el('induced').checked;render();};
  function holdStill(){
   run(dt=>{
    if(mode!=='manual')return false;
    hold+=dt;
    if(hold>.085&&hold<.75)sample(x,dt);
    return hold<.75;
   });
  }
  function begin(){
   if(mode&&mode!=='manual'||history.at(-1).t>12)reset(x);
   stop();mode='manual';sample(x,.12);hold=0;
  }
  drag((a,b,e)=>{
   if(b>=graphY&&history.length>1){part='plot';scrub((a-120)/716*duration());return;}
   if(abs(a-x)>136||abs(b-128)>84)return false;
   part='bar';offset=a-x;begin();pTime=e.timeStamp;
  },(a,b,e)=>{
   if(part==='plot'){scrub((a-120)/716*duration());return;}
   const dt=lim((e.timeStamp-pTime)/1000,.008,.08);pTime=e.timeStamp;
   hold=0;sample(a-offset,dt);holdStill();
  },()=>{if(part==='bar'){sample(x,.035);hold=0;holdStill();}part='';});
  keys(d=>{begin();sample(x+24*d,.13);holdStill();});
  reset(left);
 }

 function motion(){
  let x=462,b=1,l=1,closed=true,velocity=0,micro=true,dx,last,rate=1;
  setup('导轨上的滑动棒','左右拖动铜棒 · 观察两端极性',
   choose('磁场方向',['in','⊗ 向里'],['out','⊙ 向外'])+
   slider('B','磁场强弱',65)+slider('length','导体棒长 L',60)+choose('回路状态',['close','闭合'],['cut','断开'])+
   '<b>匀速移动</b>'+row(btn('left','向左'),btn('still','停止'),btn('right','向右'))+slider('speed','移动速率',50)+
   '<label class="em-check"><input type="checkbox" id="em-micro" checked>放大观察自由电子</label>',
   [[sea,'运动方向 v'],[rust,'正电荷受磁力方向'],[blue,'电子所受磁力方向']],'emf');
  notes('电荷分离与动生电动势',[
   ['判断磁力方向','金属棒以速度 v 运动。随棒运动的电荷受磁力 q(v × B)，负电荷的受力与正电荷相反。'],
   ['沿棒积分','从下向上取正方向。磁场垂直向里时，以向右为正速度，ℰ = ∫ (v × B) · dℓ = BLv。反转磁场或运动方向，电动势都反号。'],
   ['比较开路与闭路','开路时，电荷分离形成静电场，平衡时 E + v × B = 0，两端电势差大小为 BL|v|。忽略棒和导轨的电阻，闭合时 I = ℰ/R，外力维持棒匀速运动。']
  ],'<p>在相同匀强磁场中，棒静止在任何位置时，动生电动势都为零。运动时，电动势由磁场、棒长和速度决定。断开电路仍能观察到两端的电荷分离。</p>');
  function draw(){
   const v=velocity/150,r=P.railMotion((x-100)/400,v,b,l,closed),s=sg(r.emf),a=sg(v),h=l*107,top=202-h,bot=202+h;
   let f=bg(570)+head(24,38,'匀强磁场 B',blue)+head(640,38,'导体棒局部放大',ink);
   for(let j=0;j<5;j++)for(let k=0;k<7;k++){
    const px=54+84*k,py=202+(j-2)*h/3;
    if(k===0||px>120&&(abs(py-top)<22||abs(py-bot)<22)||abs(px-x)<54||px<240&&py<top&&py>top-52||a&&abs(px-x)<76&&abs(py-top+42)<27)continue;
    f+=op(.28+.38*abs(b),normalSymbol(px,py,b<0,blue,12));
   }
   f+=wire('M569 '+top+' H103 V175 M103 229 V'+bot+' H569',ink,6);
   f+=box(88,172,30,60,4,'#e4edf5',ink,4)+tag(61,210,'R');
   f+=box(150,top-7,68,14,1,'#f2f9fd')+line(150,top,218,closed?top:top-38,ink,5)+point(150,top,6,ink)+point(218,top,6,ink);
   f+=box(x-13,top-19,26,2*h+38,8,paint('brass'),'#783a14',2);
   if(a){
    f+=vect(x-35*a,Math.max(27,top-40),70*a,0,sea,5)+tag(x+54*a,Math.max(35,top-32),'v',sea);
    for(const k of [-1,1])f+=circle(x+36,202-k*(h-33),17,'white',k*s>0?red:blue,2.6)+label(x+36,211-k*(h-33),k*s>0?'+':'−',28,k*s>0?red:blue);
    f+=vect(x-35,202+32*s,0,-64*s,rust,5);
    if(closed)f+=vect(184-38*s,bot,76*s,0,rust,6)+tag(184,bot+32,'I',rust);
   }
   f+=box(617,53,246,348,14,'#ffffff','#d2e2ef',2);
   if(micro){
    f+=box(700,83,80,248,12,paint('brass'),'#85422c',2);
    for(const k of [-1,1]){
     for(let j=0;j<2;j++){
      const plus=k*s>0;f+=circle(722+j*36,207-k*(86+14*abs(s)),13,s?(plus?'#ffebe2':'#e5f4ff'):'#f8fafc','white',1.5)+label(722+j*36,215-k*(86+14*abs(s)),!s?(j?'−':'+'):plus?'+':'−',23,!s?ink:plus?red:blue);
     }
    }
    f+=point(740,206,16,blue)+label(740,214,'−',24,'white');
    if(s)f+=vect(740,206+s*21,0,s*52,blue,5)+vect(661,206+s*35,0,-s*70,rust,4);
    f+=label(740,374,s?'电子受磁力向'+(s>0?'下':'上'):'无定向电荷分离',23,blue);
   }else f+=label(740,231,'放大图已隐藏',24,muted);
   f+=box(14,418,851,135,12,'white','#d2e2ef',2);
   for(const [j,t,value] of [[0,'动生电动势 ℰ',r.emf],[1,'回路电流 I',r.current]]){
    const X=230+417*j;f+=label(X,460,t,25,ink)+line(X-145,508,X+145,508,pale,5)+line(X,493,X,523,ink,3);
    if(value)f+=vect(X,508,sg(value)*(22+111*Math.min(1,abs(value)/2.7)),0,rust,9);
    f+=label(X-167,517,'−',27,blue)+label(X+167,517,'+',27,rust);
   }
   scene(570,f,'导体棒'+(a>0?'向右运动':a<0?'向左运动':'静止')+'，上端'+(s>0?'带正电':s<0?'带负电':'无电荷分离'));
   for(const [k,v] of [['in',b>0],['out',b<0],['close',closed],['cut',!closed],['left',a<0],['right',a>0],['still',!a]])active(k,v);
   el('micro').checked=micro;
   txt('state',!s?'棒静止，电动势和电流均为零。':(s>0?'上正下负':'上负下正')+'，'+(closed?(s>0?'电流逆时针。':'电流顺时针。'):'开路无持续电流。'));
  }
  function halt(){stop();velocity=0;draw();}
  function start(k){
   if(k>0&&x>=524)x=264;if(k<0&&x<=264)x=524;
   velocity=k*rate*105;draw();
   run(dt=>{velocity=k*rate*105;x=lim(x+dt*velocity,264,524);if(x===264&&k<0||x===524&&k>0){halt();return false;}draw();});
  }
  for(const [k,s] of [['in',1],['out',-1]])press(k,()=>{b=s*abs(b);draw();});
  press('left',()=>start(-1));press('right',()=>start(1));press('still',halt);
  for(const k of ['close','cut'])press(k,()=>{closed=k==='close';draw();});
  el('micro').onchange=()=>{micro=el('micro').checked;draw();};
  function tune(k,v){
   const z=v/100;
   if(k==='B')b=sg(b)*(.35+z);if(k==='length')l=.65+z*.6;if(k==='speed')rate=.38+z*1.24;
   hint(k,v,k==='B'?marks(z,'较弱','适中','较强'):k==='length'?marks(z,'较短','适中','较长'):marks(z,'慢','适中','快'));draw();
  }
  for(const [k,v] of [['B',65],['length',60],['speed',50]]){input(k,n=>tune(k,n));tune(k,v);}
  function to(next,dt){const z=lim(next,264,524);velocity=lim((z-x)/dt,-240,240);x=z;draw();let t=0;run(d=>{t+=d;if(t>.11){halt();return false;}});}
  drag((a,y,e)=>{if(abs(a-x)>55||abs(y-202)>170)return false;halt();dx=a-x;last=e.timeStamp;},(a,y,e)=>{to(a-dx,lim((e.timeStamp-last)/1000,.008,.1));last=e.timeStamp;},halt);
  keys(k=>to(x+16*k,.14));
 }

 function vortex(){
  let direction=1,change=1,rate=1,ring=true,rad=152,angle=.34;
  const cx=293,cy=276,R=125;
  setup('变化磁场中的感生电场','拖动 P 点，比较管内与管外',
   choose('管内磁场方向',['in','⊗ 向里'],['out','⊙ 向外'])+
   choose('磁场强弱的变化',['up','增强'],['flat','恒定'],['down','减弱'])+
   slider('speed','变化快慢',50)+choose('导体圆环',['put','放入'],['remove','移除'])+
   slider('radius','观测半径 r',152,0,230)+row(btn('center','轴心'),btn('border','管壁'),btn('outside','管外')),
   [[blue,'管内磁场 B'],[sea,'感生电场'],[rust,'圆环中的电流']],'emf/vortex');
  notes('以螺线管轴为中心取圆形积分路径',[
   ['由环流确定方向','取出纸面为正，逆时针为积分正向。由对称性，感生电场沿圆周切向。以 B 表示有符号的轴向分量，则 2πr Eφ = −dΦ/dt。'],
   ['管内 r ≤ R','所围磁通量 Φ = πr²B。因此 Eφ = −(r/2) dB/dt，场强大小从轴心向外线性增大。'],
   ['管外 r ≥ R','所围磁通量 Φ = πR²B。因此 Eφ = −[R²/(2r)] dB/dt，场强大小与 r 成反比。管外局部 B = 0，所围磁通量仍可变化。']
  ],'<p>忽略导体环的自感和感应电流对原磁场的影响。移去导体环后，变化的磁场仍能在空间中激发感生电场。磁场恒定时，感生电场为零。</p><div class="em-compare"><div><b>03 · 静电场</b>沿任意闭合路径，电场环流为零。</div><div><b>12 · 感生电场</b>闭合路径所围的磁通量发生变化时，电场环流不为零。</div></div>');
  function draw(){
   const slope=change*direction*rate,s=sg(slope),m=P.vortexField(rad/R,slope);
   const turn=s>0?'逆时针':s<0?'顺时针':'无环流';
   let f=bg(558)+circle(cx,cy,R,'#d8ebff',blue,3);
   for(const [r,count] of [[30,4],[85,12]])for(let j=0;j<count;j++){
    const a=(j+.5)*2*pi/count;
    if(abs(Math.sin(a-angle)*r)<17&&Math.cos(a-angle)>0&&rad+22>r)continue;
    f+=normalSymbol(cx+r*Math.cos(a),cy+r*Math.sin(a),direction<0,'#5087bb',10);
   }
   if(s)for(const r of [56,108,155,216]){
    const z=abs(P.vortexField(r/R,slope).e);
    f+=circle(cx,cy,r,'none',sea,1.3+z*3.5);
    for(let i=0;i<4;i++){
     const a=i*pi/2+.62,dx=Math.cos(a),dy=Math.sin(a);
     f+=vect(cx+r*dx-14*s*dy,cy+r*dy+14*s*dx,28*s*dy,-28*s*dx,sea,4);
    }
   }
   if(ring){
    f+=circle(cx,cy,185,'none','#86411d',12)+circle(cx,cy,185,'none',paint('copper'),8);
    if(s)for(let k of [-1,1])f+=vect(cx+185*k,cy+22*s*k,0,-44*s*k,rust,6);
   }
   const x=cx+rad*Math.cos(angle),y=cy+rad*Math.sin(angle);
   f+=line(cx,cy,x,y,ink,2.6,'7 5')+point(cx,cy,4,ink);
   if(rad&&s){const L=(23+abs(m.e)*74)*s;f+=vect(x,y,L*Math.sin(angle),-L*Math.cos(angle),'white',10)+vect(x,y,L*Math.sin(angle),-L*Math.cos(angle),violet,6);}
   // Put the label in a clear annulus, outside the tangent vector.
   const gap=[18,71,98,140,171,202,245].filter(t=>Math.abs(t-rad)>26).sort((a,b)=>abs(a-rad)-abs(b-rad))[0];
   const off=(gap-rad)/34;
   f+=circle(x,y,13,'white',violet,4)+point(x,y,6,violet)+tag(x+off*Math.cos(angle)*34,y+off*Math.sin(angle)*34+9,'P',violet,26);
   f+=box(580,22,284,510,15,'white','#d6e5f0',1.7)+head(608,65,'观测点 P',violet,27);
   f+=head(608,112,rad===0?'r = 0 · 轴心':rad===R?'r = R · 管壁':rad<R?'r < R · 管内':'r > R · 管外',ink);
   f+=head(608,164,rad===R?'管壁 · 理想边界':rad<R?'局部磁场非零':'局部磁场为零',blue);
   f+=head(608,216,!m.e?'感生电场为零':'电场沿'+turn+'方向',sea,22);
   f+=line(606,248,840,248,pale,2)+head(608,292,'感生电场强弱',muted,22);
   f+=box(608,318,222,13,6,'#e3edf5')+box(608,318,222*abs(m.e)/.8,13,6,sea);
   f+=head(608,392,ring?'闭合导体圆环':'已移除圆环',ink);
   f+=head(608,436,!ring||!s?'无感应电流':'电流沿'+turn+'方向',rust,22)+head(608,491,'R 为螺线管半径',muted,21);
   scene(558,f,'理想无限长螺线管截面，'+turn+'。'+(ring?'有导体圆环':'无导体圆环'));
   for(const [k,v] of [['in',direction>0],['out',direction<0],['put',ring],['remove',!ring],['up',change===1],['flat',!change],['down',change===-1]])active(k,v);
   hint('speed',Math.round((rate-.4)/.012),marks((rate-.4)/1.2,'缓慢','适中','迅速'));
   el('speed').disabled=!change;
   hint('radius',rad,rad===0?'轴心':rad===R?'管壁':rad<R?'管内':'管外');
   txt('state','图示为管内磁感应强度大小相同的瞬时截面。'+(s?'紫色箭头表示 P 点的感生电场。':'此时磁场保持恒定。'));
   if(!el('math').hidden){
    const X=r=>84+360*r,Y=v=>213-207*abs(v),pts=Array.from({length:201},(_,i)=>[X(i/100),Y(P.vortexField(i/100,slope).e)]);
    el('graph').innerHTML='<svg viewBox="0 0 880 270" role="img" aria-label="感生电场大小随半径的变化">'+vect(84,213,740,0,ink,2)+vect(84,213,0,-180,ink,2)+label(42,44,'|E|',24,ink)+label(851,221,'r',24,ink)+label(444,248,'R',23,ink)+line(444,40,444,213,pale,2,'6 5')+path(pts,sea,5)+point(X(rad/R),Y(m.e),8,violet)+'</svg>';
   }
  }
  onMath=()=>{if(!el('math').hidden){const graph=document.createElement('div');graph.setAttribute('id','em-graph');el('math').append(graph);draw();}};
  for(const k of ['in','out','put','remove','up','flat','down'])press(k,()=>{
   if(['in','out'].includes(k))direction=k==='in'?1:-1;
   else if(['put','remove'].includes(k))ring=k==='put';
   else change={up:1,flat:0,down:-1}[k];draw();
  });
  for(const [k,v] of [['center',0],['border',125],['outside',207]])press(k,()=>{rad=v;draw();});
  input('speed',v=>{rate=.4+.012*v;draw();});input('radius',v=>{rad=v;draw();});
  function pick(x,y){angle=Math.atan2(y-cy,x-cx);rad=lim(Math.round(Math.hypot(x-cx,y-cy)),0,230);draw();}
  drag((x,y)=>{if(x>560)return false;pick(x,y);},pick,()=>{});
  keys(d=>{rad=lim(rad+d*4,0,230);draw();});draw();
 }

 function selfLab(){
  let N=1,I=0,on=false,steady=false,playing=false,t=0,at,data,heat=0,source=0,interval,L=1;
  setup('自感与磁场储能','切换开关，观察电流能否突变',
   '<b>电路开关</b>'+row(btn('supply','接通电源'),btn('dump','电阻放电'))+
   row(btn('pause','暂停'),btn('demo','完整演示','primary'))+
   slider('turns','线圈匝数 N',50)+
   '<div class="em-energy"><b>能量变化</b>'+['磁场储能','放电产热'].map((s,i)=>'<div>'+s+'<span class="em-track"><i id="em-bar'+i+'"></i></span></div>').join('')+'<strong>W<sub>m</sub> = ½ LI²</strong><small>两条共用同一标尺。改变匝数后标尺会重设。下条记录本次放电产生的热量。</small></div>',
   [[blue,'回路电流'],[rust,'自感电动势'],[sea,'线圈内的磁场']],'inductance');
  notes('自感电动势与磁场能量',[
   ['线圈产生的磁通链','忽略空气芯长螺线管的端部效应，B = μ₀NI/ℓ，Ψ = NBS = LI，故 L = μ₀N²S/ℓ。'],
   ['自感电动势与电流','固定线圈时，ℰ自 = −L dI/dt。接通直流电源后，电流逐渐趋近 U/R。切换至电阻放电回路时，电流从切换前的值连续衰减。'],
   ['磁场储存的能量','电源功率 UI = RI² + LI dI/dt。扣除电阻发热功率，对 LI dI/dt 积分，得 Wₘ = ½ LI²。放电时，磁场能量转化为电阻的焦耳热。'],
   ['磁场能量密度','将 L 和 B 的表达式代入，Wₘ = B²Sℓ/(2μ₀)。真空中的磁场能量密度为 wₘ = B²/(2μ₀)。']
  ],'<p>电流增大时，自感电动势阻碍它增大。切换到放电回路时，自感电动势维持原电流方向，电流逐渐减小。</p><p>电流稳定时，自感电动势为零，磁场仍储存能量。把电流加倍，同一线圈的磁场储能变为原来的四倍。</p>');
  let demo=false,releaseEnergy=0;
  function draw(){
   let f=bg(572),w=on?'接通电源':I?'电阻放电':'电源断开';
   const c=I?blue:muted;
   f+=wire('M80 169 V106 H162 M80 205 V254 H773 V212 M773 135 V106 H619 M327 106 H243 L162 '+(on?'106':'195')+' M162 195 V254',ink,5);
   for(const [x,y] of [[162,106],[162,195],[243,106]])f+=point(x,y,7,ink);
   f+=line(50,169,110,169,red,5)+line(64,205,96,205,ink,6)+label(31,177,'+',26,red)+label(31,214,'−',26,ink)+label(46,138,'U',23,ink);
   f+=box(756,135,34,77,6,'#ffeddc',rust,4)+label(819,180,'R',26,rust);
   f+=label(161,71,'开关',24,ink)+label(220,229,'放电',22,muted);
   const loops=Math.round(13*N);
   f+=spool(473,106,292,63,loops,true);
   if(I>0){
    f+=op(.25+.6*I,box(330,50,286,112,22,'#b1eada'));
    for(const y of [76,106,136])f+=vect(371,y,45+122*N*I,0,sea,3+2*I);
   }
   f+=spool(473,106,292,63,loops,false)+label(473,26,'空气芯螺线管',22,ink);
   if(I>0){
    f+=vect(704,254,-52-62*I,0,blue,5)+tag(730,238,'I',blue);
    f+=vect(641,106,61,0,blue,4);
   }
   if(abs(at.v[1])>1e-6){
    const k=sg(at.v[1]);f+=vect(476-60*k,208,120*k,0,rust,5)+label(367,216,'ℰ自',25,rust);
   }
   f+=traces(data,at,interval,294,[['电流','I'],['电动势','ℰ自']],[blue,rust],[1.02,1.02]);
   scene(572,f,w+'，电流'+(!I&&!on?'为零':steady?'稳定':on?'增大':'衰减')+'，自感电动势'+sign(at.v[1]));
   active('supply',on);active('dump',!on&&I>0);el('dump').disabled=!on;
   el('supply').disabled=on;txt('pause',playing||steady?'暂停':'继续');el('pause').disabled=steady;
   hint('turns',Math.round((N-.7)/.006),marks((N-.7)/.6,'较少','适中','较多'));
   const total=L/2;
   for(const [i,value] of [at.energy,on?0:releaseEnergy-at.energy].entries())el('bar'+i).style.width=(100*lim(value/total,0,1))+'%';
   txt('state',!on&&!I?'磁场储能为零。调节匝数将重新开始实验。':steady?'电流稳定，磁场储能保持不变。':on?'电源供能，磁场储能增加，电阻也在发热。':'电流维持原方向，磁场能量转化为热。');
  }
  function animate(){
   playing=true;
   run(dt=>{
    if(!dt)return;
    t+=dt;
    const u=t-at.start,finish=u>=5.5*L;
    const r=P.rlState(Math.min(5.5*L,u),at.initial,on,L);
    I=finish?+on:r.i;
    const energy=L*I*I/2;
    source=at.source0+r.work;heat=source-energy;
    at={...at,t,v:[I,finish?0:r.emf],cut:false,energy};data.push(at);
    if(finish){
     steady=true;playing=false;draw();
     if(demo&&on){t+=.6;source+=.6;heat+=.6;change(false,true);}
     return false;
    }
    draw();
   });
  }
  function change(power,sequence=false){
   stop();demo=sequence;on=power;steady=false;releaseEnergy=on?0:L*I*I/2;
   data.push({...at,t});
   at={t,start:t,initial:I,v:[I,I-(+on)],source0:source,cut:true,energy:L*I*I/2};
   data.push(at);interval=Math.max(interval,t+5.65*L);
   if(data.length>1500){data=[at];at.start=at.t=t=0;interval=11.3*L+.6;}
   animate();draw();
  }
  function reset(){
   stop();demo=on=playing=false;steady=true;I=source=heat=0;L=N*N;
   releaseEnergy=0;t=.22;interval=11.3*L+.95;at={t,v:[0,0],energy:0};data=[{t:0,v:[0,0]},at];draw();
  }
  press('supply',()=>change(true));press('dump',()=>change(false));press('demo',()=>{reset();change(true,true);});
  press('pause',()=>{if(playing){stop();playing=false;}else if(!steady)animate();draw();});
  input('turns',v=>{N=.7+v*.006;reset();});
  drag((x,y)=>{if(x<255&&y<229&&x>120){change(!on);}return false;},()=>{},()=>{});
  reset();
 }

 function mutual(){
  let i=.64,d=40,angle=0,core=0,n=1,history,at,auto='',time=0,sliderStamp=0,offset=0,rate=1;
  setup('原线圈与开路副线圈','拖动副线圈 · 观察感应电动势',
   '<b>原线圈电流 I₁</b>'+row(btn('rise','增大'),btn('flat','恒定'),btn('fall','减小'))+
   slider('rate','电流变化快慢',50)+slider('primary','原线圈电流',64)+
   slider('distance','线圈间距',40)+slider('angle','副线圈取向',0,0,180)+
   row(btn('parallel','同向'),btn('across','垂直'),btn('opposite','反向'))+
   slider('turns','副线圈匝数',2,1,3)+row(btn('core','插入软磁芯')),
   [[blue,'原线圈电流 I₁'],[rust,'副线圈电动势 ℰ₂'],[sea,'原线圈的磁场']],'inductance/mutual');
  notes('改变电流或改变两线圈的磁耦合',[
   ['原线圈产生穿过副线圈的磁通','副线圈开路。取副线圈所标法线为正方向，原线圈在副线圈中产生的磁通链为 Ψ₂₁ = MI₁，M 为有符号的互感系数。'],
   ['两线圈与介质固定','ℰ₂ = −dΨ₂₁/dt = −M dI₁/dt。相同取向下，耦合越强，原电流变化越快，副线圈电动势的绝对值越大。'],
   ['移动或转动副线圈','ℰ₂ = −M dI₁/dt − I₁ dM/dt。即使原线圈电流恒定，移动、转动副线圈或改变磁芯位置也可产生感应电动势。']
  ],'<p>在线性介质近似下，互感系数 M 由两线圈的几何、匝数、相对位置和介质决定，符号还与参考绕向有关。副线圈的感应电动势由磁通链的变化率决定。即使 M 不为零，只要 M 和原线圈电流都不变，副线圈电动势就是零。将副线圈翻转后，再让原电流以相同方式变化，电动势反号。</p><p>图中用高内阻电压表近似测量开路电动势。副线圈按小线圈近似处理，软磁芯的作用只作定性比较。</p>');
  const linked=()=>P.linkedCoil(i,.35+.009*d,angle,1+.65*core,n);
  function draw(){
   const x=385+d*1.56,th=angle*pi/180;
   let f=bg(578),m=linked();
   f+=label(161,34,'原线圈',25,ink)+label(x,34,'副线圈',25,ink)+label(729,34,'电压表',24,ink);
   f+=wire('M72 139 V259 H121 M201 259 H250 V139',ink,4)+circle(161,259,26,'white',blue,3)+vect(176,259,-30,0,blue,4)+line(121,259,135,259,ink,4)+line(187,259,201,259,ink,4)+label(161,222,'I₁',23,blue);
   f+=wire('M'+(x-16)+' 168 V274 H795 V210 M'+(x+16)+' 168 V246 H663 V210',muted,3.5);
   f+=spool(161,129,178,61,12,true)+spool(x,139,66,57,5+n*2,true,-angle);
   if(core>0)f+=box(-218+core*271,110,211,46,9,paint('silver'),'#435a74',2);
   if(i>0)for(const k of [-2,-1,0,1,2]){
    const spread=22*k;
    f+=op(.22+.72*i,wire('M30 '+(139+spread)+' Q280 '+(139+spread)+' 568 '+(139+spread*2),sea,1+2*i+core)+vect(274,139+spread*1.2,49,spread*.08,sea,3.5));
   }
   f+=spool(161,129,178,61,12,false)+spool(x,139,66,57,5+n*2,false,-angle);
   f+=vect(x,139,73*Math.cos(th),-73*Math.sin(th),violet,5)+point(x,139,5,violet);
   f+=instrument(729,148,at.v[1]/2.4,'V',.84);
   f+=traces(history,at,Math.max(4,at.t),300,[['电流','I₁'],['电动势','ℰ₂']],[blue,rust],[1.04,2.4]);
   scene(578,f,'两线圈感应。副线圈电动势'+sign(at.v[1]));
   for(const [k,v] of [['rise',auto==='rise'],['fall',auto==='fall'],['flat',!['rise','fall'].includes(auto)],['parallel',angle===0],['across',angle===90],['opposite',angle===180]])active(k,v);
   hint('primary',Math.round(i*100),!i?'为零':marks(i,'较小','适中','较大'));
   hint('distance',Math.round(d),marks(d/100,'近','适中','远'));hint('turns',Math.round(n*2),marks(n-0.5,'较少','适中','较多'));
   hint('angle',Math.round(angle),angle===0?'同向':angle===180?'反向':angle===90?'垂直':angle<90?'锐角':'钝角');
   hint('rate',Math.round((rate-.4)/.012),marks((rate-.4)/1.2,'慢','适中','快'));
   txt('core',core>.5?'移除软磁芯':'插入软磁芯');
   txt('state','紫色箭头为副线圈正法线。磁通链 '+sign(m.flux)+'，ℰ₂ '+sign(at.v[1])+'。');
  }
  function reset(){
   auto='';stop();time=0;at={t:0,flux:linked().flux,v:[i,0]};history=[at];draw();
  }
  function step(dt){
   const flux=linked().flux,diff=flux-at.flux;
   dt=Math.max(.003,dt,abs(diff)/2.35);
   at={t:at.t+dt,flux,v:[i,-diff/dt]};history.push(at);
   if(history.length>850){history=history.slice(-600);const t=history[0].t;for(const p of history)p.t-=t;}
   draw();
  }
  function still(){stop();auto='';step(.05);let z=0;run(dt=>{z+=dt;step(dt);return z<.43;});}
  function ramp(key,goal){
   if(at.t>7)reset();auto=key;step(.14);
   const start=key==='turn'?angle:key==='core'?core:i;
   const len=key==='turn'?1.5:key==='core'?1:Math.max(.48,abs(goal-start)*2.55/rate);
   time=0;run(dt=>{
    if(!dt)return;time+=dt;
    const a=mix(start,goal,lim(time/len,0,1));
    if(key==='turn')angle=a;else if(key==='core')core=a;else i=a;
    step(dt);
    if(time>=len){still();return false;}
   });
  }
  for(const k of ['rise','fall'])press(k,()=>{if(k==='rise'&&i>=1||k==='fall'&&i<=0){i=k==='rise'?0:1;reset();}ramp(k,k==='rise'?1:0);});
  press('flat',still);press('core',()=>ramp('core',core>.5?0:1));
  for(const [k,v] of [['parallel',0],['across',90],['opposite',180]])press(k,()=>ramp('turn',v));
  function adjust(k,v){
   if(at.t>8)reset();
   stop();auto='';const now=Date.now();const dt=lim((now-sliderStamp)/1000,.01,.12);sliderStamp=now;
   if(k==='primary')i=v/100;else if(k==='distance')d=v;else angle=v;
   step(dt);let delay=0;run(t=>{delay+=t;if(delay>.16){still();return false;}});
  }
  for(const k of ['primary','angle','distance'])input(k,v=>adjust(k,v));
  input('rate',v=>{rate=.4+.012*v;if(auto==='rise'||auto==='fall')ramp(auto,auto==='rise'?1:0);else draw();});
  input('turns',v=>{n=v/2;reset();});
  drag((u,y)=>{offset=u-385-d*1.56;if(abs(offset)>80||abs(y-139)>90)return false;stop();auto='';},u=>adjust('distance',lim((u-offset-385)/1.56,0,100)),still);
  keys(k=>adjust('distance',lim(d+5*k,0,100)));reset();
 }

 const entries=group==='emf'?[['rod','动生电动势'],['vortex','感生电动势与感生电场']]:group==='inductance'?[['self','自感与磁场能量'],['mutual','互感']]:[];
 const attr=group==='emf'?'data-emf':'data-induct';
 const mark=entries.length?studyTabs('切换实验',attr,entries):null;
 let view='',onMath=null;
 function show(key){
  stop();view=key;onMath=null;
  if(mark)mark(key);
  ({faraday,rod:motion,vortex,self:selfLab,mutual})[key]();
 }
 if(mark)for(const b of $$('#scene-tabs button'))b.onclick=()=>show(b.getAttribute(attr));
 show(mark?entries[0][0]:'faraday');
 cleanup=()=>stop();
}
function photoelectronPoint(j,count,phase,m,voltage){
 const t=(phase+j/count)%1,y=208+(j%3)*22,collected=(j+.5)/count<m.collection;
 if(collected)return [632-326*t,y+7*Math.sin(Math.PI*t)];
 if(voltage<0)return [632-85*Math.sin(Math.PI*t),y+10*Math.sin(2*Math.PI*t)];
 return [632-90*t,y+(j%2?289-y:171-y)*t];
}
function photocellFigure(s,m,phase){
 let f='<defs><linearGradient id="ph-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6f1fa"/><stop offset=".45" stop-color="#fbfdff"/><stop offset="1" stop-color="#c7dce9"/></linearGradient><linearGradient id="ph-lamp"><stop stop-color="#d7e4f0"/><stop offset="1" stop-color="#7e98b5"/></linearGradient></defs>';
 f+='<path d="M399 29L459 76L435 114L374 71Z" fill="url(#ph-lamp)" stroke="#6c87a3" stroke-width="2"/><ellipse cx="389" cy="50" rx="39" ry="25" transform="rotate(-53 389 50)" fill="#eff5fb" stroke="#6c87a3" stroke-width="2"/>'+label(268,43,'单色光源',27,INK);
 f+='<rect x="210" y="165" width="490" height="130" fill="url(#ph-glass)" stroke="#8fadc5" stroke-width="2"/><ellipse cx="210" cy="230" rx="44" ry="65" fill="#edf5fb" fill-opacity=".75" stroke="#8fadc5" stroke-width="2"/><ellipse cx="700" cy="230" rx="44" ry="65" fill="url(#ph-glass)" stroke="#8fadc5" stroke-width="2"/><path d="M520 166L456 116Q445 97 469 90L574 166" fill="#e9f3fa" stroke="#8fadc5" stroke-width="2"/>';
 f+=line(300,230,100,230,INK,3)+line(100,230,100,400,INK,3)+line(100,400,308,400,INK,3)+line(372,400,520,400,INK,3)+line(750,400,800,400,INK,3)+line(800,400,800,230,INK,3)+line(674,230,800,230,INK,3);
 f+='<ellipse cx="300" cy="230" rx="18" ry="44" fill="#9ebbd1" stroke="#577f9f" stroke-width="2.5"/><ellipse cx="653" cy="230" rx="18" ry="48" fill="#d9b18d" stroke="#ad784c" stroke-width="2.5"/>';
 f+=line(170,147,287,188,MUTED,1.5)+learningBadge(115,140,'收集极 A',26,BLUE)+line(653,138,653,180,MUTED,1.5)+learningBadge(653,125,'金属光阴极 K',26,ORANGE)+learningBadge(470,328,'真空光电管',24,MUTED);
 const colour=s.frequency*1e14>P.C0/(380e-9)?'#886cac':P.wavelengthColor(P.C0/(s.frequency*1e14)*1e9);
 if(s.lightOn&&s.intensity>0){const rays=Math.max(1,Math.ceil(s.intensity));for(let j=0;j<rays;j++){const p=[],d=(j-(rays-1)/2)*5,sx=455+d,sy=100-d,tx=637,ty=210+j*8;for(let k=0;k<=30;k++){const t=k/30;p.push([sx+(tx-sx)*t,sy+(ty-sy)*t+4*Math.sin(t*s.frequency*Math.PI)]);}f+=path(p,colour,2.8)+arrow(tx-14,ty-14,tx,ty,colour,2.4);}}
 f+=learningBadge(650,49,s.lightOn?(s.intensity>0?'入射单色光':'光强为零'):'光源关闭',25,s.lightOn?colour:MUTED);
 const count=m.emitting?Math.min(12,Math.ceil(2+s.intensity*2)):0;
 f+='<g id="ph-electrons">';for(let j=0;j<count;j++){const p=photoelectronPoint(j,count,phase,m,s.voltage);f+=circle(p[0],p[1],5,ORANGE,'white',1);}f+='</g>';
 if(s.voltage!==0)f+=learningBadge(300,169,s.voltage>0?'+':'−',26,BLUE)+learningBadge(653,169,s.voltage>0?'−':'+',26,ORANGE);
 f+=circle(340,400,32,'#f4f8fc',BLUE,2.5)+label(340,409,'U',29,BLUE)+learningBadge(340,350,'可调电源',24,BLUE)+label(294,382,s.voltage>0?'+':s.voltage<0?'−':'',26,INK)+label(386,382,s.voltage>0?'−':s.voltage<0?'+':'',26,INK)+label(340,478,sense(s.voltage,'正向偏压','反向偏压','无偏压'),28,BLUE);
 f+='<rect x="520" y="360" width="230" height="130" rx="12" fill="#f3f7fa" stroke="#718fa7" stroke-width="2.5"/>'+label(635,345,'电流计',26,INK);
 const arc=[];for(let k=0;k<=40;k++){const a=(-150+120*k/40)*Math.PI/180;arc.push([635+48*Math.cos(a),440+48*Math.sin(a)]);}f+=path(arc,'#859dad',2);
 for(let j=0;j<=10;j++){const a=(-150+12*j)*Math.PI/180,r0=41;f+=line(635+r0*Math.cos(a),440+r0*Math.sin(a),635+48*Math.cos(a),440+48*Math.sin(a),INK,1.3);if(j%5===0)f+=label(635+65*Math.cos(a),448+65*Math.sin(a),j===0?'0':j===10?'大':'',24,MUTED);}
 const a=(-150+120*Math.min(1,m.current*1e9/50))*Math.PI/180;f+=arrow(635,440,635+39*Math.cos(a),440+39*Math.sin(a),ORANGE,3)+circle(635,440,4,INK,INK)+learningBadge(635,478,m.current>0?'I > 0':'I = 0',28,BLUE);
 return extraFigure(f,505,'单色光照射光电管；可调电源与电流计串联，电子由 K 向 A 发射').replace('class="gauss-diagram-scroll"','class="gauss-diagram-scroll ph-apparatus"');
}
function mountPhotoelectric(ctx){
 const initial=()=>({frequency:8,intensity:3,voltage:0,work:2.28,lightOn:true,animation:true});
 const s=initial();let revealed=false,expanded=false,phase=0,last=0,frame,curves=[];
 const materials={2.28:'钠',3:'理想材料 A',4.5:'理想材料 B'};
 $('#scene-tabs').innerHTML='';
 $('#controls').innerHTML='<h2>调节光源与外加电压</h2><p class="subline">光阴极 K 受光，收集极 A 接收电子。U 为 A 相对 K 的电压；正值加速收集，负值阻碍收集。</p>'+range('ph-frequency','照射光的频率 ν',s.frequency,3,15,.1,' ×10¹⁴ Hz')+range('ph-intensity','照射光强（相对值）',s.intensity,0,5,.1)+range('ph-voltage','外加电压 U',s.voltage,-5,5,.01,' V')+select('ph-work','光阴极材料',[[2.28,'钠'],[3,'理想材料 A'],[4.5,'理想材料 B']],s.work)+'<div class="button-row"><button class="button" id="ph-light">关闭光源</button><button class="button" id="ph-motion">暂停电子示意</button></div><div class="button-row ph-record-actions"><button class="button" id="ph-save">叠加当前曲线</button><button class="button" id="ph-clear">清除对照</button><button class="button" id="ph-reset">复位实验</button></div>';
 const theoryPanel=document.createElement('section');theoryPanel.id='ph-theory-panel';theoryPanel.setAttribute('id','ph-theory-panel');theoryPanel.className='study-panel ph-theory-panel';
 theoryPanel.innerHTML='<section class="ph-conclusion-heading"><h3>从实验规律到光子解释</h3><button class="button primary" id="x-reveal" aria-expanded="false" aria-controls="x-conclusion">点击得到结论</button></section><p class="ph-experiment-hint">每次只改变一个条件。保持频率不变比较光强，再保持光强不变比较频率；改变电压，寻找电流趋于饱和或归零的位置。</p><section id="x-conclusion" class="ph-conclusion" aria-live="polite" hidden></section><button class="button primary extra-derive" id="x-derive" aria-expanded="false" aria-controls="x-derivation" hidden>展开推导</button><section class="derivation-panel inline-derivation" id="x-derivation" hidden></section>';
 $('.below-workspace').prepend(theoryPanel);
 function conclusion(m){return '<h3>先归纳实验规律</h3><ol><li>对同一材料，固定高于截止频率的入射频率，增大光强，饱和光电流增大，遏止电压的大小不变。</li><li>对同一材料，在截止频率以上提高入射频率，遏止电压的大小增大。低于截止频率时，增强光照或增大集电电压也无法引发单光子光电发射。</li><li>发生光电发射后，随正向电压增大，光电流逐渐趋于饱和。反向电压足够大时，光电流降为零。零外加电压下也可以有光电流。</li></ol><h3>光电效应与光子解释</h3><p>光照金属表面使电子逸出的现象称为光电效应。光子能量为 hν。频率高于截止频率时，逸出电子的最大初动能为 hν − W，实际初动能可以更小。</p><p class="ph-conclusion-formula">hν = W + K<sub>max</sub></p><p class="ph-conclusion-formula">eU<sub>止</sub> = K<sub>max</sub>，ν₀ = W/h</p><p>发生光电发射时，使光电流恰好降为零所需的反向电压大小为 U<sub>止</sub>，此时 U = −U<sub>止</sub>。没有光电子逸出时，不能由零电流读出遏止电压。</p><div class="ph-parameter-explanation"><p>当前材料 '+materials[s.work]+'，'+(m.powerWatts===0?'当前没有入射光，无光电子逸出。':m.emits?(m.current?'ν > ν₀，有光电子到达收集极。':'ν > ν₀，有光电子逸出，但反向电压阻止了它们到达收集极。'):'ν ≤ ν₀，本模型中无可测的光电流。')+'</p></div><p class="ph-model-note">本页光强按固定面积的入射功率比较；改变频率时，固定功率下的光子到达率也会改变。示数使用固定量子效率和简化收集曲线，不把电流随频率的具体变化当作材料的普遍规律；未模拟暗电流、接触电势及响应时间。</p>';}
 function derivation(m){return '<h2>光子能量与光电流</h2>'+symbolicSteps([['光子能量','单个光子能量为 hν。逸出功 W 决定截止频率 ν₀ = W/h。'],['光电子的最大初动能',m.powerWatts===0?'无入射光，不能测定遏止电压。':m.emits?'K<sub>max</sub> = hν − W。反向电场恰好阻止最快的电子时，eU<sub>止</sub> = K<sub>max</sub>。':'hν ≤ W，不能得到正的最大初动能。此时不能由零电流读出遏止电压。'],['饱和电流','高于截止频率时，入射功率为 P，单位时间内到达的光子数为 P/(hν)。设量子效率为 η，则 I饱和 = ηeP/(hν)。'],['电流计读数',m.emitting?'I = I饱和 × 收集比例。随正向电压增大，收集比例趋于一。':'没有可收集的光电子，本模型中电流为零。']]);}
 function draw(){const m=P.photoelectricCircuit(s);$('#stage').innerHTML=photocellFigure(s,m,phase);
  const series=curves.map((c,i)=>{const points=[];for(let j=0;j<=200;j++){const U=-5+j*.05;points.push([U,P.photoelectricCircuit(Object.assign({},c,{voltage:U})).current*1e9]);}return{points,color:['#9470aa','#c58b44','#4c9689'][i],dash:'7 5'};});
  const points=[];for(let j=0;j<=200;j++){const U=-5+j*.05;points.push([U,P.photoelectricCircuit(Object.assign({},s,{voltage:U})).current*1e9]);}series.push({points,color:BLUE,dot:[s.voltage,m.current*1e9]});
  $('#stage').innerHTML+=extraChart(series,{title:'光电管的电流—电压曲线',xticks:['反向','','0','','正向'],xmin:-5,xmax:5,ymin:0,ymax:50,xlabel:'U / V（A 相对于 K）',ylabel:'I / nA'});
 relations(['外加电压',sense(s.voltage,'正向','反向','无偏压')],['电流计',!m.current?'无偏转':m.collection>.99?'接近饱和':'有偏转'],['照射频率',settingText('ph-frequency',s.frequency,3,15)],['照射光强',s.lightOn?settingText('ph-intensity',s.intensity,0,5):'关灯']);
  syncRange('ph-frequency',s.frequency,1,' ×10¹⁴ Hz');syncRange('ph-intensity',s.intensity,1);syncRange('ph-voltage',s.voltage,2,' V');$('#ph-work').value=s.work;
  $('#ph-light').textContent=s.lightOn?'关闭光源':'打开光源';$('#ph-motion').textContent=s.animation?'暂停电子示意':'继续电子示意';
  $('#x-reveal').textContent=revealed?'收起结论':'点击得到结论';$('#x-reveal').setAttribute('aria-expanded',String(revealed));$('#x-conclusion').hidden=!revealed;$('#x-conclusion').innerHTML=revealed?conclusion(m):'';$('#x-derive').hidden=!revealed;
  const panel=$('#x-derivation');panel.hidden=!(revealed&&expanded);panel.innerHTML=panel.hidden?'':derivation(m);dockDerivation('x-derive',panel);$('#x-derive').textContent=expanded?'收起推导':'展开推导';
 const desc=c=>materials[c.work]+' · '+'频率'+settingText('ph-frequency',c.frequency,3,15)+' · '+(!c.lightOn?'光源关闭':c.intensity?'光强'+settingText('ph-intensity',c.intensity,0,5):'光强为零');const legend=['<span><i></i>当前　'+desc(s)+'</span>'];curves.forEach((c,i)=>legend.push('<span><i style="background:'+['#9470aa','#c58b44','#4c9689'][i]+'"></i>对照 '+('ABC'[i])+'　'+desc(c)+'</span>'));
  setMeta('光电管实验装置','先操作观察，再归纳规律','光束及电子轨迹为慢放示意，曲线与示数采用简化光电管模型；紫外、红外光束用颜色作示意。',legend.join(''));
 }
 function parameter(){expanded=false;phase=0;draw();}
 for(const [id,key,event]of [['ph-frequency','frequency','input'],['ph-intensity','intensity','input'],['ph-voltage','voltage','input'],['ph-work','work','change']])$('#'+id)['on'+event]=function(){s[key]=+this.value;if(key==='work')curves=[];parameter();};
 $('#ph-light').onclick=function(){s.lightOn=!s.lightOn;parameter();};$('#ph-motion').onclick=function(){s.animation=!s.animation;draw();};$('#ph-reset').onclick=function(){Object.assign(s,initial());curves=[];revealed=false;expanded=false;phase=0;draw();};
 $('#ph-save').onclick=function(){const c={frequency:s.frequency,intensity:s.intensity,work:s.work,lightOn:s.lightOn};if(curves.some(a=>Object.keys(c).every(k=>a[k]===c[k]))){toast('这组条件已有对照曲线。');return;}if(curves.length>=3){toast('可保留 3 条对照曲线；请先清除对照。');return;}curves.push(c);draw();};$('#ph-clear').onclick=function(){curves=[];draw();};
 $('#x-reveal').onclick=function(){revealed=!revealed;if(!revealed)expanded=false;draw();};$('#x-derive').onclick=function(){if(!revealed)return;expanded=!expanded;draw();};
 function tick(now){const dt=last?Math.min((now-last)/1000,.05):0;last=now;if(s.animation&&!document.hidden){phase=(phase+dt*.45)%1;const m=P.photoelectricCircuit(s),dots=$$('#ph-electrons circle');dots.forEach((dot,j)=>{const p=photoelectronPoint(j,dots.length,phase,m,s.voltage);dot.setAttribute('cx',p[0]);dot.setAttribute('cy',p[1]);});}frame=requestAnimationFrame(tick);}
 draw();frame=requestAnimationFrame(tick);cleanup=function(){cancelAnimationFrame(frame);};
}

// Electron diffraction apparatus. The tilted and front views share one screen.
const mwRig={axis:205,slit:286,opening:1.12,min:42,max:158,low:1050,high:4200,limit:6000};
function mwArt(title){
 const g=cpCanvas(900,418,title);
 const {add,grad,rect,ell,path,ln,mid,ink,muted,blue,teal,white}=g;
 const fill=k=>'url(#mw-'+k+')';
 add('<defs>'+
  grad('mw-alloy',['#4a6986','#a0bacd','#f9fcff','#c9dbea','#8ba6bc','#415e78','#233e58'])+
  grad('mw-case',['#183958','#47759e','#7298bc','#456e95','#24486b','#122e47'])+
  grad('mw-gold',['#9f5011','#e7a549','#ffe6a0','#d7842a','#89400e'],1)+
  grad('mw-lip',['#64829d','#d5e5ee','#f5faff','#9ab1c3','#607c96'],1)+
  grad('mw-slab',['#294a6d','#4c7197','#8eafcc','#436487','#1d405f'],1)+
  grad('mw-knob',['#337ab9','#235c98','#184371'])+
  grad('mw-phosphor',['#143846','#071d2d','#0b293a','#142e3b'])+
  grad('mw-cone',['#1383bd25','#28ceab18','#4fd2b44c'],1)+
  '<radialGradient id="mw-spot"><stop stop-color="#fff"/><stop offset=".2" stop-color="#ecfff9"/><stop offset=".55" stop-color="#92ffdb" stop-opacity=".58"/><stop offset="1" stop-color="#a7ffde" stop-opacity="0"/></radialGradient>'+
  '<radialGradient id="mw-plate"><stop stop-color="#1d4a58"/><stop offset=".68" stop-color="#0b2837"/><stop offset="1" stop-color="#051726"/></radialGradient></defs>');
 const Y=mwRig.axis;
 function cylinder(x,n,y,r,rx,id,cap){
  path('M'+x+' '+(y-r)+'h'+n+'a'+rx+' '+r+' 0 0 1 0 '+(2*r)+'h-'+n+'a'+rx+' '+r+' 0 0 1 0 '+(-2*r)+'Z',fill(id),'#315675',1.15);
  ell(x+n,y,rx,r,cap||'#617f9c','#254966',1.3);
 }
 function gun(stop,slit,discrete=false){
  const y=Y;
  ell(106,290,82,12,'#234e7110');
  rect(70,237,58,44,5,fill('lip'));ell(99,279,29,7,'#6887a2');
  cylinder(48,98,y,43,17,'case','#7696ac');
  for(const x of [47,62,118,134]){
   path('M'+x+' '+(y-43)+'a17 43 0 0 0 0 86h7a17 43 0 0 1 0 -86Z',fill(x===62?'lip':'alloy'),'#32506b',.9);
  }
  ell(147,y,13,35,'#2e5372','#b1cada',1.7);
  cylinder(149,31,y,29,11,'alloy','#395577');
  cylinder(175,28,y,18,7,'case','#5d849e');ell(204,y,5,12,'#08233e','#c5d9e8',1.7);
  if(slit){mid(106,333,'电子枪',24,ink,600);return;}
  const r=4.2;
  ln(205,y,stop,y,'#4197dc3d',r*3);
  ln(205,y,stop,y,'#53b5f0',r);
  ln(205,y,stop,y,'#dbf6ff',2.1);
  if(discrete)add('<circle id="mw-pulse" cx="209" cy="205" r="10" fill="#54ceff" opacity="0"/>');
  else for(let i=218;i<stop-6;i+=21)ell(i,y,3.9,3.9,'#226fba','#d9f0ff',1);
  mid(106,333,'电子枪',24,ink,600);
 }
 return {...g,gun,fill};
}
function mwFoil(s,compact=false){
 const {add,rect,ell,path,ln,mid,ink,muted,teal,white,gun,fill,svg}=mwArt('电子通过多晶薄膜，荧光屏呈现同心衍射环。斜视图和正视图对应同一块荧光屏。');
 const Y=mwRig.axis,X=288,screen=499,face=735,radii=P.diffractionRadii(s);
 const rx=.31,scale=.86;
 add('<defs><g id="mw-detection">');
 if(s.single){
  add('<path id="mw-spots" stroke="#99ffdd" fill="none" stroke-width="2.5" stroke-linecap="round" opacity=".92" d=""/>'+
  '<circle id="mw-recent" cx="0" cy="0" r="4.8" fill="#fff8bd" stroke="#c0ffdd" visibility="hidden"/></g></defs>');
 }else{
  radii.forEach((r,j)=>{
   add('<g opacity="'+[1,.84,.68][j]+'">');
   for(const [w,c] of [[16,'#38ebbd0f'],[10,'#64edb923'],[5,'#55f8c764'],[2,'#b0ffda']])ell(0,0,r,r,'none',c,w);
   add('</g>');
  });
  ell(0,0,26,26,fill('spot'));ell(0,0,5,5,'#eefffa');
  add('</g></defs>');
 }
 // Screen housing and a faint cone construction for the continuous pattern.
 if(compact)add('<g transform="translate(10 -25) scale(.95)">');
 ell(screen,350,60,10,'#1e4e7110');
 rect(screen-14,314,34,29,2,fill('lip'));ell(screen+3,343,17,5,'#708ca4');
 ell(screen+12,Y,44,132,fill('alloy'),'#365b78',2);
 ell(screen,Y,45,132,fill('case'),'#345d75',2.5);
 ell(screen,Y,42,127,'#0d3542','#bdd5e5',2.2);
 add('<use href="#mw-detection" transform="translate('+screen+' '+Y+') scale('+(rx*scale)+' '+scale+')"/>');
 if(!s.single){
  const t=scale*radii[2];
  path('M'+X+' '+Y+'L'+screen+' '+(Y-t)+'a'+(rx*t)+' '+t+' 0 0 0 0 '+(2*t)+'Z',fill('cone'));
  for(const radius of [radii[0],radii[2]])for(const j of [-1,1])ln(X,Y,screen,Y+j*radius*scale,'#008374',1.9,'7 7');
  ln(X,Y,screen,Y,'#508caa',1.6,'5 5');
 }
 gun(X,false,s.single);
 ell(X+5,344,48,8,'#234e7115');
 rect(X-11,291,23,47,3,fill('lip'));ell(X,339,25,6,'#8ba5b7','#618399',1.2);
 const pane='M259 113L312 84L312 289L259 318Z';
 path('M312 84L320 89V294L312 289Z','#ae6428','#8f5016',1.4);
 path('M259 318L267 323L320 294L312 289Z','#99541a');
 path(pane,fill('gold'),'#a15b19',1.6);
 // Flat, differently oriented grains distinguish a polycrystalline film.
 add('<g transform="translate(259 113) skewY(-28.72)">');
 for(let j=0;j<10;j++)for(let i=0;i<3;i++){
  const x=i*17.6,y=j*20.45,odd=(i+j)%2;
  path('M'+x+' '+y+'h17.6v20.45h-17.6Z',odd?'#fffbe22b':'#c16c1821','#fff2c176',.65);
  path('M'+x+' '+y+'l17.6 20.45v-20.45Z',odd?'#8b4b2324':'#f9e4b628');
 }
 add('</g>');ell(X,Y,11,15,fill('spot'));
 mid(287,57,'多晶薄膜',24,'#995619',600);mid(screen,384,'荧光屏',24,ink,600);
 if(compact)add('</g><g transform="translate(-451 309)">');
 else{ln(551,193,573,193,'#7d9db9',2,'4 4');ln(551,216,573,216,'#7d9db9',2,'4 4');}
 rect(577,47,316,316,18,'#b8c9d9','#648198',1.4);
 rect(582,52,306,306,15,fill('plate'),'#14354f',2);
 add('<use href="#mw-detection" transform="translate('+face+' '+Y+')"/>');
 for(const x of [598,872])for(const y of [69,341]){ell(x,y,4,4,'#587180');ln(x-2,y,x+2,y,'#172e42',1.3)}
 mid(face,397,s.single?'正视图 · 落点累积':'正视图 · 电子衍射环',25,ink,600);
 if(compact)add('</g>');
 return compact?svg().replace('viewBox="0 0 900 418"','viewBox="0 0 568 732"'):svg();
}

function mwSlit(s,compact=false){
 const {add,rect,ell,path,ln,mid,lab,math,arrow,ink,muted,blue,teal,orange,white,gun,fill,svg}=mwArt('单缝远场衍射。两侧第一暗纹对齐右侧强度曲线的两个零点。拖动任一挡板改变缝宽。');
 const {axis:y,slit:x,opening}=mwRig;
 const a=s.width*opening*.5,screen=compact?498:596,ymax=151,base=compact?574:684,w=compact?112:147,br=compact?710:862;
 const model=P.slitProfile(s),h=model.half;
 // Identical screen ordinates feed radiance, curve and dark-fringe markers.
 let stops='',d='',centre='';
 const samples=[];
 for(let i=-ymax;i<=ymax;i++)samples.push(i);
 for(let t=-1;t<=1;t+=2)samples.push(t*h);
 samples.sort((a,b)=>a-b);
 for(const z of samples){
  const I=model.intensity(z),xx=base+w*I;
  const pt=xx.toFixed(2)+' '+(y+z).toFixed(3);
  d+=(d?'L':'M')+pt;
  if(Math.abs(z)<=h)centre+=(centre?'L':'M')+pt;
  stops+='<stop offset="'+((z+ymax)/(2*ymax)).toFixed(6)+'" stop-color="#81ffd3" stop-opacity="'+Math.pow(I,.46).toFixed(4)+'"/>';
 }
 add('<defs><linearGradient id="mw-stripes" x1="0" y1="0" x2="0" y2="1">'+stops+'</linearGradient></defs>');
 // Parallel illumination at the aperture. The drawn width is exaggerated.
 rect(201,y-97,67,194,4,'#edf7ff');
 for(let k=-2;k<=2;k++){
  const lineY=y+k*40;
  arrow(205,lineY,247,lineY,k===0?'#2878b8':'#73afd7',k===0?3.8:2.4,12);
 }
 if(!compact)gun(x-2,true);
 path('M'+x+' '+y+'L'+screen+' '+(y-h)+'V'+(y+h)+'Z',fill('cone'));
 ln(x+8,y,screen,y,'#769eb1',1.8,'7 7');
 for(const j of [-1,1])ln(x,y,screen,y+j*h,'#008876',2.4,'8 6');
 const edgeX=x+49;
 ln(edgeX,y-a,edgeX,y+a,orange,2.8);
 ln(edgeX-9,y-a,edgeX+9,y-a,orange,2.6);ln(edgeX-9,y+a,edgeX+9,y+a,orange,2.6);
 math(edgeX+12,y-a-23,'b',29,'#ae570d');
 const top=y-h;
 const leader=compact?390:458;
 mid(leader,61,'一级暗纹',23,teal,600);
 path('M'+leader+' 73V'+Math.max(78,top-25)+'L'+(screen-47)+' '+(top-4),'none',teal,1.7);
 const r=screen-33;
 rect(r-10,y-ymax-10,85,ymax*2+20,8,fill('lip'),'#64869f',1.5);
 rect(r-6,y-ymax-6,77,ymax*2+12,6,'#092739');
 rect(r,y-ymax,65,2*ymax,3,fill('stripes'));
 ln(base,y-ymax-5,base,y+ymax+5,'#8aacc7',1.7);
 ln(base,y,base+w+3,y,'#a8c2da',1.5,'4 5');
 path(d+'Z','#d2e6f560');path(centre+'Z','#7ab4db44');path(d,'none','#1a609c',3.4);
 for(const j of [-1,1]){
  const t=y+j*h;
  ln(r-20,t,br+6,t,'#4a758a',1.6,'6 6');
  ell(base,t,3.9,3.9,'#e59440',white,1);
 }

 ln(br,y-h,br,y+h,orange,2.5);
 for(const j of [-1,1])path('M'+br+' '+(y+j*h)+'l-6 '+(-j*Math.min(13,.68*h))+'h12Z',orange);
 mid(br-(compact?91:81),30,'中央亮纹宽度',22,'#ad5819',600);
 path('M'+(br-10)+' 35L'+br+' 46V'+(y-h-9),'none',orange,1.6);
 mid(screen,397,'屏上条纹',24,ink,600);
 mid(base+w/2+7,397,'相对强度',24,ink,600);
 mid(x,397,'可调狭缝',24,ink,600);
 for(const j of [-1,1]){
  const upper=j<0,inner=y+j*a,out=y+j*161,from=Math.min(inner,out),height=Math.abs(out-inner);
  add('<g data-jaw="'+j+'" style="cursor:ns-resize">');
  path('M'+(x+18)+' '+from+'l11 -6v'+height+'l-11 6Z','#1c3d57');
  rect(x-21,from,40,height,3,fill('slab'),'#385a77',1);
  path('M'+(x-20)+' '+inner+'h39l10 -6h-39Z',upper?'#345475':'#97b9d1','#274d70',.9);
  ln(x-14,from+5,x-14,from+height-6,'#bed7ee',1.5);
  const gy=inner+j*21;
  rect(x-39,gy-16,78,32,9,fill('knob'),'#0f4675',1.4);
  ln(x-28,gy-13,x+28,gy-13,'#68aad7',1.4);
  for(let k=-1;k<=1;k++)ln(x+8*k,gy-7,x+8*k,gy+7,'#f6fcff',2.5);
  const hint=out-j*13;
  arrow(x,hint-j*20,x,hint,white,3.4,10);
  rect(x-48,from-5,96,height+10,6,'transparent');
  add('</g>');
 }
 return compact?svg().replace('viewBox="0 0 900 418"','viewBox="201 0 533 418"'):svg();
}

function mountMatterWave(ctx){
 const s={voltage:1800,width:75,single:false};
 const stage=$('#stage'),ctrl=$('#controls'),work=$('.workspace');
 work.classList.add('mw-lab');
 const compact=window.matchMedia?.('(max-width: 650px)');
 const notes=document.createElement('section');notes.className='study-panel mw-notes';
 notes.innerHTML='<div class="mw-summary"><h3>观察结论</h3>'+lessonButton('x-reveal','点击得到结论')+'<p hidden id="x-conclusion" aria-live="polite"></p></div>'+
  '<button type="button" id="x-derive" class="button" aria-expanded="false" aria-controls="x-derivation">展开推导</button><div class="mw-steps" hidden id="x-derivation"></div>';
 $('.below-workspace').prepend(notes);
 const derive=$('#x-derive'),steps=$('#x-derivation'),reveal=$('#x-reveal'),conclusion=$('#x-conclusion');
 let mode='wave',drag=null,raf=0,last=0,carry=0,number=0,hits='',recent=[0,0],radii=null;
 function toggle(open){
  steps.hidden=!open;derive.textContent=open?'收起推导':'展开推导';derive.setAttribute('aria-expanded',String(open));
 }
 function resetNotes(){toggle(false);reveal.hidden=false;conclusion.hidden=true;conclusion.textContent='';}
 derive.onclick=()=>toggle(steps.hidden);
 reveal.onclick=()=>{
  conclusion.textContent=mode==='wave'?'在同一装置中，加速电压越高，电子的动量越大，德布罗意波长越短，衍射环的半径越小。单次探测得到一个局域落点，大量落点的分布显示出波动性。':
  '保持入射波长不变，狭缝越窄，电子通过狭缝时的位置范围越小。两条一级暗纹之间的中央亮纹越宽，横向动量的分布也越宽。';
  reveal.hidden=true;conclusion.hidden=false;
 };
 function copy(){
  resetNotes();
  const wave=mode==='wave';
  $('#lesson-banner').innerHTML=wave?
   '<div class="banner-formulas"><span>λ = h/p = h/√(2mₑeU)</span></div><p>电子从静止经电压 U 加速，穿过多晶薄膜后形成衍射环。这里采用非相对论近似。</p>':
   '<div class="banner-formulas"><span>Δx Δp<sub>x</sub> ≥ ℏ/2</span><span>b sin θ₁ = λ</span></div><p>观察电子单缝衍射，用一级暗纹的位置比较横向动量分布的宽窄。</p>';
  steps.innerHTML=(wave?[
   ['加速后的动量','电子的动能 K = eU = p²/(2mₑ)，所以 p = √(2mₑeU)。'],
   ['德布罗意波长','λ = h/p = h/√(2mₑeU)。改变加速电压时，波长与 √U 成反比。'],
   ['从波长到环半径','多晶薄膜中同一组晶面的间距为 d。对一级衍射，2d sin θ = λ，散射角为 2θ。屏距为 L 时，环半径 R = L tan(2θ)，小角度下 R ≈ Lλ/d。不同取向的微晶共同形成环。']
  ]:[
   ['狭缝对位置的限制','取垂直于狭缝长边的方向为 x 轴，缝宽 b 给出电子通过狭缝时的横向定位尺度。'],
   ['一级暗纹与中央亮纹','对均匀照明的理想单缝，远场强度满足 I/I₀ = (sin α/α)²，α = πb sin θ/λ。第一暗纹满足 b sin θ₁ = λ。屏距为 L 时，中央亮纹宽度为 2L tan θ₁。'],
   ['横向动量的尺度','由 p = h/λ 得 p sin θ₁ = h/b。减小 b，横向动量分布展宽。b 和 h/b 是尺度估计，不能直接用作标准差。标准差定义的不确定关系为 Δx Δpₓ ≥ ℏ/2。']
  ]).map(([title,body])=>'<div><h3>'+title+'</h3><p>'+body+'</p></div>').join('');
 }
 function stop(){
  if(raf)cancelAnimationFrame(raf);
  raf=0;last=0;carry=0;
 }
 function clearHits(){number=0;hits='';recent=[0,0];}
 function setStatus(){
  if(mode!=='wave')return;
  const full=number===mwRig.limit;
  $('#m-auto').textContent=raf?'暂停发射':full?'重新发射':s.single&&number?'继续发射':'逐个发射电子';
  $('#m-auto').setAttribute('aria-pressed',String(!!raf));
  $('#m-count').textContent=s.single?('已记录 '+number.toLocaleString('zh-CN')+' 个落点'):'完整衍射图样';
  $('#m-prompt').textContent=full?'本轮发射结束，可清空落点后再试。':raf?'先慢后快地逐个累积，随时可暂停。':s.single?'可单发一个电子，或继续逐个累积。':'改变电压观察环半径，也可逐个发射。';
  $('#m-single').disabled=full;$('#m-full').disabled=!s.single;
 }
 function paintHits(){
  const cloud=$('#mw-spots'),spot=$('#mw-recent');if(!cloud||!spot)return;
  cloud.setAttribute('d',hits||'M0 0');
  spot.setAttribute('cx',recent[0]);spot.setAttribute('cy',recent[1]);
  spot.setAttribute('visibility',number&&number<120?'visible':'hidden');
  $('#m-count').textContent='已记录 '+number.toLocaleString('zh-CN')+' 个落点';
 }
 function appendHits(n){
  const end=Math.min(mwRig.limit,number+n);
  while(number<end){
   const [x,y]=P.electronHit(radii);recent=[x.toFixed(2),y.toFixed(2)];
   hits+='M'+recent.join(' ')+'h.015';number++;
  }
  paintHits();
  if(number<10 && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
   $('#mw-pulse')?.animate?.([{opacity:1},{opacity:0}],{duration:175});
  }
 }
 function tick(t){
  if(!raf||mode!=='wave')return;
  if(document.hidden){stop();setStatus();return;}
  const dt=last?Math.min(.09,(t-last)/1000):0;last=t;
  const rate=number<9?5:number<52?36:number<300?155:365;
  carry+=dt*rate;
  if(carry>=1){const n=Math.floor(carry);carry-=n;appendHits(n);}
  if(number>=mwRig.limit){stop();setStatus();return;}
  raf=requestAnimationFrame(tick);
 }
 function beam(){
  if(!s.single||number===mwRig.limit){s.single=true;clearHits();draw();}
 }
 function renderBeamControls(){
  $('#m-auto').onclick=()=>{
   if(raf)stop();
   else{beam();if(!number)appendHits(1);raf=requestAnimationFrame(tick);}
   setStatus();
  };
  $('#m-single').onclick=()=>{stop();beam();appendHits(1);setStatus();};
  $('#m-clear').onclick=()=>{stop();clearHits();s.single=true;draw();};
  $('#m-full').onclick=()=>{stop();s.single=false;clearHits();draw();};
 }
 function draw(){
  const wave=mode==='wave';
  $('#m-voltage').value=s.voltage;
  describeSetting('m-voltage',settingText('m-voltage',s.voltage,mwRig.low,mwRig.high));
  if(wave){
   radii=P.diffractionRadii(s);
   stage.innerHTML=mwFoil(s,compact?.matches);
   if(s.single)paintHits();
   setStatus();
  }else{
   $('#m-width').value=s.width;
   describeSetting('m-width',s.width<70?'较窄':s.width<111?'适中':'较宽');
   stage.innerHTML=mwSlit(s,compact?.matches);
  }
 }
 function show(which){
  stop();drag=null;mode=which;
  const wave=mode==='wave';
  work.classList.toggle('mw-slit',!wave);
  extraTabs([['wave','电子的德布罗意波'],['slit','狭缝与不确定关系']],mode,k=>{if(mode!==k)show(k)});
  ctx.setQuiz(wave?'matterwave':'matterwave/slit');copy();
  const voltage=range('m-voltage','加速电压 U',s.voltage,mwRig.low,mwRig.high,10);
  ctrl.innerHTML=wave?
   '<h2>改变加速电压</h2>'+voltage+'<div class="mw-status"><strong id="m-count"></strong><p id="m-prompt"></p></div>'+
   lessonButton('m-auto','逐个发射电子',true)+'<div class="mw-row">'+lessonButton('m-single','单发一个')+lessonButton('m-clear','清空落点')+'</div>'+
   '<div class="mw-row">'+lessonButton('m-full','完整图样')+lessonButton('m-reset','复位')+'</div>':
   '<h2>调整狭缝</h2>'+range('m-width','狭缝宽度 b',s.width,mwRig.min,mwRig.max,1)+voltage+
   '<div class="mw-status"><strong>比较两条一级暗纹</strong><p>保持电压不变，拉近两块挡板。观察橙色双箭头和中央峰的宽度。</p></div>'+
   '<div class="mw-row">'+lessonButton('m-narrow','窄缝')+lessonButton('m-wide','宽缝')+lessonButton('m-reset','复位')+'</div>';
  $('#m-voltage').oninput=function(){
   const u=+this.value;if(u===s.voltage)return;
   s.voltage=u;clearHits();draw();
  };
  if(wave)renderBeamControls();
  else{
   $('#m-width').oninput=function(){changeWidth(+this.value);};
   $('#m-narrow').onclick=()=>changeWidth(mwRig.min);
   $('#m-wide').onclick=()=>changeWidth(mwRig.max);
  }
  $('#m-reset').onclick=()=>{stop();s.single=false;s.voltage=1800;s.width=75;clearHits();resetNotes();draw();};
  setMeta(wave?'电子衍射实验':'电子单缝衍射',wave?'观察荧光屏上的衍射环。':'上下拖动任一蓝色手柄。',
   wave?'斜视图和正视图对应同一块荧光屏。调压会清空旧落点。环的亮度与发射节奏仅作示意。':
   '条纹与曲线按屏上位置对齐，峰值归一化。缝宽和衍射角已放大，暗弱条纹的亮度已增强。','');
  $('#legend').hidden=true;$('#results').hidden=true;draw();
 }
 function changeWidth(b){
  const value=Math.max(mwRig.min,Math.min(mwRig.max,Math.round(b)));
  if(value===s.width)return;
  s.width=value;draw();
 }
 function position(e){
  const root=stage.querySelector('svg'),p=root.createSVGPoint();p.x=e.clientX;p.y=e.clientY;
  return p.matrixTransform(root.getScreenCTM().inverse()).y;
 }
 function down(e){
  if(mode!=='slit'||drag||e.button!==0)return;
  const jaw=e.target.closest('[data-jaw]');if(!jaw)return;
  drag={id:e.pointerId,which:+jaw.getAttribute('data-jaw'),y:position(e),b:s.width};
  stage.setPointerCapture(e.pointerId);e.preventDefault();
 }
 function move(e){
  if(!drag||e.pointerId!==drag.id)return;
  changeWidth(drag.b+(position(e)-drag.y)*drag.which*2/mwRig.opening);
  e.preventDefault();
 }
 function up(e){if(drag&&drag.id===e.pointerId){if(e.type==='pointerup')move(e);drag=null;}}
 stage.addEventListener('pointerdown',down);stage.addEventListener('pointermove',move);
 for(const type of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(type,up);
 compact?.addEventListener?.('change',draw);
 cleanup=()=>{stop();drag=null;compact?.removeEventListener?.('change',draw);
  stage.removeEventListener?.('pointerdown',down);stage.removeEventListener?.('pointermove',move);
  for(const type of ['pointerup','pointercancel','lostpointercapture'])stage.removeEventListener?.(type,up);
 };
 show('wave');
}

// All three layers share exactly the same horizontal coordinate.
function wellLayout(compact){
 const W=compact?548:880,L=compact?88:132,R=W-54;
 return {W,L,R,D:R-L,X:u=>L+u*(R-L)};
}
function wellFigure(s,compact){
 const {W,L,R,D,X}=wellLayout(compact);
 const {add,rect,ell,ln,path,mid,math,arrow,grad,ink,blue,svg}=cpCanvas(W,574,'一维无限深势阱，n = '+s.n+'。上方是多次位置测量的落点，中间是实波函数，下方是概率密度和区间面积。');
 const green='#007e79',purple='#7546b5',amber='#bd5714',white='#fff';
 const X0=X(s.u),A=X(s.a),B=X(s.b),zero=281,floor=492;
 const axisLabel=compact?25:24;
 const val=u=>P.wellState(s.n,u);
 const wave=u=>zero-val(u).psi*49;
 const density=u=>floor-val(u).density*60;
 const trace=(fn,a=0,b=1)=>{
  const count=Math.max(12,Math.ceil(480*(b-a)));
  let d='';
  for(let j=0;j<=count;j++){
   const u=a+(b-a)*j/count;
   d+=(j?'L':'M')+X(u).toFixed(2)+' '+fn(u).toFixed(2);
  }
  return d;
 };
 const under=(fn,y,a=0,b=1)=>trace(fn,a,b)+'L'+X(b)+' '+y+'H'+X(a)+'Z';
 const fill=id=>'url(#sq-'+id+')';
 add('<defs>'+
  grad('sq-alloy',['#435f82','#a9c8de','#eaf5ff','#8dabca','#3e6389'],1)+
  grad('sq-side',['#5a80a2','#173458','#0f2950'])+
  grad('sq-cavity',['#0c2845','#133f64','#194c71','#10385e','#0a2949'])+
  grad('sq-glass',['#ffffff50','#548dc124','#e6f8ff54'])+
  grad('sq-base',['#c8dce8','#6d91ac','#3d617f','#9db8cc'])+
  grad('sq-mist',['#a4deff92','#e9f5ff53'])+
  grad('sq-sea',['#82d7cbbd','#d7f5f098'])+
  grad('sq-area',['#f69737e8','#ffcf87cf'])+
  '<clipPath id="sq-inside"><rect x="'+L+'" y="51" width="'+D+'" height="110"/></clipPath></defs>');
 // Shallow oblique supports frame a front-facing measurement strip. Only x
 // encodes a measured coordinate, the vertical jitter is independent.
 const slant=13;
 const wall=(x,w)=>{
  path('M'+x+' 29l13 -11h'+w+'l-13 11Z','#d0e4f3','#6a8cac',1.2);
  path('M'+(x+w)+' 29l13 -11v158l-13 11Z',fill('side'),'#2e5576',1);
  rect(x,29,w,158,3,fill('alloy'),'#507194',1.4);
  ln(x+5,34,x+5,181,'#deeffa',1.3);
  for(const y of [41,175]){
   ell(x+w/2,y,3.9,3.9,'#4a6884','#d2e6f4',1);
   ln(x+w/2-1.9,y,x+w/2+1.9,y,'#b6cde1',1.3);
  }
 };
 ell((L+R)/2,188,D*.5+25,8,'#253e5a13');
 rect(L-7,163,D+18,22,3,fill('base'),'#456582',1.1);
 wall(L-25,25);
 path('M'+L+' 51l'+slant+' -11H'+(R+slant)+'l-13 11Z',fill('glass'),'#83b5d3',1.6);
 rect(L,51,D,110,1,fill('cavity'),'#3a6985',1.9);
 for(let i=1;i<16;i++)ln(X(i/16),52,X(i/16),161,'#8cd4ff1c',.9);
 for(let j=0;j<3;j++)ln(L,79+j*27,R,79+j*27,'#c6f3ff14',1);
 ln(L,53,R,53,'#94dbfb',2);
 ln(L,160,R,160,'#99d3f1',2.4);
 path('M'+L+' 161H'+R+'v8H'+L+'Z',fill('glass'));
 add('<g clip-path="url(#sq-inside)"><path id="sq-glow" d="" stroke="#3bbfff" opacity=".22" stroke-linecap="round" stroke-width="6" fill="none"/>'+
  '<path id="sq-hits" d="" stroke="#bdfbff" opacity=".94" stroke-linecap="round" stroke-width="3.1" fill="none"/>'+
  '<circle id="sq-last" r="6" fill="#fff4a8" stroke="#f6bd51" stroke-width="2" visibility="hidden"/></g>');
 wall(R,25);
 const left=compact?31:53;
 if(compact){mid(left,101,'位置',23,ink,600);mid(left,132,'测量',23,ink,600);}
 else {mid(left,100,'位置',24,ink,600);mid(left,131,'测量',24,ink,600);}
 for(const t of [.25,.5,.75])ln(X(t),203,X(t),floor,'#dbe7f1',1.6,'5 6');
 for(const x of [L,R])ln(x,190,x,floor,'#93afc4',1.7,'6 5');
 if(!compact){mid(left+7,247,'波函数',24,ink,600);mid(left+7,413,'概率密度',23,ink,600);}
 math(left+(compact?7:6),zero+8,'ψ(x)',compact?26:28,blue);
 math(left+(compact?7:6),compact?429:454,'ρ(x)',compact?26:28,green);
 if(!compact)math(left+3,482,'= |ψ|²',23,green);
 const pen='#718ba4';
 for(const y of [zero,floor]){
  arrow(L-6,y,R+31,y,pen,2,12);
  math(R+39,y+7,'x',axisLabel,ink);
 }
 path(under(wave,zero),fill('mist'));
 path(trace(wave),'none',blue,4.4);
 path(under(density,floor),fill('sea'));
 if(s.a<s.b)add('<path id="sq-shaded" d="'+under(density,floor,s.a,s.b)+'" fill="'+fill('area')+'"/>');
 path(trace(density),'none',green,4.4);
 for(let i=1;i<s.n;i++){
  const z=X(i/s.n);
  for(const y of [zero,floor])ell(z,y,4.7,4.7,white,pen,2);
 }
 math(L-19,floor+17,'0',axisLabel,ink);
 math(R+33,floor+30,'L',axisLabel,ink);
 // The vertical cursor is a position marker, not an electron trajectory.
 ln(X0,41,X0,floor,white,5);
 ln(X0,41,X0,floor,purple,2.5,'7 5');
 for(const y of [wave(s.u),density(s.u)])ell(X0,y,7.8,7.8,purple,white,2.7);
 const handleX=Math.max(L+24,Math.min(R-24,X0));
 add('<g data-sq="u">');
 ln(handleX,32,X0,43,purple,2.8);
 rect(handleX-24,5,48,32,9,'#efe7ff',purple,1.8);
 math(handleX,29,'x₀',25,purple);
 rect(handleX-32,0,64,56,4,'transparent');
 add('</g>');
 // Hit plane covers the shared plot, with interval grips painted on top.
 add('<rect x="'+L+'" y="42" width="'+D+'" height="454" data-sq="track" fill="transparent"/>');
 for(const [key,x,j] of [['a',A,-1],['b',B,1]]){
  const h=x+23*j;
  add('<g data-sq="'+key+'">');
  ln(x,Math.min(density(s[key]),floor-15),x,floor,amber,3.1);
  ln(x,floor,x,510,amber,2.4);ln(x,510,h,528,amber,2.4);
  ell(x,floor,4.8,4.8,amber,white,1);
  rect(h-21,528,42,39,9,'#fff2dc',amber,2);
  math(h,556,key,29,amber);
  rect(h-23,512,46,62,5,'transparent');
  add('</g>');
 }
 return svg();
}
function mountProbability(ctx){
 const initial={n:2,u:.75,a:.6,b:.9},s={...initial},limit=4000,grid=1200;
 const stage=$('#stage'),compact=window.matchMedia?.('(max-width: 650px)');
 let layout=wellLayout(compact?.matches),points=[],hits='',recent=false,raf=0,last=0,carry=0;
 $('.workspace').classList.add('mw-lab','well-lab');
 $('#scene-tabs').hidden=true;$('#results').hidden=true;$('#legend').hidden=true;
 $('#lesson-banner').innerHTML='<div class="banner-formulas"><span>ρ(x) = |ψ(x)|²</span></div><p>波函数的模平方表示位置概率密度。这里选用实波函数，直接平方就能得到下方的曲线。</p>';
 setMeta('一维无限深势阱','拖动 x₀ 对照曲线，拖动 a、b 选取区间。','每次测量一个同样制备的粒子。模拟落点的横坐标表示位置，纵向仅为错开显示。切换定态会重新抽样。','');
 const controls=$('#controls'),button=lessonButton;
 controls.setAttribute('aria-label','定态、位置测量和区间选择');
 controls.innerHTML='<div class="sq-part"><div class="sq-top"><b>选择定态</b>'+button('sq-reset','复位')+'</div>'+
  '<div class="mw-row sq-n">'+[1,2,3,4].map(n=>button('sq-n'+n,'n = '+n)).join('')+'</div></div>'+
  '<div class="sq-part"><div class="sq-top"><b>模拟位置测量</b><span id="sq-count"></span></div>'+
  '<div class="sq-buttons">'+button('sq-one','测量一次')+button('sq-run','连续测量')+button('sq-clear','清空')+'</div></div>'+
  '<div class="sq-part sq-probe">'+range('sq-u','观察位置 x₀',s.u*grid,0,grid,1)+
  '<div class="sq-values"><span id="sq-psi"></span><i>→</i><span id="sq-rho"></span></div></div>'+
  '<div class="sq-part sq-interval"><div class="sq-top"><b>区间概率</b><span id="sq-prob"></span></div>'+
  '<div class="sq-meter" aria-hidden="true"><i id="sq-fraction"></i></div>'+
  range('sq-a','左端点 a',s.a*grid,0,grid,1)+range('sq-b','右端点 b',s.b*grid,0,grid,1)+
  '<div class="mw-row">'+button('sq-half','左半区')+button('sq-center','中间一半')+button('sq-all','全区间')+'</div></div>';
 const notes=document.createElement('section');notes.className='study-panel mw-notes sq-notes';
 notes.innerHTML='<div class="mw-summary"><h3>观察结论</h3>'+button('x-reveal','点击得到结论')+
  '<p hidden id="x-conclusion" aria-live="polite">实波函数可以取负值，平方后概率密度总是非负。比较等宽的窄区间，曲线下的面积越大，多次测量时落点通常越多。即使在峰顶，把区间缩成一个点，面积也会变为零。</p></div>'+
  '<button type="button" id="x-derive" class="button" aria-expanded="false" aria-controls="x-derivation">展开推导</button>'+
  '<div class="mw-steps" hidden id="x-derivation">'+
   '<div><h3>① 波函数</h3><p>阱宽为 L，在 0 ≤ x ≤ L 内，选取定态的实值空间波函数</p><p>ψₙ(x) = √(2/L) sin(nπx/L)</p><p>两壁处和阱外 ψₙ = 0。</p></div>'+
   '<div><h3>② 平方得到概率密度</h3><p>ρₙ(x) = |ψₙ(x)|²</p><p>= (2/L) sin²(nπx/L)</p><p>波函数为零的位置，概率密度也为零。</p></div>'+
   '<div><h3>③ 面积表示区间概率</h3><p>P(a ≤ x ≤ b) = ∫<sub>a</sub><sup>b</sup> ρₙ(x) dx</p><p>在整个势阱内，∫<sub>0</sub><sup>L</sup> ρₙ(x) dx = 1。橙色面积占总面积的比例，就是粒子出现在所选区间的概率。</p></div></div>';
 $('.below-workspace').prepend(notes);
 const derive=$('#x-derive'),steps=$('#x-derivation'),reveal=$('#x-reveal'),conclusion=$('#x-conclusion');
 function toggle(open){steps.hidden=!open;derive.textContent=open?'收起推导':'展开推导';derive.setAttribute('aria-expanded',String(open));}
 derive.onclick=()=>toggle(steps.hidden);
 reveal.onclick=()=>{reveal.hidden=true;conclusion.hidden=false;};
 const pointPath=([u,y])=>'M'+layout.X(u).toFixed(2)+' '+y.toFixed(2)+'h.01';
 function paint(){
  for(const id of ['#sq-glow','#sq-hits'])$(id).setAttribute('d',hits||'M0 0');
  const latest=$('#sq-last'),p=points[points.length-1];
  if(p&&recent){
   latest.setAttribute('cx',layout.X(p[0]));latest.setAttribute('cy',p[1]);
  }
  latest.setAttribute('visibility',p&&recent?'visible':'hidden');
  $('#sq-count').textContent='已测 '+points.length+' 次';
  $('#sq-one').disabled=points.length>=limit||!!raf;
  $('#sq-run').disabled=points.length>=limit;
  $('#sq-run').textContent=points.length>=limit?'已达上限':raf?'暂停测量':'连续测量';
  $('#sq-run').setAttribute('aria-pressed',String(!!raf));
  $('#sq-clear').disabled=!points.length&&!raf;
 }
 function stop(){if(raf)cancelAnimationFrame(raf);raf=0;last=0;carry=0;}
 function batch(count,mark=false){
  recent=mark;
  for(let i=0;i<count&&points.length<limit;i++){
   const p=[P.wellSample(s.n),60+Math.random()*92];
   points.push(p);hits+=pointPath(p);
  }
  if(points.length>=limit)stop();
 }
 function resample(count){
  stop();points=[];hits='';batch(count);
 }
 function tick(now){
  const dt=last?Math.min(100,now-last):0;last=now;
  carry+=dt*(points.length<20 ? .008 : points.length<100 ? .045 : .21);
  if(carry>=1){
   const n=Math.floor(carry);carry-=n;batch(n,points.length<20);paint();
  }
  if(raf)raf=requestAnimationFrame(tick);
 }
 function where(u){
  if(u===0)return '左壁';if(u===1)return '右壁';if(u===.5)return '正中';
  return u<.5?'左半区':'右半区';
 }
 function draw(){
  stage.innerHTML=wellFigure(s,compact?.matches);paint();
  for(let n=1;n<=4;n++)$('#sq-n'+n).setAttribute('aria-pressed',String(s.n===n));
  const m=P.wellState(s.n,s.u),pr=P.wellInterval(s.n,s.a,s.b);
  const mark=!m.psi?'节点':Math.abs(m.density-2)<1e-10?'密度峰':'';
  for(const k of ['u','a','b']){
   const id='sq-'+k;$('#'+id).value=Math.round(s[k]*grid);
   describeSetting(id,where(s[k])+(k==='u'&&mark?' · '+mark:''));
  }
  $('#sq-psi').textContent='ψ(x₀) '+(m.psi===0?'=':m.psi<0?'<':'>')+' 0';
  $('#sq-rho').textContent='ρ(x₀) '+(m.psi===0?'=':'>')+' 0';
  $('#sq-prob').textContent=s.a===s.b?'为零':s.a===0&&s.b===1?'等于 1':Math.abs(pr-.5)<1e-11?'恰好一半':pr<.5?'小于一半':'大于一半';
  $('#sq-fraction').style.width=pr*100+'%';
 }
 function update(k,u,snap=false){
  if(snap){
   const at=Math.round(2*s.n*u)/(2*s.n);
   if(Math.abs(u-at)*layout.D<6)u=at;
  }
  const v=Math.max(k==='b'?s.a:0,Math.min(k==='a'?s.b:1,Math.round(u*grid)/grid));
  s[k]=v;draw();
 }
 const off=attachDrag(([x],target)=>{
  const el=target.closest?.('[data-sq]');if(!el)return null;
  const key=el.getAttribute('data-sq');
  if(key==='track'){update('u',(x-layout.L)/layout.D,true);return {key:'u',offset:0};}
  return {key,offset:x-layout.X(s[key])};
 },(held,[x])=>update(held.key,(x-held.offset-layout.L)/layout.D,true));
 for(const k of ['u','a','b'])$('#sq-'+k).oninput=function(){update(k,Number(this.value)/grid);};
 for(let n=1;n<=4;n++)$('#sq-n'+n).onclick=()=>{
  if(s.n===n)return;
  s.n=n;resample(points.length);draw();
 };
 for(const [id,a,b] of [['half',0,.5],['center',.25,.75],['all',0,1]])$('#sq-'+id).onclick=()=>{s.a=a;s.b=b;draw();};
 $('#sq-clear').onclick=()=>{resample(0);paint();};
 $('#sq-one').onclick=()=>{batch(1,true);paint();};
 $('#sq-run').onclick=()=>{
  if(raf)stop();else{batch(1,true);if(points.length<limit)raf=requestAnimationFrame(tick);}
  paint();
 };
 const reset=()=>{Object.assign(s,initial);toggle(false);reveal.hidden=false;conclusion.hidden=true;resample(750);draw();};
 $('#sq-reset').onclick=reset;
 function resize(){layout=wellLayout(compact?.matches);hits=points.map(pointPath).join('');draw();}
 compact?.addEventListener?.('change',resize);
 cleanup=()=>{off();stop();compact?.removeEventListener?.('change',resize);};
 reset();
}

function blackbodyObservation(temperature,preset){
 const um=P.blackbody(temperature).peak*1e6;
 const band=um<.38?'紫外':um<=.75?'可见光':um<1.4?'近红外':um>=8&&um<=14?'长波红外':'红外';
 const info={
  sun:['可见光的绿光区','接近白光','太阳在整个可见光波段都有较强辐射，各种颜色的光叠加后接近白光。','#fffcef'],
  filament:['近红外','暖黄白光','灯丝的辐射峰在可见光之外。可见部分中长波成分较强，所以灯光偏暖。','#ffcf8d'],
  metal:['红外','暗红色辉光','红热金属的辐射主要集中在红外波段。可见光中，红光比其他颜色更容易被看见。','#a33725'],
  human:['长波红外','红外热像仪可见','肉眼看不到人体发出的长波红外辐射。热像仪把辐射信号转换成图像，颜色由仪器赋予。',null],
  room:['长波红外','红外热像仪可见','日常看到的主要是物体反射的光。要观察它自身发出的热辐射，可以用红外热像仪。',null]
 };
 const [region,eye,detail,swatch]=preset?info[preset.id]:temperature<700?[band,'无明显可见辉光','自身热辐射主要位于红外波段，可用相应波段的红外探测器观察。',null]:
  [band,temperature<1300?'暗红色':temperature<2300?'橙红色':temperature<4000?'暖黄白色':'近白色','人眼看到的颜色取决于整个可见波段的辐射分布，单凭谱峰位置无法确定颜色。',temperature<1300?'#9f3727':temperature<2300?'#f39650':temperature<4000?'#ffcc8d':'#fffcef'];
 return {name:preset?preset.name:'自定温度',region,eye,detail,swatch};
}
function blackbodyPlot(temperature,mode,compare,revealed){
 const L=120,R=810,T=100,B=418,H=535,logMin=-1,logMax=Math.log10(50);
 const X=um=>L+(Math.log10(um)-logMin)/(logMax-logMin)*(R-L);
 const Y=v=>mode==='shape'?B-v/1.08*(B-T):B-(Math.log10(Math.max(v,1e-300))+6)/15*(B-T);
 const visibleLeft=X(.38),visibleRight=X(.75);
 let f='<defs><clipPath id="bb-plot-clip"><rect x="'+L+'" y="'+T+'" width="'+(R-L)+'" height="'+(B-T)+'"/></clipPath><linearGradient id="bb-visible-band">';
 for(let nm=380;nm<=750;nm+=10)f+='<stop offset="'+((X(nm/1000)-visibleLeft)*100/(visibleRight-visibleLeft))+'%" stop-color="'+P.wavelengthColor(nm)+'"/>';
 f+='</linearGradient></defs><rect x="'+visibleLeft+'" y="'+T+'" width="'+(visibleRight-visibleLeft)+'" height="'+(B-T)+'" fill="url(#bb-visible-band)" opacity=".13"/>';
 f+=label(L,36,mode==='shape'?'Mλ / Mλ,max（各曲线峰值归一化）':'光谱辐出度 Mλ',26,INK,'start')+label(X(.18),79,'紫外',24,MUTED)+label((visibleLeft+visibleRight)/2,79,'可见',24,INK)+label(X(5),79,'红外',24,MUTED);
 const xticks=[.1,.2,.5,1,2,5,10,20,50];
 for(const um of xticks)f+=line(X(um),T,X(um),B,'#e2eaf1',1);
 if(mode==='shape')for(const v of [0,.25,.5,.75,1])f+=line(L,Y(v),R,Y(v),'#e2eaf1',1)+label(L-18,Y(v)+8,v===0?'0':v===1?'峰值':'',24,MUTED,'end');
 else for(const exp of [-6,-3,0,3,6,9])f+=line(L,Y(Math.pow(10,exp)),R,Y(Math.pow(10,exp)),'#e2eaf1',1);
 const curves=compare?blackbodyPresets.filter(p=>p.temperature!==temperature).map(p=>({temperature:p.temperature,color:p.color})):[];
 curves.push({temperature,color:INK,current:true});
 f+='<g clip-path="url(#bb-plot-clip)">';
 for(const curve of curves){const peak=P.blackbody(curve.temperature).peakPerMicron,points=[];for(let j=0;j<=540;j++){const um=Math.pow(10,logMin+(logMax-logMin)*j/540),m=P.planckExitance(um*1e-6,curve.temperature)*1e-6,v=mode==='shape'?m/peak:m;points.push([X(um),Y(v)]);}f+=path(points,curve.color,curve.current?3.8:2.2,curve.current?null:'7 4');}
 if(revealed){const m=P.blackbody(temperature),x=X(m.peak*1e6),y=Y(mode==='shape'?1:m.peakPerMicron);f+=line(x,y,x,B,INK,1.8,'7 5')+circle(x,y,6,INK,'white',2);}
 f+='</g>'+line(L,T,L,B,INK,1.8)+line(L,B,R,B,INK,1.8)+label(455,502,'波长 λ（对数刻度）',26,INK);
 if(revealed)f+=label(X(P.blackbody(temperature).peak*1e6),458,'λₘₐₓ',25,INK);
 return extraFigure(f,H,'普朗克黑体波长光谱；阴影带为可见光区');
}
function mountBlackbody(ctx){
 const s={temperature:5800,mode:'absolute',compare:false};
 $('#scene-tabs').innerHTML='';
 $('#results').hidden=true;
 $('.workspace').classList.add('bb-auto');
 $('#controls').innerHTML='<h2>选择辐射体</h2><div class="bb-presets">'+blackbodyPresets.map(p=>'<button type="button" class="bb-preset" data-bb-preset="'+p.id+'" aria-pressed="'+(p.temperature===s.temperature)+'"><b>'+p.name+'</b></button>').join('')+'</div>'+range('bb-temperature','温度 T',s.temperature,250,6500,1)+
  '<section id="bb-observation" class="bb-observation" aria-live="polite"></section>';
 const display=document.createElement('div');display.className='bb-display';
 display.innerHTML=select('bb-mode','曲线显示方式',[['absolute','光谱辐出度（对数刻度）'],['shape','比较峰位（峰值归一化）']],s.mode)+'<label class="bb-compare"><input type="checkbox" id="bb-compare">叠加其他预设曲线</label><p class="bb-scale-note" id="bb-scale-note"></p>';
 $('.visual-panel').append(display);
 const theory=document.createElement('section');theory.className='study-panel bb-theory';theory.setAttribute('id','bb-theory');
 theory.innerHTML='<h2>从热辐射到能量子</h2><div class="bb-law"><div><h3>普朗克黑体辐射公式</h3><div class="bb-planck" role="math" aria-label="M 下标 lambda，等于 2πhc 平方，除以 lambda 五次方乘 exp(hc 除以 lambda kB T) 减一"><div class="bb-equation-lhs">M<sub>λ</sub>(T) =</div><div class="bb-fraction"><div class="bb-fraction-numerator">2πhc²</div><div class="bb-fraction-denominator">λ⁵[exp(hc/(λk<sub>B</sub>T)) − 1]</div></div></div></div><div><p>M<sub>λ</sub>(T) 是黑体的光谱辐出度，表示单位面积、单位波长间隔内的辐射功率。</p><p>h 是普朗克常量，k<sub>B</sub> 是玻尔兹曼常量，c 是真空光速。</p></div></div><div class="bb-key"><div><b>能量量子化</b><strong>ε = hν</strong>频率越高，每份能量越大。</div><div><b>维恩位移定律</b><strong>λ<sub>max</sub>T = b</strong>温度升高，谱峰移向短波。</div><div><b>斯特藩–玻尔兹曼定律</b><strong>M = σT⁴</strong>总辐出度与 T 的四次方成正比。</div></div>';
 $('.below-workspace').prepend(theory);
 const thinking=document.createElement('section');thinking.className='study-panel bb-thinking';thinking.setAttribute('id','bb-thinking');thinking.innerHTML='<span class="bb-thinking-kicker">再想一步</span><h2>为什么在宏观世界，我们很少考虑能量的量子化？</h2><p>对于一个肉眼可见的弹簧振子，怎样比较它的机械能与相邻能级间隔？</p><button class="button primary" id="bb-thinking-toggle" aria-expanded="false" aria-controls="bb-thinking-answer">查看思考答案</button><div id="bb-thinking-answer" hidden></div>';
 $('.below-workspace').append(thinking);
 let thoughtOpen=false;
 function draw(){
  const preset=blackbodyPresets.find(p=>p.temperature===s.temperature);
  $('#stage').innerHTML=blackbodyPlot(s.temperature,s.mode,s.compare,true);
  syncRange('bb-temperature',s.temperature,0,' K');
  $$('[data-bb-preset]').forEach(b=>{const active=!!preset&&preset.id===b.dataset.bbPreset;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
  $('#bb-scale-note').textContent=s.mode==='shape'?'每条曲线按自己的峰值归一化，适合比较峰位和谱形，不能据此比较总辐射功率。':'横、纵轴均采用对数刻度。浅色带表示可见光的大致范围。';
  const o=blackbodyObservation(s.temperature,preset);
  $('#bb-observation').innerHTML='<h3>'+o.name+'</h3><p class="bb-region">谱峰位于'+o.region+'</p><div class="bb-appearance">'+(o.swatch?'<span class="bb-glow" style="--bb-glow:'+o.swatch+'" aria-hidden="true"></span>':'<span class="bb-infrared" aria-hidden="true">IR</span>')+'<b>'+o.eye+'</b></div><p>'+o.detail+'</p><p class="bb-rule">λ<sub>max</sub> = b/T　　 M = σT⁴</p>';
  const legends=['<span><i style="background:'+INK+'"></i>当前温度</span>'];if(s.compare)for(const p of blackbodyPresets)if(p.temperature!==s.temperature)legends.push('<span><i style="background:'+p.color+'"></i>'+p.name+'</span>');
  setMeta('温度与黑体辐射光谱','按单位波长间隔表示','',legends.join(''));
  $('#stage-caption').hidden=true;
 }
 $$('[data-bb-preset]').forEach(b=>b.onclick=function(){s.temperature=blackbodyPresets.find(p=>p.id===b.dataset.bbPreset).temperature;draw();});
 $('#bb-temperature').oninput=function(){s.temperature=+this.value;draw();};
 $('#bb-mode').onchange=function(){s.mode=this.value;draw();};
 $('#bb-compare').onchange=function(){s.compare=this.checked;draw();};
 $('#bb-thinking-toggle').onclick=function(){thoughtOpen=!thoughtOpen;this.setAttribute('aria-expanded',String(thoughtOpen));this.textContent=thoughtOpen?'收起思考答案':'查看思考答案';const answer=$('#bb-thinking-answer');answer.hidden=!thoughtOpen;if(!thoughtOpen){answer.innerHTML='';return;}
 answer.innerHTML='<div class="bb-thought-answer"><ol><li><b>弹簧振子的机械能</b><p class="bb-math">E = ½k<sub>s</sub>A²</p></li><li><b>频率与能级间隔</b><p class="bb-math">ν = (1/2π)√(k<sub>s</sub>/m)，ΔE = hν</p></li><li><b>比较两者</b><p class="bb-math">N ≈ E/(hν) ≫ 1，ΔE/E ≪ 1</p></li></ol><p class="bb-thought-conclusion">日常可见的弹簧振动通常处在很高的激发态。相邻能级间隔远小于机械能，也小于常规实验能分辨的能量变化，因此宏观上可把能量近似看成连续的。</p><p class="bb-model-note">量子谐振子的能级为 E<sub>n</sub> = (n + ½)hν。在高激发态下，零点能对上述比较的影响很小。</p></div>';
 };
 draw();
}

route();
})();
