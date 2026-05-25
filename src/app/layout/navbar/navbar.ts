import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  menuItems = [
    { label: 'Dashboard', icon: 'home', route: '/dashboard' },
    { label: 'Clients', icon: 'home', route: '/clients' },
    { label: 'Connexion', icon: 'home', route: '/login' },
  ];
}
