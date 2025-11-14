const db = require("../database/db.config");

const insert = async (data) => {
  await db("users").insert(data);
};

const getAll = async (querySearch = "") => {
  let query = db("users as u")
    .select("u.*", "r.roleName")
    .join("roles as r", "r.roleId", "u.roleId"); // pakai roleId

  if (querySearch) {
    query.where(function () {
      this.where("u.username", "like", `%${querySearch}%`)
        .orWhere("r.roleName", "like", `%${querySearch}%`)
        .orWhere("u.email", "like", `%${querySearch}%`);
    });
  }

  return await query;
};

const getById = async (id) => {
  return await db("users").where("userId", id).first();
};

const update = async (id, data) => {
  return await db("users").where("userId", id).update(data).returning("*");
};

const remove = async (id) => {
  return await db("users").where("userId", id).del();
};

module.exports = {
  insert,
  getAll,
  getById,
  update,
  remove,
};
