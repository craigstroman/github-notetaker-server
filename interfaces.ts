export interface iGoogleProfile {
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

export interface iFacebookProfile {
  id: string;
  username?: string | undefined;
  displayName: string;
  emails?: {
    value: string;
  }[];
  photos?: {
    value: string;
  }[];
  name?: {
    familyName: string;
    givenName: string;
    middleName?: string | undefined;
  };
  gender?: string | undefined;
  profileUrl?: string | undefined;
  provider: string;
  _raw: string;
  _json: {
    id: string;
    first_name?: string;
    last_name?: string;
    name?: string;
  };
}
