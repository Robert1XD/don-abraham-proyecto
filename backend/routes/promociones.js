const express=require('express'),r=express.Router(),c=require('../controllers/promocionesController'),{autenticar,autorizar}=require('../middlewares/auth');
r.get('/',c.listarPromociones);r.post('/',autenticar,autorizar('admin'),c.crearPromocion);r.put('/:id',autenticar,autorizar('admin'),c.actualizarPromocion);r.delete('/:id',autenticar,autorizar('admin'),c.eliminarPromocion);module.exports=r;
