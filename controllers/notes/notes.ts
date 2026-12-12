import { Request, Response } from 'express';
import { getConnection, getRepository } from 'typeorm';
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

export const saveNote = async (req: Request, res: Response) => {
  try {
    const userId = parseInt(req.session?.id);
    const { note, repo } = req.body;

    if (!userId) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const result = await getConnection()
      .createQueryBuilder()
      .insert()
      .into(Notes)
      .values({
        repo,
        text: note,
        creatorId: userId,
      })
      .returning('*')
      .execute();

    const noteResult = result.raw[0];

    return res.status(200).send(noteResult);
  } catch (error) {
    console.log('There was an error saving the note.');
    console.log('error: ', error);
  }
};

export const deleteNote = async (req: Request, res: Response) => {};
