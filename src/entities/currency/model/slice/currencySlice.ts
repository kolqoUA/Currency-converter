import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import type { CurrencySchema, CurrencyItem } from '../types/currency'
import axios from 'axios'

const initialState: CurrencySchema = {
	data: [],
	isLoading: false,
	error: undefined,
}

export const fetchCurrencies = createAsyncThunk<
	CurrencyItem[],
	void,
	{ rejectValue: string }
>('currency/fetchCurrencies', async (_, thunkAPI) => {
	try {
		const response = await axios.get<CurrencyItem[]>(
			'https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json',
		)

		if (!response.data) {
			throw new Error()
		}

    return response.data
	} catch (e) {
		if (e instanceof Error) {
			return thunkAPI.rejectWithValue(e.message)
		}

		return thunkAPI.rejectWithValue('Сталася невідома помилка')
	}
})

export const currencySlice = createSlice({
	name: 'currency',
	initialState,
	reducers: {

  },
	extraReducers: builder => {
		builder
			.addCase(fetchCurrencies.pending, state => {
				state.isLoading = true
				state.error = undefined
			})
			.addCase(fetchCurrencies.fulfilled, (state, action) => {
				state.isLoading = false
				state.data = action.payload
			})
			.addCase(fetchCurrencies.rejected, (state, action) => {
				state.isLoading = false
				state.error = action.payload
			})
	},
})

export const { actions: currencyActions, reducer: currencyReducer } =
	currencySlice
