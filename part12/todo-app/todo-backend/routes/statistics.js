const express = require('express');
const router = express.Router();
const { get, set } = require('../redis/index');
const { Todo } = require('../mongo');

router.get('/', async (_req, res) => {
  let addedTodos = await get('addedTodos');
  if (addedTodos === null) {
    const todosCount = await Todo.countDocuments();
    await set('addedTodos', todosCount);
    addedTodos = await get('addedTodos');
  }
  res.json({
    added_todos: Number(addedTodos)
  });
});

module.exports = router;
