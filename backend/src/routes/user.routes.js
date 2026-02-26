const Router = require('express')
const { Register, Login, getUser, logout } = require('../controllers/user.controllers')
const { VerifyUser } = require('../middlewares/user.middlewares')

const router = Router()

router.route('/register').post(
    Register
)

router.route('/login').post(
    Login
)

router.route('/current-user').get(
    VerifyUser,
    getUser
)

router.route('/logout').post(
    VerifyUser,
    logout
)
module.exports = router