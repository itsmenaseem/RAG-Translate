const {Router} = require("express")
const { signup, login, logout, refresh } = require("../controllers/auth.controller")

const router = Router()

router.route("/signup").post(signup);
router.route("/login").post(login);
router.route("/logout").get(logout);
router.route("/refresh").get(refresh);

module.exports = router