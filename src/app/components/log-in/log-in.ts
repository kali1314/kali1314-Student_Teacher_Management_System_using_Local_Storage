import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-log-in',
  imports: [RouterLink, FormsModule],
  templateUrl: './log-in.html',
  styleUrl: './log-in.css'
})
export class LogIn {

  http = inject(HttpClient);
  router = inject(Router);

  userLogIn: any = {
    emailId: '',
    password: ''
  }

  apiUrl: string = "https://my-json-api-i00y.onrender.com/users";


  onLogIn() {
    this.http.get<any[]>(this.apiUrl).subscribe({next: (users) => {
      if (!users || users.length === 0) {
        alert("No user found!! Please Sign Up");
        this.router.navigate(['/sign-up']);
        return;
      }
      const isUserFoundEmail = users.find((m: any) => m.emailId === this.userLogIn.emailId);
      if (!isUserFoundEmail) {
        alert("No user found registered with this email");
        this.router.navigate(['/sign-up']);
        return;
      } 
      const isUserFoundPassword= users.find((m: any) => m.password === this.userLogIn.password);
      if (!isUserFoundPassword) {
        alert("Password is incorrect");
        return;
      }
      else {
        alert("Log In successful!!!!");
        this.router.navigate(['/dashboard']);
      }
    }, error: (err) => {
      console.error("Error fetching users", err);
      alert("Something went wrong. Please try again later.");
    }});
  }
}
