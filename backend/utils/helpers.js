const xss=require('xss');
function generarNumeroOrden(){const f=new Date(),y=f.getFullYear(),m=String(f.getMonth()+1).padStart(2,'0'),d=String(f.getDate()).padStart(2,'0'),r=Math.floor(Math.random()*900000+100000);return `DA-${y}${m}${d}-${r}`}
const sanitizar=v=>typeof v==='string'?xss(v.trim()):v;
module.exports={generarNumeroOrden,sanitizar};
