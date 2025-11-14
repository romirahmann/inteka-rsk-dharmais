const db = require("../database/db.config");

const login = async (username) =>
  await db
    .select(
      "u.userId",
      "u.username",
      "u.password",
      "u.roleId",
      "u.fullname",
      "r.roleName"
    )
    .from("users as u")
    .join("userrole as r", "r.roleId", "u.roleId")
    .where("u.username", username)
    .first();
module.exports = {
  login,
};
