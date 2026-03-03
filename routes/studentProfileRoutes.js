const express = require('express');
const { 
  createProfile, 
  getProfile, 
  updateProfile, 
  uploadPhoto ,
  allProfile
} = require('../controllers/studentprofile');
const router = express.Router();

// Create profile
router.post('/', createProfile);
// Get profile
router.get('/', allProfile);

// Get profile
router.get('/:userId', getProfile);

// Update profile
router.put('/:userId', updateProfile);

// Upload photo
router.post('/:userId/photo', uploadPhoto);

module.exports = router;
