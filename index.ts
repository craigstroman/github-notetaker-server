import 'reflect-metadata';
import { createConnection } from 'typeorm';
import path from 'path';
import cors from 'cors';
import passport from 'passport';
import express from 'express';
import session from 'express-session';
import dotenv from 'dotenv';
import routes from './routes/index';
import { User } from './entities/user';
import { Notes } from './entities/notes';
import { auth } from './config/auth';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

// TODO: Also implement other oauth login providers.
// TODO: Look at making a page like the dashboard page that I have in the views folder for when a user logs in and that is there home page.

const port = process.env.PORT;
const nodeEnv = process.env.NODE_ENV;
const secret = process.env.SESSION_SECRET || 'secret';

const javascript = nodeEnv === 'development' ? '/static/js/bundle.js' : '/static/js/main.min.js';

const main = async () => {
  const nodeEnv = process.env.NODE_ENV;
  const locals = {
    javascript: nodeEnv === 'development' ? '/static/js/bundle.js' : '/static/js/main.min.js',
  };

  const app = express();

  app.set('trust proxy', 1);

  const conn = await createConnection({
    type: 'postgres',
    database: process.env.DB_NAME,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    logging: true,
    synchronize: true,
    migrations: [path.join(__dirname, './migrations/*')],
    entities: [User, Notes],
  });

  await conn.runMigrations();

  app.use(
    cors({
      origin:
        nodeEnv === 'production' ? ['https://github-notetaker.craigstroman.com'] : [`http://localhost:8080`],
      credentials: true,
      methods: ['GET', 'POST', 'OPTIONS', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    }),
  );

  app.use(
    session({
      name: 'uid',
      cookie: {
        maxAge: 1000 * 60 * 60 * 24 * 365 * 10,
        httpOnly: true,
        sameSite: 'lax',
        secure: false,
      },
      saveUninitialized: true,
      secret: secret,
      resave: false,
    }),
  );

  auth(passport);

  app.use(passport.initialize());
  app.use(passport.session());

  app.use(routes);

  app.use('/static', express.static('public'));

  app.set('views', path.join(__dirname, './views'));
  app.set('view engine', 'pug');

  app.locals = locals;

  app.locals.javascript = javascript;

  app.locals.title = 'GitHub Note Taker';
  app.locals.description = 'A note taker for GitHub';

  app.listen(port, () => {
    console.log(`Server started on localhost:${port}`);
  });
};

main().catch((error) => {
  console.error(error);
});
