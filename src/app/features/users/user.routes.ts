import { Routes } from "@angular/router";
import { UserListComponent } from "./pages/user-list/user-list.component";
import { userListResolver } from "./resolver/user-list.resolver";

export const USER_ROUTES: Routes = [
  { 
    path: '', 
    component: UserListComponent,
    resolve: { userList: userListResolver } 
  },
];