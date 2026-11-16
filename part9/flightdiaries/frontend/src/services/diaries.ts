import type { Diary, NewDiary, ValidationError } from '../types.ts';

const apiBaseUrl = 'http://localhost:3000/api';

const getAll = async (): Promise<Diary[]> => {
  const response = await fetch(`${apiBaseUrl}/diaries`);
  if (!response.ok) {
    throw new Error('HTTP error');
  }
  const result = await response.json();
  return result;
};

const addDiary = async (diary: NewDiary): Promise<Diary> => {
  const response = await fetch(`${apiBaseUrl}/diaries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(diary)
  });
  const result = await response.json();
  if (!response.ok) {
    const message = Array.isArray(result.error)
      ? result.error
          .map(
            (err: ValidationError) => `${err.path.join('.')}: ${err.message}`
          )
          .join('\n')
      : 'HTTP Error';
    throw new Error(message);
  }
  return result;
};

export default { getAll, addDiary };
