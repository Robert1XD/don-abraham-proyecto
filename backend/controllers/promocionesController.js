const {Op}=require('sequelize'); const {Promocion}=require('../models');
async function listarPromociones(req,res,next){try{const now=new Date();res.json({promociones:await Promocion.findAll({where:{activa:true,[Op.or]:[{fecha_fin:null},{fecha_fin:{[Op.gte]:now}}]},order:[['created_at','DESC']]})})}catch(e){next(e)}}
async function crearPromocion(req,res,next){try{res.status(201).json({mensaje:'Promoción creada',promocion:await Promocion.create(req.body)})}catch(e){next(e)}}
async function actualizarPromocion(req,res,next){try{const p=await Promocion.findByPk(req.params.id); if(!p)return res.status(404).json({error:'Promoción no encontrada'}); await p.update(req.body);res.json({mensaje:'Promoción actualizada',promocion:p})}catch(e){next(e)}}
async function eliminarPromocion(req,res,next){try{const p=await Promocion.findByPk(req.params.id); if(!p)return res.status(404).json({error:'Promoción no encontrada'}); await p.destroy();res.json({mensaje:'Promoción eliminada'})}catch(e){next(e)}}
module.exports={listarPromociones,crearPromocion,actualizarPromocion,eliminarPromocion};
