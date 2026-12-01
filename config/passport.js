// config/passport.js
// Sets up login with Google and GitHub. The client ids and secrets come from .env.
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const User = require('../models/User');

// Find the user for this provider account, or create one the first time they log in
async function findOrCreateUser(provider, profile) {
  let user = await User.findOne({ provider, providerId: profile.id });
  if (!user) {
    user = await User.create({
      provider,
      providerId: profile.id,
      displayName: profile.displayName || profile.username,
      email: profile.emails && profile.emails[0] ? profile.emails[0].value : '',
      photo: profile.photos && profile.photos[0] ? profile.photos[0].value : ''
    });
  }
  return user;
}

module.exports = function configurePassport() {
  const baseUrl = process.env.BASE_URL;

  // Google login (only turned on when its keys are in .env)
  if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
    passport.use(new GoogleStrategy({
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: baseUrl + '/auth/google/callback'
    }, (accessToken, refreshToken, profile, done) => {
      findOrCreateUser('google', profile).then(user => done(null, user)).catch(done);
    }));
  }

  // GitHub login (only turned on when its keys are in .env)
  if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
    passport.use(new GitHubStrategy({
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL: baseUrl + '/auth/github/callback'
    }, (accessToken, refreshToken, profile, done) => {
      findOrCreateUser('github', profile).then(user => done(null, user)).catch(done);
    }));
  }

  // Only the user id is stored in the session
  passport.serializeUser((user, done) => done(null, user.id));
  passport.deserializeUser((id, done) => {
    User.findById(id).then(user => done(null, user)).catch(done);
  });
};