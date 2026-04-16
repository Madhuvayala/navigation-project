import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../services/api-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { UserDetails } from '../module/user';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(private router: Router,
    private apiService: ApiService
  ) { }

  login() {
    this.router.navigate(['/dashboard']);
  }

  users: any[] = []
  ngOnInit() {
    this.getUsers();
  }

  getUsers() {
    this.apiService.getUsers().subscribe((data: any) => {
      this.users = data;
    });
  }
  // postData:any[] = []
  // getPosts() {
  //   this.apiService.getPosts().subscribe((data: any) => {
  //     this.postData = data;
  //   });
  // }

   apiServices=inject(ApiService);
   postData = toSignal<UserDetails[]>(this.apiServices.getPosts());
  
}
