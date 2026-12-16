"use strict";
// A single packed copy of the source assembly. Coordinates use Blender's mm units.
// The film follows an arc-length parameterized centre line. No image deformation.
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
  uniform vec4 stations[109];
  uniform vec3 centre, camera;
  uniform vec4 projection;
  uniform float split;
  out vec3 N, P, V, rest;
  flat out int material;
  void main(){
    vec3 p = coord / vec3(256.,1024.,4096.) - vec3(56.,24.,2.);
    rest=p;
    vec3 n=normal;
    material=int(properties.x);
    if(properties.z>0.5){
      float u=clamp((p.x+14.)*.5,0.,107.999);
      int j=int(u);
      vec4 path=mix(stations[j],stations[j+1],fract(u));
      mat2 rotation=mat2(path.z,path.w,-path.w,path.z);
      p.xz=path.xy+rotation*vec2(0.,p.z);
      n.xz=rotation*n.xz;
    }
    float lift=properties.y*.2;
    float delay=(1.-lift/42.)*.42;
    p.z+=lift*smoothstep(delay,delay+.58,split);
    vec3 z=normalize(camera);
    vec3 x=normalize(cross(vec3(0.,0.,1.),z));
    vec3 y=cross(z,x);
    vec3 delta=p-centre;
    float depth=projection.x-dot(z,delta);
    vec2 screen=vec2(dot(delta,x),dot(delta,y));
    float a=projection.z;
    screen=mat2(cos(a),-sin(a),sin(a),cos(a))*screen;
    gl_Position=vec4(screen*vec2(1.,projection.w)*projection.y,depth*1.08333333-83.3333333,depth);
    N=n;
    V=z*projection.x-delta;
    P=p;
  }`;
  const fragment = `#version 300 es
  precision highp float;
  in vec3 N, P, V, rest;
  flat in int material;
  uniform float split;
  uniform vec3 colours[30];
  out vec4 result;
  // Studio soft boxes and a narrow rim reflection in world space.
  float panel(vec3 r,vec3 axis,vec2 spread) {
    vec3 right=normalize(cross(axis,vec3(0.,0.,1.)));
    vec2 k=vec2(dot(right,r),dot(cross(axis,right),r))/spread;
    return smoothstep(0.,.55,dot(axis,r))*exp(-dot(k*k,k*k));
  }
  void main(){
    vec3 n=normalize(N);
    vec3 v=normalize(V);
    if(dot(n,v)<0.) n=-n;
    vec3 r=reflect(-v,n);
    float fres=pow(1.-clamp(dot(n,v),0.,1.),3.);
    float key=clamp(dot(n,vec3(-.4,-.48,.78)),0.,1.);
    float front=clamp(n.z*.5+.5,0.,1.);
    float side=clamp(dot(n,vec3(.85,.24,.46)),0.,1.);
    vec3 albedo=colours[material];
    float open=smoothstep(.05,.76,split);
    vec2 uv=vec2((rest.x+28.)/27.,rest.y/19.);
    float glare=exp(-pow(abs((uv.x+.62*uv.y+.44+r.x*.62)/.56),4.));
    float glassEdge=panel(r,normalize(vec3(-.77,.55,.18)),vec2(.83,.16))
                   +panel(r,normalize(vec3(.22,-.83,.48)),vec2(.86,.095));
    float keyline=exp(-pow(abs((uv.x+.59*uv.y+.8+r.x*.33)/.15),2.));
    vec2 lip=abs(rest.xy+vec2(28.,0.))-vec2(22.,14.);
    float boundary=5.-length(max(lip,0.))-min(max(lip.x,lip.y),0.);
    float seam=exp(-pow(abs((boundary-1.12)/.32),2.));
    float groove=exp(-pow(abs((boundary-2.75)/.48),2.));
    float cap=length(rest.xy-vec2(-11.05,3.38));
    float screws=length(abs(rest.xy+vec2(28.,0.))-vec2(22.,14.));
    vec3 col=albedo*(.42+.26*front+.47*key+.2*side);
    float alpha=1.;
    float soft=panel(r,normalize(vec3(.2,.82,.75)),vec2(.74,.47));
    float rim=panel(r,normalize(vec3(-.5,-.68,.48)),vec2(.88,.11));
    float edge=panel(r,normalize(vec3(.91,.4,.17)),vec2(.37,.43));
    vec3 spec=vec3(.59,.95,1.)*(soft*.43+rim*.8+fres*.33)+vec3(.93,.94,.84)*edge*.6;
    if(material==1 || material==2 || material==3) {
      // Frosted polycarbonate: thicker moulded edge and softbox gradient.
      float lid=float(material==1);
      float border=1.-smoothstep(.95,3.6,min(27.-abs(rest.x+28.),19.-abs(rest.y)));
      float sweep=exp(-pow(abs((rest.x+rest.y*.88+35.+r.x*8.)/16.),2.));
      float bevel=1.-abs(n.z);
      float thick=clamp(.7*border+bevel+.45*fres,0.,1.);
      col=albedo*(.57+.19*front+.36*key);
      col+=vec3(.024,.093,.11)*sweep+vec3(.03,.13,.125)*thick+spec*(.07+.52*bevel);
      col*=.73+.3*smoothstep(-.3,.9,n.z);
      col+=vec3(.13,.28,.28)*glare*(.46+.5*front);
      col+=vec3(.09,.16,.18)*keyline;
      col+=vec3(.64,.91,1.)*(glassEdge*.77 + .53*pow(bevel,3.)*rim);
      col+=vec3(.03,.33,.29)*seam*(.34+glare);
      col*=1.-.43*groove;
      col*=.75+.25*smoothstep(3.1,5.2,cap);
      col*=.52+.48*smoothstep(1.55,3.45,screws);
      col*=.47+.53*smoothstep(4.3,5.4,rest.z);
      col+=vec3(.02,.36,.37)*exp(-pow(abs((rest.z-4.95)/.11),2.));
      col+=vec3(.09,.23,.25)*smoothstep(7.75,9.1,rest.z)*glare;
      col+=vec3(.1,.24,.21)*smoothstep(.25,1.,split)*lid;
      alpha=clamp(.68+.24*thick+.09*sweep+.09*(1.-lid)-.13*split,.46,.97);
      if(material==3){col=vec3(.04,.14,.16)+spec*.12;alpha=.21;}
    }else if(material==8 || material==9 || material==29 || material==12){
      float shear=pow(1.-abs(n.z),2.);
      float wave=exp(-pow(abs((rest.x+rest.y*.6-55.)/29.),2.));
      col=albedo*(.38+.32*key+.23*front)+spec*.34+vec3(.02,.11,.13)*wave;
      float silk=exp(-pow(abs((r.x+.39*r.y+.03)/.153),4.));
      col+=vec3(.10,.24,.23)*silk+vec3(.28,.52,.53)*shear*glassEdge;
      col+=vec3(.22,.42,.39)*smoothstep(12.96,13.37,abs(rest.y));
      alpha=(material==8?.32:(material==9?.26:material==12?.55:.24));
      alpha+=fres*.28+.18*shear;
      if(material==29 || material==9 || material==8) {
        vec2 d=vec2(mod(rest.x-21.+11.75,23.5)-11.75,rest.y-2.12);
        float shadow=1.-smoothstep(5.,7.,length(d));
        col*=1.-shadow*.33*(1.-split);
      }
    }else if(material==10 || material==11 || material==19 || material==20 || material==21){
      col=albedo*(.65+.28*key+.15*side)+spec*.65;
    }else if(material==13){
      vec2 d=vec2(mod(rest.x-21.+11.75,23.5)-11.75,rest.y-2.12);
      col+=vec3(.04,.14,.15)*smoothstep(3.9,5.65,length(d))+spec*.12;
      col*=.76+.2*key+.14*dot(d,vec2(-.17,.15));
      col+=vec3(.26,.43,.42)*exp(-pow(abs((length(d)-5.45)/.075),2.));
    }else if(material==14 || material==15 || material==16){
      col=albedo*(.86+.22*key)+spec*.09;
    }else{col+=spec*.17;}
    if(rest.x<=0. && rest.z<7.7 && material!=1 && material!=2 && material!=3){
      col*=mix(vec3(.12,.26,.28),vec3(1.),max(open,smoothstep(14.6,18.5,-rest.y)));
      col*=.73+.27*front;
    }
    if(material==19){
      col=vec3(.22,.35,.36)*(.28+.39*front)+vec3(.75,.96,.99)*(edge+rim+.38*soft);
    }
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
  const colours = [
    "000000",
    "00555a",
    "003f46",
    "65bfc4",
    "142d34",
    "17434a",
    "11232a",
    "eff7f7",
    "255d68",
    "399399",
    "cf9135",
    "b67934",
    "61b2bc",
    "144545",
    "e9fdf8",
    "a4e2da",
    "82b7ad",
    "fabc51",
    "a77034",
    "86999b",
    "aabbb9",
    "c5cecf",
    "c99147",
    "125648",
    "0c3f37",
    "b03116",
    "000000",
    "000000",
    "000000",
    "438990",
  ];
  gl.uniform3fv(
    uniform("colours"),
    new Float32Array(colours.flatMap((hex) => hex.match(/../g).map((k) => parseInt(k, 16) / 255))),
  );
  const [layout, packed] = await new Promise((resolve, reject) => {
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
    script.src = "assets/band-mesh.js";
    document.head.append(script);
  });
  const bin = atob(packed);
  const compressed = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; ++i) compressed[i] = bin.charCodeAt(i);
  const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream("gzip"));
  const bytes = await new Response(stream).arrayBuffer();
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
    split = uniform("split");
  const stations = new Float32Array(109 * 4);
  const views = [
    [45, 21, -0.37, 0.72, 238, 62, 6],
    [58, 2, 0.34, 2.25, 105, 74, -5],
    [-13, 4, -0.53, 1.22, 106, 67, 1],
    [-5, 23, 0.23, 0.49, 127, 81, -2],
  ];
  const rise = [30, 6, -0.98 / 0.69, 0.89 / 0.69, 173, 45, 1];
  let curvature = -1;
  const sat = (x) => Math.min(1, Math.max(0, x));
  function render(progress, tall, width, tiltX = 0, tiltY = 0) {
    const phase = Math.min(2, Math.floor(progress));
    const fraction = progress - phase;
    // Round the camera path near each cut, including multi-chapter jumps.
    const t = fraction * (0.72 + fraction * (0.84 - 0.56 * fraction));
    const start = phase === 0 && tall ? rise : views[phase];
    const end = views[phase + 1];
    const [x, z, dx, dz, , lens, roll] = start.map((v, i) => v + t * (end[i] - v));
    // Interpolate magnification proportionately to avoid surging into a close-up.
    const span = start[4] * Math.pow(end[4] / start[4], t);
    const aspect = tall ? 1 / 0.96 : 5 / 3;
    const w = Math.min(Math.ceil(width * Math.min(devicePixelRatio * 1.25, 2)), tall ? 1180 : 1856);
    const h = Math.round(w / aspect);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    const u = phase === 0 ? t : 1;
    const bend = 0.92 * (1 - u * u * (3 - 2 * u));
    if (bend !== curvature) {
      curvature = bend;
      let X = -14,
        Z = 0;
      const angle = (s) => bend * Math.sin(2.5 * Math.PI * sat((s - 8) / 190));
      for (let j = 0; j < 109; j++) {
        const s = -14 + j * 2,
          a = angle(s);
        stations[j * 4] = X;
        stations[j * 4 + 1] = Z;
        stations[j * 4 + 2] = Math.cos(a);
        stations[j * 4 + 3] = Math.sin(a);
        const mid = angle(s + 1);
        X += 2 * Math.cos(mid);
        Z += 2 * Math.sin(mid);
      }
      gl.uniform4fv(st, stations);
    }
    gl.uniform3f(centre, x, 0, z);
    gl.uniform3f(camera, dx + tiltX, -1, dz + (phase === 1 ? 0.5 * Math.sin(t * Math.PI) : 0) + tiltY);
    gl.uniform4f(projection, (span * lens) / 36, lens / 18, (roll * Math.PI) / 180, aspect);
    gl.uniform1f(split, phase === 2 ? t : 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.BLEND);
    gl.disable(gl.CULL_FACE);
    for (const part of draws) {
      if (part.material !== 0) {
        gl.enable(gl.BLEND);
        gl.enable(gl.CULL_FACE);
      }
      gl.bindVertexArray(part.vao);
      gl.drawElements(gl.TRIANGLES, part.count, gl.UNSIGNED_SHORT, 0);
    }
  }
  return render;
};
