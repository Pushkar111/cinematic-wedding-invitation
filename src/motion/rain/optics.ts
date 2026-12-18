export const optics = `precision highp float;
varying vec2 uv;
uniform sampler2D rain, sky, island;
uniform float aspect, time, shot, steer;
// Surface in view-height units, screen origin at top centre.
float ease(float a,float b,float x){return smoothstep(a,b,x);}
float square(float x){return x*x;}
float bell(float x){return 1./(1.+x*x);}
vec3 exterior(vec2 p){
  vec2 r=vec2(0.,.784);
  float d=length((p-r)*vec2(1.,6.4));
  p.y+=.00075*sin(d*128.-4.*time)*bell(d*4.);
  vec3 mid=texture2D(rain,vec2(.5+p.x/.47366,p.y)).rgb;
  float w=ease(.181,.237,abs(p.x));
  if(aspect>.5){
    float edge=length((p-vec2(0.,.465))*vec2(1.,.985));
    w=mix(w,ease(.174,.205,edge)*(1.-.84*bell((p.y-.784)*20.)*bell(p.x*6.)),ease(.47,.62,aspect));
  }
  if(w==0.) return mid;
  vec3 side=texture2D(sky,vec2(.5+p.x/max(1.78,aspect),p.y-.039*ease(.39,.8,p.y))).rgb;
  return mix(mid,side,w);
}
vec3 shore(vec2 p){
  float approach=ease(2.8,10.8,shot);
  float plunge=ease(1.,3.7,shot);
  float bank=sin(approach*6.28)*sin(approach*3.14);
  float breath=sin(time*1.35)*.001;
  float h=mix(.53,.45,plunge)+.148*approach+.028*bank+breath;
  float size=mix(.35,.545,plunge)/(1.-.68*approach);
  float course=.023*bank+steer*(.012+.036*plunge);
  vec2 q=p-vec2(course,h);
  float a=.049*bank+.016*steer*plunge;
  q=mat2(cos(a),-sin(a),sin(a),cos(a))*q;
  // Enter through a wave. The receding crest bends the horizon across the lens.
  float breach=ease(1.68,2.93,shot)*(1.-ease(2.93,4.42,shot));
  if(breach>0.){
    float seam=p.y-1.89*ease(1.9,4.,shot)+.38+.47*p.x+.039*sin(p.x*14.+shot*4.)+.023*sin(p.x*29.-shot*3.);
    // Keep the two figures legible as the meniscus passes in front.
    float protect=ease(.086,.199,length((q+vec2(0.,.148*breach+.041))*vec2(1.27,1.)));
    float fold=bell(seam*8.)*protect;
    q.y+=breach*(.148+.048*sin(seam*28.)*fold);
    q.x+=breach*(.043*fold+.032*sin(seam*31.+p.x*14.)*fold);
    q*=1.-.56*breach;
  }
  vec2 st=q/vec2(1.777*size,size)+vec2(.516,.702);
  float water=max(0.,st.y-.752);
  // Shallow grazing incidence, increasing spacing between crests near the camera.
  float depth=1./(.105+water);
  float phase=depth*17.+time*2.8+5.*sin(34.*st.x+time);
  float wave=sin(phase+sin(depth*45.-time*3.))+sin(depth*67.+time*4.+st.x*33.);
  st.x+=wave*min(.002,water*.052);
  st.y+=min(.0035,water*.075)*sin(phase+st.x*3.);
  float under=st.y;
  float over=st.x;
  st.x=clamp(st.x,.001,.999);
  st=1.-abs(mod(st,2.)-1.);
  st.y=mix(st.y,.83+abs(fract(under*1.12)*2.-1.)*.16,ease(.93,1.15,under));
  vec3 c=texture2D(island,st).rgb;
  if(abs(over-.5)>.448){
    vec2 ext=vec2(.5+p.x/max(1.78,aspect),.735+(under-.705)*size);
    c=mix(c,texture2D(sky,ext).rgb,ease(.448,.56,abs(over-.5)));
  }
  c=mix(c,vec3(.009,.062,.11),ease(-.02,.43,-under)*.95);
  c*=1.-.73*ease(.845,1.51,under);
  c*=1.-.26*ease(.45,.85,abs(over-.5));
  c+=vec3(1.,.5,.15)*pow(max(0.,c.r-.4),2.)*(.28+.21*wave*ease(0.,.12,water)+.17*sin(time*2.+floor(st.x*26.)));
  if(breach>0.){
    float seam=p.y-1.89*ease(1.9,4.,shot)+.38+.47*p.x+.039*sin(p.x*14.+shot*4.)+.023*sin(p.x*29.-shot*3.);
    c*=mix(vec3(1.),vec3(.44,.87,.99),breach*ease(-.04,.04,seam));
    c+=breach*(vec3(.71,.92,.99)*(bell(122.*seam)+.34*bell(158.*(seam-.033))) + vec3(.37,.62,.77)*bell(19.*seam)*.56);
  }
  return c;
}
vec3 bead(vec2 p,vec3 color,vec2 offset,float radius){
  vec2 v=(p-offset)/radius;
  float r=length(v);
  if(r>1.) return color;
  vec3 glass=exterior(offset-v*.14);
  float glint=bell(9.*length(v+vec2(.36,.64)));
  glass+=vec3(.95,1.,1.)*(glint*2.+.55*bell((r-.91)*24.));
  return mix(color,glass,1.-ease(.92,1.,r));
}
void main(){
  vec2 p=vec2((uv.x-.5)*aspect,uv.y);
  float hold=ease(0.,1.35,shot), dive=ease(1.25,3.75,shot);
  if(shot>=3.75){
    gl_FragColor=vec4(shore(p),1.);
    return;
  }
  float radius=(.172+.041*hold+.195*dive)/(1.-.97*dive);
  vec2 center=vec2(steer*.019-.34*dive,.465+.0028*sin(1.46*time)-hold*.023+.43*dive);
  vec2 n=(p-center)/radius;
  float az=atan(n.y,n.x);
  n*=1.+.003*sin(4.*az+time*2.)+.012*hold*sin(3.*az-time*2.2);
  n.y*=.986-.13*hold+.115*dive;
  float d=length(n);
  vec3 c;
  if(d>1.013){
    vec2 b=p;
    b.y-=.01*dive;
    if(d<1.13) b=mix(center+n*max(.183,radius),b,ease(1.013,1.13,d));
    c=exterior(b);
  }else{
    vec2 surface=n*vec2(.1695,.174)+vec2(0.,.465);
    c=exterior(surface);
    float rim=bell((d-.969)*35.);
    float lens=square(d*d)*(1.-ease(.31,.69,dive));

    vec2 point=p-n*radius*min(.38,.103*hold)*(1.-min(1.,d*d))*(1.-dive);
    point+=n*.081*lens*(hold+dive)*(1.-ease(.65,1.,dive));
    vec3 world=shot>.03?shore(point+vec2(-.019,.033)*hold*(1.-dive)):c;
    float port=ease(.04,.9,hold+dive)*(1.-ease(.78+.25*dive,.93+.22*dive,d));
    c=mix(c,world,port);
    float stripe=bell((d-.925+.055*hold)*120.);
    float light=.5+.5*sin(2.*az-.5+1.9*time);
    c+=vec3(.88,.94,1.)*(.29*rim+.24*stripe)*light;
    c+=vec3(1.,.45,.19)*hold*bell((d-.98)*16.)*.42*(.25+light);
    c+=vec3(.89,.98,1.)*bell((d-.99)*130.)*.65;
  }
  float e=hold*(1.-ease(.12,.86,dive));
  if(e>.001){
    c=bead(p,c,center+vec2(-.176-.045*dive,-.145-.092*dive),.014*e);
    c=bead(p,c,center+vec2(-.134,-.227-.08*dive),.006*e);
    c=bead(p,c,center+vec2(.156,.207+.13*dive),.024*e);
    c=bead(p,c,center+vec2(.09,.246+.13*dive),.008*e);
  }
  gl_FragColor=vec4(c,1.);
}
`;
