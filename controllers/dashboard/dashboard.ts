import path from 'path';
import dotenv from 'dotenv';
import {Request, Response} from 'express'

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export const dashboard = async (req: Request, res: Response) => {
  try {

  } catch(error) {}

 /* let user = {};
  let notes = [];
  let error = {};
  try {
    const userInfo = req.user;
    const userId = userInfo.id;

    user = await Users.findOne({ where: { id: userId } });

    notes = await models.sequelize.query('select * from notes where user_id = ? and text is not null', {
      replacements: [userId],
      type: QueryTypes.SELECT,
      raw: true,
    });
  } catch (error) {
    console.log('error: ');
    console.log(error);

    error = error;
  }

  res.render('dashboard', {
    title: `${req.app.locals.title} - Dashboard`,
    content: req.app.locals.description,
    user,
    notes,
    error,
  });*/
}

export const settings = (req: Request, res: Response) => {
  res.render('settings', {
    title: `${req.app.locals.title} - Settings`,
    content: req.app.locals.description,
    user: req.user,
  });
}

export const updateUserInfo = async (req: Request, res: Response) {
 /* const userInfo = req.user;
  const userId = new mongoose.Types.ObjectId(userInfo._id);

  if (user) {
    const name = req.body.name;

    try {
      await User.update(
        {
          name,
        },
        {
          where: {
            _id: userId,
          },
        },
      );

      dashboard(req, res);
    } catch (err) {
      console.log('error: ', err);
      dashboard(req, res);
    }
  } else {
    dashboard(req, res);
  }*/
}
