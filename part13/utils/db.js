import 'dotenv/config';
import { Sequelize } from 'sequelize';
import { DATABASE_URL } from './config.js';
import { Umzug, SequelizeStorage } from 'umzug';

export const sequelize = new Sequelize(DATABASE_URL, {
  dialectOptions: {
    ssl: false
  }
});

export const runMigrations = async () => {
  const migrator = new Umzug({
    migrations: {
      glob: './migrations/*.js'
    },
    storage: new SequelizeStorage({ sequelize, tableName: 'migrations' }),
    context: sequelize.getQueryInterface(),
    logger: console
  });

  const migrations = await migrator.up();
  console.log('Migrations up to date', {
    files: migrations.map(mig => mig.name)
  });
};

const migrationConf = {
  migrations: {
    glob: 'migrations/*.js'
  },
  storage: new SequelizeStorage({ sequelize, tableName: 'migrations' }),
  context: sequelize.getQueryInterface(),
  logger: console
};

export const rollbackMigration = async () => {
  await sequelize.authenticate();
  const migrator = new Umzug(migrationConf);
  await migrator.down();
};
