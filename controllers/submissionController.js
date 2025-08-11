const Submission = require('../models/Submission');

exports.create = async (req, res) => {
  try {
    const { firstName, lastName, email } = req.body;
    await Submission.create({ firstName, lastName, email });
    res.status(200).json({ message: 'Form submitted successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error saving to database' });
  }
};
