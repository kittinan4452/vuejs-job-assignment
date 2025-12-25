# NestJS User Management API

Backend API สำหรับจัดการผู้ใช้ สร้างด้วย NestJS, TypeORM และ SQLite

## 📋 เนื้อหา

- CRUD สำหรับจัดการผู้ใช้
- ใช้ **SQLite** สำหรับฐานข้อมูล (ไม่ต้องติดตั้งเพิ่ม)
- **TypeORM** สำหรับจัดการฐานข้อมูล
- **CORS** เปิดใช้งานสำหรับการเชื่อมต่อกับ Frontend
- **Validation** ข้อมูลอีเมลซ้ำกันไม่ได้

## 🛠️ เทคโนโลยีที่ใช้

- **NestJS** - Framework
- **TypeORM** - ORM
- **better-sqlite3** - SQLite Driver
- **class-validator** - Validation
- **@nestjs/config** - Environment Variables

## 📦 การติดตั้ง

```bash
# ติดตั้ง dependencies
npm install

# รันในโหมด development
npm run start:dev

# รันในโหมด production
npm run build
npm run start:prod

# รัน tests
npm run test
```

## ⚙️ การตั้งค่า

### การตั้งค่า Environment Variables

สร้างไฟล์ `.env` ใน root directory:

```env
# ฐานข้อมูล
DB_DATABASE=data.sqlite

# Server
PORT=3000
```

ไฟล์ฐานข้อมูล SQLite จะถูกสร้างขึ้นอัตโนมัติเมื่อเริ่ม server ครั้งแรก

## 📡 API Endpoints

### Base URL
```
http://localhost:3000
```

### รายการ API

| Method | Endpoint | คำอธิบาย |
|--------|----------|-------------|
| **POST** | `/users` | สร้างผู้ใช้ใหม่ |
| **GET** | `/users` | ดึงรายชื่อผู้ใช้ทั้งหมด |
| **GET** | `/users/:id` | ดึงข้อมูลผู้ใช้ตาม ID |
| **PUT** | `/users/:id` | แก้ไขข้อมูลผู้ใช้ |
| **DELETE** | `/users/:id` | ลบผู้ใช้ |

## 📝 User Entity

```typescript
{
  "id": "uuid",
  "email": "string (unique, required)",
  "firstName": "string (required)",
  "lastName": "string (required)",
  "age": "number (optional)",
  "createdAt": "date",
  "updatedAt": "date"
}
```

## 🔄 ตัวอย่างการใช้งาน

### สร้างผู้ใช้ใหม่

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "somchai@example.com",
    "firstName": "สมชาย",
    "lastName": "ใจดี",
    "age": 25
  }'
```

### ดึงรายชื่อผู้ใช้ทั้งหมด

```bash
curl http://localhost:3000/users
```

### ดึงข้อมูลผู้ใช้ตาม ID

```bash
curl http://localhost:3000/users/{id}
```

### แก้ไขข้อมูลผู้ใช้

```bash
curl -X PUT http://localhost:3000/users/{id} \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "สมชาย",
    "age": 26
  }'
```

### ลบผู้ใช้

```bash
curl -X DELETE http://localhost:3000/users/{id}
```

## 📂 โครงสร้างโปรเจกต์

```
nestjs-user-api/
├── src/
│   ├── user/
│   │   ├── dto/
│   │   │   ├── create-user.dto.ts
│   │   │   └── update-user.dto.ts
│   │   ├── user.entity.ts
│   │   ├── user.controller.ts
│   │   ├── user.service.ts
│   │   └── user.module.ts
│   ├── app.module.ts
│   ├── app.controller.ts
│   ├── app.service.ts
│   └── main.ts
├── .env
├── .env.example
├── data.sqlite
└── package.json
```

## 🔒 Validation Rules

| ฟิลด์ | กฎ |
|-------|-----|
| **email** | ต้องระบุ, รูปแบบอีเมลถูกต้อง, ซ้ำกันไม่ได้ |
| **firstName** | ต้องระบุ |
| **lastName** | ต้องระบุ |
| **age** | ไม่ระบุได้, ต้องไม่ติดลบ |

## 🚀 การ Deploy

### การเตรียมการก่อน Deploy

1. เปลี่ยน `synchronize: true` เป็น `false` ใน `src/app.module.ts`
2. สร้างไฟล์ `.env` สำหรับ production
3. Build project: `npm run build`

### การรันบน Production

```bash
npm run start:prod
```

## 📄 License

MIT License
