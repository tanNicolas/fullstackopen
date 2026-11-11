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

export function calculateExercises(
  dailyExercise: number[],
  target: number
): Result {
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

// console.log(calculateExercises([3, 0, 2, 4.5, 0, 3, 1], 2));

interface ParsedArgs {
  target: number;
  exercises: number[];
}

const parseArgs = (args: string[]): ParsedArgs => {
  if (args.length < 4) throw new Error('Not enough arguments');
  if (args.length > 34) throw new Error('Too many arguments');

  const argTarget = args[2];
  const argExercises = args.slice(3);

  const target = Number(argTarget);
  const exercises = argExercises.map(Number);

  if (isNaN(target) || exercises.includes(NaN)) {
    throw new Error('Target and Exercises must be numbers');
  }

  return {
    target,
    exercises
  };
};

const cliEntry = () => {
  try {
    const { target, exercises } = parseArgs(process.argv);
    const result = calculateExercises(exercises, target);
    console.log(result);
  } catch (error: unknown) {
    let errorMessage = 'Something bad happened.';
    if (error instanceof Error) {
      errorMessage += ' Error: ' + error.message;
    }
    console.log(errorMessage);
  }
};

if (process.argv[1] === import.meta.filename) {
  cliEntry();
}
