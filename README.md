# ChatBot Web App với Dify

Ứng dụng web chatbot đơn giản sử dụng Dify API để tạo trải nghiệm trò chuyện với AI.

## 🚀 Tính năng

- **Giao diện thân thiện**: Thiết kế hiện đại, responsive trên mọi thiết bị
- **Tích hợp Dify API**: Kết nối trực tiếp với Dify để sử dụng các mô hình LLM
- **Quản lý hội thoại**: Lưu trữ ngữ cảnh cuộc trò chuyện
- **Cấu hình linh hoạt**: Dễ dàng thay đổi API Key và cài đặt
- **Hiệu ứng typing**: Hiển thị trạng thái "đang nhập" khi AI suy nghĩ
- **Gợi ý nhanh**: Các câu hỏi mẫu để bắt đầu trò chuyện

## 📁 Cấu trúc dự án

```
ai/
├── index.html      # Giao diện chính
├── styles.css      # Styling và responsive design
├── script.js       # Logic xử lý chatbot
└── README.md       # Hướng dẫn sử dụng
```

## ⚙️ Cài đặt và sử dụng

### 1. Chuẩn bị API Key từ Dify

- Đăng ký tài khoản tại [Dify](https://dify.ai/)
- Tạo một ứng dụng chatbot
- Lấy API Key từ dashboard

### 2. Chạy ứng dụng

Bạn có thể chạy ứng dụng theo một trong các cách sau:

#### Cách 1: Mở trực tiếp file HTML
1. Mở file `index.html` bằng trình duyệt web
2. Click vào biểu tượng cài đặt (⚙️) ở góc dưới bên phải
3. Nhập thông tin cấu hình:
   - **API Key**: Dify API Key của bạn
   - **API URL**: `https://api.dify.ai/v1` (mặc định)
   - **User ID**: ID người dùng (tùy chọn)

#### Cách 2: Sử dụng Live Server (khuyến nghị)
1. Cài đặt Live Server extension trong VS Code
2. Right-click vào `index.html` và chọn "Open with Live Server"
3. Cấu hình API như cách 1

#### Cách 3: Sử dụng Python Server
```bash
# Python 3
python -m http.server 8000

# Hoặc Python 2
python -m SimpleHTTPServer 8000
```
Sau đó mở `http://localhost:8000` trong trình duyệt

### 3. Bắt đầu trò chuyện

- Nhập tin nhắn vào ô chat và nhấn Enter hoặc click nút gửi
- AI sẽ phản hồi dựa trên mô hình LLM được cấu hình trong Dify
- Sử dụng các gợi ý nhanh để bắt đầu cuộc trò chuyện

## 🛠️ Tùy chỉnh

### Thay đổi giao diện

Chỉnh sửa file `styles.css` để thay đổi:
- Màu sắc chủ đạo
- Font chữ
- Kích thước và layout
- Hiệu ứng animation

### Mở rộng tính năng

Trong file `script.js`, bạn có thể:
- Thêm xử lý các loại tin nhắn đặc biệt
- Tích hợp với các API khác
- Thêm tính năng lưu lịch sử chat
- Thêm hỗ trợ file đính kèm

### Cấu hình Dify nâng cao

```javascript
// Trong script.js, bạn có thể tùy chỉnh request body
const requestBody = {
    inputs: {}, // Thêm các input variables
    query: message,
    response_mode: "blocking", // hoặc "streaming"
    conversation_id: this.conversationId,
    user: this.userId,
    // Thêm các tham số khác theo API Dify
};
```

## 🔧 Xử lý lỗi thường gặp

### 1. Lỗi 401 - Unauthorized
- Kiểm tra lại API Key
- Đảm bảo API Key còn hiệu lực

### 2. Lỗi 429 - Too Many Requests
- Bạn đã vượt quá giới hạn API
- Chờ một thời gian rồi thử lại

### 3. CORS Error
- Sử dụng Live Server thay vì mở file trực tiếp
- Hoặc chạy qua local server

### 4. Không nhận được phản hồi
- Kiểm tra API URL có đúng không
- Kiểm tra kết nối mạng
- Xem console của trình duyệt để debug

## 📱 Responsive Design

Ứng dụng được thiết kế responsive, hỗ trợ:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🔒 Bảo mật

- API Key được lưu trong localStorage của trình duyệt
- Không chia sẻ API Key với người khác
- Có thể thêm mã hóa cho API Key nếu cần

## 🚀 Deploy

### GitHub Pages
1. Upload code lên GitHub repository
2. Bật GitHub Pages trong Settings
3. Truy cập qua URL được cung cấp

### Netlify
1. Drag & drop thư mục vào Netlify
2. Hoặc kết nối với GitHub repository

### Vercel
```bash
npm i -g vercel
vercel
```

## 📄 License

MIT License - Bạn có thể sử dụng và chỉnh sửa tự do.

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Hãy tạo issue hoặc pull request.

## 📞 Hỗ trợ

Nếu gặp vấn đề, hãy:
1. Kiểm tra console của trình duyệt
2. Xem lại cấu hình API
3. Tạo issue trên GitHub (nếu có)