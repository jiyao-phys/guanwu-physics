/* SI calculations. Rendering is separate from the physical model. */
(function(root) {
  'use strict';
  const EPS0 = 8.8541878128e-12;
  const E = 1.602176634e-19;
  const H = 6.62607015e-34;
  const C0 = 299792458;
  const MP = 1.67262192369e-27;
  const K = 1 / (4 * Math.PI * EPS0);
  function field(charges, x, y, z) {
    z = z || 0;
    let ex = 0, ey = 0, ez = 0;
    for (const charge of charges) {
      const dx = x - charge.x, dy = y - charge.y, dz = z - (charge.z || 0);
      const r = Math.hypot(dx, dy, dz);
      if (r < 1e-9) return {x:NaN,y:NaN,z:NaN,magnitude:Infinity};
      const factor = K * charge.q * 1e-9 / (r*r*r);
      ex += factor*dx; ey += factor*dy; ez += factor*dz;
    }
    return {x:ex,y:ey,z:ez,magnitude:Math.hypot(ex,ey,ez)};
  }
  function sphereFlux(charges, radius) {
    const on = charges.some(function(q){return Math.abs(Math.hypot(q.x,q.y,q.z||0)-radius)<1e-8;});
    if (on) return {valid:false, enclosed:NaN, flux:NaN};
    const enclosed = charges.filter(function(q){return Math.hypot(q.x,q.y,q.z||0)<radius;})
      .reduce(function(sum,q){return sum+q.q;},0);
    return {valid:true,enclosed:enclosed,flux:enclosed*1e-9/EPS0};
  }
  function radial(model, x) {
    if (x<=0) throw new RangeError('r/R must be positive');
    if(model==='shell') return Math.abs(x-1)<1e-10 ? NaN : x<1?0:1/(x*x);
    if(model==='line') return 1/x;
    if(model==='cylinder') return x<=1?x:1/x;
    if(model==='plane') return 1;
    return x<=1?x:1/(x*x);
  }
  function gaussSurfaceFits(model,surface){
    if(!['sphere','shell','line','cylinder','plane'].includes(model))return false;
    if(model==='plane')return surface==='cylinder'||surface==='box';
    return surface===((model==='line'||model==='cylinder')?'cylinder':'sphere');
  }
  function gaussModel(model,r){
    if(!['sphere','shell','line','cylinder','plane'].includes(model)||!Number.isFinite(r)||r<=0)throw new RangeError('Invalid Gauss model or distance');
    const R=1,L=1,A=1,Q=1e-9,lambda=1e-9,rho=1e-9,sigma=1e-9;
    let enclosed,reference;
    if(model==='sphere'){enclosed=Q*Math.min(r*r*r,1);reference=K*Q;}
    else if(model==='shell'){enclosed=r<1?0:Q;reference=K*Q;}
    else if(model==='line'){enclosed=lambda*L;reference=lambda/(2*Math.PI*EPS0);}
    else if(model==='cylinder'){enclosed=rho*Math.PI*Math.min(r*r,R*R)*L;reference=rho*R/(2*EPS0);}
    else{enclosed=sigma*A;reference=sigma/(2*EPS0);}
    const valid=!(model==='shell'&&Math.abs(r-R)<1e-10);
    return {r:r,R:R,L:L,A:A,enclosed:enclosed,reference:reference,valid:valid,
      field:valid?reference*radial(model,r):NaN};
  }
  const MU0=4*Math.PI*1e-7; // Classroom approximation in SI units.
  function magneticField(wires,x,y){
    let bx=0,by=0;
    for(const w of wires){const dx=x-w.x,dy=y-w.y,r2=dx*dx+dy*dy;if(r2<1e-16&&w.I!==0)return{x:NaN,y:NaN,magnitude:Infinity};if(w.I===0)continue;const f=MU0*w.I/(2*Math.PI*r2);bx-=f*dy;by+=f*dx;}
    return {x:bx,y:by,magnitude:Math.hypot(bx,by)};
  }
  function ampereCircle(wires,R,orientation){
    if(!Number.isFinite(R)||R<=0||![1,-1].includes(orientation))throw new RangeError('Invalid loop');
    if(wires.some(function(w){return w.I!==0&&Math.abs(Math.hypot(w.x,w.y)-R)<1e-9;}))return{valid:false,enclosed:NaN,circulation:NaN};
    const enclosed=orientation*wires.filter(function(w){return Math.hypot(w.x,w.y)<R;}).reduce(function(t,w){return t+w.I;},0);
    return {valid:true,enclosed:enclosed,circulation:MU0*enclosed};
  }
  function amperePathFits(model,kind){
    if(!['wire','shell','solid','coax','solenoid','toroid','sheet'].includes(model))return false;
    return kind===(['solenoid','sheet'].includes(model)?'rectangle':'circle');
  }
  function ampereModel(model,x){
    if(!['wire','shell','solid','coax','solenoid','toroid','sheet'].includes(model)||!Number.isFinite(x)||x<=0)throw new RangeError('Invalid Ampere model or distance');
    const R=.1,L=.2,I=5,n=200,N=40,K=40,r=R*x;
    let enclosed,field,valid=true;
    if(model==='wire'){enclosed=I;field=MU0*I/(2*Math.PI*r);}
    if(model==='shell'){valid=Math.abs(x-1)>1e-9;enclosed=x<1?0:I;field=x<1?0:MU0*I/(2*Math.PI*r);}
    if(model==='solid'){enclosed=I*Math.min(x*x,1);field=MU0*enclosed/(2*Math.PI*r);}
    if(model==='coax'){enclosed=x<=1?I*x*x:x<=2?I:x<2.5?I*(2.5*2.5-x*x)/(2.5*2.5-4):0;field=MU0*enclosed/(2*Math.PI*r);}
    if(model==='solenoid'){valid=Math.abs(x-1)>1e-9;enclosed=x<1?n*L*I:0;field=x<1?MU0*n*I:0;}
    if(model==='toroid'){valid=Math.abs(x-1)>1e-9&&Math.abs(x-2)>1e-9;enclosed=x>1&&x<2?N*I:0;field=MU0*enclosed/(2*Math.PI*r);}
    if(model==='sheet'){enclosed=K*L;field=MU0*K/2;}
    return{model:model,x:x,r:r,R:R,L:L,I:I,n:n,N:N,K:K,enclosed:enclosed,field:valid?field:NaN,valid:valid};
  }

  function capacitor(s) {
    const A=s.area*1e-4,d=s.gap*1e-3,t=(s.thickness===undefined?s.gap:s.thickness)*1e-3;
    if(![A,d,t,s.kappa,s.fill].every(Number.isFinite)||A<=0||d<=0||t<0||t>d+1e-12||s.kappa<1||s.fill<0||s.fill>1)throw new RangeError('Invalid capacitor geometry');
    if(s.constraint==='q'&&(!Number.isFinite(s.fixedQ)||s.fixedQ<0))throw new RangeError('Invalid stored charge');
    const slab=Math.min(t,d),bare=EPS0*A/d,effectiveGap=d-slab+slab/s.kappa;
    const uncovered=EPS0*A*(1-s.fill)/d,covered=EPS0*A*s.fill/effectiveGap,capacitance=uncovered+covered;
    const voltage=s.constraint==='q'?s.fixedQ/capacitance:12,charge=s.constraint==='q'?s.fixedQ:capacitance*voltage;
    return {C:capacitance,Q:charge,U:voltage,W:.5*capacitance*voltage*voltage,E:voltage/d,
      bare:bare,uncovered:uncovered,covered:covered,thickness:slab,effectiveGap:effectiveGap,
      uncoveredField:s.fill<1?voltage/d:null,
      coveredAirField:s.fill>0&&slab<d?voltage/effectiveGap:null,
      dielectricField:s.fill>0&&slab>0?voltage/(s.kappa*effectiveGap):null};
  }

  function particle(s) {
    const v=s.speed*1e6, b=s.field, charge=s.sign*E, angle=s.angle*Math.PI/180;
    if (b<=0 || v<=0) throw new RangeError('Use positive speed and magnetic-field magnitude');
    const omega=charge*b/MP, T=2*Math.PI/Math.abs(omega);
    const vp=v*Math.sin(angle), vz=s.angle===90?0:v*Math.cos(angle);
    const radius=Math.abs(vp/omega), pitch=vz*T;
    return {v:v,vp:vp,vz:vz,omega:omega,T:T,r:radius,h:pitch,K:.5*MP*v*v,
      F:Math.abs(charge)*vp*b};
  }
  function particlePoint(s, turns) {
    const m=particle(s), t=turns*m.T, phase=m.omega*t;
    return {x:m.vp*Math.sin(phase)/m.omega,y:m.vp*(Math.cos(phase)-1)/m.omega,z:m.vz*t,
      vx:m.vp*Math.cos(phase),vy:-m.vp*Math.sin(phase),vz:m.vz};
  }
  // Orthographic camera on a right-handed frame. The field is along +z.
  // t counts turns about the middle of the visible interval. Changing theta
  // changes the orbit, never the camera or the units per screen distance.
  function particleScene(s,yaw=-69,roll=-48){
    const m=particle(s),a=yaw*Math.PI/180,b=roll*Math.PI/180;
    const sn=Math.sin(a),cs=Math.cos(a),cb=Math.cos(b),sb=Math.sin(b);
    const scale=128*E*.2/(MP*1e6),radius=m.r*scale,pitch=m.h*scale;
    // Clip a finite track at the viewport, with the same time window at
    // parallel entry regardless of field. The orthographic scale stays fixed.
    const span=1.5+(s.field/.2-1)*1.5*Math.pow(m.vz/m.v,4);
    const half=cs<1e-5?1.5:Math.min(span,(348-radius*Math.abs(sn))/Math.max(pitch*cs,1e-10));
    const project=(x,y,z)=>{
      const side=-x*sb+y*cb;
      return [cs*z-sn*side,x*cb+y*sb,sn*z+cs*side];
    };
    const at=t=>{
      const phase=2*Math.PI*t,X=Math.sin(phase),Y=Math.cos(phase),sign=s.sign;
      const p=project(radius*X,sign*radius*Y,pitch*t);
      const vp=m.vp/m.v,vz=m.vz/m.v;
      return {p,axis:pitch*t*cs,velocity:project(vp*Y,-sign*vp*X,vz),
        along:project(0,0,vz),across:project(vp*Y,-sign*vp*X,0),
        force:project(-vp*X,-sign*vp*Y,0),depth:(-X*sb+sign*Y*cb)*Math.min(1,cs*3)};
    };
    return {m,at,project,radius,pitch,half,sn,cs};
  }

  function level(n) {
    if(!Number.isInteger(n)||n<1)throw new RangeError('n must be a positive integer');
    return -13.6/(n*n);
  }
  function transition(ni,nf) {
    const ei=level(ni), ef=level(nf), delta=ei-ef, energy=Math.abs(delta);
    return {ei:ei,ef:ef,delta:delta,energy:energy,type:delta>0?'emission':delta<0?'absorption':'none',
      lambda:energy?H*C0/(energy*E)*1e9:null,frequency:energy?energy*E/H:null,ionization:-ei};
  }
  function levelPair(upper,lower){
    if(!Number.isInteger(upper)||!Number.isInteger(lower)||lower<1||upper<=lower)throw new RangeError('Upper level must be above lower level');
    const m=transition(upper,lower);
    return Object.assign({},m,{upper:upper,lower:lower,photonJ:m.energy*E,waveNumberM:1e9/m.lambda,waveNumberCm:1e7/m.lambda});
  }
  function wavelengthColor(nm) {
    if(nm<380||nm>750||nm===null)return '#8e9fae';
    let r=0,g=0,b=0;
    if(nm<440){r=(440-nm)/60;b=1;}
    else if(nm<490){g=(nm-440)/50;b=1;}
    else if(nm<510){g=1;b=(510-nm)/20;}
    else if(nm<580){r=(nm-510)/70;g=1;}
    else if(nm<645){r=1;g=(645-nm)/65;}
    else r=1;
    return 'rgb('+[r,g,b].map(function(v){return Math.round(255*Math.pow(v,.8));}).join(',')+')';
  }
  const api={EPS0:EPS0,E:E,H:H,C0:C0,MP:MP,K:K,field:field,sphereFlux:sphereFlux,radial:radial,gaussModel:gaussModel,gaussSurfaceFits:gaussSurfaceFits,
    MU0:MU0,magneticField:magneticField,ampereCircle:ampereCircle,amperePathFits:amperePathFits,ampereModel:ampereModel,
    capacitor:capacitor,particle:particle,particleScene:particleScene,particlePoint:particlePoint,level:level,transition:transition,levelPair:levelPair,wavelengthColor:wavelengthColor};
  // New learning models use SI internally; point-source input charges are in nC.
  const ME=9.1093837139e-31;
  function potential(charges,x,y){
    let v=0;for(const q of charges){if(!q.q)continue;const r=Math.hypot(x-q.x,y-q.y);if(r<1e-9)return NaN;v+=K*q.q*1e-9/r;}return v;
  }
  function induction(s){
    if(!(s.duration>0&&s.area>0&&s.N>=1&&s.R>0))throw new RangeError('Invalid induction parameters');
    const t=s.phase*s.duration,phi0=s.B*s.area;let phi,rate;
    if(s.mode==='flat'){phi=phi0;rate=0;}
    else if(s.mode==='down'){phi=phi0*(1-s.phase);rate=-phi0/s.duration;}
    else if(s.mode==='sin'){phi=phi0*Math.cos(2*Math.PI*s.phase);rate=-phi0*2*Math.PI/s.duration*Math.sin(2*Math.PI*s.phase);}
    else{phi=phi0*s.phase;rate=phi0/s.duration;}
    const emf=-s.N*rate;
    return {t,phi,rate,emf,current:s.closed?emf/s.R:0};
  }
  function movingRod(s){
    const emf=s.B*s.L*s.v; // B points into the page; CCW is positive.
    return {emf,current:s.closed?emf/s.R:0,flux:-s.B*s.L*s.x,rate:-s.B*s.L*s.v};
  }
  function conductingSphere(E0,R,x,y){
    const r=Math.hypot(x,y);if(Math.abs(r-R)<1e-8)return {valid:false};
    if(r<R)return {valid:true,ex:0,ey:0,magnitude:0,V:0};
    const a=R*R*R/(r*r*r),ex=E0*(1+a*(3*x*x/(r*r)-1)),ey=3*E0*a*x*y/(r*r);
    return {valid:true,ex,ey,magnitude:Math.hypot(ex,ey),V:-E0*x*(1-a)};
  }
  function conductingShell(s,r){
    const a=.45,b=.75,q=s.q*1e-9,Q=s.Q*1e-9,inner=-q,outer=s.grounded?0:Q+q;
    if(!(r>0)||Math.abs(r-a)<1e-8||Math.abs(r-b)<1e-8)return {valid:false,inner,outer};
    const region=r<a?'cavity':r<b?'metal':'outside';
    const field=region==='cavity'?K*q/(r*r):region==='metal'?0:K*outer/(r*r);
    const V=region==='cavity'?K*(q/r-q/a+outer/b):region==='metal'?K*outer/b:K*outer/r;
    return {valid:true,inner,outer,total:inner+outer,field,V,region,a,b};
  }
  function photoelectric(s){
    const nu=s.frequency*1e14,photonEV=H*nu/E,excess=photonEV-s.work,emits=excess>1e-12;
    const kinetic=emits?excess:0,power=s.power*1e-9,quantumEfficiency=.2;
    return {nu,photonEV,threshold:s.work*E/H,emits,kinetic,stopping:emits?kinetic:null,
      saturation:emits?quantumEfficiency*E*power/(H*nu):0,speed:emits?Math.sqrt(2*kinetic*E/ME):0,quantumEfficiency};
  }
  function matterWave(s){
    if(!(s.voltage>0&&s.width>0))throw new RangeError('Positive accelerating voltage and slit width required');
    const kinetic=E*s.voltage,p=Math.sqrt(2*ME*kinetic),lambda=H/p,width=s.width*1e-9;
    return {p,lambda,speed:p/ME,kinetic,width,spread:H/width,firstMinimum:lambda<=width?Math.asin(lambda/width):null};
  }
  function slitIntensity(s,sinTheta){const m=matterWave(s),z=Math.PI*m.width*sinTheta/m.lambda;return Math.abs(z)<1e-10?1:Math.pow(Math.sin(z)/z,2);}
  Object.assign(api,{ME,potential,induction,movingRod,conductingSphere,conductingShell,photoelectric,matterWave,slitIntensity});

  // Representative lattice spacings for three diffraction cones. The same
  // wavelength is used for both experiments. Screen distances are display scales.
  function diffractionRadii(s) {
    const lambda=matterWave(s).lambda;
    return [1,Math.SQRT2,Math.sqrt(3)].map(g=>{
      const d=2e-10/g;
      return 365*Math.tan(2*Math.asin(lambda/(2*d)));
    });
  }
  function slitProfile(s) {
    const model=matterWave(s),L=130000;
    const half=L*Math.tan(model.firstMinimum);
    function intensity(y){
      const sin=y/Math.hypot(L,y),z=Math.PI*model.width*sin/model.lambda;
      return Math.abs(z)<1e-10?1:(Math.sin(z)/z)**2;
    }
    return {half,intensity};
  }
  function electronHit(radii,rng=Math.random) {
    const f=rng(),angle=rng()*2*Math.PI;
    const ring=f<.115?0:f<.45?radii[0]:f<.74?radii[1]:radii[2];
    const z=Math.sqrt(-2*Math.log(Math.max(1e-12,rng())))*Math.cos(2*Math.PI*rng());
    const r=f>.975?130*Math.sqrt(rng()):Math.min(137,Math.abs(ring+(ring?2.1:3.6)*z));
    return [r*Math.cos(angle),r*Math.sin(angle)];
  }
  Object.assign(api,{diffractionRadii,slitProfile,electronHit});

  // M_lambda is hemispherical spectral exitance per metre, not radiance.
  const KB=1.380649e-23,WIEN_X=4.965114231744276;
  const WIEN_B=H*C0/(KB*WIEN_X),STEFAN=2*Math.pow(Math.PI,5)*Math.pow(KB,4)/(15*Math.pow(H,3)*C0*C0);
  function planckExitance(wavelength,temperature){
    if(!(Number.isFinite(wavelength)&&wavelength>0&&Number.isFinite(temperature)&&temperature>0))throw new RangeError('Positive finite wavelength and temperature are required');
    const x=H*C0/(wavelength*KB*temperature);
    const logDen=x>50?x+Math.log1p(-Math.exp(-x)):Math.log(Math.expm1(x));
    return Math.exp(Math.log(2*Math.PI*H*C0*C0)-5*Math.log(wavelength)-logDen);
  }
  function blackbody(temperature){
    if(!(Number.isFinite(temperature)&&temperature>0))throw new RangeError('Positive finite absolute temperature is required');
    const peak=WIEN_B/temperature;
    return {temperature,peak,peakPerMicron:planckExitance(peak,temperature)*1e-6,total:STEFAN*Math.pow(temperature,4)};
  }
  function springQuanta(mass,springConstant,amplitude){
    if(!(Number.isFinite(mass)&&mass>0&&Number.isFinite(springConstant)&&springConstant>0&&Number.isFinite(amplitude)&&amplitude>0))throw new RangeError('Positive finite oscillator parameters required');
    const frequency=Math.sqrt(springConstant/mass)/(2*Math.PI),energy=.5*springConstant*amplitude*amplitude,quantum=H*frequency;
    return {frequency,energy,quantum,count:energy/quantum,relativeStep:quantum/energy};
  }
  Object.assign(api,{KB,WIEN_B,STEFAN,planckExitance,blackbody,springQuanta});

  // Illustrative photocell response. The collection law is phenomenological,
  // not a material-specific measured I-V curve or a consequence of Einstein's law alone.
  function photoelectricCircuit(s){
    if(!(Number.isFinite(s.frequency)&&s.frequency>0&&Number.isFinite(s.intensity)&&s.intensity>=0&&Number.isFinite(s.work)&&s.work>0&&Number.isFinite(s.voltage)))throw new RangeError('Finite physical photocell parameters required');
    const lightOn=s.lightOn!==false,powerWatts=lightOn?s.intensity*1e-7:0;
    const base=photoelectric({frequency:s.frequency,power:powerWatts*1e9,work:s.work});
    const emitting=base.emits&&powerWatts>0,headroom=base.emits?Math.max(0,s.voltage+base.stopping):0;
    const collection=emitting?Math.pow(-Math.expm1(-headroom/.65),2):0;
    return Object.assign({},base,{lightOn,powerWatts,emitting,collection,current:base.saturation*collection});
  }
  Object.assign(api,{photoelectricCircuit});

  // Hydrogen Coulomb eigenstates in atomic units. The spin factor decouples here.
  const HYDROGEN_MAX_N = 4;
  function factorial(n) {
    let f = 1;
    for (let i = 2; i <= n; i++) f *= i;
    return f;
  }
  function laguerre(order, alpha, x) {
    if (order === 0) return 1;
    let previous = 1, value = 1 + alpha - x;
    for (let k = 2; k <= order; k++) {
      const next = ((2*k - 1 + alpha - x)*value - (k - 1 + alpha)*previous)/k;
      previous = value;
      value = next;
    }
    return value;
  }
  function associatedLegendre(ell, m, x) {
    let diagonal = 1;
    const sine = Math.sqrt(Math.max(0, 1 - x*x));
    for (let k = 1; k <= m; k++) diagonal *= -(2*k - 1)*sine;
    if (ell === m) return diagonal;
    let previous = diagonal, value = (2*m + 1)*x*diagonal;
    for (let k = m + 2; k <= ell; k++) {
      const next = ((2*k - 1)*x*value - (k + m - 1)*previous)/(k - m);
      previous = value;
      value = next;
    }
    return value;
  }
  function hydrogenState(n, ell, m, spin) {
    if (!Number.isInteger(n) || n < 1 || n > HYDROGEN_MAX_N ||
        !Number.isInteger(ell) || ell < 0 || ell >= n ||
        !Number.isInteger(m) || Math.abs(m) > ell || Math.abs(spin) !== .5) {
      throw new RangeError('Invalid hydrogen quantum numbers');
    }
    const absM = Math.abs(m);
    const normalization = Math.pow(2/n, 1.5) *
      Math.sqrt(factorial(n - ell - 1)/(2*n*factorial(n + ell)));
    const angularNormalization = (2*ell + 1)/(4*Math.PI) *
      factorial(ell - absM)/factorial(ell + absM);
    function radialSquared(r) {
      const rho = 2*r/n;
      const amplitude = normalization * Math.exp(-rho/2) * rho**ell *
        laguerre(n - ell - 1, 2*ell + 1, rho);
      return amplitude*amplitude;
    }
    return {
      energyEV: level(n),
      angularMomentum: Math.sqrt(ell*(ell + 1)),
      angularProjection: m,
      spinProjection: spin,
      radialNodes: n - ell - 1,
      radialProbability(r) { return r*r*radialSquared(r); },
      density(x, y, z) {
        const r = Math.hypot(x, y, z);
        const angular = associatedLegendre(ell, absM, r ? z/r : 1);
        return radialSquared(r)*angularNormalization*angular*angular;
      }
    };
  }
  Object.assign(api,{HYDROGEN_MAX_N,hydrogenState});

  // One-dimensional infinite square well, 0 <= x <= L. u=x/L is used for
  // the interactive geometry, so density is per unit physical length.
  function wellState(n,u,L=1) {
    if(!Number.isInteger(n)||n<1||!(Number.isFinite(L)&&L>0)||!Number.isFinite(u))throw new RangeError('Invalid square well state');
    const node=u<=0||u>=1||Math.abs(n*u-Math.round(n*u))<1e-13;
    const psi=node?0:Math.sqrt(2/L)*Math.sin(n*Math.PI*u);
    return {psi,density:psi*psi};
  }
  function wellInterval(n,a,b){
    if(!Number.isInteger(n)||n<1||!(0<=a&&a<=b&&b<=1))throw new RangeError('Invalid well interval');
    if(a===b)return 0;
    if(a===0&&b===1)return 1;
    const w=2*n*Math.PI;
    return Math.max(0,Math.min(1,(b-a)-(Math.sin(w*b)-Math.sin(w*a))/w));
  }
  function wellSample(n,random=Math.random){
    if(!Number.isInteger(n)||n<1)throw new RangeError('Invalid square well state');
    // Rejection sample 2 sin²(nπu) against the uniform proposal.
    for(;;){
      const u=random();
      if(random()*2<wellState(n,u).density)return u;
    }
  }
  Object.assign(api,{wellState,wellInterval,wellSample});


  // Streamlines in a plane containing the point charges. Use unit tangents so
  // that small steps resolve direction even when the field magnitude is large.
  function pointFieldLine(charges, seed, direction, bounds) {
    const points = [seed];
    const distance = ([x,y]) => Math.min(...charges.map(q=>Math.hypot(x-q.x,y-q.y)));
    function tangent([x,y]) {
      const e = field(charges,x,y);
      if (!Number.isFinite(e.magnitude)||e.magnitude<1e-7) return null;
      return [direction*e.x/e.magnitude,direction*e.y/e.magnitude];
    }
    const move = (p,v,h) => [p[0]+h*v[0],p[1]+h*v[1]];
    let point = seed, hit = null;
    for (let i=0;i<760;i++) {
      const h = Math.min(.045, .24*distance(point));
      const a = tangent(point);
      if (!a||h<.003) break;
      const b = tangent(move(point,a,h/2));
      const c = b&&tangent(move(point,b,h/2));
      const d = c&&tangent(move(point,c,h));
      if (!d) break;
      const delta = a.map((u,j)=>(u+2*b[j]+2*c[j]+d[j])/6);
      if (Math.hypot(...delta)<.45) break;
      point = move(point,delta,h);
      points.push(point);
      hit = charges.find(q=>Math.hypot(point[0]-q.x,point[1]-q.y)<.119)||null;
      if (hit||point[0]<bounds.xmin||point[0]>bounds.xmax||point[1]<bounds.ymin||point[1]>bounds.ymax) break;
    }
    return {points,hit};
  }

  function continuousFieldInput(size,density,height,count,allowCenter=false) {
    if (!(Number.isFinite(size)&&size>0&&Number.isFinite(density)&&
          Number.isFinite(height)&&(height>0||(allowCenter&&height===0))&&Number.isInteger(count)&&count>0&&count<=1024)) {
      throw new RangeError('Invalid continuous charge parameters');
    }
  }
  function lineChargeField({length,density,height,count}) {
    continuousFieldInput(length,density,height,count);
    const dl = length/count, dq = density*dl, kq=K*dq*1e-9;
    const elements = Array.from({length:count},(_,i)=>{
      const x = -length/2+(i+.5)*dl;
      const inverseCube = 1/Math.hypot(x,height)**3;
      return {x,dq,ex:-kq*x*inverseCube,ez:kq*height*inverseCube};
    });
    const ez = elements.reduce((sum,segment)=>sum+segment.ez,0);
    const exact = K*density*1e-9*length/(height*Math.hypot(height,length/2));
    return {dl,dq,elements,ez,exact};
  }
  function ringChargeField({radius,density,height,count}) {
    continuousFieldInput(radius,density,height,count,true);
    if (count%2!==0) throw new RangeError('Ring segments must form opposite pairs');
    const angleStep=2*Math.PI/count, dl=radius*angleStep, dq=density*dl;
    const totalCharge=2*Math.PI*radius*density;
    const inverseCube=1/Math.hypot(radius,height)**3;
    const factor=K*dq*1e-9*inverseCube;
    const elements=Array.from({length:count},(_,i)=>{
      const angle=(i+.5)*angleStep;
      return {angle,dq,ex:-factor*radius*Math.cos(angle),ey:-factor*radius*Math.sin(angle),ez:factor*height};
    });
    const ez=elements.reduce((sum,element)=>sum+element.ez,0);
    const exact=K*totalCharge*1e-9*height*inverseCube;
    return {angleStep,dl,dq,totalCharge,elements,ez,exact};
  }
  function diskChargeField({radius,density,height,count}) {
    continuousFieldInput(radius,density,height,count);
    const dr = radius/count;
    const elements = Array.from({length:count},(_,i)=>{
      const r = (i+.5)*dr, dS = 2*Math.PI*r*dr, dq = density*dS;
      const ez = K*dq*1e-9*height/Math.hypot(height,r)**3;
      return {r,dS,dq,ez};
    });
    const ez = elements.reduce((sum,ring)=>sum+ring.ez,0);
    const diagonal = Math.hypot(height,radius);
    const exact = 2*Math.PI*K*density*1e-9*radius**2/(diagonal*(diagonal+height));
    return {dr,elements,ez,exact};
  }
  Object.assign(api,{pointFieldLine,lineChargeField,ringChargeField,diskChargeField});

  // Uniform field toward +x between ideal plates. The plate at x=d sets V=0.
  function parallelPlatePotential(strength,spacing,x) {
    if (!(Number.isFinite(strength)&&strength>=0&&Number.isFinite(spacing)&&
          spacing>0&&Number.isFinite(x)&&x>=0&&x<=spacing)) {
      throw new RangeError('Position must lie between the parallel plates');
    }
    return strength*(spacing-x);
  }
  function parallelPlateWalk(strength,spacing,vertices) {
    const potentials=vertices.map(point=>parallelPlatePotential(strength,spacing,point[0]));
    return potentials.slice(1).map((to,index)=>({
      from:potentials[index],to,delta:to-potentials[index],total:to-potentials[0]
    }));
  }
  Object.assign(api,{parallelPlatePotential,parallelPlateWalk});

  // Rigid in-plane dipole, with position fixed while comparing orientations.
  // q and source are in nC; forces, torque and energy are in nN, nN·m and nJ.
  function electricDipole({kind,x,y,angle,q,spacing,strength,source}) {
    if (!([x,y,angle,q,spacing].every(Number.isFinite)&&q>0&&spacing>0)) {
      throw new RangeError('Invalid dipole geometry');
    }
    let fieldAt,voltageAt;
    if (kind==='uniform'&&Number.isFinite(strength)&&strength>0) {
      fieldAt=()=>({x:strength,y:0,magnitude:strength});
      voltageAt=(x)=>-strength*x;
    } else if(kind==='radial'&&Number.isFinite(source)&&source!==0&&Math.hypot(x,y)>spacing/2) {
      const charges=[{x:0,y:0,q:source}];
      fieldAt=(x,y)=>field(charges,x,y);
      voltageAt=(x,y)=>K*source*1e-9/Math.hypot(x,y);
    } else {
      throw new RangeError('Invalid external field or dipole center');
    }
    const armX=spacing/2*Math.cos(angle),armY=spacing/2*Math.sin(angle);
    const at=(sign)=>{
      const ax=sign*armX,ay=sign*armY;
      const xq=x+ax,yq=y+ay,e=fieldAt(xq,yq);
      const fx=sign*q*e.x,fy=sign*q*e.y;
      return {x:xq,y:yq,fx,fy,torque:ax*fy-ay*fx,energy:sign*q*voltageAt(xq,yq)};
    };
    const plus=at(1),minus=at(-1),local=fieldAt(x,y);
    const fieldAngle=Math.atan2(local.y,local.x);
    const relative=Math.atan2(Math.sin(angle-fieldAngle),Math.cos(angle-fieldAngle));
    return {
      plus,minus,local,fieldAngle,relative,moment:q*spacing,
      fx:plus.fx+minus.fx,fy:plus.fy+minus.fy,
      torque:plus.torque+minus.torque,energy:plus.energy+minus.energy
    };
  }
  Object.assign(api,{electricDipole});

  // A straight portion of the circuit on the x-axis. P=(x,rho,0), with rho positive.
  // Lengths in m, signed currents in A, fields in T. Sum in order of increasing x.
  function biotWire(current,length,x,rho,count){
    const half=length/2,dx=length/count;
    const factor=MU0*current/(4*Math.PI);
    const density=u=>factor*rho/Math.hypot(u-x,rho)**3;
    const primitive=u=>factor*(u-x)/(rho*Math.hypot(u-x,rho));
    const exact=primitive(half)-primitive(-half);
    let sum=0;
    const segments=Array.from({length:count},(_,i)=>{
      const u=-half+(i+.5)*dx;
      const r=Math.hypot(u-x,rho);
      const angle=Math.atan2(rho,Math.sign(current)*(x-u));
      const field=density(u)*dx;
      sum+=field;
      return {u,r,angle,field,sum};
    });
    return {dx,segments,density,exact,sum,infinite:2*factor/rho};
  }

  // Opposite equal arcs centered on ±x. Positive current is CCW viewed from +z.
  function biotLoop(current,radius,z,count){
    const r=Math.hypot(radius,z);
    const arcLength=2*Math.PI*radius/count;
    const field=MU0*current*arcLength/(4*Math.PI*r*r);
    const transverse=field*z/r,axial=field*radius/r;
    const total=MU0*current*radius**2/(2*r**3);
    return {r,arcLength,transverse,axial,total};
  }

  // Same magnet and moment of inertia for both distances. Small oscillations,
  // compensated background field. Set the reference period to 1 s at 5 A, 5 cm.
  Object.assign(api,{biotWire,biotLoop});

  // Looking along the rotation axis. The current at (-a sin θ, a cos θ)
  // flows out of the page. The other active side carries the opposite current.
  // +x along the applied field, +z up the axle. theta always follows the
  // magnetic moment. Reversing current adds pi to theta AND negates winding,
  // which keeps the vertices of the physical loop fixed.
  function magneticCoil(turns,current,field,degrees,winding=1){
    const width=.12,depth=.08,angle=degrees*Math.PI/180;
    const clean=x=>Math.abs(x)<1e-12?0:x;
    const cos=clean(Math.cos(angle)),sin=clean(Math.sin(angle));
    const moment=turns*current*width*depth,limit=moment*field;
    const force=turns*current*depth*field,lever=width*sin;
    const torque=clean(-limit*sin),energy=clean(-limit*cos);
    const half=width/2,height=depth/2;
    const u=[-winding*sin,winding*cos,0],normal=[cos,sin,0];
    const nodes=[[1,-1],[1,1],[-1,1],[-1,-1]].map(([k,h])=>[half*k*u[0],half*k*u[1],h*height]);
    const edges=nodes.map((from,i)=>{
      const to=nodes[(i+1)%4],mid=from.map((x,j)=>(x+to[j])/2);
      const dl=from.map((x,j)=>winding*(to[j]-x));
      const F=[0,clean(turns*current*field*dl[2]),clean(-turns*current*field*dl[1])];
      const tau=mid.map((x,j)=>mid[(j+1)%3]*F[(j+2)%3]-mid[(j+2)%3]*F[(j+1)%3]);
      return {from,to,mid,dl,F,tau,name:['AB','BC','CD','DA'][i]};
    });
    return {moment,force,lever,torque,energy,limit,width,depth,cos,sin,u,normal,nodes,edges};
  }

  // Long air-core solenoid and a concentric open pickup winding inside it.
  // Both positive winding directions produce axial fields pointing to the right.
  function inductance({primary,secondary,fraction,peak,duration,phase,progress}){
    const area=.001,length=.4;
    const slope=[1,0,-1][phase]*peak/duration;
    const current=[progress,1,1-progress][phase]*peak;
    const field=MU0*primary*current/length;
    const L=MU0*primary**2*area/length;
    const M=MU0*primary*secondary*area*fraction/length;
    return {current,slope,field,L,M,ownFlux:field*area*primary,
      linkedFlux:field*area*fraction*secondary,ownEmf:-L*slope,linkedEmf:-M*slope};
  }

  // Input and output wavelengths in pm, kinetic energy and photon energies in keV.
  function compton(wavelength,angle){
    const phi=angle*Math.PI/180;
    const scale=H/(ME*C0)*1e12;
    const shift=scale*(1-Math.cos(phi));
    const scattered=wavelength+shift;
    const energy=lambda=>H*C0/(lambda*1e-12)/E/1000;
    const incoming=energy(wavelength),outgoing=energy(scattered);
    const px=incoming-outgoing*Math.cos(phi),py=-outgoing*Math.sin(phi);
    return {scale,shift,scattered,incoming,outgoing,kinetic:incoming-outgoing,
      recoilAngle:Math.atan2(py,px),momentum:Math.hypot(px,py)};
  }
  // Relative units for classroom plots. Rightward flux and right-hand winding positive.
  // Finite magnet, two regularized poles. Average axial flux over the coil length.
  function barFlux(x,pole=1){
    const h=99,r=95;
    const F=u=>Math.hypot(u+h,r)-Math.hypot(u-h,r);
    return pole*(F(556-x)-F(408-x))/(2*F(74));
  }
  function railMotion(x,v,b,length,closed){
    const emf=b*length*v;
    return {flux:-b*length*x,emf,current:closed?emf:0};
  }
  // Normalized radius r/R. Positive B points into the screen, positive circulation is CCW.
  function vortexField(r,slope){
    const e=slope*(r<=1?r:1/r)/2;
    return {e,fluxRate:-Math.PI*Math.min(r*r,1)*slope,emf:2*Math.PI*r*e};
  }
  // Ideal RL step with a finite freewheeling path. R=1, source voltage 1 in relative units.
  function rlState(t,initial,on,L){
    const target=on?1:0,z=Math.exp(-t/L);
    const i=target+(initial-target)*z;
    const work=target*(t+(initial-target)*L*(1-z)),energy=L*i*i/2;
    return {i,emf:i-target,energy,work,heat:Math.max(0,work+L*initial*initial/2-energy)};
  }
  // Small receiving coil in the axial field of a circular source. Geometry qualitative.
  function linkedCoil(i,distance,angle,core,n){
    const M=n*core*Math.cos(angle*Math.PI/180)/Math.pow(1+distance*distance,1.5);
    return {M:Math.abs(M)<1e-10?0:M,flux:Math.abs(M)<1e-10?0:M*i};
  }
  Object.assign(api,{barFlux,railMotion,vortexField,rlState,linkedCoil});
  // For neutral H to Ar, nonrelativistic, ground configurations in a chosen m basis.
  // Equivalent m states are shown in one possible ordering. Ground state is unchanged
  // if equal-energy orbitals are permuted or all the spin signs are exchanged.
  function atomicShell(n){
    if(!Number.isInteger(n)||n<1||n>4)throw new RangeError('Expected shell 1 to 4');
    return Array.from({length:n},(_,l)=>({n,l,sub:n+'spdf'[l],
      orbitals:Array.from({length:2*l+1},(_,k)=>k-l),capacity:2*(2*l+1)}));
  }
  function groundAtom(z){
    if(!Number.isInteger(z)||z<1||z>18)throw new RangeError('Expected Z from H to Ar');
    const subs=[...atomicShell(1),...atomicShell(2),...atomicShell(3).slice(0,2)];
    const shells=[0,0,0];let remaining=z;
    for(const sub of subs){
      sub.count=Math.min(remaining,sub.capacity);remaining-=sub.count;
      shells[sub.n-1]+=sub.count;
      sub.slots=sub.orbitals.map((m,k)=>({m,spins:k>=sub.count?[]:k+sub.orbitals.length<sub.count?[.5,-.5]:[.5]}));
    }
    return {subs,shells};
  }
  Object.assign(api,{atomicShell,groundAtom});
  Object.assign(api,{magneticCoil,inductance,compton});

  if(typeof module!=='undefined'&&module.exports) module.exports=api;
  root.Physics=api;
})(typeof window!=='undefined'?window:globalThis);
