const express = require('express');
const router = express.Router();

const Principal = require('./Controllers/PrincipalController');

router.get('/principal',Principal.getPrincipal);

module.exports = router;