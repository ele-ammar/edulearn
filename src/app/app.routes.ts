import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { 
    path: 'login', 
    loadComponent: () => import('./auth/login/login').then(m => m.Login)
  },
  { 
    path: 'signup', 
    loadComponent: () => import('./auth/signup/signup').then(m => m.Signup)
  },
{
    path: 'student', 
    loadComponent: () => import('./dashboard/student/student').then(m => m.Student)
},

{ path: 'teacher',
     loadComponent: () => import('./dashboard/teacher/teacher').then(m => m.Teacher) }
];