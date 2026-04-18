const deadlineRouter = require('./deadlineRouter');
const siteRouter = require('./siteRouter');

function setupRoutes(app) {
  app.use('/api/deadlines', deadlineRouter);
  app.use('/', siteRouter);
}

module.exports = setupRoutes;
