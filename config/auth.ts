import { PassportStatic } from 'passport';
import { google } from './google/google';
import { facebook } from './facebook/facebook';

export const auth = (passport: PassportStatic) => {
  passport.serializeUser(function (Users: User, done) {
    done(null, Users);
  });

  passport.deserializeUser(function (Users: User, done) {
    done(null, Users);
  });

  google();

  facebook();

  console.log('Registered strategies:', Object.keys((passport as any)._strategies));
};
