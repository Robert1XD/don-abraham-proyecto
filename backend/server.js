require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const http = require('http');
const WebSocket = require('ws');

require('./models');

const {
    conectarDB,
    sequelize
} = require('./config/database');

const routes = require('./routes');
const manejarErrores = require('./middlewares/errorHandler');

const app = express();
const server = http.createServer(app);

const wss = new WebSocket.Server({
    server
});


// ========================================
// WEBSOCKET
// ========================================

wss.broadcast = (data) => {

    wss.clients.forEach((cliente) => {

        if (cliente.readyState === WebSocket.OPEN) {
            cliente.send(data);
        }

    });

};

wss.on('connection', () => {
    console.log('🔌 WebSocket conectado');
});

app.set('wss', wss);


// ========================================
// MIDDLEWARES
// ========================================

app.use(
    helmet({
        crossOriginEmbedderPolicy: false
    })
);

app.use(cors({
  origin: [
    'http://localhost:5500',
    'http://127.0.0.1:5500'
  ],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.options('*', cors());

app.use(
    rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 200,

        message: {
            error: 'Demasiadas solicitudes'
        }
    })
);

app.use(
    express.json({
        limit: '5mb'
    })
);

app.use(
    express.urlencoded({
        extended: true
    })
);


// ========================================
// RUTAS
// ========================================

app.use('/api', routes);

app.get('/api/health', (req, res) => {

    res.json({
        status: 'ok',
        negocio: 'Don Abraham',
        ubicacion: 'Champotón, Campeche'
    });

});


// ========================================
// 404
// ========================================

app.use((req, res) => {

    res.status(404).json({
        error: 'Ruta no encontrada'
    });

});


// ========================================
// MANEJO DE ERRORES
// ========================================

app.use(manejarErrores);


// ========================================
// INICIAR SERVIDOR
// ========================================

(async () => {

    await conectarDB();

    if (process.env.NODE_ENV === 'development') {

        await sequelize.sync();

        console.log('📦 Modelos sincronizados');

    }

    server.listen(
        process.env.PORT || 3000,
        () => {

            console.log(
                `🍔 API en http://localhost:${process.env.PORT || 3000}`
            );

        }
    );

})();