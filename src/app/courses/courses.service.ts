import { HttpClient, HttpHandler, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Course } from '../model/course';

let counter = 0;

@Injectable({
  providedIn: 'root'
})
export class CoursesService {

  id:number;

  constructor(private httpMethod : HttpClient) {
    counter++;
    this.id = counter;
   }

  getCourses(): Observable<Course[]>{
    const params = new HttpParams().set("page","1").set("pageSize","10");
    return this.httpMethod.get<Course[]>('/api/courses',{params});
  }

  saveCourse(course: Course){

    const httpHeader = new HttpHeaders().set("X-Auth","userId")
    return this.httpMethod.put(`/api/courses/${course.id}`, course, {headers : httpHeader});
  }

}
