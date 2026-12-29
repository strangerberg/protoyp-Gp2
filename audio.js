// Ringbuffert med mjuk uppspelning. Används i ljudtråden (AudioWorklet), eller på sidan om den saknas.
class Ring{
 constructor(rate,out){this.N=1<<17;this.b=new Float32Array(this.N);this.w=0;this.r=0;this.rate=rate;this.out=out;this.on=false;this.g=0;this.avg=0;this.skip=0;this.s={under:0,skip:0,fill:0};this.want=rate*.12}
 push(a){for(let i=0;i<a.length;i++)this.b[this.w++&this.N-1]=a[i]}
 pull(o){const b=this.b,M=this.N-1,fade=1/(this.out*.004);let fill=this.w-this.r;
  if(!this.on&&fill>=this.want){this.on=true;this.avg=fill}
  this.avg+=(fill-this.avg)*.03;this.s.fill=fill/this.rate;
  // Håller lagret runt 120 ms, mer om telefonen inte hinner med, genom att ändra farten högst 0,8 %, vilket inte hörs
  const st=this.rate/this.out*(1+Math.max(-.008,Math.min(.008,(this.avg-this.want)/this.rate*.12)));
  if(this.on&&!this.skip&&fill>this.want+this.rate*.3)this.skip=1;
  for(let i=0;i<o.length;i++){
   const left=this.w-this.r;
   if(this.on&&left<this.rate*.006){this.on=false;this.s.under++;this.want=Math.min(this.want*1.3,this.rate*.45)}
   // Tona ut och in vid avbrott, så att skarven inte knäpper
   const goal=this.on&&!this.skip?1:0;this.g+=Math.max(-fade,Math.min(fade,goal-this.g));
   if(this.skip&&this.g<=0){this.r=this.w-this.want;this.avg=this.want;this.skip=0;this.s.skip++}
   if(left<4||(!this.on&&this.g<=0)){o[i]=0;continue}
   const k=Math.floor(this.r),t=this.r-k,p0=b[k-1&M],p1=b[k&M],p2=b[k+1&M],p3=b[k+2&M];
   o[i]=this.g*(p1+.5*t*(p2-p0+t*(2*p0-5*p1+4*p2-p3+t*(3*(p1-p2)+p3-p0))));this.r+=st}
 }}
if(typeof registerProcessor==='function')registerProcessor('ring',class extends AudioWorkletProcessor{
 constructor(o){super();this.q=new Ring(o.processorOptions.rate,sampleRate);this.n=0;this.port.onmessage=e=>this.q.push(e.data)}
 process(_,o){this.q.pull(o[0][0]);if(++this.n%200===0)this.port.postMessage(this.q.s);return true}});
else self.Ring=Ring;
