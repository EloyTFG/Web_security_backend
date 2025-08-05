const request = require('supertest');
const express = require('express');
const desafioRoutes = require('../../routes/desafioRoutes');

jest.mock('../../controllers/admindesafioController', () => ({
  createDesafio: (req, res) => res.status(201).json({ message: 'created' }),
  updateDesafio: (req, res) => res.status(200).json({ message: 'updated' }),
  deleteDesafio: (req, res) => res.status(200).json({ message: 'deleted' }),
  getAllDesafios: (req, res) => res.status(200).json([{ id: 1, name: 'Test Desafio' }]),
  getDesafioById: (req, res) => res.status(200).json({ id: req.params.id_desafio }),
  getAllFases: (req, res) => res.status(200).json([{ id: 1, name: 'Fase 1' }]),
}));

const app = express();
app.use('/api/desafios', desafioRoutes);

describe('Desafio Routes', () => {
  it('should return challenges list', async () => {
    const res = await request(app).get('/api/desafios/challenges');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });
});

