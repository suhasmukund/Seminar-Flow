// All intervals are half-open [start,end), measured in integer minutes.
export class IntervalTree {
  constructor(){ this.root=null; this.visits=0; }
  insert(event){
    const put=(node)=>{
      if(!node)return {event,max:event.end,left:null,right:null};
      if(event.start<node.event.start)node.left=put(node.left);else node.right=put(node.right);
      node.max=Math.max(node.event.end,node.left?.max??-Infinity,node.right?.max??-Infinity);
      return node;
    };
    this.root=put(this.root);
  }
  findOverlap(start,end){
    this.visits=0;
    let node=this.root;
    while(node){
      this.visits++;
      if(node.event.start<end && start<node.event.end)return node.event;
      node=node.left && node.left.max>start ? node.left : node.right;
    }
    return null;
  }
}
// Lazy range-add segment tree: weighted bookings, exact point queries and peak.
export class SegmentTree {
  constructor(size=1440){this.size=size;this.lazy=new Float64Array(size*4);this.max=new Float64Array(size*4);}
  add(start,end,weight){
    const walk=(i,l,r)=>{
      if(end<=l||r<=start)return;
      if(start<=l&&r<=end){this.lazy[i]+=weight;this.max[i]+=weight;return;}
      const m=(l+r)>>1;walk(i*2,l,m);walk(i*2+1,m,r);
      this.max[i]=this.lazy[i]+Math.max(this.max[i*2],this.max[i*2+1]);
    };
    if(start<end)walk(1,0,this.size);
  }
  point(t){
    if(t<0||t>=this.size)return 0;
    let i=1,l=0,r=this.size,total=0;
    while(r-l>1){total+=this.lazy[i];const m=(l+r)>>1;if(t<m){i*=2;r=m;}else{i=i*2+1;l=m;}}
    return total+this.lazy[i];
  }
  get peak(){return this.max[1];}
}
// Tree for union of intervals: cover counts and covered length, not weighted sums.
export class UnionTree {
  constructor(size=1440){this.size=size;this.count=new Int32Array(size*4);this.length=new Int32Array(size*4);}
  add(start,end,delta=1){
    const walk=(i,l,r)=>{
      if(end<=l||r<=start)return;
      if(start<=l&&r<=end)this.count[i]+=delta;
      else {const m=(l+r)>>1;walk(i*2,l,m);walk(i*2+1,m,r);}
      this.length[i]=this.count[i]>0?r-l:r-l===1?0:this.length[i*2]+this.length[i*2+1];
    };
    if(start<end)walk(1,0,this.size);
  }
  get total(){return this.length[1];}
  intervals(){
    const spans=[];
    const collect=(i,l,r)=>{
      if(!this.length[i])return;
      if(this.length[i]===r-l){const prev=spans.at(-1);if(prev&&prev[1]===l)prev[1]=r;else spans.push([l,r]);return;}
      const m=(l+r)>>1;collect(i*2,l,m);collect(i*2+1,m,r);
    };
    collect(1,0,this.size);return spans;
  }
}
