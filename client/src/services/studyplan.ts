import api from './api';
import type { StudyPlan } from '../types';

export const generateStudyPlan = async (
  syllabusId: string,
  totalDays: number
): Promise<StudyPlan> => {
  const res = await api.post<StudyPlan>('/studyplan/generate', { syllabusId, totalDays });
  return res.data;
};

export const getStudyPlanById = async (id: string): Promise<StudyPlan> => {
  const res = await api.get<StudyPlan>(`/studyplan/${id}`);
  return res.data;
};

export const getStudyPlans = async (): Promise<StudyPlan[]> => {
  const res = await api.get<StudyPlan[]>('/studyplan');
  return res.data;
};