import { AfterContentInit, AfterViewInit, Component, ContentChild, ContentChildren, ElementRef, EventEmitter, Input, OnInit, Output, QueryList, TemplateRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { Course } from '../model/course';
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { CommonModule } from '@angular/common';
import { CourseImageComponent } from '../course-image/course-image.component';

@Component({
  selector: 'course-card',
  standalone: true,
  imports: [BrowserAnimationsModule,CommonModule],
  templateUrl: './course-card.component.html',
  styleUrl: './course-card.component.css',
  encapsulation: ViewEncapsulation.None
})
export class CourseCardComponent implements OnInit, AfterViewInit, AfterContentInit{


  //Input est un decorateur qui permet de passer une valeur d'un composant parent vers un composant enfant
  //ici on passe les courses de app.componentn vers le composant coursec-card
  //required est false par defaut, mais si on force a true on oblige a renseigner tous les attributs de l'objet sinon build erreur
  @Input({
    required: true
  })
  course:Course;

  @Input({required: true})
  index:number;

  @Input()
  noImageTpl: TemplateRef<any>;

  @Output()
  myCustomEvent = new EventEmitter<Course>();

  //ne peut pas voir dans le contenu projet
  //@ViewChild('courseImage')
  //image;

  //on ne voit que le contenu du composant, pas les autres balises
  //@ContentChild(CourseImageComponent, {read: ElementRef})
  //image: CourseImageComponent;

  //la liste des contenus de type CourseImageComponent donc toutes les balises <course-image> du template
  @ContentChildren(CourseImageComponent)
  images: QueryList<ElementRef>;

   ngAfterContentInit(){
     //console.log("image content"+this.image);
    console.log("images content", this.images);
    /*console.log("images length:", this.images.length);
    this.images.forEach((img, index) => {
      console.log(`Image ${index}:`, img);
    });*/
  }

  ngOnInit(): void {
   
  }

  ngAfterViewInit(){
     //console.log("image view "+this.image);
    console.log("images view", this.images);
    /*console.log("images length:", this.images.length);
    this.images.forEach((img, index) => {
      console.log(`View Image ${index}:`, img);
    });*/
  }

 

  constructor(){}

  onCourseViewed() {
    this.myCustomEvent.emit(this.course);
  }

  cardClasses(){
    //on va renvoyer un string pour un style conditionnel
    if(this.course.category == 'BEGINNER'){
      return ['beginner'];
    }
    /*return {
      'beginner': this.course.category == 'BEGINNER'
    };*/
  }
  cardStyles(){
    return {'background-image':'url('+this.course.iconUrl+')'};
  }

}
