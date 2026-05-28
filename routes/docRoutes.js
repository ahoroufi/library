const express = require('express');
const docController = require('./../controllers/docController');

const router = express.Router();

router
  .route('/')
  .get(docController.getAllDocuments)
  .post(docController.createDocument);

router
  .route('/:id')
  .get(docController.getDocument)
  .patch(docController.updateDocument)
  .delete(docController.deleteDocument);

module.exports = router;
