const { nanoid } = require("nanoid");
const URL = require("../models/url.model");

async function handleGenerateShortUrl(req, res) {
  const { redirectURL } = req.body;

  if (!redirectURL || typeof redirectURL !== "string") {
    return res.status(400).json({ error: "redirectURL is required" });
  }

  try {
    const shortId = nanoid(8);

    await URL.create({
      shortId,
      redirectURL: redirectURL.trim(),
      visitHistory: [],
    });

    return res.status(201).json({ id: shortId });
  } catch (error) {
    console.error("Could not create short URL:", error.message);
    return res.status(500).json({ error: "Could not create short URL" });
  }
}

async function handleRedirect(req, res) {
  try {
    const url = await URL.findOneAndUpdate(
      { shortId: req.params.shortId },
      { $push: { visitHistory: { timestamp: new Date() } } },
      { new: true },
    );

    if (!url) {
      return res.status(404).json({ error: "Short URL not found" });
    }

    return res.redirect(url.redirectURL);
  } catch (error) {
    console.error("Could not redirect short URL:", error.message);
    return res.status(500).json({ error: "Could not redirect short URL" });
  }
}

module.exports = {
  handleGenerateShortUrl,
  handleRedirect,
};
