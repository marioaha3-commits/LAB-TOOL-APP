// server.js - Servidor del Sistema de Préstamo de Equipos de Laboratorio

const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIO(server);

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Rutas alternativas sin .html
app.get('/usuario', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'usuario.html'));
});

app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// Página de inicio
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Sistema de Préstamo - Laboratorio</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 20px;
                }
                .container {
                    background: white;
                    border-radius: 20px;
                    padding: 50px;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                    max-width: 600px;
                    text-align: center;
                }
                h1 {
                    color: #667eea;
                    font-size: 2.5em;
                    margin-bottom: 15px;
                }
                .subtitle {
                    color: #666;
                    margin-bottom: 40px;
                    font-size: 1.1em;
                }
                .buttons {
                    display: grid;
                    gap: 20px;
                    margin-top: 30px;
                }
                .btn {
                    padding: 20px 40px;
                    border-radius: 12px;
                    text-decoration: none;
                    font-size: 1.2em;
                    font-weight: 600;
                    transition: all 0.3s;
                    display: block;
                }
                .btn-user {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                }
                .btn-admin {
                    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
                    color: white;
                }
                .btn:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                }
                .icon {
                    font-size: 4em;
                    margin-bottom: 20px;
                }
                .info {
                    background: #f0f0f0;
                    padding: 20px;
                    border-radius: 10px;
                    margin-top: 30px;
                    text-align: left;
                }
                .info h3 {
                    color: #667eea;
                    margin-bottom: 10px;
                }
                .info ul {
                    list-style: none;
                    padding-left: 0;
                }
                .info li {
                    padding: 8px 0;
                    color: #555;
                }
                .info li::before {
                    content: "✓ ";
                    color: #28a745;
                    font-weight: bold;
                    margin-right: 8px;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="icon">🔬</div>
                <h1>Sistema de Préstamo</h1>
                <p class="subtitle">Equipos de Laboratorio</p>
                
                <div class="buttons">
                    <a href="/usuario" class="btn btn-user">
                        👤 Soy Usuario - Hacer Reserva
                    </a>
                    <a href="/admin" class="btn btn-admin">
                        👩‍💼 Soy Encargada - Ver Panel
                    </a>
                </div>
                
                <div class="info">
                    <h3>📋 Características del Sistema</h3>
                    <ul>
                        <li>Reservas en tiempo real</li>
                        <li>Validación automática de disponibilidad</li>
                        <li>Panel de administración actualizado</li>
                        <li>Estadísticas y filtros</li>
                    </ul>
                </div>
            </div>
        </body>
        </html>
    `);
});

// Base de datos en memoria (en producción usar MongoDB, PostgreSQL, etc.)
let reservations = [];
let nextId = 1;

// Rutas API
// Obtener todas las reservas
app.get('/api/reservations', (req, res) => {
    res.json(reservations);
});

// Crear nueva reserva
app.post('/api/reservations', (req, res) => {
    const { userName, equipment, date, startTime, endTime } = req.body;

    // Validar datos
    if (!userName || !equipment || !date || !startTime || !endTime) {
        return res.status(400).json({ 
            success: false, 
            message: 'Todos los campos son obligatorios' 
        });
    }

    // Validar que la hora de fin sea mayor que la de inicio
    if (endTime <= startTime) {
        return res.status(400).json({ 
            success: false, 
            message: 'La hora de fin debe ser posterior a la hora de inicio' 
        });
    }

    // Verificar disponibilidad
    const isOccupied = reservations.some(reservation => {
        if (reservation.equipment !== equipment || reservation.date !== date) {
            return false;
        }

        const reservedStart = reservation.startTime;
        const reservedEnd = reservation.endTime;

        // Verificar si hay solapamiento de horarios
        return (startTime < reservedEnd && endTime > reservedStart);
    });

    if (isOccupied) {
        return res.status(409).json({ 
            success: false, 
            message: 'Este equipo ya está reservado en ese horario' 
        });
    }

    // Crear nueva reserva
    const newReservation = {
        id: nextId++,
        userName,
        equipment,
        date,
        startTime,
        endTime,
        createdAt: new Date().toISOString()
    };

    reservations.push(newReservation);

    // Emitir evento a todos los clientes conectados
    io.emit('reservationCreated', newReservation);

    res.json({ 
        success: true, 
        message: 'Reserva creada exitosamente',
        reservation: newReservation 
    });
});

// Eliminar reserva
app.delete('/api/reservations/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = reservations.findIndex(r => r.id === id);

    if (index === -1) {
        return res.status(404).json({ 
            success: false, 
            message: 'Reserva no encontrada' 
        });
    }

    reservations.splice(index, 1);

    // Emitir evento a todos los clientes conectados
    io.emit('reservationDeleted', id);

    res.json({ 
        success: true, 
        message: 'Reserva eliminada exitosamente' 
    });
});

// Socket.IO - Comunicación en tiempo real
io.on('connection', (socket) => {
    console.log('Usuario conectado:', socket.id);

    // Enviar todas las reservas al conectarse
    socket.emit('initialData', reservations);

    socket.on('disconnect', () => {
        console.log('Usuario desconectado:', socket.id);
    });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`\n📱 Accede desde tu navegador:`);
    console.log(`   Inicio:  http://localhost:${PORT}/`);
    console.log(`   Usuario: http://localhost:${PORT}/usuario`);
    console.log(`   Admin:   http://localhost:${PORT}/admin`);
    console.log(`\n✨ El sistema está listo para usar\n`);
});
