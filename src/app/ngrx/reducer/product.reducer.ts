import {createReducer, on} from '@ngrx/store';
import * as ProductActions from '../actions/product.action';
import {ProductModel} from '../../models/product.model';
import {ProductState} from '../state/product.state';

export const initialState: ProductState = {
  productCart: <ProductModel[]>[],
};
export const productReducer = createReducer(
  initialState,
  on(ProductActions.getAllProducts, (state, {type,}) => {
    console.log(type);
    return {
      ...state,
      productCart: state.productCart
    }
  }),

  on(ProductActions.addProduct, (state, {product, type}) => {
      console.log(type);
      return {
        ...state,
        productCart: [...state.productCart, product]
      }
    }
  ),
  on(ProductActions.removeProduct, (state, {type, id}) => {
    const productHienTai = [...state.productCart];
    console.log(productHienTai);
    productHienTai.splice(productHienTai.findIndex((item) => item.id === id), 1);
    return {
      ...state,
      productCart: productHienTai
    }
  })
);




