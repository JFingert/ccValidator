const express = require("express");
const router = express.Router();
const luhn = require("luhn");

router.post("/cc/validate", function (req, res, next) {
  const { creditCard } = req.body;
  if (!creditCard) {
    return res.status(400).json({ message: "Credit card number is required." });
  }

  const isValid = luhn.validate(creditCard);
  if (!isValid) {
    return res.status(422).json({ message: "Credit card number is invalid." });
  }
  res.json({ message: "V2 API Validtion complete!" });
});

module.exports = router;
