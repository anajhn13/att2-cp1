const mongoose = require('mongoose');
const Atendente = mongoose.model('Atendente');

exports.getAll = async () => {
  return await Atendente.find();
};

exports.getById = async (id) => {
  return await Atendente.findById(id);
};

exports.create = async (data) => {
  const atendente = new Atendente(data);
  return await atendente.save();
};

exports.update = async (id, data) => {
  return await Atendente.findByIdAndUpdate(id, { $set: data }, { new: true });
};

exports.delete = async (id) => {
  return await Atendente.findByIdAndDelete(id);
};
