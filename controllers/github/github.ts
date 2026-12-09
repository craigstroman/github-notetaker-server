import { Request, Response } from 'express';
import path from 'path';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

const apiURL = 'https://api.github.com';
const headers = {
  Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
  'content-type': 'application/json',
};

export const getProfile = async (req: Request, res: Response) => {
  const { username } = req.params;

  try {
    const result = await axios.get(`${apiURL}/users/${username}`, {
      headers,
    });

    const { data } = result;

    res.status(200).send(data);
  } catch (error) {
    console.log('error: ');
    console.log(error);

    res.status(500).send(error);
  }
};

export const getRepos = async (req: Request, res: Response) => {
  const { username } = req.params;

  try {
    const result = await axios.get(`${apiURL}/users/${username}/repos?page=1&per_page=100`, {
      headers,
    });

    const { data } = result;

    res.status(200).send(data);
  } catch (error) {
    console.log('error: ');
    console.log(error);

    res.status(500).send(error);
  }
};
