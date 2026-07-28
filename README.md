Moonlight
Mục lục
Mô tả ngắn
Chức năng chính
Công nghệ sử dụng
Kiến trúc tổng quan
Yêu cầu hệ thống
Cài đặt nhanh
Chạy nhanh
Tài khoản demo
Cấu trúc thư mục
Tài liệu chi tiết
Trạng thái hiện tại
License
Mô tả ngắn
Moonlight là dự án web full-stack cho thương mại điện tử/quản trị bán hàng. Backend nằm trong Moonlight/Back và frontend nằm trong Moonlight/Front.

Tên artifact trong backend hiện là minh, project name trong pom.xml là mooonlight, trong khi frontend package name là electro-client. Các tên này được giữ nguyên theo source code hiện tại.

File chính:

Backend entry point: Moonlight/Back/src/main/java/com/moonlight/MainApplication.java
Frontend entry point: Moonlight/Front/src/index.tsx
Backend build config: Moonlight/Back/pom.xml
Frontend build config: Moonlight/Front/package.json
Database dump: Moonlight/dump.sql
Chức năng chính
Quản trị danh mục dữ liệu: user, role, nhân viên, khách hàng, sản phẩm, category, brand, supplier, tag, unit, guarantee, property, specification.
Quản lý kho: warehouse, destination, purchase order, docket, transfer, count, inventory limit, tồn kho sản phẩm/variant.
Quản lý đơn hàng, order variant, vận đơn GHN, trạng thái giao hàng.
Client shopping flow: xem sản phẩm, category, search/filter, wishlist, preorder, cart, checkout, order history.
Authentication bằng JWT và refresh token.
Đăng ký tài khoản khách hàng có email verification token.
Quên mật khẩu qua email reset link.
Thanh toán CASH và PayPal sandbox.
Chat realtime bằng WebSocket/STOMP.
Notification realtime bằng Server-Sent Events.
Reward point khi đơn hàng thành công hoặc review được duyệt.
Thống kê dashboard admin.
Công nghệ sử dụng
Backend: Java 11, Spring Boot 2.6.7, Spring Web, Spring Data JPA, Spring Security, Spring WebSocket, Spring Mail, Freemarker, MapStruct, Lombok, RSQL JPA, Springdoc OpenAPI.
Frontend: React 17, TypeScript, Create React App/react-scripts, Mantine 4, React Query, Zustand, React Router v6, Zod, react-stomp-hooks, Recharts.
Database: MySQL.
Build: Maven Wrapper cho backend, npm cho frontend.
Deployment artifacts: backend jar qua Dockerfile, frontend static build qua nginx Dockerfile.
Chi tiết tại docs/TECH_STACK.md.

Kiến trúc tổng quan
flowchart LR
    Browser["React SPA\nMoonlight/Front"] -->|HTTP fetch| Backend["Spring Boot API\nMoonlight/Back"]
    Browser -->|STOMP /ws| WebSocket["WebSocket broker"]
    Browser -->|SSE /client-api/notifications/events| SSE["SseEmitter"]
    Backend -->|JPA/Hibernate| MySQL[(MySQL)]
    Backend -->|SMTP| Mail["Gmail SMTP"]
    Backend -->|HTTP API| GHN["GHN shipping API"]
    Backend -->|HTTP API| PayPal["PayPal Sandbox API"]
Backend chủ yếu theo mô hình Controller -> Service -> Repository -> Entity/Database. Một phần API admin CRUD được đăng ký động trong GenericMappingRegister, dùng GenericController và GenericService.

Chi tiết tại docs/ARCHITECTURE.md.

Yêu cầu hệ thống
Java 11.
Maven hoặc Maven Wrapper trong Moonlight/Back.
Node.js/npm tương thích Create React App 5.
MySQL đang chạy local.
Database theo cấu hình profile hiện tại:
application-dev.properties: jdbc:mysql://localhost:3306/noi_that_db?...
application-ci.properties: jdbc:mysql://localhost:3306/noi_that_db
Backend mặc định chạy port 8085.
Frontend development server mặc định chạy port 3000.
Cài đặt nhanh
cd Moonlight\Back
.\mvnw.cmd -q -DskipTests compile
cd Moonlight\Front
npm install
Database cần được tạo trước. Có thể dùng schema/seed trong:

Moonlight/Back/src/main/resources/schema.sql
Moonlight/Back/src/main/resources/data.sql
Moonlight/Back/src/main/resources/address.sql
Moonlight/dump.sql
Lưu ý: spring.sql.init.mode = never, nên các file SQL trong resources không tự chạy nếu không đổi cấu hình hoặc import thủ công.

Chạy nhanh
Backend:

cd Moonlight\Back
.\mvnw.cmd spring-boot:run
Frontend:

cd Moonlight\Front
npm start
Frontend đang hard-code backend URL tại Moonlight/Front/src/constants/ApplicationConstants.ts là http://localhost:8085.

Tài khoản demo
Moonlight/Back/src/main/resources/data.sql có seed user và role, gồm user admin và các role ADMIN, EMPLOYEE, CUSTOMER.

Không ghi lại password hoặc hash trong tài liệu này. Password trong seed đang ở dạng BCrypt hash, chưa xác định được plain text từ source code hiện tại.

Cấu trúc thư mục
Moonlight/
├── dump.sql
├── Back/
│   ├── pom.xml
│   ├── Dockerfile
│   └── src/
└── Front/
    ├── package.json
    ├── Dockerfile
    ├── nginx.conf
    └── src/
Chi tiết tại docs/PROJECT_STRUCTURE.md.

Tài liệu chi tiết
docs/PROJECT_OVERVIEW.md
docs/TECH_STACK.md
docs/ARCHITECTURE.md
docs/PROJECT_STRUCTURE.md
docs/MODULES.md
docs/BUSINESS_FLOWS.md
docs/DATABASE.md
docs/API_DOCUMENTATION.md
docs/AUTHENTICATION_AND_AUTHORIZATION.md
docs/CONFIGURATION.md
docs/INSTALLATION.md
docs/RUNBOOK.md
docs/TESTING.md
docs/ERROR_HANDLING.md
docs/DEPLOYMENT.md
docs/TROUBLESHOOTING.md
docs/DEVELOPMENT_GUIDE.md
docs/CODE_QUALITY_REVIEW.md
docs/SECURITY_REVIEW.md
docs/KNOWN_ISSUES.md
docs/ROADMAP.md
Trạng thái hiện tại
Backend và frontend đều có source code ứng dụng chính.
Có Dockerfile riêng cho backend và frontend, nhưng chưa tìm thấy docker-compose.yml.
Có OpenAPI dependency, nhưng chưa thấy cấu hình tài liệu API tùy biến ngoài GenericControllerDocumentationConfig.
Có test, nhưng coverage còn rất hạn chế.
Có nhiều secret đang hard-code trong application.properties. Xem docs/SECURITY_REVIEW.md.
License
Chưa xác định được từ source code hiện tại. Không tìm thấy file LICENSE ở root repo hoặc trong thư mục Moonlight.
