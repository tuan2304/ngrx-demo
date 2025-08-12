import {ChangeDetectionStrategy, Component, OnDestroy, OnInit} from '@angular/core';
import * as CounterActions from '../../ngrx/actions/counter.action'
import {Observable, Subscription} from 'rxjs';
import {Store} from '@ngrx/store';

@Component({
  selector: 'app-count',
  imports: [],
  templateUrl: './count.component.html',
  styleUrl: './count.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CountComponent implements OnInit, OnDestroy {
  count$!: Observable<number>;
  countInCount = 0
  subscriptions: Subscription[] = [];

  constructor(private store: Store<{ count: number }>) {
    //cach 1
    this.count$ = this.store.select('count');
    //cach 2
    //this.count$ = this.store.select(state => state.count);
  }

  ngOnInit() {
    this.subscriptions.push(
      this.count$.subscribe(count => {
        this.countInCount = count;
        console.log(count);
      })
    )
  }


  ngOnDestroy() {
    this.subscriptions.forEach(subscription => subscription.unsubscribe());
  }

  increment() {
    this.store.dispatch(CounterActions.increment())
  }


  decrement() {
    this.store.dispatch(CounterActions.decrement())
  }

  reset() {
    this.store.dispatch(CounterActions.reset())
  }
}
