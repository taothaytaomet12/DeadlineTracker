const express = require('express');
const siteRouter = express.Router();
const siteController = require('../controllers/siteController');
const deadlineController = require('../controllers/deadlineController');

siteRouter.get('/', siteController.home);
siteRouter.get('/about', siteController.about);
siteRouter.get('/deadlines/new', deadlineController.createPage);
siteRouter.get('/deadlines/:id', deadlineController.detailPage);
siteRouter.get('/deadlines/:id/edit', deadlineController.editPage);

module.exports = siteRouter;
