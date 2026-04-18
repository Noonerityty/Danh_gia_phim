db.users.createIndex({ email: 1 },    { unique: true, name: "idx_users_email" });
db.users.createIndex({ username: 1 }, { unique: true, name: "idx_users_username" });
db.users.createIndex({ role: 1 },     { name: "idx_users_role" });
