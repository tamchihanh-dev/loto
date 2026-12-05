# LoTo60TV

Ứng dụng lô tô 60 số cho Android TV, xây dựng bằng Capacitor và HTML/CSS/JavaScript thuần. Giao diện hỗ trợ remote TV, đọc số tiếng Việt, lưu trạng thái trên thiết bị, tạo vé 12/24 tờ, dò Kinh và in vé khổ A4.

## Build APK trên máy

Cần Node.js 20+, JDK 21 và Android SDK đã cài platform-tools/build-tools.

```bash
npm install
npm run android:build
```

APK debug được tạo tại `android/app/build/outputs/apk/debug/app-debug.apk`.

## Build bằng GitHub Actions

Đẩy nhánh `main` hoặc `master` lên GitHub, hoặc chạy workflow **Build Android TV APK** trong tab **Actions**. Tải `LoTo60TV-debug-apk` ở phần Artifacts của lần chạy workflow.

`npm run android:tv` đồng bộ web app và cấu hình `LEANBACK_LAUNCHER` cho manifest Android đã được tạo.