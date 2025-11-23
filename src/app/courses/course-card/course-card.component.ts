import {
    AfterContentChecked,
    AfterContentInit,
    AfterViewChecked,
    AfterViewInit,
    Attribute,
    ChangeDetectionStrategy,
    Component,
    EventEmitter,
    Input,
    OnChanges,
    OnDestroy,
    OnInit,
    Output,
    SimpleChanges
} from '@angular/core';
import {Course} from '../../model/course';
import { CoursesService } from '../courses.service';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'course-card',
    templateUrl: './course-card.component.html',
    styleUrls: ['./course-card.component.css'],
    providers: [CoursesService],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [CommonModule],
    standalone: true
})
export class CourseCardComponent implements OnInit, OnDestroy, OnChanges, AfterContentChecked, AfterViewChecked, AfterContentInit, AfterViewInit {

    @Input()
    course: Course;

    @Input()
    cardIndex: number;



    @Output('courseChanged')
    courseEmitter = new EventEmitter<Course>();


    constructor(@Attribute('type') public type: string) {

    }
    ngAfterViewInit() {
        console.log('AfterViewInit');
    }
    ngAfterContentInit() {
        console.log('AfterContentInit');
    }
    ngAfterViewChecked(): void {
        console.log('AfterViewChecked');
    }
    ngAfterContentChecked() {
        console.log('AfterContentChecked');
    }
    ngOnChanges(changes: SimpleChanges): void {
       console.log('OnChanges - ', changes);
    }
    ngOnDestroy() {
        console.log(`Course Card Component for ${this.course.description} destroyed`);
    }

    ngOnInit() {
        console.log(`Course Card Component for ${this.course.description} initialized`);
    }


    onSaveClicked(description:string) {

        this.courseEmitter.emit({...this.course, description});

    }

    onTitleChanged(newTitle: string) {
        console.log('Title changed: ' + newTitle);
        this.course.description = newTitle;
    }




}
