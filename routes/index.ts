import express, { Response, Request } from 'express';
import 'express-session';
import passport from 'passport';
import { isLoggedIn } from '../controllers/isLoggedIn/isLoggedIn';
import { dashboard, settings, updateUserInfo } from '../controllers/dashboard/dashboard';
import { deleteNote, getNotes, saveNote, updateNote } from '../controllers/notes/notes';
import { getProfile, getRepos } from '../controllers/github/github';
import { loggedIn } from '../util/util';
import { User } from '../entities/user';

declare module 'express-session' {
  interface SessionData {
    userId?: number;
  }
}

const router = express.Router();

/*router.route('/').get(main);

router.route('/login').get(login);

router.route('/settings').get(settings);

router.route('/update-user-info').post(updateUserInfo);

router.route('/logout').get(logout);

router.route('/dashboard').get(dashboard);

router.route('/profile/:username').get(main);*/

router.route('/api/is-logged-in').get(isLoggedIn);

/**
 * Google auth routes.
 */
router.route('/auth/google').get(passport.authenticate('google', { scope: ['profile', 'email'] }));

router
  .route('/auth/google/callback')
  .get(passport.authenticate('google'), async (req: Request, res: Response) => {
    const user = (await req.user) as User | undefined;

    //console.log('user: ', user);

    if (!user) {
      console.log('User is undefined');
      res.redirect('http://localhost:8080/login');
      return;
    }

    if (user && req.session) {
      req.session.userId = user?.id;

      return res.redirect('http://localhost:8080/profile/');
    }
  });

/**
 * Facebook auth routes.
 */

router.route('/auth/facebook').get(passport.authenticate('facebook', { scope: 'email' }));

router
  .route('/auth/facebook/callback')
  .get(passport.authenticate('facebook'), async (req: Request, res: Response) => {
    const user = (await req.user) as User | undefined;

    if (!user) {
      console.log('User is undefined');
      res.redirect('http://localhost:8080/login');
      return;
    }

    if (user && req.session) {
      req.session.userId = user?.id;

      return res.redirect('http://localhost:8080/profile/');
    }
  });

/**
 * GitHub auth routes.
 */
router.route('/auth/github').get(passport.authenticate('github', { scope: 'user:email' }));

router
  .route('/auth/github/callback')
  .get(passport.authenticate('github'), async (req: Request, res: Response) => {
    const user = (await req.user) as User | undefined;

    if (!user) {
      console.log('User is undefined');
      res.redirect('http://localhost:8080/login');
      return;
    }

    if (user && req.session) {
      req.session.userId = user?.id;

      return res.redirect('http://localhost:8080/profile/');
    }
  });

/**
 * GitHub user profile API
 */

// router.route('/api/profile/:username').get(getProfile);

// router.route('/api/repos/:username/:page_number?/:page_size?').get(getRepos);

/**
 * Notes api
 */

// router.route('/api/sessionStatus').get(loggedIn, sessionStatus);

// // Notes for a particular repo
// router.route('/api/notes/:repo').get(loggedIn, getNotes);

// New note
// router.route('/api/notes/:repo/:note').post(loggedIn, saveNote);

// // Update note
// router.route('/api/notes/:note_id/:note').put(loggedIn, updateNote);

// // Delete a note
// router.route('/api/notes/:repo/:note_id').delete(loggedIn, deleteNote);

export default router;
