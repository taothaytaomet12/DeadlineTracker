const express = require('express');
const bookRouter = express.Router();
const bookController = require('../controllers/bookController');

bookRouter.get('/all', bookController.getAll);
bookRouter.post('/add', bookController.add);
bookRouter.get('/add-book', bookController.addBook);
bookRouter.get('/detail/:id', bookController.getDetailById);
bookRouter.get('/search', bookController.search);



module.exports = bookRouter;