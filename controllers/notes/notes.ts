import { Request, Response } from 'express';
import { getConnection, getRepository } from 'typeorm';
import { Notes } from '../../entities/notes';

export const getNotes = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.session?.userId;

    if (!userId) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const notes = await getRepository(Notes).find({
      where: { creatorId: userId },
    });

    res.status(200).json(notes);
  } catch (error) {
    console.error('Error fetching notes:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getReposWithNotes = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.session?.userId;

    if (!userId) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const notes = await getConnection().query(`select distinct repo from notes;`);

    res.status(200).json(notes);
  } catch (error) {
    console.error('Error fetching notes:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const saveNote = async (req: Request, res: Response) => {
  let result = null;
  let noteResult = null;

  try {
    const userId = req.session?.userId;
    const { note, repo } = req.body;
    console.log('note: ', note);

    if (!userId) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    result = await getConnection()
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
  } catch (error) {
    console.log('There was an error saving the note.');
    console.log('error: ', error);
  }

  if (result) {
    noteResult = result.raw[0];
  }

  return res.status(200).json(noteResult);
};

export const deleteNote = async (req: Request, res: Response) => {};
