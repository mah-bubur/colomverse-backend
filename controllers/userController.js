
exports.getProfile = async (req, res) => {
  try {
    const user = req.user; // comes from authMiddleware
    res.status(200).json({ message: 'User profile fetched', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
