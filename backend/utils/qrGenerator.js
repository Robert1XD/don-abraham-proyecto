const QRCode=require('qrcode');
async function generarQR(orden){return QRCode.toDataURL(JSON.stringify({numero_orden:orden.numero_orden,cliente:orden.usuario?.nombre_completo||'Cliente',productos:orden.detalles?.map(d=>({producto:d.producto?.nombre,cantidad:d.cantidad,subtotal:d.subtotal,personalizacion:d.personalizacion_json}))||[],estado:orden.estado,total:orden.total,negocio:'Don Abraham'}),{width:300,margin:2,errorCorrectionLevel:'H'});}
module.exports={generarQR};
