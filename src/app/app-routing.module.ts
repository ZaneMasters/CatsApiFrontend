import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { BreedListComponent } from './features/breeds/breed-list/breed-list.component';
import { BreedTableComponent } from './features/breeds/breed-table/breed-table.component';

import { ProfileComponent } from './features/profile/profile.component';
import { RegisterComponent } from './features/auth/register/register.component';

const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'profile', component: ProfileComponent },
    { path: 'breeds', component: BreedListComponent },
    { path: 'breeds-table', component: BreedTableComponent },
    { path: '', redirectTo: '/breeds', pathMatch: 'full' },
    { path: '**', redirectTo: '/breeds' }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule { }
