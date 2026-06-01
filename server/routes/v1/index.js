const express = require("express");
const router = express.Router();
const validateLuhn = require("../../utils/validateLuhn");

router.post("/cc/validate", function (req, res, next) {
  const { creditCard } = req.body;
  if (!creditCard) {
    return res.status(400).json({ message: "Credit card number is required." });
  }

  const isValid = validateLuhn(creditCard);
  if (!isValid) {
    return res.status(422).json({ message: "Credit card number is invalid." });
  }
  res.json({ message: "V1 API Validtion complete!" });
});

module.exports = router;
