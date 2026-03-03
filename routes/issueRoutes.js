const express = require('express');
const router = express.Router();
const { issueBook,getBook,getBookByEmail, updateBook, deletebookbyid, getIssueCountByMonth } = require('../controllers/issueController');

router.post('/issue', issueBook);
router.get('/issue', getBook);
router.get('/issueCount', getIssueCountByMonth);
// router.post('/issue/student', getBookByEmail);
router.put('/issue/:id',updateBook)
router.delete('/issue/:id',deletebookbyid)


module.exports = router;
