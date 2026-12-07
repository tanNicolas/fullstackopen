import { DataTypes } from 'sequelize';

export const up = async ({ context: queryInterface }) => {
  await queryInterface.addColumn('users', 'is_disabled', {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  });
  await queryInterface.createTable('sessions', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'users', key: 'id' }
    },
    token: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    created_at: {
      type: DataTypes.DATE
    },
    updated_at: {
      type: DataTypes.DATE
    }
  });
};

export const down = async ({ context: queryInterface }) => {
  await queryInterface.removeColumn('users', 'is_disabled');
  await queryInterface.dropTable('sessions');
};
