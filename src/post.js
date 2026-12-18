// Multisampled depth and colour. Short-range contacts, fine line contrast, light diffusion.
const mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
const beauty=new T.WebGLRenderTarget(1,1,{samples:mobile?2:4,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),depthBuffer:true})
const lensCam=new T.OrthographicCamera(-1,1,1,-1,0,2),lens=new T.Scene()
let shutter=1
const optics=new T.ShaderMaterial({transparent:true,uniforms:{shutter:{value:1},rgb:{value:beauty.texture},depthMap:{value:beauty.depthTexture},px:{value:new T.Vector2(1,1)}},depthTest:false,depthWrite:false,
vertexShader:'varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}',
fragmentShader:`
uniform float shutter;uniform sampler2D rgb,depthMap;uniform vec2 px;varying vec2 uv0;
float z(vec2 uv){return .035/(1.-texture2D(depthMap,uv).r*(1.-.035/310.));}
float occl(vec2 delta,float depth,float amount){
 float v=depth-z(uv0+delta);
 return smoothstep(.0003,amount,v)*(1.-smoothstep(.04,.37,v));
}
float lum(vec3 x){return dot(x,vec3(.216,.697,.087));}
void main(){
 vec3 base=texture2D(rgb,uv0).rgb,neighbor=vec3(0.),halo=vec3(0.);
 float depth=z(uv0);
 float span=clamp(.044/(depth*px.y),1.45,19.);
 float occ=0.;
 vec2 delta=vec2(.93969,.34202);
 for(int i=0;i<8;i++){
 vec2 ray=delta*px;
 vec3 q=texture2D(rgb,uv0+ray*1.13).rgb;
 neighbor+=q;
 vec3 airy=texture2D(rgb,uv0+ray*(3.1+float(i)*.86)).rgb;
 halo+=airy*smoothstep(.696,.997,lum(airy));
 if(depth<39.)occ+=occl(ray*span,depth,.068)+occl(ray*(span*.294),depth,.023);
 delta=mat2(.70710678,.70710678,-.70710678,.70710678)*delta;
 }
 vec3 c=mix(base,neighbor*.125,.183);
 c*=1.-.041*occ;
 c+=max(halo*.125-.016,0.)*vec3(.136,.097,.052)*(1.-c*.521);
 c=mix(vec3(lum(c)),c,.967);
 c*=vec3(.975,.965,.976);
 c+=vec3(.004,.001,.012);
 vec2 coord=uv0-.5;
 c*=1.014-.141*dot(coord,coord);
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
 c+=grain*.012;
 gl_FragColor=vec4(c,shutter);
}`})
lens.add(new T.Mesh(new T.PlaneGeometry(2,2),optics))
function renderFrame(){
 let w=canvas.width,h=canvas.height
 if(w!==beauty.width||h!==beauty.height){
 beauty.setSize(w,h);optics.uniforms.px.value.set(1/w,1/h)
 }
 if(mobile&&!capture){gl.render(scene,camera);return}
 gl.setRenderTarget(beauty);gl.render(scene,camera);gl.setRenderTarget(null);optics.uniforms.shutter.value=shutter;gl.autoClear=shutter===1;gl.render(lens,lensCam);gl.autoClear=true
}
