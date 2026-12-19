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
      float u=clamp(p.x*.5,0.,139.999);
      int j=int(u);
      vec4 path=mix(stations[j],stations[j+1],fract(u));
      mat2 rotation=mat2(path.z,path.w,-path.w,path.z);
      p.xz=path.xy+rotation*vec2(p.x-u*2.,p.z-6.8);
      n.xz=rotation*n.xz;
      p.x+=pull;
      if(fitting>0.){
        // Wrap the film around the 90 mm brace. Each rigid pad rotates
        // about its centre while the flexible traces follow the arc.
        float s=lift>=17.?54.5+30.*round((rest.x-54.5)/30.):rest.x;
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
  uniform sampler2D oled, stripMask;
  uniform vec3 indicator;
  uniform int displayMode;
  out vec4 result;
  float softbox(vec3 r,vec3 dir,float w){
    vec3 d=r-normalize(dir);
    return exp(-dot(d,d)/w);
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
    float rim=pow(1.-max(dot(n,v),0.),3.);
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
    if(k==0){
      float seam=1.-smoothstep(.06,.35,abs(rest.z-10.35));
      col+=vec3(.077,.087,.10)*(.88*top+.22*side+.4*bounce)+spec*.19;
      col*=1.-.55*seam*(1.-split);
      vec2 b=abs(rest.xy+vec2(31.5,1.22));
      float recess=1.-smoothstep(.1,1.75,max(b.x-10.9,b.y-5.8));
      col*=1.-.50*recess;
      // Show light at the 0.5 mm aperture even when the recessed LED itself
      // is hidden by the side wall at an oblique viewing angle.
      if(displayMode==2 && rest.z>16.7) {
        float d=length(rest.xy-vec2(-13.341,.163));
        col+=indicator*(1.-smoothstep(.25,.55,d)+.18*(1.-smoothstep(.25,1.35,d)));
      }
    }else if(k==1||k==2||k==6){
      col=mix(vec3(.48,.65,.87),base,.52)*light+spec*.44;
      alpha=(k==1?.285:k==2?.73:.65)+rim*.28;
    }else if(k==3||k==13){
      col=displayMode==1?vec3(.02):base*1.28;
      if(k==13 && displayMode==2) col=indicator;
    }else if(k==4||k==5){
      col=base*.7+spec*.046;
    }else if(k==7){
      col=vec3(.96,.93,.84)*(.78+.21*top)+spec*.16;
    }else if(k==8||k==9){
      col=base*(light+.19)+spec*.22+vec3(.016,.044,.076);
    }else if(k==11)col=base;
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
    [72,20,-.33,1.28,320,67,9],
    [142,5.8,0,.52,268,78,-4],
    [-24,9,.31,1.63,134,76,4],
    [-7,34,.36,.68,202,83,0],
  ];
  const rise = [48,11,-1.63,1.66,236,60,2];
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
    bendFilm(0.94 * (1 - u * u * (3 - 2 * u)));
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
    // The electrode and carbon layers stay coplanar. Bend the film only
    // between successive 18 mm cells, as in the Cycles product renders.
    function angle(s) {
      const c=54.5+30*Math.floor((s-54.5)/30);
      const d=s<45?Math.max(0,s-9)*45.5/36+9:c+30*sat((s-c-9.5)/11);
      return bend*Math.sin(2.5*Math.PI*sat((d-9)/266));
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
    bendFilm(0.94);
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
