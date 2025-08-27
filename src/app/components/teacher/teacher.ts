import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-teacher',
  imports: [RouterLink, FormsModule],
  templateUrl: './teacher.html',
  styleUrl: './teacher.css'
})
export class Teacher {

  showAddStudent = false;
  showStudentTable = false;
  showViewStudent = false;
  isEditMode = false;
  editIndex = -1;

  students: any = {
    name: '',
    email: '',
    department: ''
  }

  selectedStudent: any = {
    name: '',
    email: '',
    department: ''
  }

  resetForm() {
    this.students = {
      name: '',
      email: '',
      department: ''
    };
  }

  studentList: any[] = [];

  router = inject(Router);
  http = inject(HttpClient);

  apiUrl: string = "https://my-json-api-i00y.onrender.com/teachers";

  onLogOut() {
    this.router.navigate(['/']);
  }

  toggleAddStudent() {
    this.showAddStudent = !this.showAddStudent;
    if (this.showAddStudent) {
      this.showStudentTable = false;
      this.showViewStudent = false;
      this.isEditMode = false;
      this.editIndex = -1;
      this.resetForm();
    }
  }

  toggleViewStudents() {
    debugger;
    this.showStudentTable = !this.showStudentTable;

    if (this.showStudentTable) {
      this.showAddStudent = false;
      this.showViewStudent = false;
      this.fetchStudents();
    }
  }

  fetchStudents() {
    this.http.get<any[]>(this.apiUrl).subscribe({next: (data) => {
      this.studentList = data;
    }, error: (err) => {
      console.log("Unable to fetch the data");
      alert("Something error. check it");
    }})
  }

  onSubmit() {
    if (!this.students.name || !this.students.email || !this.students.department) {
      alert("Please fill all fields before submitting");
      return;
    }
    if (this.isEditMode && this.editIndex >= 0) {
      const studentId = this.studentList[this.editIndex].id;
      this.http.put(`${this.apiUrl}/${studentId}`, this.students).subscribe({next: () => {
        alert("Student Updated Successfully");
        this.fetchStudents();
        this.isEditMode = false;
        this.editIndex = -1;
        this.showAddStudent = false;
        this.resetForm();
      }, error: (err) => {
        console.log("Unable to update the student");
        alert("Something is wrong");
      }})
    } 
    else {
      this.http.post(this.apiUrl, this.students).subscribe({next: (data) => {
        alert("Added new student successfully");
        this.fetchStudents();
        this.showAddStudent = false;
        this.resetForm();
      }, error: (err) => {
        console.log("Unable to add new student");
        alert("Something is wrong");
      }})
    }   
  }
  
  onEdit(student: any, index: number) {
    this.isEditMode = true;
    this.editIndex = index;

    this.students = { ...student};

    this.showAddStudent = true;
    this.showStudentTable = false;
    this.showViewStudent = false;
  }

  onDelete(index: number) {
    const studentId = this.studentList[index].id;
    if (confirm("Are you sure you want to delete this student?")) {
      this.http.delete(`${this.apiUrl}/${studentId}`).subscribe({next: () => {
        alert("Student delete successfully");
        this.fetchStudents();
      }, error: (err) => {
        console.log("Unable to delete the data");
        alert("Something is wrong");
      }})
    }
  }

  onView(student: any) {
    this.selectedStudent = { ...student};
    this.showViewStudent = true;
    this.showStudentTable = false;
    this.showAddStudent = false;    
  }

  closeViewStudent() {
    this.showViewStudent = !this.showViewStudent;
    this.showAddStudent = false;
    this.showStudentTable = false;
  }  
}