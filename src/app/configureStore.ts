import { configureStore, } from '@reduxjs/toolkit'
import { currencySlice } from '../entities/currency'

const store = configureStore({
	reducer: {
    currency: currencySlice.reducer
	},
})

export default store

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
