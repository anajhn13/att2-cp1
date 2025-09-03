const mongoose = require('mongoose');
const Atendimento = mongoose.model('Atendimento');

// Lista todos os atendimentos (com populate para Ticket e Atendente)
exports.getAll = async () => {
  return await Atendimento.find()
    .populate('ticket')
    .populate('atendente')
    .populate('motivos');
};

exports.getById = async (id) => {
  return await Atendimento.findById(id)
    .populate('ticket')
    .populate('atendente')
    .populate('motivos');
};

exports.create = async (data) => {
  const atendimento = new Atendimento(data);
  return await atendimento.save();
};

exports.update = async (id, data) => {
  return await Atendimento.findByIdAndUpdate(id, { $set: data }, { new: true })
    .populate('ticket')
    .populate('atendente')
    .populate('motivos');
};

exports.delete = async (id) => {
  return await Atendimento.findByIdAndDelete(id);
};
