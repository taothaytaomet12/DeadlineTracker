# Deadline Tracker - DemoC

Ung dung quan ly han chot xay dung bang **Node.js + Express + EJS + TailwindCSS**.
Duoc thiet ke de nop bai mon hoc, co **giao dien day du** va **API CRUD** de test bang Postman.

## Chuc nang
- Dashboard thong ke tong so cong viec
- Sap xep theo han chot va muc do uu tien
- Tim kiem theo tieu de / mo ta
- Loc theo trang thai va muc do uu tien
- Them, sua, xoa, xem chi tiet deadline
- API CRUD tra ve JSON de test bang Postman
- Du lieu duoc luu trong file `src/model/database.json`

## Cai dat
```bash
npm install
npm run dev
```

Mo tren trinh duyet:
```bash
http://localhost:3000
```

## API endpoints
- `GET /api/deadlines`
- `GET /api/deadlines/:id`
- `POST /api/deadlines`
- `PUT /api/deadlines/:id`
- `DELETE /api/deadlines/:id`

## Mau JSON de test POST / PUT
```json
{
  "title": "Hoan thanh bai nop",
  "description": "Kiem tra giao dien va API",
  "due_date": "2026-04-20",
  "priority": "high",
  "status": "pending"
}
```

## Cau truc thu muc chinh
- `src/controllers`: Xu ly request va response
- `src/model`: Doc ghi file JSON
- `src/routes`: Khai bao router
- `src/views`: Giao dien EJS
- `src/utils`: Ham ho tro format va tinh toan
- `src/public`: Anh va stylesheet

## Luu y tren Windows
Da sua script `dev` bang `concurrently` de chay song song CSS watcher va server:
```json
"dev": "concurrently \"npm run watch:css\" \"npm start\""
```
