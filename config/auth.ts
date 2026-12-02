import passport from 'passport';
import { google } from './google/google';
import { facebook } from './facebook/facebook';
import { github } from './github/github';

export const auth = () => {
  passport.serializeUser(function (Users: User, done) {
    done(null, Users);
  });

  passport.deserializeUser(function (Users: User, done) {
    done(null, Users);
  });

  // Register Google OAuth strategy
  google();
  facebook();
  github();

  console.log('Registered strategies:', Object.keys((passport as any)._strategies));
};
