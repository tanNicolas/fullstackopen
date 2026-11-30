import React, { useState } from 'react';
import diariesService from '../services/diaries';
import {
  Visibility,
  Weather,
  type Diary,
  type NotificationType
} from '../types';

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
              type="date"
              value={date}
              onChange={event => setDate(event.target.value)}
              required
            ></input>
          </label>
        </div>
        <div>
          <fieldset>
            <legend>Select visibility:</legend>
            {Object.entries(Visibility).map(([key, value]) => (
              <div key={value}>
                <input
                  type="radio"
                  id={value}
                  value={value}
                  checked={visibility === value}
                  onChange={event => setVisibility(event.target.value)}
                  required
                  // name={value}
                />
                <label htmlFor={value}>{key}</label>
              </div>
            ))}
          </fieldset>
        </div>
        <div>
          <fieldset>
            <label>Select weather:</label>
            {Object.entries(Weather).map(([key, value]) => (
              <div key={value}>
                <input
                  type="radio"
                  id={value}
                  value={value}
                  checked={weather === value}
                  onChange={event => setWeather(event.target.value)}
                  required
                  // name={value}
                />
                <label htmlFor={value}>{key}</label>
              </div>
            ))}
          </fieldset>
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
