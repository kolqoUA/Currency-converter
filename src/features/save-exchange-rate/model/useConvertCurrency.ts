import { useEffect, useState } from 'react'
import { fetchCurrencies } from '@/entities/currency'
import { useAppDispatch, useAppSelector } from '@/shared/lib/hooks/storeHooks'

const formatNumber = (num: number) => Number(num.toFixed(4)).toString()

export const useConvertCurrency = () => {
	const dispatch = useAppDispatch()
	const { data, isLoading, error } = useAppSelector(state => state.currency)

	const [amountUAH, setAmountUAH] = useState('1')
	const [targetAmount, setTargetAmount] = useState('')
	const [targetCurrency, setTargetCurrency] = useState('USD')

	useEffect(() => {
		dispatch(fetchCurrencies())
	}, [dispatch])

	useEffect(() => {
		if (data && data.length > 0 && amountUAH === '1' && !targetAmount) {
			const initialTargetObj = data.find(item => item.cc === targetCurrency)
			if (initialTargetObj) {
				const calc = 1 / initialTargetObj.rate
				setTargetAmount(formatNumber(calc))
			}
		}
	}, [data, targetCurrency, amountUAH, targetAmount])

	const handleUahAmountChange = (value: string) => {
		setAmountUAH(value)
		if (value === '') return setTargetAmount('')

		const numericValue = parseFloat(value)
		if (!isNaN(numericValue)) {
			const currentTargetObj = data?.find(item => item.cc === targetCurrency)
			const calc = numericValue / (currentTargetObj?.rate || 1)
			setTargetAmount(formatNumber(calc))
		}
	}

	const handleTargetAmountChange = (value: string) => {
		setTargetAmount(value)
		if (value === '') return setAmountUAH('')

		const numericValue = parseFloat(value)
		if (!isNaN(numericValue)) {
			const currentTargetObj = data?.find(item => item.cc === targetCurrency)
			const calc = numericValue * (currentTargetObj?.rate || 1)
			setAmountUAH(formatNumber(calc))
		}
	}

	const handleTargetCurrencyChange = (value: string) => {
		setTargetCurrency(value)
		const numericValueUAH = parseFloat(amountUAH)
		if (!isNaN(numericValueUAH) && amountUAH !== '') {
			const newTargetObj = data?.find(item => item.cc === value)
			const calc = numericValueUAH / (newTargetObj?.rate || 1)
			setTargetAmount(formatNumber(calc))
		}
	}

	return {
		amountUAH,
		targetAmount,
		targetCurrency,
		currencyList: data || [],
		isLoading,
		error,
		handleUahAmountChange,
		handleTargetAmountChange,
		handleTargetCurrencyChange,
	}
}
