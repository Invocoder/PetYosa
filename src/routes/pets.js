import express from 'express';
import Pet from '../models/Pet.js';

const router = express.Router();

/**
 * POST /pets
 * Body: { name, age, species, vaccinations: [string] }
 */
router.post('/', async (req, res, next) => {
  try {
    const { name, age, species, vaccinations } = req.body;
    const pet = await Pet.create({ name, age, species, vaccinations });
    return res.status(201).json(pet);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: 'ValidationError', details: err.errors });
    }
    return next(err);
  }
});

/**
 * GET /pets/:id
 */
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const pet = await Pet.findById(id);
    if (!pet) {
      return res.status(404).json({ error: 'NotFound', message: 'Pet not found' });
    }
    return res.json(pet);
  } catch (err) {
    // Handle invalid ObjectId
    if (err.name === 'CastError') {
      return res.status(400).json({ error: 'BadRequest', message: 'Invalid pet id' });
    }
    return next(err);
  }
});

/**
 * GET /pets/due-vaccination/:vaccineName
 * Return pets that DO NOT have the given vaccine.
 */
router.get('/due-vaccination/:vaccineName', async (req, res, next) => {
  try {
    const vaccineName = String(req.params.vaccineName || '').trim().toLowerCase();
    if (!vaccineName) {
      return res.status(400).json({ error: 'BadRequest', message: 'vaccineName is required' });
    }

    // Pets where vaccinations does not include vaccineName, including empty/missing arrays.
    const query = {
      $or: [
        { vaccinations: { $exists: false } },
        { vaccinations: { $size: 0 } },
        { vaccinations: { $nin: [vaccineName] } },
      ],
    };

    const pets = await Pet.find(query).sort({ createdAt: -1 });
    return res.json({ count: pets.length, pets });
  } catch (err) {
    return next(err);
  }
});

export default router;
