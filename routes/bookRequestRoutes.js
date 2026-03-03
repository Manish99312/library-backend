const express = require('express');
const {
    createRequest,
    getRequests,
    getUserRequests,
    updateRequestStatus
} = require('../controllers/bookRequestController');

const router = express.Router();

// Create a new book request
router.post('/', createRequest);

// Get all book requests (admin)
router.get('/', getRequests);

// Get requests for a specific user
router.get('/:email', getUserRequests);

// Update request status
router.put('/:id', updateRequestStatus);

module.exports = router;
