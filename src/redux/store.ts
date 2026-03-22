import { configureStore } from '@reduxjs/toolkit'
import  appReducer  from './slices/appSlice'
import  productReducer  from './slices/productSlice'
import basketReducer from './slices/basketSlice'

export const store = configureStore({
  reducer: {
    app: appReducer,
    product: productReducer,
    basket: basketReducer
  },
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch