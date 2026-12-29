const fs=require('fs'),assert=require('assert')
const read=f=>fs.readFileSync('game/'+f+'.js','utf8')
const {planFor,planRoute,chestIndex}=Function('const incantations=[];'+read('architecture').split('function construct')[0]+read('vault').slice(read('vault').indexOf('function planRoute'))+'\n'+read('satchel').split('let cargo')[0]+'\nreturn {planFor,planRoute,chestIndex}')()
let unique=new Set(),min=999,max=0
for(let i=1;i<=9000;i++){
 let k=9+i%3,p=planFor(k,i),root='0/0/0',slot=chestIndex(p),id=p.targets[slot===1?0:slot-2]
 assert(id&&p.bonus&&p.exits.length===1&&p.exits[0]===root)
 let reached=new Set([root]);for(let u of reached)for(let v of p.by[u].links){assert(p.by[v].links.includes(u));reached.add(v)}
 assert(reached.size===p.rooms.length&&reached.has(id)&&reached.has('-1/0/0'))
 assert(p.rooms.some(r=>r.links.length>2))
 assert(p.north?p.rooms.every(r=>!r.f):p.by[id].f!==0)
 let hash=JSON.stringify(p.edges);unique.add(hash);if(i<40)assert(hash===JSON.stringify(planFor(k,i).edges))
 min=Math.min(min,p.rooms.length);max=Math.max(max,p.rooms.length)
 if(i<23)console.log(i,k,p.w,p.d,p.rooms.length,p.bonus,planRoute(p,root,id).join('>'))
}
console.log('GRAPH PASS',unique.size,min,max)
