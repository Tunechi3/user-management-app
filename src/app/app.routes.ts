import { RouterModule, Routes } from '@angular/router';
import { UserListComponent } from './user-list/user-list.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { UserPostsComponent } from './user-posts/user-posts.component';
import { LoginComponent } from './login/login.component';


export const routes: Routes = [
    { path: '', redirectTo: '/users', pathMatch: 'full' },
  { path: 'users', component: UserListComponent },
  { path: 'user/:id', component: UserProfileComponent },
  { path: 'user/:id/posts', component: UserPostsComponent },
  {
    path: "login",
    component: LoginComponent,
    title: "Login Component"
},
  { path: '**', redirectTo: '/users' },
  
];
