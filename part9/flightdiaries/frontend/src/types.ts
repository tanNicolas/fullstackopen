export interface Diary {
  id: string;
  date: string;
  weather: Weather;
  visibility: Visibility;
}

type Weather = 'rainy' | 'sunny' | 'windy' | 'cloudy';

type Visibility = 'poor' | 'good';
