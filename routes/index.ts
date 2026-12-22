import express, { Response, Request, NextFunction } from 'express';
import 'express-session';
import passport from 'passport';
import { isLoggedIn } from '../controllers/isLoggedIn/isLoggedIn';
import { User } from '../entities/user';
import { logout } from '../controllers/logout/logout';
import { getUserProfile } from '../controllers/profile/profile';
import { getNotes, getReposWithNotes, saveNote, deleteNote, editNote } from '../controllers/notes/notes';
import { getProfile, getRepos } from '../controllers/github/github';
import { getAccount, updateAccount, delete_account } from '../controllers/account/account';
import { indexPage } from '../controllers/index';

declare module 'express-session' {
  interface SessionData {
    userId?: number;
  }
}

const router = express.Router();

router.route('/').get(indexPage);
router.route('/login').get(indexPage);
router.route('/profile').get(indexPage);
router.route('/profile/:username').get(indexPage);

router.route('/api/profile').get(getUserProfile);
router.route('/api/account').get(getAccount);
router.route('/api/account/update').patch(updateAccount);
router.route('/api/account/delete').get(delete_account);

router.route('/api/notes').get(getNotes);
router.route('/api/repos/notes').get(getReposWithNotes);
router.route('/api/notes/saveNote').post(saveNote);
router.route('/api/notes/deleteNote/:id').delete(deleteNote);
router.route('/api/notes/editNote/:id').patch(editNote);

router.route('/api/github/profile/:username').get(getProfile);
router.route('/api/github/repos/:username').get(getRepos);

router.route('/api/is-logged-in').get(isLoggedIn);

router.route('/logout').post(logout);

/**
 * Google auth routes.
 */
router.route('/auth/google').get(passport.authenticate('google', { scope: ['profile', 'email'] }));

router
  .route('/auth/google/callback')
  .get(passport.authenticate('google'), async (req: Request, res: Response, next: NextFunction) => {
    const user = (await req.user) as User | undefined;

    if (process.env.NODE_ENV === 'development') {
      console.log('Google callback reached');
      console.log('User exists:', !!user);
      console.log('User ID:', user?.id);
      console.log('Session exists:', !!req.session);
      console.log('Request secure:', req.secure);
      console.log('Request protocol:', req.protocol);
      console.log('NODE_ENV:', process.env.NODE_ENV);
    }

    if (!user) {
      res.redirect(
        process.env.NODE_ENV === 'production'
          ? 'https://github-notetaker.craigstroman.com/login'
          : 'http://localhost:8080/login',
      );
      return;
    }

    if (user && req.session) {
      req.session.userId = user?.id;

      req.session.save((error) => {
        console.log('inside request.session.save: ');
        if (error) {
          console.log('error: ', error);
          return next(error);
        }
        console.log('node environment: ', process.env.NODE_ENV);

        return res.redirect(
          process.env.NODE_ENV === 'production'
            ? 'https://github-notetaker.craigstroman.com/profile'
            : 'http://localhost:8080/profile/',
        );
      });
    }
  });

/**
 * Facebook auth routes.
 */

router.route('/auth/facebook').get(passport.authenticate('facebook', { scope: 'email' }));

router
  .route('/auth/facebook/callback')
  .get(passport.authenticate('facebook'), async (req: Request, res: Response, next: NextFunction) => {
    const user = (await req.user) as User | undefined;

    if (!user) {
      res.redirect(
        process.env.NODE_ENV === 'production'
          ? 'https://github-notetaker.craigstroman.com/login'
          : 'http://localhost:8080/login',
      );
      return;
    }

    if (user && req.session) {
      req.session.userId = user?.id;

      req.session.save((error) => {
        if (error) {
          return next(error);
        }

        return res.redirect(
          process.env.NODE_ENV === 'production'
            ? 'https://github-notetaker.craigstroman.com/profile'
            : 'http://localhost:8080/profile/',
        );
      });
    }
  });

/**
 * GitHub auth routes.
 */
router.route('/auth/github').get(passport.authenticate('github', { scope: 'user:email' }));

router
  .route('/auth/github/callback')
  .get(passport.authenticate('github'), async (req: Request, res: Response, next: NextFunction) => {
    const user = (await req.user) as User | undefined;

    if (!user) {
      res.redirect(
        process.env.NODE_ENV === 'production'
          ? 'https://github-notetaker.craigstroman.com/login'
          : 'http://localhost:8080/login',
      );
      return;
    }

    if (user && req.session) {
      req.session.userId = user?.id;

      req.session.save((error) => {
        if (error) {
          return next(error);
        }

        return res.redirect(
          process.env.NODE_ENV === 'production'
            ? 'https://github-notetaker.craigstroman.com/profile'
            : 'http://localhost:8080/profile/',
        );
      });
    }
  });

export default router;
