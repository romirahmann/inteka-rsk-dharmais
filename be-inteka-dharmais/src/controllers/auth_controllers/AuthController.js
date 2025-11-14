const crypto = require("crypto");
const api = require("../../tools/common");
const userModel = require("../../models/auth.model");
const {
  generateToken,
  generateRefreshToken,
  verifyPassword,
} = require("../../services/auth.service");

const login = api.catchAsync(async (req, res) => {
  const { username, password } = req.body;
  const { client_id } = req.query;

  // ✅ Validasi username & password
  if (!username || !password) {
    return api.error(res, "username & password required!", 401);
  }

  // Cari user dari DB
  let user;
  try {
    user = await userModel.login(username);
  } catch (err) {
    console.error("DB Error:", err);
    return api.error(res, "Database error", 500);
  }

  if (!user || user.length === 0) {
    return api.error(res, "User Not Found!", 401);
  }

  // Verifikasi password
  const passwordIsMatch = await verifyPassword(password, user[0].password);
  if (!passwordIsMatch) {
    return api.error(res, "Incorrect Password", 401);
  }

  // Data user
  const userData = {
    userId: user.userId,
    username: user.username,
    fullname: user.fullname,
    roleId: user.roleId,
    roleName: user.roleName,
  };

  // Generate token
  const access_token = generateToken({ ...userData, client_id, scope });
  const refresh_token = generateRefreshToken({ ...userData, client_id, scope });

  const expires_in = 43199;

  return api.success(res, {
    access_token,
    refresh_token,
    expires_in,
    user_id: userData.userId,
    fullname: userData.fullname,
    roleId: userData.roleId,
    roleName: userData.roleName,
  });
});

module.exports = { login };
