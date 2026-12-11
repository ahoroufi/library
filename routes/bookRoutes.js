const express = require('express');
const bookController = require('../controllers/bookController');

const router = express.Router();
//router.param('id', bookController.checkID);


 router
  .route('/')
  .get(bookController.getAllBooks)
//   .post(bookController.checkBody, bookController.createBook);

// router
//   .route('/:id')
//   .get(bookController.getBookById)

//   .patch(bookController.updateBook)
//   .delete(bookController.deleteBook);
/*
router
  .route('/title/:title')
  .get(bookController.getBookByTitle)
*/
module.exports = router;
