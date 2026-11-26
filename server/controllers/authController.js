// @desc    Register a new student
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  res.status(201).json({ message: 'Register endpoint ready for implementation' });
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  res.status(200).json({ message: 'Login endpoint ready for implementation' });
};

module.exports = {
  registerUser,
  loginUser,
};