import express from 'express';
import type { Request, Response } from 'express';
const app = express();

import calculateBmi from './bmiCalculator.ts';
import { calculateExercises } from './exerciseCalculator.ts';

app.get('/hello', (_req, res) => {
  res.send('Hello Full Stack!');
});

app.get('/bmi', (req, res) => {
  const heightParam = req.query.height;
  const weightParam = req.query.weight;
  if (!heightParam || !weightParam) {
    return res.status(400).json({
      error: 'malformatted parameters'
    });
  }
  const height = Number(heightParam);
  const weight = Number(weightParam);
  if (isNaN(height) || isNaN(weight)) {
    return res.status(400).json({
      error: 'malformatted parameters'
    });
  }
  return res.json({
    height,
    weight,
    bmi: calculateBmi(height, weight)
  });
});

app.use(express.json());

app.post('/exercises', (req: Request, res: Response) => {
  const body = req.body as ExercisesArgs; // "dirty" trick
  const dailyExerciseArg = body.daily_exercises;
  const targetArg = body.target;
  if (!dailyExerciseArg || !targetArg)
    return res.json({ error: 'parameters missing' });
  const dailyExercise = dailyExerciseArg.map(Number);
  const target = Number(targetArg);
  if (dailyExercise.includes(NaN) || isNaN(target))
    return res.json({ error: 'malformatted parameters' });
  const result = calculateExercises(dailyExercise, target);
  return res.json({
    ...result
  });
});

interface ExercisesArgs {
  target: number;
  daily_exercises: number[];
}

const PORT = 3000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT} => http://localhost:${PORT}/hello`
  );
});
