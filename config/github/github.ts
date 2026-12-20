import passport from 'passport';
import { Strategy as GitHubStrategy } from 'passport-github2';
import { findOrCreateGitHubUser } from '../database';

export const github = () => {
  passport.use(
    new GitHubStrategy(
      {
        clientID: process.env.GITHUB_CLIENT_ID || '',
        clientSecret: process.env.GITHUB_CLIENT_SECRET || '',
        callbackURL:
          process.env.NODE_ENV === 'production'
            ? 'https://github-notetaker.craigstroman.com/auth/github/callback'
            : 'http://localhost:42222/auth/github/callback',
        scope: ['user:email'],
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          const user = await findOrCreateGitHubUser(profile.id, profile);

          if (user) {
            return done('', user);
          }
        } catch (error) {
          console.log('Error fetching GitHub emails:', error);
        }
      },
    ),
  );
};
