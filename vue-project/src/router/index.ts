import { createRouter, createWebHistory } from 'vue-router';
import UserList from '@/views/UserList.vue';
import UserForm from '@/views/UserForm.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/users',
    },
    {
      path: '/users',
      name: 'UserList',
      component: UserList,
    },
    {
      path: '/users/new',
      name: 'CreateUser',
      component: UserForm,
    },
    {
      path: '/users/:id/edit',
      name: 'EditUser',
      component: UserForm,
    },
  ],
});

export default router;
