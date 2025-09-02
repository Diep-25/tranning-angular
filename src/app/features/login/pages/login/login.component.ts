import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  constructor(private router: Router) {}
  email = ''
  password = ''

  onSubmit(): void {

    if (this.email === 'admin@gmail.com' && this.password === 'admin') {
      localStorage.setItem('login', 'đã đăng nhập')
      console.log("Đăng nhập thành công");
      this.router.navigate(['/'])
    } else {
      alert('Sai email hoặc mật khẩu!');
    }

  }
}
