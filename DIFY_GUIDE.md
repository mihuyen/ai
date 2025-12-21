# 📘 Hướng dẫn Chi tiết Cấu hình Ứng dụng trên Dify.ai

Tài liệu này sẽ hướng dẫn bạn từng bước từ lúc tạo tài khoản đến khi có được API Key để chạy ứng dụng Chatbot này.

## Bước 1: Đăng nhập và Tạo ứng dụng

1.  Truy cập [https://cloud.dify.ai](https://cloud.dify.ai) và đăng nhập (hoặc đăng ký nếu chưa có tài khoản).
2.  Tại giao diện chính (Studio), nhấn vào nút **"Create New"** (hoặc "Tạo mới") màu xanh.
3.  Một hộp thoại sẽ hiện ra, bạn chọn:
    *   **App Name**: Đặt tên cho bot (ví dụ: `My Chatbot`).
    *   **App Type**: Chọn **Chat App**.
    *   **Description**: (Tùy chọn) Mô tả bot của bạn.
4.  Nhấn **Create**.

## Bước 2: Cấu hình Bot (Orchestrate)

Sau khi tạo, bạn sẽ được đưa vào màn hình "Orchestrate" (Điều phối). Tại đây:

1.  **Chọn Model (Mô hình)**:
    *   Ở góc trên bên phải, bạn sẽ thấy mục chọn Model (ví dụ: GPT-3.5, GPT-4, Claude...).
    *   Hãy đảm bảo bạn đã thêm API Key của nhà cung cấp Model (như OpenAI Key) trong phần **Settings > Model Provider** nếu Dify yêu cầu. *Lưu ý: Dify Cloud thường cung cấp sẵn một lượng quota miễn phí cho OpenAI.*
2.  **Viết Prompt (Tiền chỉ dẫn)**:
    *   Trong ô **Pre-prompt**, hãy viết hướng dẫn cho Bot cách trả lời.
    *   *Ví dụ:* "Bạn là một trợ lý ảo hữu ích, luôn trả lời bằng tiếng Việt thân thiện."
3.  **Cấu hình Context (Tùy chọn)**:
    *   Nếu bạn muốn bot trả lời dựa trên tài liệu của bạn, bạn có thể tải file lên trong phần **Knowledge**.
4.  **Thử nghiệm**:
    *   Nhập tin nhắn vào khung **Preview** bên phải để xem bot trả lời như thế nào.

## Bước 3: Xuất bản (Publish)

1.  Khi đã hài lòng với cấu hình, nhìn lên góc trên bên phải.
2.  Nhấn nút **Publish** (Xuất bản) -> chọn **Update**.

## Bước 4: Lấy API Key

Đây là bước quan trọng nhất để kết nối code của bạn với Dify:

1.  Tại menu bên trái, tìm và chọn mục **API Access** (Truy cập API).
2.  Nhìn sang bên phải, tìm phần **API Keys**.
3.  Nhấn **+ Create New Secret Key**.
4.  Copy chuỗi ký tự vừa hiện ra (ví dụ: `app-MxkCQ...`).
    *   ⚠️ *Lưu ý: Hãy copy và lưu lại ngay, vì bạn sẽ không thể xem lại đầy đủ key này sau khi đóng cửa sổ.*

## Bước 5: Kết nối với Ứng dụng Web

1.  Quay lại trang web Chatbot đang chạy trên máy của bạn (http://localhost:8000).
2.  Nhấn vào biểu tượng **Cài đặt (⚙️)**.
3.  Dán API Key vừa copy vào ô **API Key**.
4.  Nhấn **Lưu cấu hình**.
5.  Bắt đầu chat!

---

## 💡 Mẹo nhỏ

*   **User ID là gì?**: Trong phần cài đặt của Web App, `User ID` dùng để Dify phân biệt các người dùng khác nhau. Nếu bạn chat một mình, bạn có thể để mặc định hoặc đặt tên bạn.
*   **Kiểm tra lỗi**: Nếu chat không được, hãy vào mục **Logs & Operation** trên Dify Console để xem lịch sử lỗi chi tiết.
