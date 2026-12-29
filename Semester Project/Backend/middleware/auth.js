const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  let token;
  
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded; // Isme user ki id aur role hoga
      next();
    } catch (error) {
      res.status(401).json({ message: 'Token valid nahi hai, dobara login karein' });
    }
  } else {
    res.status(401).json({ message: 'Koi token nahi mila, access denied' });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Sirf Admin hi ye kaam kar sakta hai' });
  }
};

module.exports = { protect, adminOnly };