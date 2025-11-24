import { Inject, Injectable, signal } from "@angular/core";


@Injectable({providedIn: "root"})
export class CounterService {
    private counterSignal = signal(0);

    readonly counter = this.counterSignal.asReadonly();

    increment() {
        if(this.counter() >= 10) {
            throw new Error("Counter cannot be incremented beyond 10");
        }
        this.counterSignal.update(value => value + 1);
    }


}