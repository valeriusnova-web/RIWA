const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        component: () => import('@/pages/IndexPage.vue')
      },
      {
        path: 'user',
        component: () => import('@/pages/UserPage.vue')
      },
      {
        path: 'popis_knjiga',
        component: () => import('@/pages/PopisknjigaPage.vue')
      },
      {
        path: 'pretrazivanje',
        component: () => import('@/pages/TraziKnjigupage.vue')
      },
      {
        path: 'o_nama',
        component: () => import('@/pages/ONamaPage.vue')
      },
      {
        path: 'lokacija',
        component: () => import('@/pages/LokacijaPage.vue')
      },
      {
        path: 'login',
        component: () => import('@/pages/LoginPage.vue')
      },
      {
        path: 'registracija',
        component: () => import('@/pages/RegistracijaPage.vue')
      },
      {
        path: 'second',
        component: () => import('@/pages/SecondPage.vue')
      }
    ]
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue')
  }
]

export default routes