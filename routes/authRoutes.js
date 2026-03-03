const express = require('express');
const { registerUser, loginUser, resetPass } = require('../controllers/authController');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
// router.put('/resetPass/:id', resetPass);

module.exports = router;
