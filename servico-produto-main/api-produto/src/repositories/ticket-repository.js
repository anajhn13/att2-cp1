const mongoose = require('mongoose');
const Ticket = mongoose.model('Ticket');

exports.getAll = async () => {
  return await Ticket.find();
};

exports.getById = async (id) => {
  return await Ticket.findById(id);
};

exports.create = async (data) => {
  const ticket = new Ticket(data);
  return await ticket.save();
};

exports.update = async (id, data) => {
  data.atualizadoEm = new Date();
  return await Ticket.findByIdAndUpdate(id, { $set: data }, { new: true });
};

exports.delete = async (id) => {
  return await Ticket.findByIdAndDelete(id);
};
