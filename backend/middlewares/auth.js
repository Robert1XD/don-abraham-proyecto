const jwt=require('jsonwebtoken'); const {Usuario}=require('../models');
async function autenticar(req,res,next){try{const h=req.headers.authorization;if(!h||!h.startsWith('Bearer '))return res.status(401).json({error:'Token requerido'});const d=jwt.verify(h.split(' ')[1],process.env.JWT_SECRET);const u=await Usuario.findByPk(d.id,{attributes:{exclude:['password_hash','reset_token','reset_token_expiry']}});if(!u||!u.activo)return res.status(401).json({error:'Usuario inválido'});req.usuario=u;next();}catch(e){res.status(401).json({error:'Token inválido o expirado'});}}
const autorizar=(...roles)=>(req,res,next)=>roles.includes(req.usuario.rol)?next():res.status(403).json({error:'No tienes permisos'});
module.exports={autenticar,autorizar};
