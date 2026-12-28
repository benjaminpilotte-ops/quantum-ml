import{C as e,S as t,_ as n,a as r,b as i,c as S,d,f,g as c,h,i as _,l,m,o,p,s,t as g,u,v,w,x,y}from"./three.module-Cb4m79GY.js";import{a,c as C,d as b,f as T,i as E,l as D,n as O,o as k,p as A,r as j,s as M,u as N}from"./bloch-BHegNjxQ.js";var P=6.5,F=96,I=`float fade(float d){return .22+.78*smoothstep(-.7,.7,d);}`;function L(e){let t=new f;t.setAttribute(`position`,new _(new Float32Array([0,-1,0,1,-1,0,0,1,0,1,1,0]),3)),t.setIndex([0,1,2,2,1,3]);for(let[n,r]of[[`a`,3],[`b`,3],[`ca`,4],[`cb`,4],[`p`,3]]){let i=new d(new Float32Array(e*r),r);i.setUsage(l),t.setAttribute(n,i)}return t.instanceCount=0,t}function R(e,t,n){let{a:r,b:i,ca:S,cb:d,p:f}=e.attributes,c=Math.min(t.length,r.count);for(let e=0;e<c;e++){let c=t[e];r.setXYZ(e,...c.a),i.setXYZ(e,...c.b),S.setXYZW(e,...C(n,c.ink,c.a),c.alpha),d.setXYZW(e,...C(n,c.ink,c.b),c.alphaB??c.alpha),f.setXYZ(e,c.width,c.dash??0,+!!c.surface)}for(let e of[r,i,S,d,f])e.needsUpdate=!0;e.instanceCount=c}var z=class{scene=new i;root=new u;dyn=L(F);fan=new r;fanMesh;dots;dynMesh;shaft;head;hub;constructor(e,t,n,i,S,d){this.root.matrixAutoUpdate=!1,this.scene.add(this.root);let f=(e,t)=>(e.renderOrder=t,e.frustumCulled=!1,this.root.add(e),e);f(new m(n.body,i),0),f(new m(n.disc,S),1),f(new m(e,t),2),this.fan.setAttribute(`position`,new _(new Float32Array(864),3)),this.fan.setAttribute(`col`,new _(new Float32Array(1152),4)),this.fanMesh=f(new m(this.fan,d),3),this.dynMesh=f(new m(this.dyn,t),4);let c=()=>{let e=new x({uniforms:{col:{value:new w},amb:{value:.5}},vertexShader:`varying vec3 n; varying vec3 e; void main(){vec4 v=modelViewMatrix*vec4(position,1.);e=-v.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform vec3 col; uniform float amb; varying vec3 n; varying vec3 e;
    void main(){
      vec3 N=normalize(n), V=normalize(e), K=normalize(vec3(-.5,.75,.7)), F=normalize(vec3(.8,-.2,.35));
      float k=max(dot(N,K),0.), f=max(dot(N,F),0.), s=pow(max(dot(N,normalize(K+V)),0.),48.);
      gl_FragColor=vec4(col*(amb+(1.02-amb)*k+.14*f)+s*.35,1.);
    }`});return e.transparent=!0,e},h=c();this.shaft=f(new m(n.cylinder,h),5),this.hub=f(new m(n.ball,h),5),this.head=f(new m(n.cone,c()),5),this.dots=f(new v(new r,new x({transparent:!0,depthWrite:!1,uniforms:{r:{value:new w},has:{value:0},k:{value:1},one:{value:new w},zero:{value:new w},dim:{value:new w}},vertexShader:`${I}
        uniform vec3 r, one, zero, dim; uniform float has, k; varying vec4 c; varying float s;
        void main(){
          vec4 v=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v;
          float q=(1.+dot(r,position))*.5, w=q*q*has;
          float face=abs(dot(normalize(normalMatrix*position),normalize(v.xyz)));
          float d=fade(v.z+${P.toFixed(1)})*smoothstep(0.,.3,face); // no dots on the outline
          c=has>.5?vec4(mix(one,zero,(1.+position.z)*.5),(.24+.72*w)*d):vec4(dim,.3*d);
          s=k*(1.2+3.*w); gl_PointSize=s+2.;
        }`,fragmentShader:`varying vec4 c; varying float s;
        void main(){ float d=length(gl_PointCoord-.5)*(s+2.); gl_FragColor=vec4(c.rgb,c.a*clamp(s*.5+.5-d,0.,1.)); }`})),6)}setDots(e){let t=this.dots.geometry;t.attributes.position?.count!==e&&(t.dispose(),this.dots.geometry=new r,this.dots.geometry.setAttribute(`position`,new _(new Float32Array(b(e).flat()),3)))}update(e,t){let n=e.v,r=this.dots.material.uniforms;r.has.value=+!!n,r.r.value.set(...n??[0,0,0]),this.dynMesh.visible=this.fanMesh.visible=this.hub.visible=!!n;let i=n?T(n):0;if(this.shaft.visible=this.head.visible=i>.004,!n)return;R(this.dyn,D(n,e.trail),t);let S=Math.min(F,e.trail.length-1),d=this.fan.attributes.position,f=this.fan.attributes.col;for(let n=0;n<S;n++){let r=e.trail[n].p,i=e.trail[n+1].p,S=n*3;d.setXYZ(S,0,0,0),d.setXYZ(S+1,...r),d.setXYZ(S+2,...i);let c=.2*N(e.trail,n,1.6),h=M(t,r[2]),_=M(t,i[2]);f.setXYZW(S,...h,c),f.setXYZW(S+1,...h,c),f.setXYZW(S+2,..._,c)}if(d.needsUpdate=f.needsUpdate=!0,this.fan.setDrawRange(0,Math.max(0,S)*3),this.hub.scale.setScalar(.032),i<=.004)return;let c=new w(...n).divideScalar(i),h=k(n),_=new y().setFromUnitVectors(new w(0,1,0),c);this.shaft.quaternion.copy(_),this.head.quaternion.copy(_),this.shaft.scale.set(j,i-h,j),this.shaft.position.copy(c).multiplyScalar((i-h)/2),this.head.scale.set(h*O,h,h*O),this.head.position.copy(c).multiplyScalar(i-h/2),this.head.material.uniforms.col.value.set(...M(t,n[2]))}},B=class{tier;gl;cam=new c(30,1,.1,50);spheres;frame=L(1200);res={value:new e(1,1)};dprU={value:1};radius={value:1};body;disc;unit;extra=[];pal;dpr=1;constructor(e,r,i){this.tier=i,this.gl=new g({canvas:e,context:r,alpha:!0}),this.gl.autoClear=!1,this.gl.setClearColor(0,0),this.gl.outputColorSpace=p;let d=((e,t)=>new x({transparent:!0,depthTest:!1,depthWrite:!1,side:2,uniforms:{res:e,dpr:t},vertexShader:`${I}
    attribute vec3 a; attribute vec3 b; attribute vec4 ca; attribute vec4 cb; attribute vec3 p; // width px, dash, surface
    uniform vec2 res; uniform float dpr; varying vec4 vc; varying float side; varying float hw; varying vec2 dash;
    void main(){
      vec4 va=modelViewMatrix*vec4(a,1.), vb=modelViewMatrix*vec4(b,1.);
      vec4 A=projectionMatrix*va, B=projectionMatrix*vb;
      vec2 d=(B.xy/B.w-A.xy/A.w)*res; float L=length(d); d=L>1e-4?d/L:vec2(1.,0.);
      hw=p.x*dpr*.5; side=position.y*(hw+1.);
      vec4 c=position.x<.5?A:B; c.xy+=vec2(-d.y,d.x)*side*2./res*c.w; gl_Position=c;
      vc=position.x<.5?ca:cb; float z=(position.x<.5?va.z:vb.z)+${P.toFixed(1)};
      if(p.z>.5) vc.a*=fade(z);
      dash=vec2(position.x*distance(a,b),p.y);
    }`,fragmentShader:`varying vec4 vc; varying float side; varying float hw; varying vec2 dash;
    void main(){
      float al=vc.a*clamp(hw+.5-abs(side),0.,1.)*min(1.,hw*2.);
      if(dash.y>0. && fract(dash.x/dash.y)>.5) discard;
      gl_FragColor=vec4(vc.rgb,al);
    }`}))(this.res,this.dprU),f=i===`high`,c=()=>({value:new w});this.body=new x({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{one:c(),zero:c(),fillc:c(),rim:{value:.6},res:this.res,radius:this.radius},vertexShader:`uniform vec2 res; uniform float radius; varying vec2 px; varying vec3 up;
        void main(){
          vec4 c=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
          px=position.xy*(radius+2.); up=(modelViewMatrix*vec4(0.,0.,1.,0.)).xyz;
          gl_Position=vec4(c.xy/c.w+px*2./res,0.,1.);
        }`,fragmentShader:`uniform vec3 one, zero, fillc; uniform float rim, radius; varying vec2 px; varying vec3 up;
        float glass(float r){return pow(1.-sqrt(max(0.,1.-r*r)),2.6);}
        void main(){
          float d=length(px), r=min(d/radius,1.), nz=sqrt(max(0.,1.-r*r));
          vec3 N=vec3(px/max(d,1e-4)*r,nz);
          float k=min(floor(r*16.),15.), a=.035+rim*mix(glass(k/16.),glass((k+1.)/16.),r*16.-k); // same 16 stops as the 2D gradient
          vec3 K=normalize(vec3(-.5,.75,1.7)); float s=pow(max(dot(N,K),0.),26.)*.06;
          vec3 c=mix(one,zero,(1.+dot(N,up))*.5);
          // tint over the panel-coloured body
          float al=a+.55*(1.-a);
          gl_FragColor=vec4((c*a+fillc*.55*(1.-a))/al+s,al*clamp(radius-d+.5,0.,1.));
        }`}),this.disc=new h({transparent:!0,depthWrite:!1,depthTest:!1,side:2,toneMapped:!1});let _=new x({transparent:!0,depthWrite:!1,depthTest:!1,side:2,vertexShader:`attribute vec4 col; varying vec4 c; void main(){c=col;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec4 c; void main(){gl_FragColor=c;}`});this.unit={body:new n(2,2),disc:new o(1,96),cylinder:new S(1,1,1,f?24:12),cone:new s(1,1,f?40:18),ball:new t(1,20,14)},this.extra=[d,_];let l=()=>new z(this.frame,d,this.unit,this.body,this.disc,_);this.spheres=[l(),l()]}resize(e,t){this.dpr=this.tier===`high`?Math.max(t,2):Math.min(t,1.25),this.gl.setPixelRatio(this.dpr),this.gl.setSize(e.w,e.h,!1),this.res.value.set(e.w*this.dpr,e.h*this.dpr),this.dprU.value=this.dpr}setPalette(e){this.pal=e;let t=(e,t)=>e.value.set(...t);t(this.body.uniforms.one,e.one),t(this.body.uniforms.zero,e.zero),t(this.body.uniforms.fillc,e.surface),this.body.uniforms.rim.value=e.dark?.8:.6,this.disc.color.setRGB(...e.dim,p),this.disc.opacity=e.dark?.07:.09,R(this.frame,a(e.dark),e);for(let n of this.spheres){let r=n.dots.material.uniforms;t(r.one,e.one),t(r.zero,e.zero),t(r.dim,e.dim),t(n.shaft.material.uniforms.col,e.text),n.shaft.material.uniforms.amb.value=n.head.material.uniforms.amb.value=e.dark?.55:.62}}aim(e,t,n){let[r,i]=e.centres[n];this.cam.fov=2*Math.atan(e.h/(2*e.R*Math.sqrt(P*P-1)))*180/Math.PI,this.cam.aspect=e.w/e.h,this.cam.setViewOffset(e.w,e.h,e.w/2-r,e.h/2-i,e.w,e.h),this.cam.position.set(0,0,P),this.cam.updateMatrixWorld();let S=this.spheres[n].root.matrix,d=e=>new w(...A(e,t));S.makeBasis(d([1,0,0]),d([0,1,0]),d([0,0,1])),this.spheres[n].root.matrixWorldNeedsUpdate=!0}draw(e,t,n){this.gl.clear(),this.radius.value=e.R*this.dpr;for(let r of[0,1]){let i=this.spheres[r];i.setDots(E(e.R,this.tier)),i.dots.material.uniforms.k.value=Math.max(.7,e.R/150)*this.dpr,i.update(n[r],this.pal),this.aim(e,t,r),this.gl.render(i.scene,this.cam)}}project(e,t,n,r){let i=A(r,t),S=e.centres[n],d=e.R*Math.sqrt(P*P-1)/(P-i[2]);return[S[0]+i[0]*d,S[1]-i[1]*d,i[2]]}dispose(){for(let e of this.spheres)e.dyn.dispose(),e.fan.dispose(),e.dots.geometry.dispose(),e.dots.material.dispose(),e.shaft.material.dispose(),e.head.material.dispose();this.frame.dispose(),this.body.dispose(),this.disc.dispose(),Object.values(this.unit).forEach(e=>e.dispose()),this.extra.forEach(e=>e.dispose()),this.gl.dispose(),this.gl.forceContextLoss()}};export{B as ThreeRenderer};