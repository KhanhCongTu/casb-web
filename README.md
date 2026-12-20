# CASB Keyboard — website

Node.js 24. Next.js (App Router) + Tailwind CSS 4 + Framer Motion. Xuất tĩnh (`output: 'export'`) nên deploy được lên GitHub Pages, Netlify, Vercel.

## Chạy

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # tạo thư mục out/ (file tĩnh)
```

## Chỉnh nội dung

| Việc | Sửa ở |
|---|---|
| Số điện thoại, Zalo, Facebook, Instagram | `lib/site.ts` |
| Thêm / sửa / xóa sản phẩm | `data/products.json` (bỏ `"draft": true` để hiện) |
| Ảnh sản phẩm | bỏ file vào `public/products/<slug>/`, rồi điền `photos` trong JSON, ví dụ `["/products/casb-neon-65/1.webp"]` |
| Màu keycap | `lib/colorways.ts` |

Sản phẩm chưa có ảnh sẽ dùng ảnh bàn phím minh họa vẽ bằng code.

## Deploy

- **GitHub Pages:** push lên nhánh `main`, vào Settings → Pages → Source: GitHub Actions. Workflow ở `.github/workflows/pages.yml` tự đặt `NEXT_PUBLIC_BASE_PATH=/<tên-repo>`.
- **Netlify:** nối repo, đã có `netlify.toml` (build `npm run build`, publish `out`). Không đặt `NEXT_PUBLIC_BASE_PATH`. Nên đặt `NEXT_PUBLIC_SITE_URL` thành tên miền thật.
