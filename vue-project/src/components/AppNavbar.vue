<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<template>
  <nav class="bg-emerald-500 shadow-md">
    <div class="w-full px-6 h-15 flex items-center justify-between">
      <div class="text-white text-lg font-semibold">จัดการผู้ใช้</div>
      <div class="flex gap-3">
        <RouterLink to="/users" class="px-4 py-2 rounded text-white hover:bg-white/15 transition">หน้าแรก</RouterLink>
        <RouterLink to="/users/new" class="px-4 py-2 rounded text-white bg-white/20 hover:bg-white/30 transition">เพิ่มผู้ใช้</RouterLink>
      </div>
    </div>
  </nav>
</template>
