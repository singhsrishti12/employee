import { ChangeDetectorRef, Component } from '@angular/core';
import { ICreateEmployee, IEmployee } from '../employee.model';
import { EmployeeService } from '../employee.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-employee',
  imports: [CommonModule,FormsModule],
  templateUrl: './view-employee.html',
  styleUrl: './view-employee.css',
})
export class ViewEmployee {
   employees : IEmployee[] = [];

  form: ICreateEmployee = {
    firstName: '',
    lastName: '',
    email:'',
    policyId: 1
  };


  showForm = false;

  loading = false;
  successMsg = '';
  errorMsg = '';

  constructor(private service : EmployeeService ,private cdr:ChangeDetectorRef ){}

  ngOnInit(): void {
    this.loadAll();
  }

  loadAll() {
    this.loading = true;
    this.service .getAll().subscribe({
      next: (data) => {
        
        this.employees = data;
        console.log(this.employees);
        
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        if (err.error?.errors) {
          
          const firstError = Object.values(err.error.errors)[0] as string[];
          this.errorMsg = firstError[0];
        } else {
          this.errorMsg = err.error || 'Error loading employees';
          this.loading = false;
          this.cdr.detectChanges();
        }
      },
    });
  }

  openCreate() {
    this.form = { firstName: '',
    lastName: '',
    email:'',
    policyId: 1 };
    this.showForm = true;
    this.errorMsg = '';
     this.cdr.detectChanges();
  }

  saveStudent() {
      this.service.create(this.form).subscribe({
        next: () => {
          this.successMsg = 'Employee created successfully';
          this.afterSave();
        },
        error: (err) => {
          if (err.error?.errors) {
            const firstError = Object.values(err.error.errors)[0] as string[];
            this.errorMsg = firstError[0];
          } else {
            this.errorMsg = err.error || 'Create failed';
          }
        },
      });

    }

  afterSave() {
    this.showForm = false;
    this.loadAll();
  }

  cancel() {
    this.showForm = false;
     this.cdr.detectChanges();
  }
}
