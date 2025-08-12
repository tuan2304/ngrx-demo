import {ChangeDetectionStrategy, Component, OnDestroy, OnInit} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatInput, MatInputModule, MatSuffix} from '@angular/material/input';
import {ProductModel} from '../../models/product.model';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatButton} from '@angular/material/button';
import {Observable, Subscription} from 'rxjs';
import {Store} from '@ngrx/store';
import {ProductState} from '../../ngrx/state/product.state';
import {addProduct} from '../../ngrx/actions/product.action';
import {AsyncPipe} from '@angular/common';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardImage,
  MatCardSubtitle, MatCardTitle
} from '@angular/material/card';

@Component({
  selector: 'app-upload',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatInput,
    MatSuffix,
    ReactiveFormsModule,
    MatButton,
  
  ],
  templateUrl: './upload.component.html',
  styleUrl: './upload.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UploadComponent implements OnInit, OnDestroy {
  addProduct$!: Observable<ProductModel[]>;
  subscriptions: Subscription[] = [];

  constructor(private store: Store<{ product: ProductState }>) {
    this.addProduct$ = this.store.select('product', 'productCart')
  }

  fromGroup = new FormGroup({
    id: new FormControl('', {validators: [Validators.required]}),
    name: new FormControl(''),
    price: new FormControl(0),
    description: new FormControl(''),
    imageUrl: new FormControl('')
  })

  submit() {
    if (this.fromGroup.valid) {
      let productData: ProductModel = {
        id: this.fromGroup.value.id || '',
        name: this.fromGroup.value.name || '',
        price: this.fromGroup.value.price || 0,
        description: this.fromGroup.value.description || '',
        imageUrl: this.fromGroup.value.imageUrl || '',
      }
      console.log(this.fromGroup.value);
      this.store.dispatch(
        addProduct({product: productData})
      )
    }
  }

  ngOnInit() {
    this.subscriptions.push(
      this.addProduct$.subscribe(addProducts => {
        if (addProducts.length > 0) {
          console.log(addProducts);
        }

      })
    );
  }

  ngOnDestroy() {
    this.subscriptions.forEach(subscription => subscription.unsubscribe());
  }

}
