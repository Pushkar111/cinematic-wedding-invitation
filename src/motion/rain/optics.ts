// One live view inside the lens. There is no second image of the people to dissolve.
export const optics = `precision highp float;
varying vec2 uv;
uniform sampler2D lake,sky;
uniform float aspect, time, shot, steer;
float bell(float t){return 1./(1.+t*t);}
vec3 air(vec2 p){
 float d=length((p-vec2(0.,.784))*vec2(1.,6.4));
 p.y+=.0015*sin(d*128.-4.*time)*bell(d*4.);
 return texture2D(sky,vec2(.5+p.x/max(1.78,aspect),p.y)).rgb;
}
vec3 bead(vec2 p,vec3 color,vec2 offset,float radius){
 vec2 n=(p-offset)/radius;
 float d=length(n);
 if(d>1.)return color;
 vec3 glass=air(offset-n*.12)+vec3(.94,.96,1.)*(bell(length(n+vec2(.36,.64))*8.)*1.6+.47*bell((d-.88)*21.));
 return mix(color,glass,1.-smoothstep(.9,1.,d));
}
void main(){
 vec2 p=vec2((uv.x-.5)*aspect,uv.y);
 float h=smoothstep(0.,1.35,shot), d=smoothstep(1.25,3.75,shot);
 float r=(.172+.041*h+.195*d)/(1.-.97*d);
 vec2 center=vec2(steer*.019-.34*d,.465+.003*sin(1.46*time)-.023*h+.43*d);
 vec2 n=(p-center)/r;
 float az=atan(n.y,n.x);
 n*=1.+.004*sin(4.*az+time*2.)+.012*h*sin(3.*az-time*2.2);
 n.y*=.986-.13*h+.115*d;
 float dist=length(n);
 vec3 c=air(p);
 if(dist<1.){
  float z=.4+.6*d;
  vec2 q=p-vec2(0.,.5-.075*d);
  float k=dist*dist;
  q+=n*k*k*.12*(1.-d);
  float seam=p.y-2.25*smoothstep(2.12,3.6,shot)+.62+.44*p.x+.036*sin(p.x*15.+shot*3.)+.02*sin(p.x*29.-shot*4.);
  float curl=bell(seam*10.)*smoothstep(1.7,2.45,shot)*(1.-smoothstep(3.28,3.74,shot));
  q+=vec2(.048,.064*sin(seam*26.))*curl;
  vec2 st=vec2(.5,.646)+q/vec2(max(1.78,aspect)*z,z);
  st.y+=smoothstep(.65,.9,st.y)*.004*sin(2.8*time+st.y*180.+4.*sin(st.x*17.));
  c=texture2D(lake,st).rgb;
  c*=mix(vec3(1.),vec3(.52,.94,1.),smoothstep(-.03,.03,seam)*smoothstep(1.82,2.43,shot)*.85);
  c+=vec3(1.,.87,.73)*curl*(.74*bell(seam*146.)+.25*bell((seam-.025)*119.)+.103)*bell(p.x*1.9);
  // Fresnel band, environment return and two stretched sources on the moving normal.
  vec2 a=normalize(n+.00001);
  float rim=1.-dist;
  float glint=pow(max(0.,dot(a,vec2(-.666,-.746))),26.);
  float flare=pow(max(0.,dot(a,vec2(.766,.643))),18.);
  vec3 env=air(center-a*(.34+.06*sin(rim*44.)));
  c=mix(c,env,smoothstep(.78,.984,dist)*.84);
  c+=vec3(.83,.91,1.)*(.29*bell((rim-.046)*105.)+.77*bell((rim-.015)*210.)+.09*bell(rim*9.));
  c+=vec3(.98,.98,1.)*glint*(.45*bell((rim-.108)*29.)+1.28*bell((rim-.084)*103.));
  c+=vec3(1.,.58,.32)*flare*(1.7*bell((rim-.04)*62.)+.32*bell(rim*8.));
 }
 float e=h*(1.-smoothstep(.12,.86,d));
 if(e>.001){
  c=bead(p,c,center+vec2(-.176-.045*d,-.145-.092*d),.014*e);
  c=bead(p,c,center+vec2(.156,.207+.13*d),.024*e);
  c=bead(p,c,center+vec2(.09,.246+.13*d),.008*e);
 }
 gl_FragColor=vec4(c,1.);
}`;
