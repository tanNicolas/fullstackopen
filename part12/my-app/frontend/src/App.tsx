import { useState, useEffect } from 'react';
import type { Diary, NotificationType } from './types';
import diariesService from './services/diaries';
import Entries from './components/Entries';
import DiaryEntry from './components/DiaryEntry';
import Notification from './components/Notification';

const App = () => {
  const [diaries, setDiaries] = useState<Diary[]>([]);
  const [notification, setNotification] = useState<NotificationType>({
    type: null,
    message: null
  });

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

  const showNotification = ({ type, message }: NotificationType) => {
    setNotification({ type, message });
    setTimeout(() => setNotification({ type: null, message: null }), 10000);
  };

  return (
    <>
      <h2>Add new entry</h2>
      <Notification notification={notification} />
      <DiaryEntry
        setDiaries={setDiaries}
        diaries={diaries}
        showNotification={showNotification}
      />
      <h2>Diary entries</h2>
      <Entries diaries={diaries} />
    </>
  );
};

export default App;
