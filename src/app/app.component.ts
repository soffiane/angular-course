import { AfterViewInit, Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import {COURSES} from '../db-data';
import { Course } from './model/course';
import { CourseCardComponent } from './course-card/course-card.component';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    standalone: false
})
export class AppComponent implements AfterViewInit{

    courses = COURSES;

    //ViewChild permet d'acceder a un element dans le template
    //on ne prend que le premier qui matche dans le template
    //On peut aussi utiliser une template reference @ViewChild('cardRef') -> #cardRef
    @ViewChild(CourseCardComponent, {read: ElementRef})
    card: ElementRef;

    //renvoie une QueryList avec la liste des course card dans le template
    @ViewChildren(CourseCardComponent)
    cards: QueryList<CourseCardComponent>;

    @ViewChild('container')
    containerDiv: ElementRef

    title:string = COURSES[0].description;

    price:number = 9.99;

    rate:number = 0.67;

    course:Course = COURSES[0];

    startDate:Date = new Date(2000,0,1);

    constructor(){

    }
    ngAfterViewInit(): void {
        console.log("container",this.containerDiv);
    }

    onCourseSelected(course: Course) {
        console.log("App component - click event bubbled...", course);
        console.log(this.card);
        console.log(this.cards);
        console.log(this.containerDiv);
    }

    trackCourse(index:number, course: Course){
        return course.id;
    }
}
