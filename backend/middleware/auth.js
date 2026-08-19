const { getAuth } = require('../config/auth');
const { fromNodeHeaders } = require('better-auth/node');

/**
 * Authentication middleware to protect admin routes using Better Auth.
 * Checks for a valid session token in headers/cookies.
 */
const requireAuth = async (req, res, next) => {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers)
    });

    if (!session || !session.user) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized: Admin authentication required'
      });
    }

    req.user = session.user;
    req.session = session.session;
    next();
  } catch (error) {
    console.error('[Auth Middleware Error]:', error.message);
    return res.status(401).json({
      success: false,
      error: 'Unauthorized: Invalid or expired session'
    });
  }
};

module.exports = { requireAuth };
