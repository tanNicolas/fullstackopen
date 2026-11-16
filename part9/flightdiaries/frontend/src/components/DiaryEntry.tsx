import React, { useState } from 'react';
import diariesService from '../services/diaries';
import type { Weather, Visibility, Diary, NotificationType } from '../types';

interface DiaryEntryProps {
  diaries: Diary[];
  setDiaries: React.Dispatch<React.SetStateAction<Diary[]>>;
  showNotification: (notification: NotificationType) => void;
}

const DiaryEntry = ({
  diaries,
  setDiaries,
  showNotification
}: DiaryEntryProps) => {
  const [date, setDate] = useState('');
  const [visibility, setVisibility] = useState('');
  const [weather, setWeather] = useState('');
  const [comment, setComment] = useState('');

  const diaryCreation = async (event: React.SyntheticEvent) => {
    try {
      event.preventDefault();
      const diaryToAdd = {
        date,
        visibility: visibility as Visibility, // dirty trick
        weather: weather as Weather, // dirty trick
        comment
      };
      const addedDiary = await diariesService.addDiary(diaryToAdd);
      setDiaries(diaries.concat(addedDiary));
      setDate('');
      setVisibility('');
      setWeather('');
      setComment('');
    } catch (error: unknown) {
      if (error instanceof Error) {
        showNotification({
          type: 'error',
          message: error.message
        });
      }
    }
  };

  return (
    <>
      <form onSubmit={diaryCreation}>
        <div>
          <label>
            date
            <input
              type="text"
              value={date}
              onChange={event => setDate(event.target.value)}
              required
            ></input>
          </label>
        </div>
        <div>
          <label>
            visibility
            <input
              type="text"
              value={visibility}
              onChange={event => setVisibility(event.target.value)}
              required
            ></input>
          </label>
        </div>
        <div>
          <label>
            weather
            <input
              type="text"
              value={weather}
              onChange={event => setWeather(event.target.value)}
              required
            ></input>
          </label>
        </div>
        <div>
          <label>
            comment
            <input
              type="text"
              value={comment}
              onChange={event => setComment(event.target.value)}
              required
            ></input>
          </label>
        </div>
        <button type="submit">add</button>
      </form>
    </>
  );
};

export default DiaryEntry;
