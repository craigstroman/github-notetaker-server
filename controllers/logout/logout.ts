import { Request, Response, NextFunction } from 'express';

export const logout = async (req: Request, res: Response, next: NextFunction) => {
  req.logout((error) => {
    if (error) {
      return next(error);
    }

    req.session.destroy((error) => {
      if (error) {
        return next(error);
      }

      res.clearCookie('connect.sid');

      return res.status(200).json({
        success: true,
        message: 'Successfully logged out',
      });
    });
  });
};
