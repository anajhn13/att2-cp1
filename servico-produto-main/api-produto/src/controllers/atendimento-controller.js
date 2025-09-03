const repository = require('../repositories/atendimento-repository');
const Ticket = require('mongoose').model('Ticket');

exports.get = async (req, res) => {
  const data = await repository.getAll();
  res.status(200).send(data);
};

exports.getById = async (req, res) => {
  const data = await repository.getById(req.params.id);
  if (!data) return res.status(404).send({ message: 'Atendimento não encontrado' });
  res.status(200).send(data);
};

exports.post = async (req, res) => {
  const data = await repository.create(req.body);

  const ticket = await Ticket.findById(data.ticket);
  if (ticket && ticket.status === 'ABERTO') {
    ticket.status = 'EM_ATENDIMENTO';
    ticket.save();
  }

  res.status(201).send(data);
};

exports.put = async (req, res) => {
  const data = await repository.update(req.params.id, req.body);
  if (!data) return res.status(404).send({ message: 'Atendimento não encontrado' });
  res.status(200).send(data);
};

exports.delete = async (req, res) => {
  const data = await repository.delete(req.params.id);
  if (!data) return res.status(404).send({ message: 'Atendimento não encontrado' });
  res.status(204).send();
};
