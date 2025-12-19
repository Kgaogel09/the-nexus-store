import { Component } from '@angular/core';

@Component({
  selector: 'app-admin',
  template: `
    <div class="p-6">
      <h1 class="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <div class="bg-white rounded-lg shadow p-6">
        <p class="text-gray-600">Welcome to the admin panel. Manage your store here.</p>
      </div>
    </div>
  `,
  standalone: true
})
export class Admin {}