import {ChangeDetectionStrategy, Component, OnDestroy, OnInit} from '@angular/core';
import {ProductModel} from '../../models/product.model';
import {Observable, Subscription} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {ProductState} from '../../ngrx/state/product.state';
import * as ProductActions from '../../ngrx/actions/product.action';
import {
  MatCard, MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardImage,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {MatButton} from '@angular/material/button';
import {AsyncPipe} from '@angular/common';
import {removeProduct} from '../../ngrx/actions/product.action';


@Component({
  selector: 'app-home',
  imports: [
    MatCardHeader,
    MatCard,
    MatCardTitle,
    MatCardSubtitle,
    MatCardImage,
    MatCardContent,
    MatCardActions,
    MatButton,
    AsyncPipe
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent implements OnInit, OnDestroy {
  addProduct$!: Observable<ProductModel[]>;
  subscriptions: Subscription[] = [];

  constructor(private store: Store<{ product: ProductState }>) {
    this.addProduct$ = this.store.select('product', 'productCart');

  }

  ngOnInit() {
    this.subscriptions.push(
      this.addProduct$.subscribe(product => {
        console.log(product);
      })
    )
  }

  ngOnDestroy() {
    this.subscriptions.forEach(subscription => subscription.unsubscribe());
  }

  deleteProduct(id: string) {
    this.store.dispatch(ProductActions.removeProduct({id}));
  }
}
