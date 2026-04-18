const { readDeadlinesFromDB } = require('../model');
const { sortDeadlines, enrichDeadline, buildSummary } = require('../utils/deadline');

async function home(req, res) {
  try {
    const deadlines = await readDeadlinesFromDB();
    const { status = '', priority = '', q = '' } = req.query;

    deadlines.forEach(item => {
      const testDate = new Date(item.due_date);
      if (Number.isNaN(testDate.getTime())) {
        console.log('INVALID DEADLINE:', item);
      }
    });

    let filtered = sortDeadlines(deadlines);

    if (status) filtered = filtered.filter(item => item.status === status);
    if (priority) filtered = filtered.filter(item => item.priority === priority);
    if (q) {
      const keyword = q.trim().toLowerCase();
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(keyword) ||
        (item.description || '').toLowerCase().includes(keyword)
      );
    }

    const upcoming = sortDeadlines(deadlines)
      .filter(item => item.status !== 'completed')
      .slice(0, 3)
      .map(enrichDeadline);

    res.render('sites/home', {
      title: 'Deadline Tracker',
      deadlines: filtered.map(enrichDeadline),
      allDeadlinesCount: deadlines.length,
      summary: buildSummary(deadlines),
      upcoming,
      filters: { status, priority, q }
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Loi server');
  }
}

function about(req, res) {
  res.render('sites/about', {
    title: 'Gioi thieu Deadline Tracker',
    message: 'Ung dung duoc xay dung bang Express + EJS + Tailwind, co giao dien quan ly va API CRUD de test bang Postman.'
  });
}

module.exports = {
  home,
  about
};