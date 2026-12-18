import path from 'path';
import { Request, Response } from 'express';
import { getRepository } from 'typeorm';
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

    const notes = await getRepository(User).find({
      where: { id: userId },
    });

    res.status(200).json(notes);
  } catch (error) {
    console.error('Error fetching notes:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
