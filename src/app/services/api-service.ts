import { HttpClient ,provideHttpClient} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserDetails } from '../module/user';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  apiURL = 'https://jsonplaceholder.typicode.com/users';
  userUrl='http://localhost:3000/posts'
  constructor(
    private http: HttpClient
  ) {}
getUsers(){
  return this.http.get(this.apiURL);
}
getPosts(){
  return this.http.get<UserDetails[]>(this.userUrl);
}
}
