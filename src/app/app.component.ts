import {ChangeDetectionStrategy, ChangeDetectorRef, Component, DoCheck, ElementRef, Inject, InjectionToken, Injector, OnInit, QueryList, ViewChild, ViewChildren} from '@angular/core';
import {COURSES} from '../db-data';
import {Course} from './model/course';

import { AppConfig, CONFIG_TOKEN } from './config';
import { CoursesService } from './courses/courses.service';
import { CourseTitleComponent } from './course-title/course-title.component';
import { createCustomElement } from '@angular/elements';
import { CourseCardComponent } from './courses/course-card/course-card.component';
import { CourseImageComponent } from './courses/course-image/course-image.component';
import { CommonModule, NgFor } from '@angular/common';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [CommonModule, CourseCardComponent, CourseImageComponent]
})
export class AppComponent implements OnInit, DoCheck {


  //courses$ : Observable<Course[]>;
  courses: Course[] = COURSES; 

  coursesTotal = this.courses.length;

  loaded = false;

  constructor(private courseService : CoursesService, @Inject(CONFIG_TOKEN)private config : AppConfig,
                        private cd: ChangeDetectorRef, private injector : Injector){ 
  }
  ngDoCheck(): void {
    if(this.loaded){
      //console.log('Number of courses: '+ this.courses.length);
      this.cd.markForCheck();
      this.loaded = undefined;
    }
    
  }

  ngOnInit() {
    /*this.courseService.getCourses().subscribe({
      next: (courses) => {this.courses = courses, this.loaded = true;},
      error: (err) => console.log(err)
    }) ;*/
     //bridge entre angular et le navigateur
     const htmlElement = createCustomElement(CourseTitleComponent, {injector: this.injector});
     //on definit un tag HTML
     customElements.define('course-title', htmlElement);
  }

  onEditCourse() {
    const course = this.courses[0];
    const newCourse = { ...course, description: 'Learn Angular - Updated' };
    this.courses = [newCourse, ...this.courses.slice(1)];
  }

  save(course: Course){
    this.courseService.saveCourse(course).subscribe({
      next: (course) => console.log('Course saved'),
      error: (err) => console.log(err)
    });
  }
}


