import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  title = 'AdminPanel'

  itemMenus = [
    {
      id: 1,
      title: "Dashboard",
      icon: '📊',
      path: ''
    },
    {
      id: 2,
      title: "Người dùng",
      icon: '👥',
      path: '/user'
    },
    {
      id: 3,
      title: "Sản phẩm",
      icon: '📦',
      path: '/product'
    }
  ]

}
