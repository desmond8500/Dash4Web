import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  menuItems = [
    { label: 'Dashboard', icon: 'home', route: '/dashboard' },
    { label: 'Clients', icon: 'home', route: '/dashboard' },
    { label: 'Connexion', icon: 'home', route: '/dashboard' },
  ]
}
