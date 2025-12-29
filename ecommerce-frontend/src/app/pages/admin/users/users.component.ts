import { Component, OnInit, signal } from '@angular/core';
import { AdminService } from '../../../core/services/admin.service';
import { User } from '../../../models';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent implements OnInit {
  users = signal<User[]>([]);

  constructor(private adminService: AdminService) { }

  ngOnInit(): void { this.load(); }
  load(): void { this.adminService.getAllUsers().subscribe(u => this.users.set(u)); }
  changeRole(id: number, role: string): void { this.adminService.updateUserRole(id, role).subscribe(() => this.load()); }
  deleteUser(id: number): void { if (confirm('Delete user?')) this.adminService.deleteUser(id).subscribe(() => this.load()); }
}
