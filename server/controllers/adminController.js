

// ADMIN LOGIN
import jwt from "jsonwebtoken";

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      // REAL TOKEN
      const token = jwt.sign(
        { email },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      res.cookie("adminToken", token, {
        httpOnly: true,
        secure: false, 
        sameSite: "lax",
      });

      return res.json({ success: true });
    } else {
      return res.json({ success: false, message: "Invalid credentials" });
    }

  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};



// CHECK ADMIN AUTH
export const isAdminAuth = async (req, res) => {
  try {
    return res.json({ success: true, admin: true });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};


// ADMIN LOGOUT
export const adminlogout = async (req, res) => {
  try {
    res.clearCookie('adminToken', { 
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
    });

    return res.json({ success: true, message: "Logged out" });

  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};