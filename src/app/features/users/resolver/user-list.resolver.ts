import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { UserService } from '../service/user.service';
import { User } from '../../../shared/models/user';

export const userListResolver: ResolveFn<User[]> = (route, state) => {
  return inject(UserService).getAll();
};
