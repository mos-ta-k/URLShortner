const express = require("express");
const {
  handleGenerateShortUrl,
  handleRedirect,
} = require("../controller/url.controller");
const router = express.Router();

router.post("/", handleGenerateShortUrl);
router.get("/:shortId", handleRedirect);

module.exports = router;
