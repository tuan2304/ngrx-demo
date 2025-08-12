import {ChangeDetectionStrategy, Component} from '@angular/core';
import {Observable} from 'rxjs';
import * as CounterActions from '../../ngrx/actions/counter.action'
import {Store} from '@ngrx/store';
import {AsyncPipe} from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [
    AsyncPipe
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush

})
export class HeaderComponent {
  count$!: Observable<number>;
  countInCount = 0

  constructor(public store: Store<{ count: number }>) {
    this.count$ = this.store.select(state => state.count);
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
