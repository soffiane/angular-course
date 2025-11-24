import {
    AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit,
    Attribute,
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component, computed, DoCheck,
    EventEmitter,
    input,
    Input, OnChanges,
    OnDestroy,
    OnInit,
    Output,
    SimpleChanges
} from '@angular/core';
import {Course} from '../../model/course';
import {CoursesService} from '../courses.service';
import {CommonModule, NgIf} from '@angular/common';



@Component({
    selector: 'course-card',
    templateUrl: './course-card.component.html',
    styleUrls: ['./course-card.component.css'],
    imports: [
        NgIf
    ]
})
export class CourseCardComponent implements  OnInit, OnChanges {

    course = input<Course>(null, {
        alias:"myCourse",
        transform: (course: Course) => computed(() => course)
    });

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['course']) {
            console.log(`Course Card (${this.type}) - OnChanges Triggered for course id=${this.course().id}`);
        }
    }

    @Input()
    cardIndex: number;

    @Output('courseChanged')
    courseEmitter = new EventEmitter<Course>();

    constructor(private coursesService: CoursesService,
                @Attribute('type') private type: string) {
    }

    ngOnInit() {
        computed(() => {
            console.log(`Course Card (${this.type}) - Change Detection Triggered for course id=${this.course().id}`);
        });
    }

    onTitleChanged(newTitle: string) {

        this.course().description = newTitle;

    }

    onSaveClicked(description: string) {
        this.courseEmitter.emit({...this.course(), description});
    }

}
