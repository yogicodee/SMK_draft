import { Request, Response } from 'express';
import * as schoolService from '../services/school.service';

export const getMajors = (req: Request, res: Response) => {
  try {
    const majors = schoolService.fetchAllMajors();
    res.json(majors);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching majors' });
  }
};

export const getExtracurriculars = (req: Request, res: Response) => {
  try {
    const extras = schoolService.fetchAllExtracurriculars();
    res.json(extras);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching extracurriculars' });
  }
};

export const getStats = (req: Request, res: Response) => {
  try {
    const stats = schoolService.fetchStats();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats' });
  }
};

export const getNews = (req: Request, res: Response) => {
  try {
    const news = schoolService.fetchNews();
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching news' });
  }
};
