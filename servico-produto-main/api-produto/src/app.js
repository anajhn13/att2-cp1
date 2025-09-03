const express = require('express'); 
const app = express();
const mongoose = require('mongoose');

mongoose.connect("mongodb://seu_usuario:sua_senha@localhost:27017/atendimento?authSource=admin");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(function (req, res, next) {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept, x-access-token'
  );
  next();
});

require('./models/ticket');
require('./models/atendente');
require('./models/atendimento');
require('./models/motivo');

const index = require('./routes/index');
const ticketRouter = require('./routes/ticket-route');
const atendenteRouter = require('./routes/atendente-route');
const atendimentoRouter = require('./routes/atendimento-route');
const motivoRouter = require('./routes/motivo-route');

app.use('/', index);
app.use('/tickets', ticketRouter);
app.use('/atendentes', atendenteRouter);
app.use('/atendimentos', atendimentoRouter);
app.use('/motivos', motivoRouter);

module.exports = app;
