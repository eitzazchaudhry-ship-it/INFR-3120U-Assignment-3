// controllers/assignmentController.js
// Logic for each page. The route files point to these functions.
const Assignment = require('../models/Assignment');

const STATUSES = ['Not Started', 'In Progress', 'Done'];

// Copy only the fields the forms send, so extra data is ignored
function pickFields(body) {
  return {
    title: body.title,
    course: body.course,
    dueDate: body.dueDate,
    priority: body.priority,
    status: body.status,
    notes: body.notes
  };
}

// Escape special characters so a search term can't break the regular expression
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// HOME (splash page): totals and the next three deadlines
exports.home = async (req, res, next) => {
  try {
    const total = await Assignment.countDocuments();
    const done = await Assignment.countDocuments({ status: 'Done' });
    const urgent = await Assignment.countDocuments({ priority: 'High', status: { $ne: 'Done' } });
    const upcoming = await Assignment.find({ status: { $ne: 'Done' } }).sort({ dueDate: 1 }).limit(3);
    res.render('index', { title: 'Home', total, done, urgent, upcoming });
  } catch (err) {
    next(err);
  }
};

// READ: public page listing every assignment, soonest due date first
exports.list = async (req, res, next) => {
  try {
    const filter = {};
    const q = String(req.query.q || '').trim();

    // status filter only accepts the three valid statuses
    if (STATUSES.includes(req.query.status)) filter.status = req.query.status;

    // search matches the title or the course, ignoring case
    if (q) {
      const pattern = new RegExp(escapeRegex(q), 'i');
      filter.$or = [{ title: pattern }, { course: pattern }];
    }

    const assignments = await Assignment.find(filter).sort({ dueDate: 1 });
    res.render('assignments', {
      title: 'Assignments',
      assignments,
      activeStatus: filter.status || 'All',
      q
    });
  } catch (err) {
    next(err);
  }
};

// CREATE: save a new assignment
exports.create = async (req, res, next) => {
  try {
    await Assignment.create(pickFields(req.body));
    res.redirect('/assignments#list');
  } catch (err) {
    next(err);
  }
};

// UPDATE: save changes from the edit form (runValidators applies the schema rules)
exports.update = async (req, res, next) => {
  try {
    await Assignment.findByIdAndUpdate(req.params.id, pickFields(req.body), { runValidators: true });
    res.redirect('/assignments#list');
  } catch (err) {
    next(err);
  }
};

// DELETE: runs after the user confirms in the browser
exports.remove = async (req, res, next) => {
  try {
    await Assignment.findByIdAndDelete(req.params.id);
    res.redirect('/assignments#list');
  } catch (err) {
    next(err);
  }
};