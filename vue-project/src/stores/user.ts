import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { userApi, type User, type CreateUserDto, type UpdateUserDto } from '@/api/user';

export const useUserStore = defineStore('user', () => {
  const users = ref<User[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const fetchUsers = async () => {
    loading.value = true;
    error.value = null;
    try {
      users.value = await userApi.getAll();
    } catch (err) {
      error.value = 'Failed to fetch users';
      console.error('Error fetching users:', err);
    } finally {
      loading.value = false;
    }
  };

  const getUserById = (id: string) => {
    return computed(() => users.value.find((u) => u.id === id));
  };

  const createUser = async (userData: CreateUserDto) => {
    loading.value = true;
    error.value = null;
    try {
      const newUser = await userApi.create(userData);
      users.value.push(newUser);
      return newUser;
    } catch (err) {
      error.value = 'Failed to create user';
      console.error('Error creating user:', err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateUser = async (id: string, userData: UpdateUserDto) => {
    loading.value = true;
    error.value = null;
    try {
      const updatedUser = await userApi.update(id, userData);
      const index = users.value.findIndex((u) => u.id === id);
      if (index !== -1) {
        users.value[index] = updatedUser;
      }
      return updatedUser;
    } catch (err) {
      error.value = 'Failed to update user';
      console.error('Error updating user:', err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const deleteUser = async (id: string) => {
    loading.value = true;
    error.value = null;
    try {
      await userApi.delete(id);
      users.value = users.value.filter((u) => u.id !== id);
    } catch (err) {
      error.value = 'Failed to delete user';
      console.error('Error deleting user:', err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    users,
    loading,
    error,
    fetchUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
  };
});
