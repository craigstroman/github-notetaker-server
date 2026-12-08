import { Request, Response } from 'express';
import { getRepository } from 'typeorm';
import { Notes } from '../../entities/notes';

export const getNotes = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = parseInt(req.session?.id);

    if (!userId) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const notes = await getRepository(Notes).find({
      where: { creator: userId },
    });

    res.status(200).json(notes);
  } catch (error) {
    console.error('Error fetching notes:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const saveNote = async (req: Request, res: Response) => {};

export const deleteNote = async (req: Request, res: Response) => {};
