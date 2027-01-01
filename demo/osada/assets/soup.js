/* Osada · the two soups. The film is the only generated layer; the seam, the tide,
   the ripples and the colour of the type are drawn here. Needs window.OSADA_I18N. */
(function(){
  var doc=document,root=doc.documentElement;
  var $=function(id){return doc.getElementById(id);};
  var cv=$('soup'),film=$('film'),redl=$('redl'),line=$('line'),bar=$('bar'),come=$('come');
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- languages ---------- */
  var I18N=window.OSADA_I18N||{},KEY='osada-lang';
  // every text block gets a milk twin, so the type can change colour exactly along the seam
  [].forEach.call(doc.querySelectorAll('.dual'),function(el){
    var t=doc.createElement('span');t.className='t';
    while(el.firstChild)t.appendChild(el.firstChild);
    var b=t.cloneNode(true);b.className='b';b.setAttribute('aria-hidden','true');
    el.appendChild(t);el.appendChild(b);
  });
  function apply(lang){
    var t=I18N[lang]||I18N.fr;if(!t)return;
    root.lang=lang;doc.title=t.title;
    [].forEach.call(doc.querySelectorAll('[data-i18n]'),function(e){var v=t[e.getAttribute('data-i18n')];if(v!=null)e.textContent=v;});
    [].forEach.call(doc.querySelectorAll('[data-i18n-html]'),function(e){var v=t[e.getAttribute('data-i18n-html')];if(v!=null)e.innerHTML=v;});
    [].forEach.call(doc.querySelectorAll('[data-i18n-alt]'),function(e){var v=t[e.getAttribute('data-i18n-alt')];if(v!=null)e.alt=v;});
    [].forEach.call(doc.querySelectorAll('[data-i18n-aria]'),function(e){var v=t[e.getAttribute('data-i18n-aria')];if(v!=null)e.setAttribute('aria-label',v);});
    [].forEach.call(doc.querySelectorAll('[data-i18n-list]'),function(e){var v=t[e.getAttribute('data-i18n-list')];if(v==null)return;
      e.textContent='';v.split('\n').forEach(function(s){var li=doc.createElement('li');li.textContent=s;e.appendChild(li);});});
    [].forEach.call(doc.querySelectorAll('[data-lang]'),function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-lang')===lang));});
    try{localStorage.setItem(KEY,lang);}catch(e){}
  }
  [].forEach.call(doc.querySelectorAll('[data-lang]'),function(b){b.addEventListener('click',function(){apply(b.getAttribute('data-lang'));});});
  var saved=null;try{saved=localStorage.getItem(KEY);}catch(e){}
  if(saved&&saved!=='fr'&&I18N[saved])apply(saved);

  /* ---------- the film: once, on load ---------- */
  if(film){
    var wide=matchMedia('(min-width:900px) and (min-aspect-ratio:1/1)').matches;
    if(wide)root.classList.add('wide');
    var base='assets/splash'+(wide?'-wide':'');
    if(reduce){film.poster=base+'-end.jpg';}
    else{
      film.poster=base+'-start.jpg';film.src=base+'.mp4';
      // the name waits until the first falling slice has passed under it
      var nm=document.querySelector('.hero h1');
      if(nm){nm.classList.add('pre');var show=function(){nm.classList.remove('pre');};
        film.addEventListener('timeupdate',function(){if(film.currentTime>.45)show();});setTimeout(show,3000);}
      var go=function(){var pm=film.play();if(pm&&pm.catch)pm.catch(function(){});};go();
      addEventListener('pointerdown',function(){if(film.paused&&!film.ended)go();},{passive:true});
      film.addEventListener('ended',function(){afloat(base+'-end.jpg');},{once:true});
    }
  }

  /* ---------- after the film: its last picture keeps floating ----------
     The film slows to a stop by itself. Its last frame is then drawn over it and pushed about by a few slow, wide
     waves that grow from nothing, so there is no jump. It rests while the first screen is out of view. Without WebGL the film just holds. */
  function afloat(src){
    var c=doc.createElement('canvas'),g=null,im=new Image();
    try{g=c.getContext('webgl',{antialias:false,alpha:false,depth:false});}catch(e){}
    if(!g)return;
    c.id='afloat';c.setAttribute('aria-hidden','true');
    im.onload=function(){
      c.width=im.naturalWidth;c.height=im.naturalHeight;
      var mk=function(type,s){var o=g.createShader(type);g.shaderSource(o,s);g.compileShader(o);g.attachShader(pg,o);},pg=g.createProgram();
      mk(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x+1.,1.-a.y)*.5;gl_Position=vec4(a,0.,1.);}');
      mk(g.FRAGMENT_SHADER,'precision highp float;varying vec2 v;uniform sampler2D s;uniform vec2 r;uniform float t,k;void main(){'+
        'vec2 p=v*r;vec2 d=vec2(sin(p.y*4.1+t*.62)+.6*sin(p.x*3.3-t*.47+1.3),sin(p.x*4.6-t*.55+.7)+.6*sin(p.y*2.9+t*.71+2.1));vec2 e=smoothstep(0.,.12,v)*smoothstep(0.,.12,1.-v);'+
        'gl_FragColor=texture2D(s,v+d*k*e.x*e.y/r);}');
      g.linkProgram(pg);if(!g.getProgramParameter(pg,g.LINK_STATUS))return;
      g.useProgram(pg);g.viewport(0,0,c.width,c.height);
      g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
      var l=g.getAttribLocation(pg,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
      g.bindTexture(g.TEXTURE_2D,g.createTexture());
      g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);
      [[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]].forEach(function(q){g.texParameteri(g.TEXTURE_2D,q[0],q[1]);});
      var m=Math.min(c.width,c.height),ut=g.getUniformLocation(pg,'t'),uk=g.getUniformLocation(pg,'k');
      g.uniform2f(g.getUniformLocation(pg,'r'),c.width/m,c.height/m);
      var s=0,last=0,dead=false,far=c.height>c.width?.0105:.0075;   // a phone is small: the same drift would not be seen
      c.addEventListener('webglcontextlost',function(){dead=true;c.remove();});
      var draw=function(now){
        if(dead)return;
        requestAnimationFrame(draw);
        if(now-last<30||film.getBoundingClientRect().bottom<0)return;
        s+=Math.min(.05,(now-last)/1000);last=now;       // its own clock: no leap after a pause
        var q=Math.min(1,s/5);
        g.uniform1f(ut,s);g.uniform1f(uk,far*q*q*(3-2*q));
        g.drawArrays(g.TRIANGLES,0,3);
        if(!c.parentNode){film.parentNode.appendChild(c);c.getBoundingClientRect();c.style.opacity=1;}
      };
      last=performance.now();requestAnimationFrame(draw);
    };
    im.src=src;
  }

  /* ---------- the surface ---------- */
  var FS='precision highp float;uniform vec2 uRes;uniform float uT,uScroll,uSeam,uAmp,uScale;uniform vec4 uRip[10];'+
  'float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}float sq(float x){return x*x;}'+
  'float wave(float x){return uAmp*(.6*sin(x*.011+uT*.9)+.4*sin(x*.027-uT*1.3));}'+
  'float ripples(vec2 w){float h=0.;for(int i=0;i<10;i++){vec4 r=uRip[i];float age=uT-r.z;if(r.w>0.&&age>0.&&age<5.){'+
  'float d=distance(w,r.xy),fr=age*190.;float e=exp(-sq((d-fr)/(38.+age*34.)));h+=r.w*sin((d-fr)*.085)*e*exp(-age*.85);}}return h;}'+
  'void main(){vec2 p=vec2(gl_FragCoord.x,uRes.y*uScale-gl_FragCoord.y)/uScale;vec2 w=p+vec2(0.,uScroll);'+
  'float sy=uSeam+wave(p.x);float red=ss(-1.2,1.2,p.y-sy);float e=3.;'+
  'float r0=ripples(w),rx=ripples(w+vec2(e,0.)),rv=ripples(w+vec2(0.,e));vec2 gr=vec2(rx-r0,rv-r0)/e*15.;'+
  'float sh=dot(gr,vec2(-.54,-.84));vec3 hi=mix(vec3(1.,.99,.96),vec3(1.,.82,.78),red);vec3 lo=mix(vec3(.36,.27,.17),vec3(.10,0.,.02),red);'+
  'float ah=clamp(sh,0.,1.)*mix(.62,.42,red),al=clamp(-sh,0.,1.)*mix(.30,.46,red);vec3 c=hi*ah+lo*al;float a=ah+al;'+
  'float above=sy-p.y;float pb=.40*exp(-max(above,0.)/13.)*step(0.,above);c=c*(1.-pb)+vec3(.86,.42,.47)*pb;a=a*(1.-pb)+pb;'+
  'float dk=.16*exp(-sq((above-5.)/8.));c=c*(1.-dk)+vec3(.30,.05,.10)*dk;a=a*(1.-dk)+dk;'+
  'float m=.5*exp(-sq((p.y-sy-2.6)/1.9));c=c*(1.-m)+vec3(1.,.86,.82)*m;a=a*(1.-m)+m;gl_FragColor=vec4(c,a);}';
  var gl=null,U={};
  try{gl=cv.getContext('webgl',{antialias:false,alpha:true,premultipliedAlpha:true});}catch(e){}
  if(gl){
    var sh=function(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s;};
    var pr=gl.createProgram();
    gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
    gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));
    gl.linkProgram(pr);
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){gl=null;}
    else{
      gl.useProgram(pr);
      var buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
      var loc=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
      ['uRes','uT','uScroll','uSeam','uAmp','uScale','uRip'].forEach(function(k){U[k]=gl.getUniformLocation(pr,k);});
      gl.clearColor(0,0,0,0);
    }
  }

  var W=0,H=0,scale=1,rip=new Float32Array(40),ri=0;
  var start=performance.now(),T=function(){return (performance.now()-start)/1000+(reduce?20:0);};
  function addRip(x,yPage,amp,delay){var i=(ri++%10)*4;rip[i]=x;rip[i+1]=yPage;rip[i+2]=T()+(delay||0);rip[i+3]=amp;}
  function layout(){
    W=cv.clientWidth;H=cv.clientHeight;scale=Math.min(window.devicePixelRatio||1,1.5);
    cv.width=Math.round(W*scale);cv.height=Math.round(H*scale);
    if(gl)gl.viewport(0,0,cv.width,cv.height);
  }
  layout();addEventListener('resize',layout);

  // each dish sends one ripple through the soup as it arrives; so does a tap
  if('IntersectionObserver' in window&&!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){
      if(!en.isIntersecting)return;io.unobserve(en.target);
      var r=en.target.getBoundingClientRect(),right=!!en.target.closest('.r');
      var x=right?Math.max(40,r.left-Math.min(90,W*.12)):Math.min(W-40,r.left+Math.min(r.width,W*.7)+Math.min(70,W*.1));
      addRip(x,r.top+r.height*.5+scrollY,.6,.05);
    });},{threshold:.6});
    [].forEach.call(doc.querySelectorAll('.rip'),function(r){io.observe(r);});
  }
  addEventListener('pointerdown',function(e){if(!reduce)addRip(e.clientX,e.clientY+scrollY,.7,0);},{passive:true});

  var duals=[].map.call(doc.querySelectorAll('.dual'),function(el){return {el:el,t:el.children[0],b:el.children[1],st:-1};});
  var lastY=scrollY,vel=0,amp=4;
  function wave(x,t,a){return a*(.6*Math.sin(x*.011+t*.9)+.4*Math.sin(x*.027-t*1.3));}
  function frame(){
    var t=T(),y=scrollY,i,x;
    if(cv.clientWidth!==W||cv.clientHeight!==H)layout();
    vel=vel*.86+Math.abs(y-lastY)*.14;lastY=y;
    amp+=((4+Math.min(vel*.55,15))-amp)*.12;
    var domY=line.getBoundingClientRect().top;
    var seamPage=domY+y,prog=Math.max(0,Math.min(1,y/Math.max(1,seamPage-H)));
    var intro=reduce?1:Math.min(1,Math.max(0,(t-2.2)/1.6));intro=1-Math.pow(1-intro,3);
    // the red waits at the bottom edge and rises as the seam comes near
    var tide=H*(.036*intro+.07*prog+.2*Math.pow(prog,5));
    var seam=Math.min(H-tide,domY);
    if(gl){
      gl.uniform2f(U.uRes,W,H);gl.uniform1f(U.uT,t);gl.uniform1f(U.uScroll,y);
      gl.uniform1f(U.uSeam,seam);gl.uniform1f(U.uAmp,amp);gl.uniform1f(U.uScale,scale);
      gl.uniform4fv(U.uRip,rip);
      gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);
    }
    // the red soup: a fixed layer cut along the same wave, its surface travelling with the page
    if(seam<-amp-4){if(redl._f!==1){redl.style.clipPath='none';redl._f=1;}}
    else{
      var rp='',M=36;
      for(i=0;i<=M;i++){x=W*i/M;rp+=x.toFixed(1)+'px '+(seam+wave(x,t,amp)).toFixed(1)+'px,';}
      redl.style.clipPath='polygon('+rp+W+'px '+(H+2)+'px,0px '+(H+2)+'px)';redl._f=0;
    }
    redl.style.backgroundPosition='center '+(-y)+'px';

    // type: ruby above the seam, milk below, cut on the same line
    for(i=0;i<duals.length;i++){
      var d=duals[i],r=d.el.getBoundingClientRect();
      if(r.bottom<-60||r.top>H+60)continue;
      var st=r.bottom<seam-amp-4?0:(r.top>seam+amp+4?2:1);
      if(st!==1){
        if(d.st!==st){d.t.style.clipPath=st===0?'none':'inset(0 0 100% 0)';d.b.style.clipPath=st===2?'none':'inset(100% 0 0 0)';d.st=st;}
        continue;
      }
      d.st=1;
      var N=Math.max(6,Math.min(28,Math.round(r.width/40))),x0=-60,x1=r.width+60,a='',k,px;
      for(k=N;k>=0;k--){px=x0+(x1-x0)*k/N;a+=','+px.toFixed(1)+'px '+(seam+wave(r.left+px,t,amp)-r.top).toFixed(1)+'px';}
      d.t.style.clipPath='polygon('+x0+'px -80px,'+x1+'px -80px'+a+')';
      d.b.style.clipPath='polygon('+x0+'px '+(r.height+80)+'px,'+x1+'px '+(r.height+80)+'px'+a+')';
    }
    if(bar){
      bar.classList.toggle('on-red',seam<30);
      bar.classList.toggle('away',y>H*.35);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
