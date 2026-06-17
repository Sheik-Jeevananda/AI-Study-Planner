import api from './api';
import type { Syllabus } from '../types';

export const uploadSyllabus = async (title: string, file: File): Promise<Syllabus> => {
  const formData = new FormData();
  formData.append('title', title);
  formData.append('pdf', file);

  const res = await api.post('/syllabus/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data.syllabus;
};

export const getSyllabuses = async (): Promise<Syllabus[]> => {
  const res = await api.get<Syllabus[]>('/syllabus');
  return res.data;
};