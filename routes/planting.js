const express = require('express');
const router = express.Router();
const PlantingRecord = require('../models/PlantingRecord');

// GET all planting records
router.get('/', async (req, res) => {
  try {
    const records = await PlantingRecord.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data: records,
      count: records.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching records',
      error: error.message
    });
  }
});

// GET planting record by ID
router.get('/:id', async (req, res) => {
  try {
    const record = await PlantingRecord.findById(req.params.id);
    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Record not found'
      });
    }
    res.json({
      success: true,
      data: record
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching record',
      error: error.message
    });
  }
});

// CREATE a new planting record
router.post('/', async (req, res) => {
  try {
    const { species, plantCondition, plantUse, plantingDate, latitude, longitude, treesCount, userId } = req.body;

    // Validation
    if (!species || !plantCondition || !plantUse || !plantingDate || latitude === undefined || longitude === undefined || !treesCount) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    const newRecord = new PlantingRecord({
      species,
      plantCondition,
      plantUse,
      plantingDate: new Date(plantingDate),
      latitude,
      longitude,
      treesCount,
      userId: userId || 'default-user'
    });

    const savedRecord = await newRecord.save();

    res.status(201).json({
      success: true,
      message: 'Planting record created successfully',
      data: savedRecord
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating record',
      error: error.message
    });
  }
});

// UPDATE a planting record
router.put('/:id', async (req, res) => {
  try {
    const { species, plantCondition, plantUse, plantingDate, latitude, longitude, treesCount } = req.body;

    const updatedRecord = await PlantingRecord.findByIdAndUpdate(
      req.params.id,
      {
        species,
        plantCondition,
        plantUse,
        plantingDate: new Date(plantingDate),
        latitude,
        longitude,
        treesCount,
        updatedAt: new Date()
      },
      { new: true, runValidators: true }
    );

    if (!updatedRecord) {
      return res.status(404).json({
        success: false,
        message: 'Record not found'
      });
    }

    res.json({
      success: true,
      message: 'Planting record updated successfully',
      data: updatedRecord
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating record',
      error: error.message
    });
  }
});

// DELETE a planting record
router.delete('/:id', async (req, res) => {
  try {
    const deletedRecord = await PlantingRecord.findByIdAndDelete(req.params.id);

    if (!deletedRecord) {
      return res.status(404).json({
        success: false,
        message: 'Record not found'
      });
    }

    res.json({
      success: true,
      message: 'Planting record deleted successfully',
      data: deletedRecord
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting record',
      error: error.message
    });
  }
});

// GET statistics
router.get('/stats/summary', async (req, res) => {
  try {
    const records = await PlantingRecord.find();
    
    const totalTrees = records.reduce((sum, r) => sum + r.treesCount, 0);
    const uniqueSpecies = new Set(records.map(r => r.species)).size;
    const totalEvents = records.length;
    
    // Species breakdown
    const speciesCount = {};
    records.forEach(r => {
      speciesCount[r.species] = (speciesCount[r.species] || 0) + r.treesCount;
    });

    // Use breakdown
    const useCount = {};
    records.forEach(r => {
      useCount[r.plantUse] = (useCount[r.plantUse] || 0) + r.treesCount;
    });

    // Condition breakdown
    const conditionCount = {};
    records.forEach(r => {
      conditionCount[r.plantCondition] = (conditionCount[r.plantCondition] || 0) + r.treesCount;
    });

    res.json({
      success: true,
      data: {
        totalTrees,
        uniqueSpecies,
        totalEvents,
        speciesBreakdown: speciesCount,
        useBreakdown: useCount,
        conditionBreakdown: conditionCount
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
      error: error.message
    });
  }
});

module.exports = router;
