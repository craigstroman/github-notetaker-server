import { getConnection } from 'typeorm';
import { User } from '../entities/user';

interface iGoogleProfile {
  id: string;
  displayName: string;
  name?: {
    familyName: string;
    givenName: string;
  };
  emails?: {
    value: string;
    verified?: boolean;
  }[];
  photos?: {
    value: string;
  }[];
  provider: string;
  _raw: string;
  _json: {
    sub: string;
    name?: string;
    given_name?: string;
    family_name?: string;
    picture?: string;
    email?: string;
    email_verified?: boolean;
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
        let name: string = '';

        if (profile.name?.givenName) {
          name = profile.name.givenName;
        } else if (profile._json?.given_name) {
          name = profile._json.given_name;
        }

        if (profile.name?.familyName) {
          name += ` ${profile.name.familyName}`;
        } else if (profile._json?.family_name) {
          name += ` ${profile._json.family_name}`;
        }
        const result = await getConnection()
          .createQueryBuilder()
          .insert()
          .into(User)
          .values({
            name,
            email: profile.emails?.[0]?.value?.toLowerCase() || '',
            provider: 'Google OAuth',
            oauth_id: profile.id,
            profile_picture: `${profile.photos ? profile.photos[0]?.value || '' : ''}`,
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

export const findOrCreateFacebookUser = async (id: string, profile: iFacebookProfile) => {
  console.log('findOrCreateFacebookUser: ');
  console.log('profile: ', profile);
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
        let name: string = '';

        if (profile.name?.givenName) {
          name = profile.name.givenName;
        } else if (profile._json?.given_name) {
          name = profile._json.given_name;
        }

        if (profile.name?.familyName) {
          name += ` ${profile.name.familyName}`;
        } else if (profile._json?.family_name) {
          name += ` ${profile._json.family_name}`;
        }
        const result = await getConnection()
          .createQueryBuilder()
          .insert()
          .into(User)
          .values({
            name,
            email: (profile.emails[0].value || '').toLowerCase() || '',
            provider: 'Facebook OAuth',
            oauth_id: id,
            profile_picture: '',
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
    console.log('There was an error finding the Facebook user in the database.');
    console.log('error: ', error);
  }
  /*try {
    const user = await User.createQueryBuilder('user')
      .where('user.oauth_id = :value', {
        value: id,
      })
      .getOne();

    if (user) {
      return user;
    } else {
      try {
        let name: string = '';

        if (profile.name?.givenName) {
          name = profile.name.givenName;
        } else if (profile._json?.given_name) {
          name = profile._json.given_name;
        }

        if (profile.name?.familyName) {
          name += ` ${profile.name.familyName}`;
        } else if (profile._json?.family_name) {
          name += ` ${profile._json.family_name}`;
        }
        const result = await getConnection()
          .createQueryBuilder()
          .insert()
          .into(User)
          .values({
            name,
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
  }*/
};
