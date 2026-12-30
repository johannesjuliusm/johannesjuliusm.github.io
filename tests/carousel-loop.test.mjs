import test from 'node:test';
import assert from 'node:assert/strict';
import {logicalIndex, centerIndex, nearestCopy, CYCLE_COUNT, BUFFER_CYCLES} from '../src/lib/carousel-loop.ts';

for (const n of [2,3,5,12]) {
  test(`cyclic project mapping and nearest copy: ${n} projects`, () => {
    for (let p = 0; p < n*CYCLE_COUNT; p++) {
      assert.equal(logicalIndex(p,n),p%n);
      assert.equal(centerIndex(p,n),BUFFER_CYCLES*n+p%n);
      for(let i=0;i<n;i++) {
        const match=nearestCopy(i,p,n);
        assert.equal(match%n,i);
        assert.equal(Math.abs(match-p),Math.min(...Array.from({length:CYCLE_COUNT},(_,cycle)=>Math.abs(i+n*cycle-p))));
      }
    }
    const first = centerIndex(0,n);
    const last = first + n - 1;
    assert.equal(logicalIndex(last+1,n),0);
    assert.equal(logicalIndex(first-1,n),n-1);
    assert.equal(centerIndex(last+1,n),first);
    assert.equal(centerIndex(first-1,n),last);
    if(n>2) {
      assert.equal(nearestCopy(0,last,n),last+1);
      assert.equal(nearestCopy(n-1,first,n),first-1);
    }
  });
}
