const calculateBmi = (height: number, weight: number): string => {
  const bmi = weight / (height / 100) ** 2;
  if (bmi < 16) return 'Underweight (Severe thinness)';
  if (bmi < 17) return 'Underweight (Moderate thinness)';
  if (bmi < 18.5) return 'Underweight (Mild thinness)';
  if (bmi < 25) return 'Normal range';
  if (bmi < 30) return 'Overweight (Pre-obese)';
  if (bmi < 35) return 'Obese (Class I)';
  if (bmi < 40) return 'Obese (Class II)';
  return 'Obese (Class III)';
};

interface ParsedArgs {
  height: number;
  weight: number;
}

const parseArgs = (args: string[]): ParsedArgs => {
  if (args.length !== 4)
    throw new Error('Incorrect number of arguments, must be equal to 4');
  const heighArg = args[2];
  const weightArg = args[3];
  const height = Number(heighArg);
  const weight = Number(weightArg);
  if ([height, weight].includes(NaN)) {
    throw new Error('Weight and Height must be numbers');
  }
  return {
    height,
    weight
  };
};

const cliEntry = () => {
  try {
    const { height, weight } = parseArgs(process.argv);
    const result = calculateBmi(height, weight);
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

export default calculateBmi;
