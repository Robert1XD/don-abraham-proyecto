const express=require('express'),r=express.Router(),c=require('../controllers/usuariosController'),{autenticar,autorizar}=require('../middlewares/auth');
r.get('/',autenticar,autorizar('admin'),c.listarUsuarios);r.patch('/:id',autenticar,autorizar('admin'),c.actualizarUsuario);module.exports=r;
