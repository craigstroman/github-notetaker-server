import path from 'path';
import dotenv from 'dotenv';
import { Strategy as FacebookStrategy, Profile } from 'passport-facebook';

const __dirname = path.resolve();

dotenv.config({ path: path.resolve(__dirname, '.env') });

export const facebook = function (Users, passport) {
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
            console.log('profile: ', profile);
            /*const name = `${profile.name.givenName} ${profile.name.familyName}`;

            const [user, created] = await Users.findOrCreate({
              where: { profile_id: profile.id },
              defaults: {
                profile_id: profile.id,
                token,
                email: (profile.emails[0].value || '').toLowerCase(),
                name,
                profile_picture: profile.photos[0].value || '',
                provider: 'Facebook',
                created_at: Date.now(),
                updated_at: Date.now(),
              },
            });

            if (!created && user.dataValues) {
              return done('', user.dataValues);
            } else if (created && user.dataValues) {
              return done('', user.dataValues);
            }*/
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
