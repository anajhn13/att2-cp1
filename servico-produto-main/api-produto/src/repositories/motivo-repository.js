const mongoose = require('mongoose');
const Motivo = mongoose.model('Motivo');


exports.getAll = async () => {
  return await Motivo.find();
};


exports.getById = async (id) => {
  return await Motivo.findById(id);
};


exports.create = async (data) => {
  const motivo = new Motivo(data);
  return await motivo.save();
};


exports.update = async (id, data) => {
  return await Motivo.findByIdAndUpdate(id, { $set: data }, { new: true });
};


exports.delete = async (id) => {
  return await Motivo.findByIdAndDelete(id);
};
