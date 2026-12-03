import { PassportStatic } from 'passport';
import { google } from './google/google';

export const auth = (passport: PassportStatic) => {
  passport.serializeUser(function (Users: User, done) {
    done(null, Users);
  });

  passport.deserializeUser(function (Users: User, done) {
    done(null, Users);
  });

  google();

  console.log('Registered strategies:', Object.keys((passport as any)._strategies));
};
