const {Router} = require("express")
const multer= require("multer");
const { uploadDocument, query, getAllSession,getSession } = require("../controllers/document.controller");
const router = Router()
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 } 
});
router.route("/upload").post(upload.array("files",10),uploadDocument)
router.route("/query").get(query)
router.route("/sessions").get(getAllSession)
router.route("/session/:sessionId").get(getSession)

module.exports = router