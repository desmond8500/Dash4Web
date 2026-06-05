import { Component } from '@angular/core';
import { Calculator } from '../../tools/calculator/calculator';

@Component({
  selector: 'app-dashboard-page',
  imports: [Calculator],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.scss',
})
export class DashboardPage {

}
