const express = require('express');
const { addBook, listBook, deleteBook, getBook, updateBook } = require('../controllers/book_add');
const { searchBooks } = require('../controllers/searchbook');
const router = express.Router();

// Add validation middleware if needed
// const { validateBookInput } = require('../middleware/validation');

router.post('/add', addBook);
router.get('/', listBook);
router.delete('/:id', deleteBook);
router.get('/:id', getBook);
router.put('/:id', updateBook);
router.get('/search/book', searchBooks);

module.exports = router;
    