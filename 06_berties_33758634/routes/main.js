const express = require('express');
const router = express.Router();

// Home page – simple menu of links
router.get('/', (req, res) => {
  res.render('index');
});

module.exports = router;
