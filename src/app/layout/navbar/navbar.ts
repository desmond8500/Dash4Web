import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  menuItems = [
    { label: 'Dashboard', icon: 'home', route: '/dashboard' },
    { label: 'Clients', icon: 'home', route: '/clients' },
    { label: 'Connexion', icon: 'home', route: '/login' },
    { label: 'Inscription', icon: 'home', route: '/register' },
    { label: 'Plan', icon: 'home', route: '/plan' },
  ];
}
