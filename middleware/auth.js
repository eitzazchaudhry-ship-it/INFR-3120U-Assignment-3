// middleware/auth.js
// Lets a request continue only when the user is logged in.
// Anyone else is sent to the login page.
exports.ensureAuth = (req, res, next) => {
  if (req.isAuthenticated()) return next();
  res.redirect('/login');
};