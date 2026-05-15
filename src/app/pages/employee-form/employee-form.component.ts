import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.scss']
})
export class EmployeeFormComponent {
EmployeeForm!:FormGroup;
showForm :boolean = false;
EmployeeList: any[] = [];



  constructor(private fb: FormBuilder) {}

ngOnInit(){
  this.initializeForm();
}


initializeForm(){
  this.EmployeeForm = this.fb.group({
firstname:[''],
lastname:[''],
gender:[''],
email:[''],
phonenumber:[''],
role:[]
  })
}
add(){
  this.showForm = true;
}


save(){
  const payload = this.EmployeeForm.value;
  this.EmployeeList = [...this.EmployeeList,payload]
  this.showForm = false;
  this.EmployeeForm.reset();
}
}
