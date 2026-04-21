
import jwt from 'jsonwebtoken';

const authAdmin = async (req, res, next) => {
  try {
    const { adminToken } = req.cookies;

    if (!adminToken) {
      return res.json({ success: false, message: 'Not Authorized' });
    }

    const tokenDecode = jwt.verify(adminToken, process.env.JWT_SECRET);

    if (tokenDecode.email !== process.env.ADMIN_EMAIL) {
      return res.json({ success: false, message: 'Not Authorized' });
    }

    //  attach admin 
    req.admin = tokenDecode;

    return next(); 

  } catch (error) {
    return res.json({ success: false, message: 'Invalid Token' });
  }
};

export default authAdmin;