import { HttpClient ,provideHttpClient} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserDetails } from '../module/user';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  apiURL = 'https://jsonplaceholder.typicode.com/users';
  userUrl='http://localhost:3000/posts';
  userPostUrl='http://localhost:3000/posts';
  constructor(
    private http: HttpClient
  ) {}
getUsers(){
  return this.http.get(this.apiURL);
}
//get user details from json server
getPosts():Observable<UserDetails[]>{
  return this.http.get<UserDetails[]>(this.userUrl);
}
//add new user details to json server
userDetails(user:UserDetails):Observable<UserDetails>{
  return this.http.post<UserDetails>(this.userPostUrl, user);
}
//put request to update user details in json server

}
