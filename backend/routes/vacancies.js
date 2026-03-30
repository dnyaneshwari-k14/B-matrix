const express = require('express');
const router = express.Router();
const Vacancy = require('../models/Vacancy');

// GET all vacancies
router.get('/', async (req, res) => {
  try {
    const vacancies = await Vacancy.find().sort({ postedDate: -1 });
    res.status(200).json({
      success: true,
      count: vacancies.length,
      data: vacancies,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching vacancies',
      error: error.message,
    });
  }
});

// GET single vacancy by ID
router.get('/:id', async (req, res) => {
  try {
    const vacancy = await Vacancy.findById(req.params.id);
    if (!vacancy) {
      return res.status(404).json({
        success: false,
        message: 'Vacancy not found',
      });
    }
    res.status(200).json({
      success: true,
      data: vacancy,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching vacancy',
      error: error.message,
    });
  }
});

// POST create new vacancy
router.post('/', async (req, res) => {
  try {
    const { title, description, company, location, postedDate } = req.body;

    // Validate required fields
    if (!title || !description || !company || !location) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, description, company, and location',
      });
    }

    const vacancy = new Vacancy({
      title,
      description,
      company,
      location,
      postedDate: postedDate || new Date(),
    });

    const savedVacancy = await vacancy.save();

    res.status(201).json({
      success: true,
      message: 'Vacancy created successfully',
      data: savedVacancy,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating vacancy',
      error: error.message,
    });
  }
});

// PUT update vacancy
router.put('/:id', async (req, res) => {
  try {
    const { title, description, company, location, postedDate } = req.body;

    const updatedVacancy = await Vacancy.findByIdAndUpdate(
      req.params.id,
      { title, description, company, location, postedDate },
      { new: true, runValidators: true }
    );

    if (!updatedVacancy) {
      return res.status(404).json({
        success: false,
        message: 'Vacancy not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Vacancy updated successfully',
      data: updatedVacancy,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating vacancy',
      error: error.message,
    });
  }
});

// DELETE vacancy
router.delete('/:id', async (req, res) => {
  try {
    const deletedVacancy = await Vacancy.findByIdAndDelete(req.params.id);

    if (!deletedVacancy) {
      return res.status(404).json({
        success: false,
        message: 'Vacancy not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Vacancy deleted successfully',
      data: deletedVacancy,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting vacancy',
      error: error.message,
    });
  }
});

module.exports = router;