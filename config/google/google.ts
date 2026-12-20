import path from 'path';
import passport from 'passport';
import { Strategy as GoogleStrategy, Profile } from 'passport-google-oauth20';
import dotenv from 'dotenv';
import { findOrCreateGoogleUser } from '../database';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export const google = async () => {
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID || '',
        clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
        callbackURL:
          process.env.NODE_ENV === 'production'
            ? 'https://github-notetaker.craigstroman.com/auth/google/callback'
            : 'http://localhost:42222/auth/google/callback',
      },
      async function (accessToken, refreshToken, profile: Profile, cb) {
        try {
          const user = await findOrCreateGoogleUser(profile.id, profile);

          return cb(null, user);
        } catch (error) {
          console.log('There was an error creating the user.');
          console.log('error: ', error);
          return error;
        }
      },
    ),
  );
};
