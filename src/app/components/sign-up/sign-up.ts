import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  imports: [RouterLink, FormsModule],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css'
})
export class SignUp {

  http = inject(HttpClient);
  router = inject(Router);
  

  userRegisterObj: any = {
    emailId: '',
    password: ''
  };

  apiUrl: string = "https://my-json-api-i00y.onrender.com/users";


  onSignUp() {
    this.http.get<any[]>(this.apiUrl).subscribe({next: (user) => {
      const isUserFound = user.find((m: any) => m.emailId === this.userRegisterObj.emailId);
      if (isUserFound) {
        alert("Email Id already registered, please log in.");
      }
      else {
        this.http.post(this.apiUrl, this.userRegisterObj).subscribe({next: () => {
          alert("Registration Successful");
          this.router.navigate(['/log-in']);
        }, error: (err) => {
          console.log("Error saving user", err);
          alert("Something went wrong in saving user");
        }})
      }
    }, error: (err) => {
      console.error("Error fetching users", err);
      alert("Something went wrong. Please try again later.");
    }})
  }
}
