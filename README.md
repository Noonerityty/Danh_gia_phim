# MovieApp — Hệ thống đánh giá phim

Ứng dụng web đánh giá phim gồm backend Java Spring Boot, cơ sở dữ liệu MongoDB, và tích hợp OMDb API.

---

## Công nghệ sử dụng

| Thành phần     | Công nghệ                        |
|----------------|----------------------------------|
| Backend        | Java 17, Spring Boot 3.2.8, Maven |
| Bảo mật        | Spring Security, JWT (jjwt 0.11.5) |
| Cơ sở dữ liệu | MongoDB 7.0                      |
| UI quản lý DB  | Mongo Express 1.0.2              |
| Container      | Docker, Docker Compose           |
| Movie API      | OMDb API                         |

---

## Cấu trúc thư mục

```
.
├── backend/                        # Spring Boot application
│   └── src/main/java/com/movieapp/
│       ├── auth/                   # Xác thực, JWT, Security config
│       ├── user/                   # Quản lý người dùng & hồ sơ
│       ├── review/                 # Đánh giá & bình luận
│       ├── favorite/               # Danh sách yêu thích
│       ├── watchlist/              # Danh sách xem sau
│       ├── movie/                  # Tích hợp OMDb API
│       ├── admin/                  # Quản trị (ADMIN role)
│       └── common/                 # DTOs dùng chung
├── init/                           # MongoDB init scripts (Docker)
│   ├── 00_init_db.js
│   ├── 01_init_test_db.js
│   └── collections/                # Schema validation cho từng collection
└── docker-compose.yml
```

---

## Khởi động

### 1. Khởi động MongoDB (Docker)

```bash
# Lần đầu — tạo schema và collections tự động
docker compose up -d

# Xem log khởi tạo
docker logs movieapp_mongo

# Dừng
docker compose down

# Xóa toàn bộ data (reset)
docker compose down -v
```

### 2. Cấu hình backend

```bash
cd backend/src/main/resources
cp application_example.yml application.yml
```

Sau đó mở `application.yml` và điền OMDb API key:

```yaml
omdb:
  api:
    key: YOUR_OMDB_API_KEY_HERE
```

> **Lưu ý:** `application.yml` chứa thông tin nhạy cảm — không commit lên git (đã có trong `.gitignore`).

### 3. Chạy backend

```bash
cd backend
mvn spring-boot:run
```

Hoặc dùng npm scripts:

```bash
npm run dev      # clean + run với hot reload
npm run build    # build JAR
npm test         # chạy tests
```

Backend chạy tại: `http://localhost:8080`

---

## Truy cập

| Công cụ       | URL                                                                        |
|---------------|----------------------------------------------------------------------------|
| Backend API   | http://localhost:8080                                                      |
| Mongo Express | http://localhost:8081                                                      |
| MongoDB URI   | `mongodb://admin:admin123@localhost:27017/movieapp?authSource=admin`       |

---

## API Endpoints

Tất cả request có xác thực cần header: `Authorization: Bearer <token>`

### Auth — `/api/auth`

| Method | Endpoint           | Mô tả              | Bảo vệ |
|--------|--------------------|--------------------|--------|
| POST   | `/api/auth/signup` | Đăng ký tài khoản  | Không  |
| POST   | `/api/auth/login`  | Đăng nhập, nhận JWT| Không  |
| POST   | `/api/auth/logout` | Đăng xuất          | Có     |

### Người dùng — `/api/users`

| Method | Endpoint       | Mô tả                   | Bảo vệ |
|--------|----------------|-------------------------|--------|
| GET    | `/api/users/me`| Xem hồ sơ cá nhân       | Có     |
| PATCH  | `/api/users/me`| Cập nhật hồ sơ cá nhân  | Có     |

### Đánh giá — `/api/reviews`

| Method | Endpoint                      | Mô tả                       | Bảo vệ |
|--------|-------------------------------|-----------------------------|--------|
| POST   | `/api/reviews`                | Tạo đánh giá                | Có     |
| GET    | `/api/reviews/movie/{imdbId}` | Lấy đánh giá theo phim      | Không  |
| GET    | `/api/reviews/my`             | Đánh giá của tôi            | Có     |
| PUT    | `/api/reviews/{id}`           | Sửa đánh giá (chủ sở hữu)  | Có     |
| DELETE | `/api/reviews/{id}`           | Xóa đánh giá (chủ sở hữu)  | Có     |

### Yêu thích — `/api/favorites`

| Method | Endpoint                   | Mô tả                        | Bảo vệ |
|--------|----------------------------|------------------------------|--------|
| POST   | `/api/favorites`           | Thêm vào yêu thích           | Có     |
| DELETE | `/api/favorites/{movieId}` | Xóa khỏi yêu thích          | Có     |
| GET    | `/api/favorites`           | Danh sách yêu thích          | Có     |
| GET    | `/api/favorites/{movieId}` | Kiểm tra đã yêu thích chưa   | Có     |

### Xem sau — `/api/watchlist`

| Method | Endpoint                    | Mô tả                        | Bảo vệ |
|--------|-----------------------------|------------------------------|--------|
| POST   | `/api/watchlist`            | Thêm vào xem sau             | Có     |
| DELETE | `/api/watchlist/{imdbId}`   | Xóa khỏi xem sau             | Có     |
| GET    | `/api/watchlist`            | Danh sách xem sau            | Có     |
| GET    | `/api/watchlist/{imdbId}`   | Kiểm tra đã thêm chưa        | Có     |

### Phim (OMDb) — `/api/movies/omdb`

| Method | Endpoint                              | Mô tả                          | Bảo vệ |
|--------|---------------------------------------|--------------------------------|--------|
| GET    | `/api/movies/omdb/{imdbId}`           | Lấy phim theo IMDb ID          | Không  |
| GET    | `/api/movies/omdb/search?title=...`   | Tìm kiếm theo tên phim         | Không  |
| GET    | `/api/movies/omdb/search?tt=...`      | Tìm kiếm theo IMDb ID (query)  | Không  |
| GET    | `/api/movies/omdb/{imdbId}/recommendations` | Gợi ý phim liên quan     | Không  |

### Quản trị — `/api/admin` (ADMIN only)

| Method | Endpoint                                  | Mô tả                      |
|--------|-------------------------------------------|----------------------------|
| GET    | `/api/admin/users`                        | Danh sách tất cả users     |
| GET    | `/api/admin/users/{id}`                   | Chi tiết user              |
| PATCH  | `/api/admin/users/{id}/role`              | Cập nhật role              |
| PATCH  | `/api/admin/users/{id}/deactivate`        | Vô hiệu hóa user           |
| PATCH  | `/api/admin/users/{id}/reactivate`        | Kích hoạt lại user         |
| GET    | `/api/admin/reviews/movie/{imdbId}`       | Đánh giá theo phim         |
| GET    | `/api/admin/reviews/user/{userId}`        | Đánh giá theo user         |
| PATCH  | `/api/admin/reviews/{reviewId}/restore`   | Khôi phục đánh giá         |
| PATCH  | `/api/admin/reviews/{reviewId}/delete`    | Xóa đánh giá               |

---

## Collections MongoDB

| Collection        | Mục đích                                |
|-------------------|-----------------------------------------|
| `users`           | Tài khoản + hồ sơ cá nhân (embedded)  |
| `reviews`         | Bình luận (có kiểm duyệt, soft delete) |
| `favorites`       | Danh sách yêu thích                    |
| `watchlist`       | Danh sách xem sau                      |

---

## Biến môi trường

| Biến             | Mô tả                              | Mặc định                                                          |
|------------------|------------------------------------|-------------------------------------------------------------------|
| `OMDB_API_KEY`   | API key từ OMDb                    | _(bắt buộc)_                                                     |
| `MONGODB_URI`    | URI kết nối MongoDB                | `mongodb://admin:admin123@localhost:27017/movieapp?authSource=admin` |
| `JWT_SECRET`     | Secret key cho JWT                 | `change-this-secret-to-a-strong-value`                           |
| `JWT_EXPIRATION_MS` | Thời gian hết hạn token (ms)   | `3600000` (1 giờ)                                                |

---

## Tài khoản mặc định (khởi tạo lần đầu)

| Trường   | Giá trị    |
|----------|------------|
| username | `admin`    |
| password | `admin123` |
| role     | `ADMIN`    |

---

## Query mẫu (mongosh)

```bash
mongosh "mongodb://admin:admin123@localhost:27017/movieapp?authSource=admin"
```

```js
// Top 5 phim hot nhất
db.movies.find().sort({ viewCount: -1 }).limit(5)

// Tìm phim theo thể loại
db.movies.find({ "genres.slug": "sci-fi" }, { title: 1, avgRating: 1 })

// Lịch sử xem của user
db.watchHistory.find({ userId: ObjectId("...") }).sort({ watchedAt: -1 })

// Đánh giá chờ kiểm duyệt
db.reviews.find({ status: 0 })

// Full-text search
db.movies.find({ $text: { $search: "giấc mơ không gian" } })
```
