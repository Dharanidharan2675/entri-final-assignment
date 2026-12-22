const express = require('express');
const { getRecommendations } = require('../controllers/analyticsController');
const router = express.Router();

router.get('/recommendations/:productId', getRecommendations);

module.exports = router;