# 🤖 Ứng dụng AI ChatBot sử dụng Dify API

Chào mừng bạn đến với ứng dụng ChatBot thông minh! Đây là một giao diện web hiện đại, được tối ưu hóa để kết nối trực tiếp với nền tảng Dify, mang lại trải nghiệm trò chuyện mượt mà và trực quan.

![Dify Chatbot](https://github.com/langgenius/dify/raw/main/web/public/logo/logo-site.png)

## ✨ Tính năng nổi bật

*   **🎨 Giao diện người dùng hiện đại**: Thiết kế đẹp mắt với hiệu ứng gradient, avatar tùy chỉnh và bong bóng chat theo phong cách hiện đại.
*   **⚡ Phản hồi tức thì**: Hiệu ứng "đang nhập" (typing animation) giúp cuộc trò chuyện trở nên tự nhiên hơn.
*   **⚙️ Cấu hình linh hoạt**: Dễ dàng nhập và thay đổi **API Key**, **API URL** ngay trên giao diện mà không cần sửa code.
*   **📱 Responsive toàn diện**: Hoạt động mượt mà trên cả máy tính, máy tính bảng và điện thoại di động.
*   **💡 Gợi ý thông minh**: Các nút gợi ý câu hỏi nhanh (Quick Actions) giúp bạn bắt đầu cuộc trò chuyện dễ dàng.
*   **🌙 Xử lý lỗi thông minh**: Hiển thị thông báo rõ ràng khi gặp sự cố kết nối hoặc lỗi API.

## 🛠️ Yêu cầu hệ thống

*   Trình duyệt web hiện đại (Chrome, Edge, Firefox, Safari).
*   Kết nối Internet.
*   **Quan trọng**: Một tài khoản [Dify.ai](https://dify.ai/) và API Key từ ứng dụng của bạn.

## 🚀 Hướng dẫn cài đặt và chạy ứng dụng

### Bước 1: Chuẩn bị tài nguyên từ Dify
1.  Đăng nhập vào [Dify Console](https://cloud.dify.ai/apps).
2.  Tạo hoặc chọn một ứng dụng "Chat App".
3.  Vào mục **API Access** (Truy cập API) ở menu bên trái.
4.  Nhấn **Create New Secret Key** để tạo API Key mới và sao chép nó.
<img width="1794" height="643" alt="image" src="https://github.com/user-attachments/assets/bef39fe4-74ee-47dd-aa14-1f99da7a42ee" /><img width="1316" height="960" alt="image" src="https://github.com/user-attachments/assets/7f89f347-a2b1-4cf4-ab71-1f087e732226" />




### Bước 2: Chạy ứng dụng trên máy của bạn
⚠️ **Lưu ý quan trọng**: Vì lý do bảo mật của trình duyệt (CORS policy), bạn **không nên** mở trực tiếp file `index.html` (đường dẫn `file://...`). Hãy chạy qua một máy chủ web cục bộ (Local Server).

#### Cách 1: Sử dụng Python (Đơn giản nhất)
Nếu máy bạn đã cài Python, mở Terminal/Command Prompt tại thư mục dự án và chạy:

```bash
python -m http.server 8000
```
Sau đó truy cập: `http://localhost:8000`

#### Cách 2: Sử dụng VS Code Live Server
1.  Cài đặt Extension "Live Server" trong Visual Studio Code.
2.  Chuột phải vào file `index.html` -> chọn **"Open with Live Server"**.

#### Cách 3: Sử dụng Node.js
Nếu bạn dùng `http-server` của Node.js:
```bash
npx http-server .
```

### Bước 3: Cấu hình ứng dụng
1.  Khi giao diện web hiện lên, nhấn vào nút **Cài đặt (⚙️)** ở góc dưới bên phải màn hình.
2.  Nhập thông tin:
    *   **API Key**: Dán key bạn đã copy ở Bước 1.
    *   **API URL**: Giữ nguyên `https://api.dify.ai/v1` (trừ khi bạn tự host Dify).
    *   **User ID**: Đặt tên bất kỳ để định danh người chat (ví dụ: `user-01`).
3.  Nhấn **Lưu cấu hình**.

🎉 Giờ đây bạn đã có thể bắt đầu trò chuyện với AI!
<img width="1669" height="932" alt="image" src="https://github.com/user-attachments/assets/eef522ff-b73e-4a7d-957c-6f16d9977e6d" />
<img width="1873" height="967" alt="image" src="https://github.com/user-attachments/assets/f04af648-1a5e-4bdb-bd4a-62c28cd7ccee" />

## 🔧 Khắc phục lỗi thường gặp (Troubleshooting)

| Lỗi | Nguyên nhân | Cách khắc phục |
| :--- | :--- | :--- |
| **Không phản hồi (Network Error)** | Lỗi CORS do mở file trực tiếp | Hãy chạy qua Local Server như hướng dẫn ở trên. |
| **Lỗi 401 (Unauthorized)** | API Key sai hoặc hết hạn | Kiểm tra lại API Key trong phần Cài đặt. |
| **Lỗi 429 (Too Many Requests)** | Quá giới hạn request | Chờ một chút hoặc nâng cấp gói dịch vụ Dify. |

## 📂 Cấu trúc thư mục

```
ai/
├── index.html      # Giao diện chính (HTML5)
├── styles.css      # Định dạng giao diện (CSS3 + Animation)
├── script.js       # Logic xử lý tin nhắn và kết nối API
└── README.md       # Tài liệu hướng dẫn này
```

---
