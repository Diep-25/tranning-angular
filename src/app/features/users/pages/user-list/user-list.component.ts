import { Component } from '@angular/core';
import { User } from '../../../../shared/models/user';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent {
  userList!: User[]

  constructor(private router: ActivatedRoute) {

    this.router.data.subscribe((data) => {
      this.userList = data['userList']
    })
  }

}
