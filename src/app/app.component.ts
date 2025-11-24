import {Component, computed, effect, EffectRef, signal} from '@angular/core';
import { CounterService } from './counter.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    imports: [

    ]
})
export class AppComponent  {
    derivedCounter = computed(() => {
        const counter = this.counterService.counter();
        return counter * 10;
    });

    constructor(public counterService: CounterService ) {      
    }

    increment(){
        this.counterService.increment();
    }
    
}
