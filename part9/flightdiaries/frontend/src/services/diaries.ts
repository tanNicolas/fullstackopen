import type { Diary } from '../types.ts';

const apiBaseUrl = 'http://localhost:3000/api';

const getAll = async (): Promise<Diary[]> => {
  const response = await fetch(`${apiBaseUrl}/diaries`);
  if (!response.ok) {
    throw new Error('HTTP error');
  }
  const result = await response.json();
  return result;
};

export default { getAll };
