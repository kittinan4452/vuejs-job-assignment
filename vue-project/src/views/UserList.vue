<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '@/stores/user';
import AppNavbar from '@/components/AppNavbar.vue';
import Swal from 'sweetalert2';

const router = useRouter();
const userStore = useUserStore();
const searchQuery = ref('');

onMounted(() => {
  userStore.fetchUsers();
});

const filteredUsers = () => {
  if (!searchQuery.value) return userStore.users;
  const query = searchQuery.value.toLowerCase();
  return userStore.users.filter(
    (user) =>
      user.email.toLowerCase().includes(query) ||
      user.firstName.toLowerCase().includes(query) ||
      user.lastName.toLowerCase().includes(query)
  );
};

const handleDelete = async (id: string, firstName: string, lastName: string) => {
  const result = await Swal.fire({
    title: 'ยืนยันการลบ?',
    text: `คุณต้องการลบผู้ใช้ "${firstName} ${lastName}" ใช่หรือไม่? การกระทำนี้ไม่สามารถย้อนกลับได้`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ef4444',
    cancelButtonColor: '#6b7280',
    confirmButtonText: 'ใช่, ลบเลย!',
    cancelButtonText: 'ยกเลิก',
  });

  if (result.isConfirmed) {
    try {
      await userStore.deleteUser(id);
      Swal.fire({
        title: 'ลบสำเร็จ!',
        text: 'ลบผู้ใช้เรียบร้อยแล้ว',
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error) {
      Swal.fire({
        title: 'เกิดข้อผิดพลาด!',
        text: 'ไม่สามารถลบผู้ใช้ได้',
        icon: 'error',
        confirmButtonColor: '#ef4444',
      });
    }
  }
};

const goToAdd = () => {
  router.push('/users/new');
};

const goToEdit = (id: string) => {
  router.push(`/users/${id}/edit`);
};
</script>

<template>
  <div>
    <AppNavbar />

    <div class="w-full p-6">
      <div class="flex justify-between items-center mb-5">
        <h1 class="text-2xl font-bold text-gray-800">หน้าแรก</h1>
        <button @click="goToAdd" class="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition">
          เพิ่มผู้ใช้
        </button>
      </div>

      <div class="mb-5">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="ค้นหาผู้ใช้..."
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
        />
      </div>

      <div v-if="userStore.loading" class="text-center py-10 text-gray-600">
        กำลังโหลด...
      </div>

      <div v-else-if="userStore.error" class="text-center py-10">
        <p class="text-red-500 mb-3">{{ userStore.error }}</p>
        <button @click="userStore.fetchUsers" class="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600">
          ลองใหม่
        </button>
      </div>

      <div v-else-if="filteredUsers().length === 0" class="text-center py-10 text-gray-600">
        {{ searchQuery ? 'ไม่พบผู้ใช้ที่ค้นหา' : 'ไม่พบข้อมูลผู้ใช้' }}
      </div>

      <div v-else class="bg-white rounded-lg shadow overflow-hidden">
        <table class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">ชื่อ</th>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">อีเมล</th>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">อายุ</th>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">สร้างเมื่อ</th>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">จัดการ</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="user in filteredUsers()" :key="user.id" class="hover:bg-gray-50 transition">
              <td class="px-6 py-4 whitespace-nowrap text-gray-900">{{ user.firstName }} {{ user.lastName }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-gray-600">{{ user.email }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-gray-600">{{ user.age ?? '-' }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-gray-600">{{ new Date(user.createdAt).toLocaleDateString('th-TH') }}</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <button @click="goToEdit(user.id)" class="mr-2 px-3 py-1 text-xs bg-gray-500 text-white rounded hover:bg-gray-600 transition">
                  แก้ไข
                </button>
                <button @click="handleDelete(user.id, user.firstName, user.lastName)" class="px-3 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600 transition">
                  ลบ
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
