import {test} from 'node:test';
import assert from 'node:assert/strict';
import {IntervalTree,SegmentTree,UnionTree} from './dist/trees.js';
test('interval overlap, containment, both directions, adjacency',()=>{
 const t=new IntervalTree();for(const [start,end] of [[40,60],[10,30],[70,90],[15,35]])t.insert({start,end});
 assert.ok(t.findOverlap(25,40));assert.ok(t.findOverlap(75,80));assert.ok(t.findOverlap(0,100));assert.equal(t.findOverlap(60,70),null);assert.equal(t.findOverlap(90,100),null);
});
test('segment tree point queries and peak match brute force',()=>{
 const t=new SegmentTree(1440),brute=new Array(1440).fill(0);
 for(let i=0;i<100;i++){const a=(i*73)%1400,b=Math.min(1440,a+1+i*7),weight=i+1;t.add(a,b,weight);for(let j=a;j<b;j++)brute[j]+=weight;}
 for(let i=0;i<1440;i++)assert.equal(t.point(i),brute[i]);assert.equal(t.peak,Math.max(...brute));
});
test('union tree overlaps, adjacency, disjoint windows, removal',()=>{
 const t=new UnionTree();t.add(60,120);t.add(90,150);t.add(150,180);t.add(240,300);
 assert.equal(t.total,180);assert.deepEqual(t.intervals(),[[60,180],[240,300]]);t.add(90,150,-1);assert.deepEqual(t.intervals(),[[60,120],[150,180],[240,300]]);
});
test('union tree length matches brute force',()=>{
 const t=new UnionTree(),brute=new Array(1440).fill(false);
 for(let i=0;i<100;i++){const a=(i*73)%1400,b=Math.min(1440,a+1+i*7);t.add(a,b);for(let j=a;j<b;j++)brute[j]=true;}
 assert.equal(t.total,brute.filter(Boolean).length);
});
