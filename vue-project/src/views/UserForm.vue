<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useUserStore } from '@/stores/user';
import AppNavbar from '@/components/AppNavbar.vue';
import Swal from 'sweetalert2';
import type { CreateUserDto } from '@/api/user';

const router = useRouter();
const route = useRoute();
const userStore = useUserStore();

const isEdit = computed(() => !!route.params.id);
const userId = computed(() => route.params.id as string);

const formData = ref({
  email: '',
  firstName: '',
  lastName: '',
  age: undefined as number | undefined,
});

const errors = ref<Record<string, string>>({});
const submitting = ref(false);

onMounted(async () => {
  if (isEdit.value) {
    const user = userStore.getUserById(userId.value)?.value;
    if (user) {
      formData.value = {
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        age: user.age,
      };
    } else {
      await userStore.fetchUsers();
      const fetchedUser = userStore.getUserById(userId.value)?.value;
      if (fetchedUser) {
        formData.value = {
          email: fetchedUser.email,
          firstName: fetchedUser.firstName,
          lastName: fetchedUser.lastName,
          age: fetchedUser.age,
        };
      } else {
        Swal.fire({
          title: 'ไม่พบข้อมูล!',
          text: 'ไม่พบผู้ใช้ที่ค้นหา',
          icon: 'error',
          confirmButtonColor: '#ef4444',
          confirmButtonText: 'ตกลง',
        }).then(() => {
          router.push('/users');
        });
      }
    }
  }
});

const validate = () => {
  errors.value = {};

  if (!formData.value.email) {
    errors.value.email = 'กรุณากรอกอีเมล';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.value.email)) {
    errors.value.email = 'รูปแบบอีเมลไม่ถูกต้อง';
  }

  if (!formData.value.firstName) {
    errors.value.firstName = 'กรุณากรอกชื่อ';
  }

  if (!formData.value.lastName) {
    errors.value.lastName = 'กรุณากรอกนามสกุล';
  }

  if (formData.value.age !== undefined && formData.value.age < 0) {
    errors.value.age = 'อายุต้องไม่ต่ำกว่า 0';
  }

  return Object.keys(errors.value).length === 0;
};

const handleSubmit = async () => {
  if (!validate()) {
    Swal.fire({
      title: 'ข้อมูลไม่ถูกต้อง',
      text: 'กรุณาแก้ไขข้อผิดพลาดในฟอร์ม',
      icon: 'warning',
      confirmButtonColor: '#ef4444',
      confirmButtonText: 'ตกลง',
    });
    return;
  }

  submitting.value = true;
  try {
    if (isEdit.value) {
      await userStore.updateUser(userId.value, formData.value);
      Swal.fire({
        title: 'บันทึกสำเร็จ!',
        text: 'อัปเดตข้อมูลผู้ใช้เรียบร้อยแล้ว',
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
      });
    } else {
      await userStore.createUser(formData.value);
      Swal.fire({
        title: 'สร้างสำเร็จ!',
        text: 'เพิ่มผู้ใช้เรียบร้อยแล้ว',
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
      });
    }
    setTimeout(() => {
      router.push('/users');
    }, 1500);
  } catch (error: any) {
    const message = error.response?.data?.message || error.message || 'เกิดข้อผิดพลาด';
    Swal.fire({
      title: 'เกิดข้อผิดพลาด!',
      text: message,
      icon: 'error',
      confirmButtonColor: '#ef4444',
      confirmButtonText: 'ตกลง',
    });
  } finally {
    submitting.value = false;
  }
};

const handleCancel = () => {
  router.push('/users');
};
</script>

<template>
  <div>
    <AppNavbar />

    <div class="w-full max-w-2xl mx-auto p-6">
      <div class="mb-6">
        <button @click="handleCancel" class="text-emerald-500 hover:underline text-sm">
          &larr; กลับไปหน้าผู้ใช้
        </button>
        <h1 class="mt-3 text-2xl font-bold text-gray-800">{{ isEdit ? 'แก้ไขผู้ใช้' : 'เพิ่มผู้ใช้ใหม่' }}</h1>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <form @submit.prevent="handleSubmit" class="space-y-5">
          <div>
            <label for="firstName" class="block text-sm font-medium text-gray-700 mb-1">
              ชื่อ <span class="text-red-500">*</span>
            </label>
            <input
              id="firstName"
              v-model="formData.firstName"
              type="text"
              placeholder="กรอกชื่อ"
              :class="[
                'w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition',
                errors.firstName ? 'border-red-500 bg-red-50' : 'border-gray-300'
              ]"
            />
            <span v-if="errors.firstName" class="block mt-1 text-sm text-red-500">{{ errors.firstName }}</span>
          </div>

          <div>
            <label for="lastName" class="block text-sm font-medium text-gray-700 mb-1">
              นามสกุล <span class="text-red-500">*</span>
            </label>
            <input
              id="lastName"
              v-model="formData.lastName"
              type="text"
              placeholder="กรอกนามสกุล"
              :class="[
                'w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition',
                errors.lastName ? 'border-red-500 bg-red-50' : 'border-gray-300'
              ]"
            />
            <span v-if="errors.lastName" class="block mt-1 text-sm text-red-500">{{ errors.lastName }}</span>
          </div>

          <div>
            <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
              อีเมล <span class="text-red-500">*</span>
            </label>
            <input
              id="email"
              v-model="formData.email"
              type="email"
              placeholder="example@email.com"
              :class="[
                'w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition',
                errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
              ]"
            />
            <span v-if="errors.email" class="block mt-1 text-sm text-red-500">{{ errors.email }}</span>
          </div>

          <div>
            <label for="age" class="block text-sm font-medium text-gray-700 mb-1">
              อายุ <span class="text-gray-400">(ไม่ระบุได้)</span>
            </label>
            <input
              id="age"
              v-model.number="formData.age"
              type="number"
              placeholder="กรอกอายุ"
              min="0"
              :class="[
                'w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition',
                errors.age ? 'border-red-500 bg-red-50' : 'border-gray-300'
              ]"
            />
            <span v-if="errors.age" class="block mt-1 text-sm text-red-500">{{ errors.age }}</span>
          </div>

          <div class="flex justify-end gap-3 pt-5 border-t border-gray-200">
            <button
              type="button"
              @click="handleCancel"
              :disabled="submitting"
              class="px-5 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              :disabled="submitting"
              class="px-5 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <span v-if="submitting" class="inline-block animate-spin mr-2">⌛</span>
              {{ submitting ? 'กำลังบันทึก...' : (isEdit ? 'บันทึก' : 'สร้าง') }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
