import path from 'path';
import { Request, Response } from 'express';
import { getRepository, getConnection } from 'typeorm';
import dotenv from 'dotenv';
import { User } from '../../entities/user';

dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

export const getAccount = async (req: Request, res: Response) => {
  try {
    const userId = req.session?.userId;

    if (!userId) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const user = await getRepository(User).find({
      where: { id: userId },
    });

    res.status(200).json(user);
  } catch (error) {
    console.error('Error fetching notes:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateAccount = async (req: Request, res: Response) => {
  try {
    const userId = req.session?.userId;
    const { first_name, last_name, email, profile_picture } = req.body;

    if (!userId) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const result = await getConnection().query(
      `UPDATE "user"
       SET first_name = $1,
       last_name = $2,
       email = $3,
       profile_picture = $4
      WHERE id = $5
      RETURNING *`,
      [first_name, last_name, email, profile_picture, userId],
    );

    res.status(200).json(result[0]);
  } catch (error) {
    console.error('Failed to update account:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const delete_account = async (req: Request, res: Response) => {
  try {
    const userId = req.session?.userId;

    if (!userId) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const result = await getConnection().query(
      `UPDATE "user"
       SET is_deleted = true
      WHERE id = $1
      RETURNING *`,
      [userId],
    );

    res.status(200).json(result[0]);
  } catch (error) {
    console.error('There was an error deleting your account:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
