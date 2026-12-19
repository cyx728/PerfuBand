"use strict";
// Scene 03 of PerfuBand-Visual-R4.blend. Coordinates are in mm, with the
// display upright. Every camera uses this mesh, including the standalone viewer.
const assemblyURL = new URL("assets/band-mesh.js?v=r4", document.currentScript.src || document.baseURI).href;
let assemblyData;
async function loadAssembly() {
  const [layout, packed, palette] = await new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.onload = () => {
      resolve(window.PerfuBandGeometry);
      delete window.PerfuBandGeometry;
      script.remove();
    };
    script.onerror = () => {
      script.remove();
      reject(new Error("Assembly loading failed"));
    };
    script.src = assemblyURL;
    document.head.append(script);
  });
  const bin = atob(packed);
  const compressed = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; ++i) compressed[i] = bin.charCodeAt(i);
  const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream("gzip"));
  return { layout, palette, bytes: await new Response(stream).arrayBuffer() };
}

// Maps use the unbent model's millimetres, so the finish stays attached
// to each part during disassembly, rotation and strip deformation.
function finishMaps(gl, uniform) {
  function map(unit, name, image, repeat) {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.uniform1i(uniform(name), unit);
    if (repeat) gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 256, 256, 0, gl.RED, gl.UNSIGNED_BYTE, image);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
  }
  // Seeded grain, filtered at distance to keep moving highlights stable.
  let seed = 127;
  const grain = new Uint8Array(256 * 256);
  for (let i = 0; i < grain.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    grain[i] = seed >>> 24;
  }
  map(2, "grainMap", grain, true);

  // Screen-print on the lid. The connector's pin 01 is at the USB-C end.
  const lid = document.createElement("canvas");
  lid.width = 1008;
  lid.height = 640;
  const pen = lid.getContext("2d");
  pen.scale(16, 16);
  pen.translate(63, 20);
  pen.textAlign = "center";
  pen.textBaseline = "middle";
  pen.fillStyle = "#bfcbd5";
  pen.font = "bold 1.62px Arial";
  pen.fillText("USB-C", -19, -17.2);
  pen.save();
  pen.translate(-3.6, 0);
  pen.rotate(Math.PI / 2);
  pen.fillText("J1  /  10P", 0, 0);
  pen.restore();
  pen.font = "bold 1.38px Arial";
  pen.fillText("01", -3.6, -11.43);
  pen.fillText("10", -3.6, 11.43);
  pen.fillStyle = "#8abeff";
  pen.beginPath();
  pen.moveTo(-1.05, -11.43);
  pen.lineTo(-2.2, -12.05);
  pen.lineTo(-2.2, -10.81);
  pen.fill();
  for (let i = 0; i < 10; i++) {
    pen.fillRect(-1.95, -11.5 + 2.54 * i, .64, .14);
  }
  map(3, "lidPrint", lid, false);
  gl.activeTexture(gl.TEXTURE0);
}

window.createPerfuBand = async (canvas) => {
  if (!window.WebGL2RenderingContext || !window.DecompressionStream) return null;
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    powerPreference: "default",
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return null;
  const vertex = `#version 300 es
  precision highp float;
  layout(location=0) in vec3 coord;
  layout(location=1) in vec3 normal;
  layout(location=2) in vec3 properties;
  uniform vec4 stations[141];
  uniform vec3 centre, camera;
  uniform vec4 projection;
  uniform vec4 inspection;
  uniform float split, pull, fitting;
  uniform vec2 press;
  out vec3 N, P, V, rest;
  flat out int material, part;
  void main(){
    vec3 p=coord/vec3(192.,1024.,3072.)-vec3(65.,24.,1.);
    rest=p;
    vec3 n=normal;
    material=int(properties.x);
    float lift=properties.y*.25;
    part=int(properties.z);
    if(part==1){
      // Sample the tangent once per laminated cell so the silver fingers
      // and pressure layer stay aligned over the continuous PET curve.
      bool cell=lift>=17. || material==59 || (material==56 && rest.x>39.);
      float station=cell?54.5+30.*round((rest.x-54.5)/30.):rest.x;
      float u=clamp(station*.5,0.,139.999);
      int j=int(u);
      vec4 path=mix(stations[j],stations[j+1],fract(u));
      mat2 rotation=mat2(path.z,path.w,-path.w,path.z);
      p.xz=path.xy+rotation*vec2(p.x-u*2.,p.z-6.8);
      n.xz=rotation*n.xz;
      p.x+=pull;
      if(fitting>0.){
        // Wrap the film around the 90 mm brace. Each rigid pad rotates
        // about its centre while the flexible traces follow the arc.
        float s=station;
        float a=(s-142.)*fitting/90.;
        float radius=90./fitting-.35;
        mat2 arc=mat2(cos(a),sin(a),-sin(a),cos(a));
        vec2 axis=vec2(142.,6.8+radius);
        p.xz=axis+arc*(p.xz-vec2(s,axis.y));
        n.xz=arc*n.xz;
        float b=1.57079633*fitting;
        mat2 stand=mat2(cos(b),sin(b),-sin(b),cos(b));
        p.yz=stand*(p.yz-vec2(0.,6.8))+vec2(39.65*fitting,6.8);
        n.yz=stand*n.yz;
      }
    }else if(fitting>0.){
      p.x-=160.*smoothstep(0.,.65,fitting);
    }
    if(part==2)p.z-=press.x;
    if(part==3)p.z-=press.y;
    float delay=(1.-lift/59.)*.28;
    p.z+=lift*smoothstep(delay,delay+.72,split);
    vec3 z=normalize(camera),x=normalize(cross(vec3(0.,0.,1.),z)),y=cross(z,x);
    vec3 delta=p-centre;
    float depth=projection.x-dot(z,delta);
    vec2 screen=vec2(dot(delta,x),dot(delta,y));
    float a=projection.z;
    screen=mat2(cos(a),-sin(a),sin(a),cos(a))*screen;
    // Zoom optically, without pushing the near plane through the assembly.
    // The cutting surface uses a top-down orthographic projection.
    screen*=mix(1.,depth/projection.x,inspection.w)*(1.+inspection.x);
    gl_Position=vec4(screen*vec2(1.,projection.w)*projection.y+inspection.yz*depth,depth*1.0210526-60.63158,depth);
    N=n;V=z*projection.x-delta;P=p;
  }`;
  const fragment = `#version 300 es
  precision highp float;
  in vec3 N, P, V, rest;
  flat in int material,part;
  uniform float split;
  uniform vec2 selected;
  uniform vec4 colours[64];
  uniform float metal[64];
  uniform sampler2D oled, stripMask, grainMap, lidPrint;
  uniform vec3 indicator;
  uniform int displayMode;
  out vec4 result;
  float softbox(vec3 r,vec3 dir,float w){
    vec3 d=r-normalize(dir);
    return exp(-dot(d,d)/w);
  }
  float grain(vec2 uv){
    return texture(grainMap,uv).r-.5;
  }
  float profile(float x,float width){
    float t=x/width;
    return exp(-t*t);
  }
  // Rounded rectangle signed distance in the R4 top plane.
  float rimDistance(vec2 p,vec2 halfSize,float radius){
    vec2 q=abs(p)-halfSize+radius;
    return length(max(q,0.))+min(max(q.x,q.y),0.)-radius;
  }
  void main(){
    // Mask in the flat, attached strip's millimetre coordinates so a drawn
    // edge follows the film through bending, unplugging and layer separation.
    float retained=1.;
    if(part==1 && rest.x>=5.35){
      retained=texture(stripMask,vec2(rest.x/275.,.5-rest.y/25.4)).r;
      if(retained<.25)discard;
    }
    if(part==4 && displayMode!=0)discard;
    vec3 n=normalize(N), v=normalize(V);
    if(dot(n,v)<0.)n=-n;
    vec3 r=reflect(-v,n);
    float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
    vec3 base=colours[material].rgb;
    int k=int(colours[material].a);
    float top=max(0.,dot(n,normalize(vec3(-.55,-.45,1.))));
    float side=max(0.,dot(n,normalize(vec3(.88,-.35,.22))));
    float bounce=max(0.,dot(n,normalize(vec3(.1,.96,.52))));
    vec3 light=vec3(.39)+top*vec3(.59,.62,.68)+side*.20+bounce*vec3(.11,.18,.30);
    float silk=softbox(r,vec3(-.46,.75,1.),.19);
    float key=softbox(r,vec3(.44,-.72,.5),.07);
    float stripe=exp(-pow(abs((r.x+.15*r.y-.34+.0017*P.x)/.145),2.));
    vec3 spec=vec3(.72,.84,1.)*(.38*silk+.36*key+.32*stripe+.34*rim);
    vec3 col=base*light+spec*(.09+.63*metal[material]);
    float alpha=1.;
    vec2 fastener=vec2(min(abs(rest.x+6.),abs(rest.x+48.1)),abs(rest.y)-15.7);
    vec2 cap=vec2(rest.x+53.5,abs(rest.y)-7.);
    float aperture=rimDistance(rest.xy+vec2(31.5,1.22),vec2(11.45,5.96),1.15);
    float padX=54.5+30.*clamp(round((rest.x-54.5)/30.),0.,7.);
    float padR=length(vec2(rest.x-padX,rest.y));
    // Reflected long panels and a narrow strip light, all fixed in the studio.
    float panel=profile(r.x+.28*r.y-.32+.002*P.x,.34);
    float line=profile(r.y-.4*r.x-.73,.11);
    float glint=.50*panel+.55*line+.37*silk+.25*rim;
    vec3 cold=vec3(.77,.88,1.);
    if(k==0){
      // Fine-grained nylon with an occluded split line and bevel catches.
      vec3 weight=n*n;
      float sand=dot(weight,vec3(grain(rest.yz*.043),grain(rest.xz*.043),grain(rest.xy*.043)));
      float coarse=grain((rest.xy+vec2(.36,.63)*rest.z)*.012);
      float seam=abs(rest.z-10.35);
      float perimeter=rimDistance(rest.xy+vec2(31.5,0.),vec2(31.5,20.),6.);
      float face=smoothstep(16.8,17.48,rest.z);
      float seat=length(fastener)-3.06;
      float keyEdge=length(cap)-6.78;
      float bevel=profile(perimeter+.42,.47)+.7*profile(aperture-.38,.28);
      col=base*light+vec3(.061,.071,.086)*(.95*top+.24*side+.30*bounce)
          +cold*(.105*glint+.09*rim+.022*coarse+.068*sand);
      col+=cold*face*(.043+.064*panel)*bevel;
      col*=1.-.68*profile(seam,.21)*(1.-split);
      col+=cold*.045*profile(seam-.33,.11);
      col*=1.-face*(.45*profile(max(0.,aperture),.5)+
           (1.-split)*(.59*profile(max(seat,0.),.61)+.52*profile(max(keyEdge,0.),.64)));
      if(rest.z>17.46){
        vec4 mark=texture(lidPrint,vec2(1.+rest.x/63.,.5-rest.y/40.));
        col=mix(col,mark.rgb,mark.a*.86);
      }
      // Show light at the 0.5 mm aperture even when the recessed LED itself
      // is hidden by the side wall at an oblique viewing angle.
      if(displayMode==2 && rest.z>16.7) {
        float d=length(rest.xy-vec2(-13.341,.163));
        col+=indicator*(1.-smoothstep(.25,.55,d)+.18*(1.-smoothstep(.25,1.35,d)));
      }
    }else if(k==1||k==2||k==6){
      // Clear PET carrier, edge polish and pad contact shadows.
      float gleam=profile(r.z+.17*r.x-.67,.09);
      float edge=profile(abs(rest.y)-12.34,.1);
      float sheen=.35*panel+.42*gleam+.32*rim;
      col=mix(vec3(.40,.58,.79),base,.49)*light+cold*(.75*sheen+.16*edge);
      col*=1.-(1.-split)*.45*profile(max(0.,padR-8.4),1.25);
      alpha=(k==1?.235:k==2?.67:.61)+.15*sheen+.28*rim;
    }else if(k==3||k==13){
      col=displayMode==1?vec3(.02):base*1.28;
      if(k==13 && displayMode==2) col=indicator;
    }else if(k==4||k==5){
      col=base*.72+spec*.046;
      if(k==5)col+=cold*(.093*glint+.15*profile(aperture+.18,.17));
    }else if(k==7){
      // The comb is printed silver, with directional reflections over carbon.
      col=vec3(.87,.86,.80)*(.61+.18*top)+cold*(.28*glint+.1*grain(rest.xy*.024));
    }else if(material==16||material==17){
      // The two polished keycaps share a shallow optical crown. Reflections
      // move with the view, while the printed numerals keep their own ink.
      vec2 q=rest.xy-vec2(-53.5,part==2?7.:-7.);
      float radius=length(q);
      float face=smoothstep(18.8,19.4,rest.z);
      vec3 lacquer=normalize(n+vec3(q*.026,0.)*face);
      vec3 ray=reflect(-v,lacquer);
      float fresnel=pow(1.-clamp(dot(lacquer,v),0.,1.),3.);
      float window=profile(ray.x+.42*ray.y-.02,.090)*smoothstep(.0,.66,ray.z);
      float fill=profile(ray.x-.32*ray.y+.53,.045);
      float edge=profile(radius-5.83,.16)*face;
      float shine=.39*window+.27*fill+.26*softbox(ray,vec3(-.4,.67,1.),.04);
      col=base*(light+.09)*(.54+.46*smoothstep(17.,19.4,rest.z));
      col+=cold*(.055*glint+.28*fresnel+.17*edge+min(.49,shine))+spec*.18;
    }else if(k==9){
      col=base*(light+.075)+spec*.18+cold*(.085*glint+.065*grain((rest.xy+.54*rest.z)*.038));
    }else if(k==11){
      col=base;
    }else if(metal[material]>.65){
      // Brushed metal, circular machining on countersunk screw heads.
      float radial=length(fastener);
      bool screw=material==8 && rest.z>16.8;
      vec2 uv=screw?vec2(radial*.11,0.):rest.xy*vec2(.0025,.087);
      float brush=grain(uv);
      float reflection=screw?abs(dot(normalize(fastener+.0001),normalize(v.xy+vec2(.3,.6)))):panel;
      col=base*(.394+.255*top+.22*reflection+.18*brush)+cold*(.32*glint+.17*stripe);
      if(screw){
        col+=cold*(.25*profile(radial-2.67,.11)-.14*profile(radial-2.44,.1));
      }
    }else if(material==18){
      // Axial resistor lacquer. The colour bands are separate mesh slots.
      col=base*light+cold*(.24*profile(r.x+.3*r.z,.24)+.13*glint);
    }else if(material==3||material==14){
      // Solder mask and soft occlusion around the populated headers.
      float pins=length(vec2(abs(rest.x+19.)-7.62,mod(rest.y+1.27-1.07,2.54)-1.27));
      col=base*(light+.085)+cold*(.055*glint+.055*grain(rest.xy*.041));
      if(material==3){
        col*=1.-.48*profile(max(0.,pins-.87),.47);
      }else if(rest.z<7.){
        vec2 pin=vec2(rest.x+43.,mod(abs(rest.y)-7.+1.27,2.54)-1.27);
        col*=1.-.54*profile(length(pin),1.2);
        col*=1.-.59*profile(max(0.,rimDistance(cap,vec2(5.6),.6)),.82);
      }
    }else if(k==10||material==54||material==58){
      col=base*light+cold*(.07*glint+.048*grain(rest.xy*.043));
      col+=cold*.12*profile(padR-8.72,.15);
    }else if(part==1||material==9||material==24||material==25){
      col=base*(light+.045)+cold*(.16*glint+.10*rim);
    }
    if(part==5 && displayMode==2){
      vec2 uv=(rest.xy+vec2(31.5,1.22))/vec2(21.74,-10.86)+.5;
      col=texture(oled,uv).rgb;
    }
    if(part==1 && selected.x>0.){
      float d=length(vec2(rest.x-selected.x,rest.y));
      col=mix(col,vec3(.14,.56,1.),(.22+.64*smoothstep(6.,8.,d))*selected.y*(1.-smoothstep(8.8,9.1,d)));
    }
    if(retained<.75){col=vec3(.13,.47,1.);alpha=1.;}
    result=vec4(col,clamp(alpha,0.,1.));
  }`;
  const program = gl.createProgram();
  for (const [kind, src] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const sh = gl.createShader(kind);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(program, sh);
    gl.deleteShader(sh);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const uniform = (name) => gl.getUniformLocation(program, name);
  assemblyData ??= loadAssembly().catch((error) => {
    assemblyData = null;
    throw error;
  });
  const { layout, bytes, palette } = await assemblyData;
  gl.uniform4fv(uniform("colours"), new Float32Array(palette.flatMap(([hex,kind]) =>
    [...hex.match(/../g).map(k=>parseInt(k,16)/255),kind])));
  gl.uniform1fv(uniform("metal"), new Float32Array(palette.map(row=>row[2])));
  finishMaps(gl, uniform);
  const screenTexture=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,screenTexture);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  // Keep the 128 × 64 firmware pixels distinct when inspecting the OLED up close.
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const pull=uniform("pull"), inspection=uniform("inspection"), press=uniform("press"),
    selection=uniform("selected"), display=uniform("displayMode"), indicator=uniform("indicator");
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.uniform1i(uniform("stripMask"),1);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
  const intact={width:1,height:1,data:new Uint8Array([255])};
  let currentMask;
  function setMask(mask){
    if(mask===currentMask)return;
    currentMask=mask;
    const {width,height,data}=mask || intact;
    gl.activeTexture(gl.TEXTURE1);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,width,height,0,gl.RED,gl.UNSIGNED_BYTE,data);
    gl.activeTexture(gl.TEXTURE0);
  }
  setMask(null);
  let offset = 0;
  const draws = layout.map(([material, num, count]) => {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    function upload(kind, n) {
      gl.bindBuffer(kind, gl.createBuffer());
      gl.bufferData(kind, new Uint8Array(bytes, offset, n), gl.STATIC_DRAW);
      offset += n;
    }
    upload(gl.ARRAY_BUFFER, num * 12);
    upload(gl.ELEMENT_ARRAY_BUFFER, count * 2);
    gl.vertexAttribPointer(0, 3, gl.UNSIGNED_SHORT, false, 12, 0);
    gl.vertexAttribPointer(1, 3, gl.BYTE, true, 12, 6);
    gl.vertexAttribPointer(2, 3, gl.UNSIGNED_BYTE, false, 12, 9);
    for (let i = 0; i < 3; ++i) gl.enableVertexAttribArray(i);
    return { vao, count, material };
  });
  gl.clearColor(0, 0, 0, 0);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const st = uniform("stations"),
    centre = uniform("centre"),
    camera = uniform("camera"),
    projection = uniform("projection"),
    split = uniform("split"),
    fitting = uniform("fitting");
  const stations = new Float32Array(141 * 4);
  const views = [
    [80,20,-.33,1.28,320,67,9],
    [142,5.8,0,.52,268,78,-4],
    [-24,9,.31,1.63,134,76,4],
    [-7,34,.36,.68,202,83,0],
  ];
  const rise = [59,11,-1.63,1.66,258,60,2];
  let opening=0;
  function separate(amount, distance) {
    opening=amount;
    gl.uniform1f(split,amount);
    gl.uniform1f(pull,distance);
  }
  let curvature = -1;
  const sat = (x) => Math.min(1, Math.max(0, x));
  function render(progress, tall, width, tiltX = 0, tiltY = 0, fit = 0) {
    const phase = Math.min(2, Math.floor(progress));
    const fraction = progress - phase;
    // Round the camera path near each cut, including multi-chapter jumps.
    // Hold the matched camera while the rendered brace fades into view.
    const t = phase === 0 ? fit
      : phase === 1 ? 1 - fit
      : fraction * (0.72 + fraction * (0.84 - 0.56 * fraction));
    gl.uniform1f(fitting, fit < .001 ? 0 : fit);
    const start = phase === 0 && tall ? rise : views[phase];
    const end = views[phase + 1];
    const [x, z, dx, dz, , lens, roll] = start.map((v, i) => v + t * (end[i] - v));
    // Interpolate magnification proportionately to avoid surging into a close-up.
    const span = start[4] * Math.pow(end[4] / start[4], t);
    const aspect = tall ? 1 / 0.96 : 5 / 3;
    const w = Math.min(Math.ceil(width * Math.min(devicePixelRatio * 1.25, 2)), tall ? 1180 : 1856);
    const u = phase === 0 ? t : 1;
    bendFilm((tall ? .79 : 1) * (1 - smooth(u)));
    gl.uniform3f(centre, x, 0, z);
    gl.uniform3f(camera, dx + tiltX, -1, dz + (phase === 1 ? 0.5 * Math.sin(t * Math.PI) : 0) + tiltY);
    separate(phase === 2 ? t : 0, phase === 2 ? 14 * smooth(sat(t / .32)) : 0);
    draw(w, aspect, span, lens, roll);
  }
  function smooth(t){return t*t*(3-2*t)}
  function bendFilm(bend) {
    if (bend === curvature) return;
    curvature = bend;
    let X = 0, Z = 6.8;
    // Turn continuously along the film's arc length. Keep the first 9 mm
    // straight and ease the curvature in where the film leaves the header.
    function angle(s) {
      const distance = Math.max(0, s - 9);
      const u = sat(distance / 16);
      const swept = distance - 8 * u * (2 - u);
      return bend * .79 * Math.sin(2.36 * Math.PI * swept / 258);
    }
    for(let j=0;j<=140;j++){
      const s=j*2, a=angle(s);
      stations.set([X,Z,Math.cos(a),Math.sin(a)],4*j);
      const mid=angle(s+1);
      X+=2*Math.cos(mid);
      Z+=2*Math.sin(mid);
    }
    gl.uniform4fv(st,stations);
  }
  // Orbit the complete curved assembly. Keep the reader corners and both edges
  // of the film in frame when the long axis turns towards the viewer.
  render.orbit = (yaw, elevation, width, height) => {
    const [cx, cz, dx, , minSpan, lens, roll] = views[0];
    const az = Math.atan(dx) - yaw;
    const sa = Math.sin(az), ca = Math.cos(az);
    const sp = Math.sin(elevation), cp = Math.cos(elevation);
    const sr = Math.sin(roll * Math.PI / 180), cr = Math.cos(roll * Math.PI / 180);
    const aspect = width / height;
    let span = minSpan;
    function fit(x, y, z) {
      const along = (x - cx) * sa - y * ca;
      const right = (x - cx) * ca + y * sa;
      const up = (z - cz) * cp - along * sp;
      const depth = along * cp + (z - cz) * sp;
      const extent = Math.max(Math.abs(right * cr + up * sr), aspect * Math.abs(up * cr - right * sr));
      span = Math.max(span, 2 * extent / 0.92 + (36 / lens) * depth);
    }
    bendFilm(1);
    for (const y of [-21, 21]) {
      for (const x of [-63, 0]) {
        fit(x, y, 0);
        fit(x, y, 20);
      }
    }
    for (let i = 0; i <= 138; i++) {
      fit(stations[4 * i], 14, stations[4 * i + 1]);
      fit(stations[4 * i], -14, stations[4 * i + 1]);
    }
    gl.uniform3f(centre, cx, 0, cz);
    gl.uniform3f(camera, sa * cp, -ca * cp, sp);
    separate(0,0);
    draw(Math.min(1440, Math.ceil(width * Math.min(2.5, devicePixelRatio * 1.5))), aspect, span, lens, roll);
  };


  // Delegate picking to the same projection used by the interactive camera.
  render.inspect = ({focus,yaw,pitch,span,aspect,bend,unplug,open,mask,flat,view,on,screen,selected,amount,keys,rgb})=>{
    bendFilm(bend);
    separate(open,unplug);
    gl.uniform2fv(press,keys);
    gl.uniform3f(indicator,rgb[0]/32,rgb[1]/32,rgb[2]/32);
    setMask(mask);
    const {zoom,panX,panY}=view;
    gl.uniform4f(inspection,zoom-1,2*panX,-2*panY,flat);
    gl.uniform2f(selection,selected<0 ? -1 : 54.5+30*selected,amount);
    gl.uniform1i(display,!on ? 1 : screen ? 2 : 0);
    if(screen)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,screen);
    const sa=Math.sin(yaw),ca=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
    gl.uniform3f(centre,focus[0],0,focus[1]);
    gl.uniform3f(camera,sa*cp,-ca*cp,sp);
    const w=Math.min(2120,Math.round(innerWidth*Math.min(2.25,Math.max(1.55,devicePixelRatio))));
    draw(w,aspect,span,74,0);
    const touches=[];
    function hit(x,y,z,r,id){
      const dx=x-focus[0],dz=z-focus[1],along=dx*sa-y*ca;
      const scale=zoom*((1-flat)/(span-36/74*(along*cp+dz*sp))+flat/span);
      touches.push({id,x:(.5+panX+scale*(dx*ca+y*sa))*innerWidth,
        y:(.5+panY-scale*aspect*(dz*cp-along*sp))*innerHeight,r:Math.max(11,r*scale*innerWidth)});
    }
    hit(-53.5,7,19+open*51,6.8,"sw1");
    hit(-53.5,-7,19+open*51,6.8,"sw2");
    for(let i=0;i<8;i++){
      if(mask && !mask.sensors[i])continue;
      const u=(54.5+30*i)*.5,k=4*Math.floor(u),f=u%1;
      hit(stations[k]*(1-f)+stations[k+4]*f+unplug,0,stations[k+1]*(1-f)+stations[k+5]*f+1+open*32,9,i);
    }
    return touches;
  };
  function draw(w, aspect, span, lens, roll) {
    const h = Math.round(w / aspect);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.uniform4f(projection, (span * lens) / 36, lens / 18, (roll * Math.PI) / 180, aspect);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.BLEND);
    gl.disable(gl.CULL_FACE);
    for (const part of draws) {
      if (part.material === -1 && !opening) continue;
      if (part.material >= 2) {
        gl.enable(gl.BLEND);
        gl.enable(gl.CULL_FACE);
      }
      gl.bindVertexArray(part.vao);
      gl.drawElements(gl.TRIANGLES, part.count, gl.UNSIGNED_SHORT, 0);
    }
  }
  return render;
};
