import 'dotenv/config';

const PORT = process.env.PORT || 3001;
const DATABASE_URL = process.env.TESTING
  ? process.env.TEST_DATABASE_URL
  : process.env.DATABASE_URL;
const SECRET = 'secret';
const TOKEN_EXPIRATION = '15m';

export { PORT, DATABASE_URL, SECRET, TOKEN_EXPIRATION };
