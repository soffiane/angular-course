import {AfterViewInit, Component, ElementRef, QueryList, ViewChild, ViewChildren} from '@angular/core';
import {COURSES} from '../db-data';
import {Course} from './model/course';
import {CourseCardComponent} from './course-card/course-card.component';
import { HighlightedDirective } from './directives/highlighted.directive';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    standalone: false
})
export class AppComponent implements AfterViewInit {

    courses = COURSES;

    //On peut acceder a HL via le view child decorator
    @ViewChild(HighlightedDirective, {read:HighlightedDirective})
    highLighted:HighlightedDirective;


    @ViewChildren(CourseCardComponent, {read: ElementRef})
    cards : QueryList<ElementRef>;


    constructor() {

    }

    onToggle(isHighlighted:boolean){
        console.log('is highlighted ?', isHighlighted);
    }

    ngAfterViewInit() {
        console.log('highLighted', this.highLighted);
        console.log('highLighted.isHighlighted =', this.highLighted?.isHighlighted);
    }

    onCourseSelected(course:Course) {

    }

}
