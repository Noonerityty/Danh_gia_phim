# MovieApp — MongoDB Schema (Docker)

## Cấu trúc thư mục

```
movie-db/
├── docker-compose.yml   # MongoDB + Mongo Express UI
└── init/
    ├── collections/
    └── indexes/
```

## Khởi động

```bash
# Lần đầu (tạo schema + seed data tự động)
docker compose up -d

# Xem log khởi tạo
docker logs movieapp_mongo

# Dừng
docker compose down

# Xóa toàn bộ data (reset)
docker compose down -v
```

## Truy cập

| Công cụ        | URL                        | Thông tin đăng nhập          |
|----------------|----------------------------|-------------------------------|
| Mongo Express  | http://localhost:8081       | Không cần đăng nhập           |
| MongoDB URI    | mongodb://admin:admin123@localhost:27017/movieapp?authSource=admin | |

## Collections & mục đích

| Collection        | Mục đích                              |
|-------------------|---------------------------------------|
| `users`           | Tài khoản + hồ sơ cá nhân (embedded) |
| `movies`          | Phim + thể loại + diễn viên (embedded)|
| `genres`          | Danh mục thể loại (lookup)            |
| `persons`         | Diễn viên / đạo diễn                  |
| `ratings`         | Điểm đánh giá + like/dislike          |
| `reviews`         | Bình luận (có kiểm duyệt)             |
| `watchHistory`    | Lịch sử xem phim                      |
| `favorites`       | Danh sách yêu thích                   |
| `watchlist`       | Danh sách xem sau                     |
| `notifications`   | Thông báo (TTL 90 ngày)               |
| `recommendations` | Cache gợi ý ML (TTL 24h)             |

## Query mẫu (mongosh)

```js
// Kết nối
mongosh "mongodb://admin:admin123@localhost:27017/movieapp?authSource=admin"

// Tìm phim theo thể loại
db.movies.find({ "genres.slug": "sci-fi" }, { title: 1, avgRating: 1 })

// Top 5 phim hot nhất
db.movies.find().sort({ viewCount: -1 }).limit(5)

// Lịch sử xem của user
db.watchHistory.find({ userId: ObjectId("...") }).sort({ watchedAt: -1 })

// Phim chưa được kiểm duyệt
db.reviews.find({ status: 0 })

// Full-text search
db.movies.find({ $text: { $search: "giấc mơ không gian" } })
```

## Kết nối Spring Boot

```yaml
# application.yml
spring:
  data:
    mongodb:
      uri: mongodb://admin:admin123@localhost:27017/movieapp?authSource=admin
```

```xml
<!-- pom.xml -->
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-data-mongodb</artifactId>
</dependency>
```

## Backend Authentication

A Java Spring Boot backend is available under `backend/` with login, logout, and JWT protection.

- Start MongoDB first with `docker compose up -d`
- Then run the backend from `backend/`:

```bash
cd backend
mvn spring-boot:run
```

Default login credentials created on startup:

- username: `admin`
- password: `admin123`

Auth endpoints:

- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

Use `Authorization: Bearer <token>` for authenticated requests.

## Backend Configuration

Before running the backend, you must create the `application.yml` configuration file:

1. Copy the example configuration:
   ```bash
   cd backend/src/main/resources
   cp application_example.yml application.yml
   ```

2. Edit `application.yml` and add your OMDb API key:
   ```yaml
   omdb:
     api:
       key: YOUR_OMDB_API_KEY_HERE
   ```

3. (Optional) Update other configuration values like MongoDB URI or JWT secret if needed.

**⚠️ Important:** `application.yml` contains sensitive credentials and should NOT be committed to version control. It is already listed in `.gitignore`.

## OMDb / IMDb-compatible movie integration

The backend now includes an OMDb-based movie lookup layer at `/api/movies/omdb`.

Example usage:

- Fetch by IMDb ID:
  - `GET http://localhost:8080/api/movies/omdb/tt0111161`
- Search by title:
  - `GET http://localhost:8080/api/movies/omdb/search?title=The%20Matrix`
- Fetch by IMDb ID via query param:
  - `GET http://localhost:8080/api/movies/omdb/search?tt=tt3766394`

You must provide an OMDb API key via environment variable or `application.yml`:

```yaml
omdb:
  api:
    key: ${OMDB_API_KEY:}
```

Or set `OMDB_API_KEY` before running the backend.
