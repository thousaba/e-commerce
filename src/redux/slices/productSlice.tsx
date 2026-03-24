import {createSlice, createAsyncThunk, type PayloadAction} from '@reduxjs/toolkit'
import axios from 'axios';


export interface ProductType {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

interface ProductState {
  products: ProductType[];
  selectedProduct: ProductType | null;
  loading: boolean;
  error: string | null;
}

const initialState: ProductState ={
    products: [],
    selectedProduct: null,
    loading: false,
    error: null
}

const BASE_URL = "https://fakestoreapi.com";

export const getAllProducts = createAsyncThunk<ProductType[]>("getAllProducts", async()=>{
   const response = await axios.get(`${BASE_URL}/products`);
   return response.data


});


export const getProductById = createAsyncThunk<ProductType, string>("getProductById", async (id: string) => {
  const response = await axios.get(`${BASE_URL}/products/${id}`);
  return response.data;
});

export const productSlice = createSlice ({
    name: "product",
    initialState,
    reducers:{
        setSelectedProduct : (state, action: PayloadAction<ProductType | null>) =>{
            state.selectedProduct = action.payload;
        }

    },
    extraReducers: (builder) => {
        builder.addCase(getAllProducts.pending, (state)=>{
            state.loading = true;
        })
        builder.addCase(getAllProducts.fulfilled, (state, action)=>{
            state.loading = false;
            state.products = action.payload;
        })
        builder.addCase(getProductById.pending, (state) => {
            state.loading = true;
        })
        builder.addCase(getProductById.fulfilled, (state, action) => {
            state.loading = false;
            state.selectedProduct = action.payload;
        })
        builder.addCase(getAllProducts.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message ?? 'Bir hata oluştu';
        })
        builder.addCase(getProductById.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message ?? 'Bir hata oluştu';
        })

    }
})

export const {setSelectedProduct} = productSlice.actions

export default productSlice.reducer