const fs=require('fs');
const src=fs.readFileSync(__dirname+'/../popup.js','utf8');
const m=src.match(/function compute\([\s\S]*?\n\}/); eval(m[0]);
const r2=x=>Math.round(x*100)/100; let pass=0,fail=0;
function chk(n,g,eN,eV,eG){const ok=r2(g.net)===eN&&r2(g.vat)===eV&&r2(g.gross)===eG;ok?pass++:fail++;console.log(ok?'PASS':'FAIL',n);}
chk('add 100 @20%',compute(100,0.20,'add'),100,20,120);
chk('remove 120 @20%',compute(120,0.20,'remove'),100,20,120);
chk('add 100 @5%',compute(100,0.05,'add'),100,5,105);
chk('remove 105 @5%',compute(105,0.05,'remove'),100,5,105);
chk('add/remove 0%',compute(100,0,'add'),100,0,100);
chk('custom 17.5%',compute(100,0.175,'add'),100,17.5,117.5);
chk('negative clamps',compute(-50,0.20,'add'),0,0,0);
chk('remove 100 @20% rounding',compute(100,0.20,'remove'),83.33,16.67,100);
console.log(`${pass} PASS, ${fail} FAIL`); process.exit(fail?1:0);
