"use strict";
// A single packed copy of the source assembly. Coordinates use Blender's mm units.
// The film follows an arc-length parameterized centre line. No image deformation.
// The home tour and contact dialog have separate cameras but share the download
// and decompression, even if both are opened before the geometry is ready.
let assemblyData;

// Both renderers use the same display-space palette and softbox lighting.
// OLED slots 13 and 14 share an emitter colour, even at peak pressure.
window.PerfuBandFinish = {
  // Mesh slot order from R2: 18 reader materials, then 12 strip materials.
  colours: [
    "49a68d","a5e6cd","153a33","7b988c","098161","ffbb52","041012","b9d7cc","83ad9c",
    "213d38","37b18d","36bd94","001822","7fffce","7fffce","8dffca","f3fff9","036853",
    "c7e7df","ecf8ef","f5fff9","eba254","023832","99d5ba","075347","fa7441","051214",
    "037452","123c32","b7dcd2",
  ],
  shader: `
  float softbox(vec3 r,vec3 dir,float width){
    vec3 d=r-normalize(dir);
    return exp(-dot(d,d)/width);
  }
  vec4 shadePart(int m, vec3 N, vec3 P, vec3 V, vec3 rest, float split){
    vec3 n=normalize(N);
    vec3 v=normalize(V);
    if(dot(n,v)<0.) n=-n;
    vec3 r=reflect(-v,n);
    float rim=pow(1.-max(dot(n,v),0.),3.);
    vec3 base=colours[m];
    float top=max(0.,dot(n,normalize(vec3(-.45,-.5,1.))));
    float side=max(0.,dot(n,normalize(vec3(.72,-.5,.25))));
    float bounce=max(0.,dot(n,normalize(vec3(-.32,.9,.4))));
    vec3 light=vec3(.39)+top*vec3(.57,.62,.64)+side*.18+bounce*vec3(.11,.21,.24);
    float silk=softbox(r,vec3(-.4,.65,1.),.17);
    float key=softbox(r,vec3(.4,-.68,.6),.05);
    float band=exp(-pow(abs((r.x+.31*r.y-.38+.0016*P.x)/.116),2.));
    float edge=exp(-pow(abs((r.z-.32)/.066),2.));
    vec3 spec=vec3(.91,.99,1.)*(.52*silk+.49*key+.52*band+.46*edge+.47*rim);
    vec3 col=base*light+spec*.23;
    float alpha=1.;
    if(m==10 || m==11 || m==0){
      // Satin sea-salt housing, with contact shadows around the screen and caps.
      float glint=exp(-pow(abs((rest.x+rest.y*.65-19.)/23.),2.));
      col=base*light*(.94+.12*glint)+spec*.18+vec3(.11,.18,.16)*rim;
      vec2 q=abs(rest.xy-vec2(36.5,0.))-vec2(12.6,8.4);
      float screen=length(max(q,vec2(0.)));
      float cap=length(vec2(rest.x-58.5,abs(rest.y)-6.65));
      if(rest.z>16.) col*=1.-.25*exp(-screen*1.5)-.29*exp(-max(0.,cap-6.)*1.75)*(1.-split);
      if(m==0) col*=.84+.16*smoothstep(0.,4.,rest.z);
      if(m==10) alpha=.81+.13*rim;
      if(m==11) alpha=.57+.25*rim;
    }else if(m==1||m==3||m==7||m==8||m==23||m==29||m==5){
      col=base*(.38+.44*top+.23*side+.23*bounce)+spec*.62;
      if(m==23||m==5)col=vec3(1.,.7,.3)*(.66+.31*top)+spec*.32;
    }else if(m==12){
      col=base*.44+vec3(.045,.07,.085)*silk+spec*.035;
    }else if(m==13||m==15||m==14||m==16||m==20||m==25){
      col=base*(.98+.04*top);
    }else if(m==18 || m==19){
      col=vec3(.20,.56,.54)*(.7+.3*top)+spec*.58+vec3(.11,.25,.29)*rim;
      alpha=(m==18?.76:.39)+.38*rim+.11*silk;
      float pad=clamp(round((-rest.x-23.7)/19.5),0.,7.);
      vec2 q=vec2(-rest.x-23.7-19.5*pad,rest.y-3.3);
      col*=1.-(1.-split)*.48*(1.-smoothstep(5.1,6.85,length(q)));
    }else if(m==22 || m==24 || m==9 || m==17 || m==2 || m==6){
      col=base*(.48+.45*top+.32*side)+spec*.105+vec3(.04,.14,.13)*rim;
    }else if(m==21){
      col=base*(.9+.17*top)+vec3(1.,.93,.84)*(.13+.26*band+.35*rim);
    }
    return vec4(col,clamp(alpha,0.,1.));
  }
  `,
};

async function loadAssembly() {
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
  return { layout, bytes: await new Response(stream).arrayBuffer() };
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
  uniform vec4 stations[109];
  uniform vec3 centre, camera;
  uniform vec4 projection;
  uniform float split;
  out vec3 N, P, V, rest;
  flat out int material;
  void main(){
    vec3 p = coord / vec3(256.,1024.,3072.) - vec3(176.,24.,1.);
    rest=p;
    vec3 n=normal;
    material=int(properties.x);
    float lift=properties.y*.2;
    float delay=(1.-lift/41.)*.36;
    if(properties.z>0.5){
      // The R2 connector sits on the left edge of the reader. Follow the
      // neutral axis toward -X, keeping the pin header perfectly straight.
      // A sensing pad, its rim and printed digits share one rigid tangent.
      float station=lift>=18. ? 23.7+19.5*round((-p.x-23.7)/19.5) : -p.x;
      float u=clamp(station*.5,0.,107.999);
      int j=int(u);
      vec4 path=mix(stations[j],stations[j+1],fract(u));
      mat2 rotation=mat2(path.z,-path.w,path.w,path.z);
      p.xz=path.xy+rotation*vec2(p.x+2.*u,p.z-6.25);
      n.xz=rotation*n.xz;
      p.x-=12.*smoothstep(0.,.32,split);
    }
    p.z+=lift*smoothstep(delay,delay+.64,split);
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
  ${window.PerfuBandFinish.shader}
  void main(){
    result=shadePart(material,N,P,V,rest,split);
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
  const { colours } = window.PerfuBandFinish;
  gl.uniform3fv(
    uniform("colours"),
    new Float32Array(colours.flatMap((hex) => hex.match(/../g).map((k) => parseInt(k, 16) / 255))),
  );
  assemblyData ??= loadAssembly().catch((error) => {
    assemblyData = null;
    throw error;
  });
  const { layout, bytes } = await assemblyData;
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
    [-29, 12, 0.36, 0.85, 231, 63, -5],
    [-57, 6, -0.27, 2.14, 104, 74, 4],
    [27, 9, -0.36, 1.35, 119, 76, -3],
    [11, 29, -0.28, 0.64, 176, 83, 1],
  ];
  const rise = [-18, 3, 1.54, 1.34, 176, 54, -1];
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
    const u = phase === 0 ? t : 1;
    bendFilm(0.93 * (1 - u * u * (3 - 2 * u)));
    gl.uniform3f(centre, x, 0, z);
    gl.uniform3f(camera, dx + tiltX, -1, dz + (phase === 1 ? 0.5 * Math.sin(t * Math.PI) : 0) + tiltY);
    gl.uniform1f(split, phase === 2 ? t : 0);
    draw(w, aspect, span, lens, roll);
  }
  function bendFilm(bend) {
    if (bend === curvature) return;
    curvature = bend;
    let X = 0,
      Z = 6.25;
    const angle = (s) => bend * Math.sin(2.5 * Math.PI * sat((s - 4) / 166));
    for (let j = 0; j < 109; j++) {
      const s = j * 2,
        a = angle(s);
      stations[j * 4] = X;
      stations[j * 4 + 1] = Z;
      stations[j * 4 + 2] = Math.cos(a);
      stations[j * 4 + 3] = Math.sin(a);
      const mid = angle(s + 1);
      X -= 2 * Math.cos(mid);
      Z += 2 * Math.sin(mid);
    }
    gl.uniform4fv(st, stations);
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
    bendFilm(0.93);
    for (const y of [-21, 21]) {
      for (const x of [4, 68]) {
        fit(x, y, 0);
        fit(x, y, 20);
      }
    }
    for (let i = 0; i <= 85; i++) {
      fit(stations[4 * i], 14, stations[4 * i + 1]);
      fit(stations[4 * i], -14, stations[4 * i + 1]);
    }
    gl.uniform3f(centre, cx, 0, cz);
    gl.uniform3f(camera, sa * cp, -ca * cp, sp);
    gl.uniform1f(split, 0);
    draw(Math.min(1440, Math.ceil(width * Math.min(2.5, devicePixelRatio * 1.5))), aspect, span, lens, roll);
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
