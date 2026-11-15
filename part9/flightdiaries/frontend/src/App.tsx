import { useState, useEffect } from 'react';
import type { Diary } from './types';
import diariesService from './services/diaries';
import Entries from './components/Entries';
import DiaryEntry from './components/DiaryEntry';

const App = () => {
  const [diaries, setDiaries] = useState<Diary[]>([]);
  useEffect(() => {
    // to allow async await syntax we have to define the function inside
    // and call it inmediatly as useEffect callbacks are expected to
    // return either nothing (undefined) or a cleanup function to run when the component unmounts
    const fetchDiaries = async () => {
      const response = await diariesService.getAll();
      setDiaries(response);
    };
    fetchDiaries();
  }, []);

  return (
    <>
      <DiaryEntry setDiaries={setDiaries} diaries={diaries} />
      <h2>Diary entries</h2>
      <Entries diaries={diaries} />
    </>
  );
};

export default App;
