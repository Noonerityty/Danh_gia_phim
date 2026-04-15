db.notifications.createIndex({ userId: 1, isRead: 1, createdAt: -1 }, { name: "idx_notif_user_unread" });
// TTL: tự xóa thông báo sau 90 ngày
db.notifications.createIndex(
  { createdAt: 1 },
  { expireAfterSeconds: 7776000, name: "idx_notif_ttl" }
);