# 📝 Hướng dẫn Tính năng Review/Đánh giá

## 🎯 Tính năng đã xây dựng

Bạn vừa hoàn thành tính năng **Viết đánh giá và xem đánh giá** cho ứng dụng Danh giá phim!

### ✨ Những gì người dùng có thể làm:

1. **📋 Xem danh sách đánh giá** - Tất cả các đánh giá của phim (có phân trang)
2. **⭐ Viết đánh giá mới** - Form đầy đủ với rating, tiêu đề, nội dung
3. **✏️ Chỉnh sửa đánh giá** - Chỉ người viết mới có thể chỉnh sửa
4. **🗑️ Xóa đánh giá** - Người viết có thể xóa đánh giá của mình
5. **👍👎 Đánh giá đánh giá** - Like/Dislike các review khác
6. **⏰ Xem thời gian** - "2 giờ trước", "3 ngày trước", etc.

---

## 📂 Cấu trúc file mới

```
frontend/src/components/review/
├── ReviewForm.tsx          # Form viết/chỉnh sửa đánh giá
├── ReviewItem.tsx          # Card hiển thị từng đánh giá
├── ReviewList.tsx          # Danh sách với phân trang
├── ReviewSection.tsx       # Thành phần chính (orchestrator)
└── index.ts               # Export toàn bộ components
```

---

## 🔧 Chi tiết các Component

### 1. **ReviewForm.tsx** - Form viết đánh giá
- ⭐ Star rating picker (1-5 sao) - có thể click để chọn
- 📝 Textbox tiêu đề (tối thiểu 3 ký tự)
- 📄 Textarea nội dung (tối thiểu 10 ký tự)
- ✅ Validation tự động
- 🔐 Kiểm tra đăng nhập (redirect nếu chưa login)

```typescript
// Props
{
  movieId: string;           // ID phim từ URL
  onSubmit: async (review) => void;  // Callback khi submit
  isAuthenticated: boolean;  // Kiểm tra đã login?
  isLoading?: boolean;       // Loading state
  onAuthRequired?: () => void; // Redirect to login
}
```

### 2. **ReviewItem.tsx** - Card từng đánh giá
- 👤 Thông tin người dùng (avatar, tên, thời gian)
- ⭐ Hiển thị rating (1-5 sao)
- 📝 Tiêu đề và nội dung
- 👍👎 Nút like/dislike với số lượng
- ✏️ Nút chỉnh sửa (chỉ nhìn thấy khi là owner)
- 🗑️ Nút xóa (chỉ nhìn thấy khi là owner)

```typescript
// Ví dụ data Review
{
  id: "123",
  movieId: "tt1234567",
  userId: "user-456",
  user: { id, username, avatar },
  title: "Bộ phim tuyệt vời!",
  content: "Cảnh quay đẹp lắm...",
  rating: 5,
  likes: 42,
  dislikes: 2,
  createdAt: "2024-05-31T10:30:00Z",
  updatedAt: "2024-05-31T10:30:00Z"
}
```

### 3. **ReviewList.tsx** - Danh sách + phân trang
- 📜 Danh sách 10 review/trang
- 📑 Điều hướng trang thông minh (không bao giờ báo lỗi)
- 🔢 Hiển thị "Trang X của Y (Z reviews)"
- 💾 Nút Previous/Next + số trang
- 📭 Thông báo khi chưa có review nào

**Phân trang thông minh:**
- Nếu ≤ 5 trang: hiển thị tất cả
- Nếu > 5 trang: hiển thị các trang xung quanh hiện tại

### 4. **ReviewSection.tsx** - Orchestrator chính
- 🎯 Quản lý state của toàn bộ section
- 🔄 Fetch reviews từ API
- 📝 Xử lý submit form
- 👍 Xử lý like/dislike
- ✏️ Xử lý edit/delete
- 🔐 Kiểm tra authentication

---

## 🔌 Tích hợp với MovieDetailPage

File [MovieDetailPage.tsx](src/pages/MovieDetailPage.tsx) đã được cập nhật:

```typescript
import { useAuth } from '@/contexts/AuthContext';
import { ReviewSection } from '@/components/review';

export const MovieDetailPage = () => {
  const { user, isAuthenticated } = useAuth();
  
  // ... trong return JSX:
  <ReviewSection
    movieId={id}
    currentUserId={user?.id}
    isAuthenticated={isAuthenticated}
  />
}
```

**Vị trí:** ReviewSection hiển thị **sau** Recommendations section

---

## 🎨 UI/UX Details

### Màu sắc & Styling
- **Form:** `bg-gray-800` với border `border-gray-600`
- **Rating sao:** `fill-yellow-400` (active), `text-gray-600` (inactive)
- **Buttons:** 
  - Submit: `bg-yellow-500 hover:bg-yellow-600`
  - Edit: Text gray → yellow on hover
  - Delete: Text gray → red on hover
  - Like: Gray → green on hover
  - Dislike: Gray → red on hover

### Responsive Design
- Mobile: Full width
- Tablet/Desktop: Giống nhau (max-width-6xl)

### Loading States
- Form submit: Button → "Đang gửi..."
- Fetching reviews: Spinner animation
- Deleting: Confirm dialog trước khi xóa

---

## 🔄 Flow dữ liệu

```
User mở MovieDetailPage
        ↓
ReviewSection fetch reviews từ API
        ↓
Hiển thị ReviewForm + ReviewList
        ↓
User viết review → ReviewForm.onSubmit()
        ↓
API tạo review → Refresh danh sách
        ↓
Hiển thị lại danh sách (reset trang 1)
```

---

## 📡 API Service (đã tồn tại)

File [reviewService.ts](src/services/reviewService.ts) có sẵn:

```typescript
// Endpoints có sẵn:
- GET /movies/{movieId}/reviews?page=X          → Danh sách reviews
- GET /reviews/{id}                             → Chi tiết review
- POST /reviews                                 → Tạo review
- PUT /reviews/{id}                             → Update review
- DELETE /reviews/{id}                          → Xóa review
- POST /reviews/{id}/like                       → Like review
- POST /reviews/{id}/dislike                    → Dislike review
```

---

## ⚙️ Validation & Error Handling

### ReviewForm Validation
- ❌ Tiêu đề trống
- ❌ Tiêu đề < 3 ký tự
- ❌ Nội dung trống
- ❌ Nội dung < 10 ký tự
- ✅ Rating: 1-5 sao (default 5)

### Auth Flow
- Chưa login? → Hiển thị nút "Đăng nhập"
- Click nút? → Redirect `/login`
- Like/Dislike chưa login? → Redirect `/login`

### Error States
- Fetch reviews fail? → Hiển thị error message + nút "Thử lại"
- Create/Update/Delete fail? → Error toast
- Connection timeout? → Error message

---

## 🚀 Hướng phát triển tương lai

### Có thể thêm:
1. 🖼️ Avatar user (đã có trong data)
2. 🏆 Highlight "Tác giả" review
3. 📌 Pin review của admin
4. 🚩 Report/Flag review không phù hợp
5. 💬 Comment on reviews (nested)
6. 🔍 Filter reviews (newest, oldest, highest rated)
7. ⭐ Số sao filter (chỉ xem 5 sao, 4 sao, etc.)

---

## 📝 Notes Kỹ thuật

### Technologies
- **React:** Hooks (useState, useEffect)
- **TypeScript:** Full type safety
- **Tailwind CSS:** Styling
- **lucide-react:** Icons (Star, Trash2, Edit2, ThumbsUp, ThumbsDown, ChevronLeft/Right, MessageSquare)
- **Router:** useNavigate() cho redirect

### Performance
- Paginate danh sách (10/trang)
- Lazy load reviews khi scroll (có thể thêm sau)
- Debounce API calls (có thể thêm sau)

### Accessibility
- Form labels đủ
- Button titles (title="...")
- Keyboard navigation (Tab, Enter)

---

## 🧪 Testing Suggestions

### Manual Testing
1. ✅ Login → Viết review → Chỉnh sửa → Xóa
2. ✅ Like/Dislike reviews khác
3. ✅ Phân trang: Click "Trang 2", "Trang 3", etc.
4. ✅ Validation: Nhập tiêu đề < 3 ký tự → Error
5. ✅ Logout → Like review → Redirect login

### API Verification
- Backend cần support pagination
- Backend cần validate rating (1-5)
- Backend cần kiểm tra quyền sở hữu khi edit/delete

---

## 🎓 Lessons Learned

- **Component composition:** ReviewForm, ReviewItem, ReviewList → ReviewSection
- **Props drilling:** Pass callbacks từ Section → Item
- **State management:** Centralized trong ReviewSection
- **API integration:** reviewService handles all HTTP calls
- **Auth:** useAuth hook từ context
- **UX:** Loading states, error messages, validation feedback

---

**Good luck! 🚀** Tính năng review của bạn sẵn sàng để test!
