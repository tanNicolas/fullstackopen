export interface Diary {
  id: number;
  date: string;
  weather: Weather;
  visibility: Visibility;
}

export type Weather = 'rainy' | 'sunny' | 'windy' | 'cloudy';

export type Visibility = 'poor' | 'good';

export type NewDiary = Omit<Diary, 'id'>;
