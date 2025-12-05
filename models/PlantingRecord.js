const mongoose = require('mongoose');

const plantingRecordSchema = new mongoose.Schema({
  species: {
    type: String,
    required: true,
    enum: ['Oak', 'Pine', 'Maple', 'Birch', 'Willow', 'Cedar', 'Redwood', 'Other']
  },
  plantCondition: {
    type: String,
    required: true,
    enum: ['Seed', 'Seedling', 'Sapling', 'Young Tree', 'Mature Tree', 'Old Growth']
  },
  plantUse: {
    type: String,
    required: true,
    enum: ['Shade & Cooling', 'Fruit Production', 'Wood/Timber', 'Medicinal', 'Ornamental/Beauty', 'Soil Conservation', 'Wildlife Habitat', 'Carbon Offset', 'Other']
  },
  plantingDate: {
    type: Date,
    required: true
  },
  latitude: {
    type: Number,
    required: true,
    min: -90,
    max: 90
  },
  longitude: {
    type: Number,
    required: true,
    min: -180,
    max: 180
  },
  treesCount: {
    type: Number,
    required: true,
    min: 1
  },
  userId: {
    type: String,
    default: 'default-user'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('PlantingRecord', plantingRecordSchema);
