import assert from 'node:assert/strict'
import { fieldPaths } from '../lib/scene/field.mjs'
for (const [width,height] of [[390,720],[768,850],[1440,650],[2560,1100]]) {
  const base=fieldPaths({width,height,time:0})
  const moved=fieldPaths({width,height,time:0,pointerX:.76,pointerY:.51,influence:1})
  assert.ok(base.length>=42)
  assert.ok(base.every(line=>line.points.every(point=>point.every(Number.isFinite))))
  assert.ok(base.some((line,i)=>line.points.some((point,j)=>Math.abs(point[1]-moved[i].points[j][1])>1)))
  assert.notDeepEqual(base,fieldPaths({width,height,time:12}))
  console.log('PASS: finite geometry, time motion and pointer distortion',width,height)
}
