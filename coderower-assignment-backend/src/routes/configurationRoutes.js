const express = require('express');
const { getMatrixById, updateRemark } = require('../controllers/configurationController');

const router = express.Router();

// GET /api/configurations/:id  -> 2D array return
router.get('/configurations/:id', getMatrixById);

// PUT /api/configurations/:id  -> remark update
router.put('/configurations/:id', updateRemark);

module.exports = router;
