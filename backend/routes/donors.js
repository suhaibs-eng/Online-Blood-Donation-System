const express = require('express');
const router = express.Router();
const { getDonors, getDistricts } = require('../controllers/donorController');

// Public routes - no auth required to search for donors
router.get('/', getDonors);
router.get('/districts', getDistricts);

module.exports = router;
