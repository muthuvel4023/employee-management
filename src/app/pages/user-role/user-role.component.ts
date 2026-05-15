import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserRoleService } from '../user-role.service';

@Component({
  selector: 'app-user-role',
  templateUrl: './user-role.component.html',
  styleUrls: ['./user-role.component.scss']
})
export class UserRoleComponent implements OnInit {
  UserRoleList: any[] = []; // Holds fetched user roles
  UserRoleForm!: FormGroup;
  showForm: boolean = false;
  isEditMode: boolean = false;
  selectedUserRoleId: number | null = null;
  showViewMode: boolean = false;

  constructor(private fb: FormBuilder, private userRoleService: UserRoleService) {}

  ngOnInit(): void {
    this.loadUserRoles(); 
    this.initializeForm();
  }

  initializeForm(): void {
    this.UserRoleForm = this.fb.group({
      userroleid: [''],
      userrolename: ['', Validators.required],
      userroleisactive: [false, Validators.required],
      accountid: ['', Validators.required],
      instanceid: ['', Validators.required]
    });
  }

  loadUserRoles() {
    this.userRoleService.getUserRoles().subscribe({
      next: (data) => {
        this.UserRoleList = data;
      },
      error: (error) => {
        console.error('Error fetching user roles', error);
      }
    });
  }

  viewUserRole(userRole: any) {
    console.log("Viewing user role:", userRole);
    this.UserRoleForm.patchValue(userRole);
    this.showForm = true;
    this.UserRoleForm.disable();
  }

  addUserRole(): void {
    this.showForm = true;
    this.isEditMode = false;
    this.selectedUserRoleId = null;
    this.UserRoleForm.reset();
    this.showViewMode = false;
  }

  editUserRole(userRole: any): void {
    this.showForm = true;
    this.isEditMode = true;
    this.selectedUserRoleId = userRole.userroleid;
    this.UserRoleForm.patchValue(userRole);
    this.showViewMode = false;
  }

  deleteUserRole(userRole: any): void {
    if (confirm('Are you sure you want to delete this user role?')) {
      this.userRoleService.deleteUserRole(userRole.userroleid).subscribe({
        next: () => {
          this.loadUserRoles();
        },
        error: (error) => {
          console.error('Error deleting user role', error);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.UserRoleForm.invalid) {
      console.error('Form is invalid:', this.UserRoleForm.errors);
      return;
    }

    const userRoleData = this.UserRoleForm.value;
    console.log('Submitting:', userRoleData);

    if (this.isEditMode && this.selectedUserRoleId !== null) {
      const updatedData = { ...userRoleData, userroleid: this.selectedUserRoleId };
      console.log('Updating user role:', updatedData);

      this.userRoleService.updateUserRole(updatedData).subscribe({
        next: (response: any) => {
          console.log('Update Success:', response);
          this.loadUserRoles();
          this.showForm = false;
          this.UserRoleForm.reset();
        },
        error: (error: any) => {
          console.error('Error updating user role:', error);
        }
      });

    } else {
      console.log('Saving new user role:', userRoleData);

      this.userRoleService.saveUserRole(userRoleData).subscribe({
        next: (response) => {
          console.log('Save Success:', response);
          this.loadUserRoles();
          this.showForm = false;
          this.UserRoleForm.reset();
        },
        error: (error) => {
          console.error('Error saving user role:', error);
        }
      });
    }
  }

  returnPage(): void {
    this.showForm = false;
  }
}
