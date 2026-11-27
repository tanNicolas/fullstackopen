const express = require('express');
const { Todo } = require('../mongo')
const router = express.Router();
const { get, set } = require('../redis/index');

/* GET todos listing. */
router.get('/', async (_, res) => {
  const todos = await Todo.find({})
  res.send(todos);
});

/* POST todo to listing. */
router.post('/', async (req, res) => {
  let addedTodos = await get('addedTodos');
  const todo = await Todo.create({
    text: req.body.text,
    done: false
  })
  if (addedTodos === null) {
    const todosCount = await Todo.countDocuments();
    await set('addedTodos', todosCount);
    addedTodos = await get('addedTodos');
  }
  await set('addedTodos', Number(addedTodos) + 1);
  res.send(todo);
});

const singleRouter = express.Router();

const findByIdMiddleware = async (req, res, next) => {
  const { id } = req.params;
  req.todo = await Todo.findById(id)
  if (!req.todo) return res.sendStatus(404)

  next()
}

/* DELETE todo. */
singleRouter.delete('/', async (req, res) => {
  await Todo.findByIdAndDelete(req.todo.id);
  // await req.todo.delete();
  res.sendStatus(200);
});

/* GET todo. */
singleRouter.get('/', async (req, res) => {
  res.json(req.todo);
});

/* PUT todo. */
singleRouter.put('/', async (req, res) => {
  req.todo.overwrite(req.body);
  const replacedTodo = await req.todo.save();
  res.json(replacedTodo); // Implement this
});

router.use('/:id', findByIdMiddleware, singleRouter)


module.exports = router;
