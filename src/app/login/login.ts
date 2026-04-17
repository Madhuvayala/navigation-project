import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../services/api-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { UserDetails } from '../module/user';
import { MatButtonModule } from '@angular/material/button';
import { MatFormField } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-login',
  imports: [MatButtonModule,MatFormField,MatInputModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(private router: Router,
    private apiService: ApiService
  ) { }
userId=signal<UserDetails[]>([]);
title=signal<string>('');
views=signal<number>(0);
  login() {
    this.router.navigate(['/dashboard']);
  }

  users: any[] = []
  ngOnInit() {
    this.getUsers();
    this.loadUser();
  }
loadUser(){
  this.apiService.getPosts().subscribe((data:any)=>{
    this.userId.set(data);
  })
}
  getUsers() {
    this.apiService.getUsers().subscribe((data: any) => {
      this.users = data;
    });
  }
  submitForm(){
    const id:UserDetails={
    //  id:this.userId(),
      title:this.title(),
      views:this.views()
    }
    this.apiService.userDetails(id).subscribe(()=>{
      console.log(' data posted successfully');
      this.loadUser();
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
