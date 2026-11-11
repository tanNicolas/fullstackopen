import express from 'express';
const app = express();

import calculateBmi from './bmiCalculator.ts';

app.get('/hello', (_req, res) => {
  res.send('Hello Full Stack');
});

app.get('/bmi', (req, res) => {
  const heightParam = req.query.height;
  const weightParam = req.query.weight;
  if (!heightParam && !weightParam) {
    return res.json({
      error: 'malformatted parameters'
    });
  }
  const height = Number(heightParam);
  const weight = Number(weightParam);
  if (isNaN(height) || isNaN(weight)) {
    return res.json({
      error: 'malformatted parameters'
    });
  }
  return res.json({
    height,
    weight,
    bmi: calculateBmi(height, weight)
  });
});

const PORT = 3003;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT} => http://localhost:${PORT}/hello`
  );
});
