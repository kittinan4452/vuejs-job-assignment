# Vue 3 ระบบจัดการผู้ใช้

Frontend Application สำหรับจัดการผู้ใช้ สร้างด้วย Vue 3, Vite, TypeScript และ Tailwind CSS

## 📋 เนื้อหา

- **หน้าแสดงรายชื่อผู้ใช้** (UserList) - แสดงรายชื่อผู้ใช้ทั้งหมดพร้อมค้นหา
- **หน้าเพิ่มผู้ใช้ใหม่** (Create User) - ฟอร์มสร้างผู้ใช้ใหม่
- **หน้าแก้ไขผู้ใช้** (Edit User) - ฟอร์มแก้ไขข้อมูลผู้ใช้
- **ลบผู้ใช้** - พร้อม SweetAlert2 confirmation dialog
- **ค้นหาผู้ใช้** - กรองตามชื่อ, นามสกุล, หรืออีเมล
- **Responsive Design** - รองรับการแสดงผลทุกขนาดหน้าจอ

## 🛠️ เทคโนโลยีที่ใช้

- **Vue 3** - Progressive JavaScript Framework
- **Vite** - Build Tool ที่รวดเร็ว
- **TypeScript** - Type Safety
- **Tailwind CSS** - Utility-First CSS Framework
- **Pinia** - State Management
- **Vue Router** - Client-side Routing
- **Axios** - HTTP Client
- **SweetAlert2** - Beautiful Alert Popups
- **@vueuse/core** - Vue Composition Utilities

## 📦 การติดตั้ง

### ข้อกำหนดเบื้องต้น

- Node.js `^20.19.0 || >=22.12.0`
- Backend API ต้องรันอยู่ที่ `http://localhost:3000`

### ขั้นตอนการติดตั้ง

```bash
# ติดตั้ง dependencies
npm install

# รันในโหมด development
npm run dev

# รันในโหมด production
npm run build

# Run lint
npm run lint

# Type check
npm run type-check
```

### Development Server

เมื่อรัน `npm run dev` แอปพลิเคชันจะเปิดที่:
```
http://localhost:5173
```

## ⚙️ การตั้งค่า

### การเชื่อมต่อ Backend API

ตั้งค่า URL ของ Backend API ในไฟล์ `src/api/user.ts`:

```typescript
const API_BASE_URL = 'http://localhost:3000';
```

ตรวจสอบให้แน่ใจว่า Backend API กำลังรันอยู่ที่ `http://localhost:3000`

## 📂 โครงสร้างโปรเจกต์

```
vue-project/
├── src/
│   ├── api/
│   │   └── user.ts                 # API service (Axios)
│   ├── assets/
│   │   └── main.css                # Global styles
│   ├── components/
│   │   └── AppNavbar.vue           # Navigation bar component
│   ├── router/
│   │   └── index.ts                # Vue Router configuration
│   ├── stores/
│   │   └── user.ts                 # Pinia store for user state
│   ├── views/
│   │   ├── UserList.vue            # User list page
│   │   └── UserForm.vue            # Create/Edit user form
│   ├── App.vue                     # Root component
│   └── main.ts                     # Application entry point
├── index.html                      # HTML entry point
├── vite.config.ts                  # Vite configuration
├── tailwind.config.js              # Tailwind CSS configuration
├── postcss.config.js               # PostCSS configuration
├── tsconfig.json                   # TypeScript configuration
└── package.json
```

## 📄 หน้าเว็บและฟีเจอร์

### หน้าแรก (/users)

- แสดงรายชื่อผู้ใช้ทั้งหมดในรูปแบบตาราง
- ช่องค้นหาผู้ใช้ตามชื่อ, นามสกุล, หรืออีเมล
- ปุ่มเพิ่มผู้ใช้ใหม่
- ปุ่มแก้ไขและลบผู้ใช้แต่ละคน
- Loading state ขณะดึงข้อมูล
- Error handling พร้อมปุ่มลองใหม่

### หน้าเพิ่มผู้ใช้ (/users/new)

- ฟอร์มสร้างผู้ใช้ใหม่
- Client-side validation สำหรับทุกฟิลด์
- แสดง error message ถ้าข้อมูลไม่ถูกต้อง
- ปุ่มยกเลิกเพื่อกลับไปหน้ารายชื่อ

### หน้าแก้ไขผู้ใช้ (/users/:id/edit)

- ฟอร์มแก้ไขข้อมูลผู้ใช้
- Pre-fill ข้อมูลเดิมจาก database
- Client-side validation
- ปุ่มยกเลิกเพื่อกลับไปหน้ารายชื่อ

### Navbar

- ลิงก์ไปหน้าหลัก (หน้าแรก)
- ลิงก์ไปหน้าเพิ่มผู้ใช้
- Design สีเขียว (emerald) สวยงาม

## 🔒 Validation Rules

| ฟิลด์ | กฎ |
|-------|-----|
| **อีเมล** | ต้องระบุ, รูปแบบอีเมลถูกต้อง |
| **ชื่อ** | ต้องระบุ |
| **นามสกุล** | ต้องระบุ |
| **อายุ** | ไม่ระบุได้, ต้องไม่ติดลบ |

## 🎨 Styling

ใช้ **Tailwind CSS** สำหรับ styling ทั้งหมด:

- **สีหลัก**: Emerald (เขียว)
- **Responsive**: ใช้ Tailwind responsive utilities
- **Components**:
  - Buttons: มี hover effects และ transitions
  - Inputs: มี focus states (emerald ring)
  - Tables: Hover effects บนแต่ละ row
  - Alerts: ใช้ SweetAlert2 สำหรับ notifications

## 🔄 State Management

ใช้ **Pinia** สำหรับจัดการ state ของผู้ใช้:

```typescript
// src/stores/user.ts
export const useUserStore = defineStore('user', () => {
  const users = ref<User[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const fetchUsers = async () => { ... };
  const createUser = async (data: CreateUserDto) => { ... };
  const updateUser = async (id: string, data: UpdateUserDto) => { ... };
  const deleteUser = async (id: string) => { ... };
  const getUserById = (id: string) => { ... };

  return { users, loading, error, fetchUsers, createUser, updateUser, deleteUser, getUserById };
});
```

## 🚀 Router Configuration

```typescript
// src/router/index.ts
const routes = [
  { path: '/', redirect: '/users' },
  { path: '/users', component: UserList },
  { path: '/users/new', component: UserForm },
  { path: '/users/:id/edit', component: UserForm }
];
```

## 📡 API Integration

ใช้ **Axios** สำหรับเชื่อมต่อกับ Backend API:

```typescript
// src/api/user.ts
export const userApi = {
  async getAll(): Promise<User[]>
  async getById(id: string): Promise<User>
  async create(data: CreateUserDto): Promise<User>
  async update(id: string, data: UpdateUserDto): Promise<User>
  async delete(id: string): Promise<void>
};
```

## 🎯 การใช้งาน

### ดูรายชื่อผู้ใช้

1. เปิดแอปพลิเคชันที่ `http://localhost:5173`
2. จะเห็นรายชื่อผู้ใช้ทั้งหมดในตาราง
3. ใช้ช่องค้นหาด้านบนเพื่อกรองรายชื่อ

### เพิ่มผู้ใช้ใหม่

1. คลิกปุ่ม "เพิ่มผู้ใช้" ที่ Navbar หรือหน้าแรก
2. กรอกข้อมูลในฟอร์ม (ชื่อ, นามสกุล, อีเมล - จำเป็น)
3. กรอกอายุ (ไม่จำเป็น)
4. คลิก "สร้าง"
5. จะมี popup แสดงว่าสร้างสำเร็จและกลับไปหน้ารายชื่ออัตโนมัติ

### แก้ไขผู้ใช้

1. จากหน้ารายชื่อ คลิกปุ่ม "แก้ไข" ของผู้ใช้ที่ต้องการ
2. แก้ไขข้อมูลในฟอร์ม
3. คลิก "บันทึก"
4. จะมี popup แสดงว่าบันทึกสำเร็จและกลับไปหน้ารายชื่ออัตโนมัติ

### ลบผู้ใช้

1. จากหน้ารายชื่อ คลิกปุ่ม "ลบ" ของผู้ใช้ที่ต้องการ
2. SweetAlert2 จะแสดง confirmation dialog
3. คลิก "ใช่, ลบเลย!" เพื่อยืนยัน
4. จะมี popup แสดงว่าลบสำเร็จ

## 🔧 การแก้ไขปัญหา

### ไม่สามารถเชื่อมต่อกับ Backend

- ตรวจสอบว่า Backend API รันอยู่ที่ `http://localhost:3000`
- เปิด Browser DevTools (F12) และดูที่ Console และ Network tab
- ตรวจสอบ CORS configuration ใน Backend

### หน้าเว็บไม่แสดงผล

- ลอง refresh หน้าเว็บ
- เคลียร์ cache ของ browser
- ตรวจสอบ Console สำหรับ error messages

## 📝 License

MIT License
