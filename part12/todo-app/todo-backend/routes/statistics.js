const express = require('express');
const router = express.Router();
const { get, set } = require('../redis/index');
const { Todo } = require('../mongo');

router.get('/', async (_req, res) => {
  let addedTodos = await get('addedTodos');
  if (addedTodos === null) {
    await set('addedTodos', 0);
    addedTodos = 0;
  }
  res.json({
    added_todos: Number(addedTodos)
  });
});

module.exports = router;
