import { getConnection } from 'typeorm';
import { User } from '../entities/user';

// TODO: Continue working on creating front end application. Right now I am using the server and the front end for this application. Switch to just using the server and front end
// Like in simple login application and how I have protected routes in my Facebook app. Work on interface for Facebook login I need to do a console.log of the Facebook login.

interface iGoogleProfile {
  id: string;
  displayName: string;
  name: {
    familyName: string;
    givenName: string;
  };
  emails: [
    {
      value: string;
      verified: boolean;
    },
  ];
  photos: [
    {
      value: string;
    },
  ];
  provider: string;
  _raw: string;
  _json: {
    sub: string;
    name: string;
    given_name: string;
    family_name: string;
    picture: string;
    email: string;
    email_verified: boolean;
  };
}

export const findOrCreateGoogleUser = async (id: string, profile: iGoogleProfile) => {
  try {
    const user = await User.createQueryBuilder('user')
      .where('user.oauth_id = :value', {
        value: id,
      })
      .getOne();

    if (user) {
      return user;
    } else {
      try {
        const result = await getConnection()
          .createQueryBuilder()
          .insert()
          .into(User)
          .values({
            name: `${profile.name?.givenName} || ${profile._json.given_name} ${profile.name?.familyName} || ${profile._json.family_name}`,
            email: profile.emails?.[0]?.value?.toLowerCase() || '',
            provider: 'Google OAuth',
            oauth_id: profile.id,
            profile_picture: `${profile.photos}`,
          })
          .returning('*')
          .execute();

        return result.raw[0];
      } catch (error) {
        console.log('There was an error inserting into the database.');
        console.log('error: ', error);
      }
    }
  } catch (error) {
    console.log('There was an error inserting into the database.');
    console.log('error: ', error);
  }
};

interface iFacebookProfile {
  profile: {
    id: string;
    username: string | undefined;
    displayName: string;
    name: {
      familyName: string;
      givenName: string;
      middleName: string | undefined;
    };
    gender: string | undefined;
    profileUrl: string | undefined;
    provider: string;
    _raw: string;
    _json: {
      id: string;
      first_name: string;
      last_name: string;
      name: string;
    };
  };
}

export const findOrCreateFacebookUser = async (id: string, profile: any) => {
  console.log('facebook profile: ', profile);
  try {
    const user = await User.createQueryBuilder('user')
      .where('user.oauth_id = :value', {
        value: id,
      })
      .getOne();

    if (user) {
      return user;
    } else {
      try {
        const hashedPassword = await argon2.hash('testDome12!');
        const result = await getConnection()
          .createQueryBuilder()
          .insert()
          .into(User)
          .values({
            name: `${profile.profile.name?.givenName} || ${profile._json.given_name}  ${profile.profile.name?.familyName} || ${profile._json.family_name}`,
            email: (profile.emails[0].value || '').toLowerCase() || '',
            provider: 'Facebook OAuth',
            oauth_id: profile.profile.id,
          })
          .returning('*')
          .execute();

        return result.raw[0];
      } catch (error) {
        console.log('There was an error inserting into the database.');
        console.log('error: ', error);
      }
    }
  } catch (error) {
    console.log('There was an error inserting into the database.');
    console.log('error: ', error);
  }
};
