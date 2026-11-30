import type { Diary } from '../types';

interface EntriesProps {
  diaries: Diary[];
}

const Entries = ({ diaries }: EntriesProps) => {
  if (!diaries) return null;
  return diaries.map(diary => (
    <div key={diary.id}>
      <h3>{diary.date}</h3>
      <div>visibility: {diary.visibility}</div>
      <div>weather: {diary.weather}</div>
    </div>
  ));
};

export default Entries;
