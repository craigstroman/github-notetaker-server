import path from 'path';
import dotenv from 'dotenv';
import passport from 'passport';
import { Strategy as FacebookStrategy, Profile } from 'passport-facebook';
import { findOrCreateFacebookUser } from '../database';

dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

export const facebook = function () {
  passport.use(
    new FacebookStrategy(
      {
        clientID: process.env.FACEBOOK_CLIENT_ID || '',
        clientSecret: process.env.FACEBOOK_CLIENT_SECRET || '',
        callbackURL: process.env.FACEBOOK_CALLBACK_URL || '',
        profileFields: ['id', 'emails', 'name', 'picture.type(large)'],
      },
      function (token, refreshToken, profile, done) {
        process.nextTick(async function () {
          try {
            // console.log('profile: ', profile);

            const user = await findOrCreateFacebookUser(profile.id, profile);

            if (user) {
              return done('', user);
            }
            return 0;
          } catch (err) {
            console.log('error: ', err);

            const user = null;

            return done(err, user);
          }
        });
      },
    ),
  );
};
