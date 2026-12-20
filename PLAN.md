# Kế hoạch triển khai website CASB Keyboard

Mục tiêu: trang giới thiệu và trưng bày bàn phím, khách liên hệ qua điện thoại, Zalo, Facebook, Instagram. Đối tượng 18–30 tuổi. Responsive. Deploy GitHub Pages trước, Netlify sau.

## 1. Công nghệ

| Thành phần | Chọn |
|---|---|
| Framework | Next.js (App Router, TypeScript), `output: 'export'` |
| Giao diện | Tailwind CSS |
| Hiệu ứng | Framer Motion |
| Dữ liệu | `data/products.json` (giai đoạn 1) |
| Ảnh | `public/products/<slug>/` (WebP đã nén) |
| Deploy | GitHub Pages (GitHub Actions) → Netlify |

## 2. Cấu trúc thư mục

```
casb-web/
├─ app/
│  ├─ layout.tsx            # font, metadata, nút liên hệ nổi
│  ├─ page.tsx              # trang chủ (hero, sản phẩm nổi bật, Switch Lab, Vì sao CASB, FAQ, Liên hệ)
│  ├─ san-pham/page.tsx     # danh sách + lọc + tìm + sắp xếp
│  └─ san-pham/[slug]/page.tsx   # chi tiết sản phẩm (generateStaticParams)
├─ components/
│  ├─ Navbar, Hero, Marquee, ProductCard, ProductGrid, ProductFilters
│  ├─ Gallery (thư viện ảnh), ColorwayPicker, Keyboard (SVG minh họa)
│  ├─ SwitchLab, Features, Faq, ContactSection, FloatingContact, Footer
├─ data/products.json
├─ lib/{products.ts, contact.ts, colorways.ts, sound.ts}
├─ public/{logo.jpg, products/<slug>/*}
├─ .github/workflows/pages.yml
├─ netlify.toml
└─ next.config.mjs
```

## 3. Dữ liệu sản phẩm

Khung 25 sản phẩm đã có ở `data/products.json`: 8 mẫu lấy từ mockup, 17 mẫu còn lại là chỗ trống (`draft: true`, giá 0). Mỗi sản phẩm có thư mục ảnh riêng tại `public/products/<slug>/`.

Các trường: `id, slug, name, layout (60|65|75), switch (Linear|Tactile|Clicky), price, colorway, tag, connection, hotswap, keycap, description, photos[], inStock, featured, draft`.

Quy tắc:
- `draft: true` thì không hiện ra trang.
- `photos` rỗng thì dùng ảnh bàn phím vẽ bằng code (component `Keyboard`).
- `inStock: false` thì hiện nhãn "Hết hàng", vẫn cho liên hệ.
- Ảnh: WebP, rộng khoảng 1600px, dưới 300KB, đặt tên `1.webp`, `2.webp`.

## 4. Responsive

| Màn hình | Bố cục |
|---|---|
| Dưới 640px (điện thoại) | Lưới 1 cột (hoặc 2 cột gọn), menu hamburger, hero xếp dọc, bàn phím 3D đặt dưới chữ, popup chi tiết thành trang toàn màn hình, nút liên hệ nổi, thanh lọc cuộn ngang |
| 640–1024px (máy tính bảng) | Lưới 2 cột, hero xếp dọc hoặc 2 cột, popup 1 cột |
| Trên 1024px (máy tính) | Lưới 3–4 cột, hero 2 cột, popup 2 cột |

Lưu ý:
- Thiết kế mobile trước, dùng breakpoint của Tailwind (`sm`, `md`, `lg`, `xl`).
- Vùng bấm tối thiểu 44px. Nút Gọi dùng `tel:`, Zalo mở app, bố trí dễ bấm bằng ngón cái.
- Trên thiết bị cảm ứng thì không có hover: thư viện ảnh dùng vuốt ngang, thẻ sản phẩm có nút xem ảnh.
- Tôn trọng `prefers-reduced-motion`.
- Ảnh có `width/height` hoặc `aspect-ratio` để không bị nhảy bố cục.

## 5. Các giai đoạn

**Giai đoạn 0: Khởi tạo** (khung đã có)
- [x] Khung dữ liệu 25 sản phẩm và thư mục ảnh
- [ ] `create-next-app` (TypeScript, Tailwind, App Router), cài `framer-motion`
- [ ] Cấu hình `next.config.mjs`: `output: 'export'`, `images.unoptimized`, `basePath` đọc từ biến môi trường
- [ ] Đưa bảng màu, font (Bricolage Grotesque, Be Vietnam Pro) vào `tailwind.config`

**Giai đoạn 1: Nền tảng giao diện**
- [ ] Navbar (hamburger trên mobile), Footer, nút liên hệ nổi, toast
- [ ] `lib/contact.ts` chứa số điện thoại, Zalo, Facebook, Instagram (một chỗ duy nhất)
- [ ] Component `Keyboard` (SVG) chuyển từ mockup, có `layout` và `colorway`

**Giai đoạn 2: Trang chủ**
- [ ] Hero (bàn phím 3D, gõ thử, đổi màu, âm thanh)
- [ ] Thanh chạy chữ, sản phẩm nổi bật (`featured`)
- [ ] Switch Lab, Vì sao CASB, FAQ, Liên hệ

**Giai đoạn 3: Sản phẩm**
- [ ] Trang danh sách: lọc layout, switch, tìm, sắp xếp, yêu thích (`localStorage`)
- [ ] Thẻ sản phẩm có đổi ảnh khi rê chuột
- [ ] Trang chi tiết `/san-pham/[slug]`: thư viện nhiều ảnh, đổi màu, thông số, 4 nút liên hệ
- [ ] Sản phẩm liên quan, nhãn hết hàng

**Giai đoạn 4: Hoàn thiện**
- [ ] SEO: title, description, Open Graph, `sitemap.xml`, dữ liệu có cấu trúc `Product`
- [ ] Hiệu năng (Lighthouse trên 90), accessibility, kiểm tra trên điện thoại thật
- [ ] Favicon, ảnh chia sẻ (từ logo)

**Giai đoạn 5: Deploy**
- [ ] GitHub Pages: workflow `pages.yml`, đặt `NEXT_PUBLIC_BASE_PATH=/tên-repo`
- [ ] Netlify: `netlify.toml` (lệnh `npm run build`, thư mục `out`), bỏ basePath
- [ ] Tên miền riêng (nếu có)

**Giai đoạn 6: Mở rộng** (khi cần)
- [ ] Chuyển dữ liệu sang Supabase hoặc Sanity, thêm trang `/admin`
- [ ] Ảnh lên Cloudinary hoặc Supabase Storage

## 6. Việc cần bạn chuẩn bị

- Số điện thoại, link Zalo, Facebook, Instagram thật
- Danh sách 25 sản phẩm: tên, giá, layout, switch, kết nối
- Ảnh thật của sản phẩm (tự chụp hoặc ảnh được nhà phân phối cho phép dùng)
- Tên repo GitHub, và tên miền nếu có

## 7. Tiêu chí hoàn thành

- Hiển thị đúng trên điện thoại, máy tính bảng, máy tính (kiểm tra 375px, 768px, 1280px)
- Thêm, sửa, xóa sản phẩm chỉ bằng cách sửa `products.json` và push
- Build tĩnh chạy được ở cả GitHub Pages và Netlify, cùng một code
- Mọi nút liên hệ đều mở đúng kênh
