'use strict'

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const schema = new Schema({
  ticket: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Ticket',
    required: true
  },
  atendente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Atendente',
    required: true
  },
  texto: {
    type: String,
    required: true,
    trim: true
  },
  motivos: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Motivo'
  }],
  criadoEm: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Atendimento', schema);
