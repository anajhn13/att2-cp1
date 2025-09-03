'use strict'

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const schema = new Schema({
  pessoa: {
    type: String,
    required: true,
    trim: true
  },
  telefone: {
    type: String,
    trim: true
  },
  titulo: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: ['ABERTO', 'EM_ATENDIMENTO', 'FECHADO'],
    default: 'ABERTO'
  },
  criadoEm: {
    type: Date,
    default: Date.now
  },
  atualizadoEm: {
    type: Date
  }
});

module.exports = mongoose.model('Ticket', schema);
