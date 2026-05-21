const {Usuario}=require('../models');
async function listarUsuarios(req,res,next){try{res.json({usuarios:await Usuario.findAll({attributes:{exclude:['password_hash','reset_token','reset_token_expiry']},order:[['created_at','DESC']]})})}catch(e){next(e)}}
async function actualizarUsuario(req,res,next){try{const u=await Usuario.findByPk(req.params.id); if(!u)return res.status(404).json({error:'Usuario no encontrado'}); await u.update({activo:req.body.activo,rol:req.body.rol});res.json({mensaje:'Usuario actualizado'})}catch(e){next(e)}}
module.exports={listarUsuarios,actualizarUsuario};
