
const Router = require('express')
const { CreateTask, getTasks, updateTask, deleteTask, updateTaskStatus } = require('../controllers/task.controllers')
const { VerifyUser } = require('../middlewares/user.middlewares')

const router = Router()

router.route('/').post(
    VerifyUser,
    CreateTask
)

router.route('/').get(
    VerifyUser,
    getTasks
)

router.route('/:id').put(
    VerifyUser,
    updateTask
)

router.route('/:id').delete(
    VerifyUser,
    deleteTask
)

router.route("/:id/status").patch(
    VerifyUser,
    updateTaskStatus
    )


module.exports = router