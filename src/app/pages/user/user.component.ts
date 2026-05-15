import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../user.service';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss']
})
export class UserComponent implements OnInit {
  userList: any[] = [];
  userForm!: FormGroup;
  showForm = false;
  isEditMode = false;
  editUserId: number | null = null;

  constructor(private fb: FormBuilder, private userService: UserService) {}

  ngOnInit(): void {
    this.initializeForm();
    this.loadUsers();
  }

  initializeForm(): void {
    this.userForm = this.fb.group({
      username: ['', Validators.required],
      usermobile: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]], // Mobile validation
      useremail: ['', [Validators.required, Validators.email]],
      useraddress: ['', Validators.required],
      usercity: ['', Validators.required],
      userstate: ['', Validators.required],
      usercountry: ['', Validators.required],
      userpincode: ['', [Validators.required, Validators.pattern(/^[0-9]{6}$/)]], // Pincode validation
      userrole: ['', Validators.required],
      userasaamount: ['', [Validators.required, Validators.min(1)]],
      userpassword: ['', [Validators.required, Validators.minLength(6)]], // Password validation
      userforgotpwquest: ['', Validators.required],
      userforgotpwans: ['', Validators.required]
    });
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (response) => (this.userList = response),
      error: (error) => console.error('Error fetching users:', error)
    });
  }

  addUser(): void {
    this.showForm = true;
    this.isEditMode = false;
    this.userForm.reset();
  }

  editUser(user: any): void {
    this.showForm = true;
    this.isEditMode = true;
    this.editUserId = user.id;
    this.userForm.patchValue(user);
  }

  deleteUser(userId: number): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(userId).subscribe({
        next: () => {
          console.log('User deleted successfully!');
          this.loadUsers();
        },
        error: (error) => console.error('Error deleting user:', error)
      });
    }
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      alert('Please fill all required fields correctly.');
      return;
    }

    const userData = { ...this.userForm.value, id: this.editUserId };

    this.userService.saveUser(userData).subscribe({
      next: () => {
        console.log('User saved successfully!');
        this.loadUsers();
        this.showForm = false;
        this.isEditMode = false;
        this.userForm.reset();
      },
      error: (error) => console.error('Error saving user:', error)
    });
  }
}
