// routes/auth.js - login, OAuth callbacks and logout
const express = require('express');
const passport = require('passport');
const router = express.Router();

// Login page with the Google and GitHub buttons
router.get('/login', (req, res) => {
  res.render('login', {
    title: 'Log in',
    googleEnabled: Boolean(process.env.GOOGLE_CLIENT_ID),
    githubEnabled: Boolean(process.env.GITHUB_CLIENT_ID)
  });
});

// Google: send the user to Google, then Google sends them back to the callback
router.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => res.redirect('/assignments'));

// GitHub: same flow
router.get('/auth/github', passport.authenticate('github', { scope: ['user:email'] }));
router.get('/auth/github/callback',
  passport.authenticate('github', { failureRedirect: '/login' }),
  (req, res) => res.redirect('/assignments'));

// Logout (POST so a link on another site can't log someone out)
router.post('/logout', (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);
    res.redirect('/');
  });
});

module.exports = router;