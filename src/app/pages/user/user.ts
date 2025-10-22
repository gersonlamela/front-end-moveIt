import { Component } from '@angular/core';

@Component({
  selector: 'app-user',
  templateUrl: './user.html',
  styleUrls: ['./user.scss'],
})
export class User {
  userName: string = sessionStorage.getItem('username') || 'Utilizador';

  logout() {
    sessionStorage.clear();
    window.location.href = '/login';
  }
}
