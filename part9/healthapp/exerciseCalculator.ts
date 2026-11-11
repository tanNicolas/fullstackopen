interface Result {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  target: number;
  average: number;
  ratingDescription: string;
}

type Rating = 1 | 2 | 3;

const getRating = (average: number, target: number): Rating => {
  if (!target) return 1;
  const ratio = average / target;
  if (ratio >= 1) return 3;
  if (ratio >= 0.8) return 2;
  return 1;
};

function calculateExercises(dailyExercise: number[], target: number): Result {
  const periodLength = dailyExercise.length;
  const trainingDays = dailyExercise.filter(d => d > 0).length;
  const average =
    dailyExercise.reduce((sum, num) => sum + num, 0) / periodLength;
  const success = average >= target ? true : false;
  const rating = getRating(average, target);
  const descriptions: Record<Rating, string> = {
    1: 'you have to put it the work',
    2: 'not too bad but could be better',
    3: 'you are rocking it'
  };
  const ratingDescription = descriptions[rating];
  return {
    periodLength,
    trainingDays,
    success,
    target,
    average,
    rating,
    ratingDescription
  };
}

console.log(calculateExercises([3, 0, 2, 4.5, 0, 3, 1], 2));
