import React from 'react'
import { CurrencyInput } from '@/entities/currency'
import type { CurrencyItem } from '@/entities/currency'
import { useConvertCurrency } from '../model/useConvertCurrency'
import cls from './ConvertCurrency.module.scss'

const UAH_CURRENCY: CurrencyItem = {
	r030: 980,
	txt: 'Українська гривня',
	rate: 1,
	cc: 'UAH',
	exchangedate: new Date().toLocaleDateString('uk-UA'),
	special: '',
}

interface ConvertCurrencyProps {
	renderSaveAction?: (
		currencyCode: string,
		rate: number,
		amountUAH: string,
		targetAmount: string,
	) => React.ReactNode
}

export const ConvertCurrency = ({ renderSaveAction }: ConvertCurrencyProps) => {
	const {
		amountUAH,
		targetAmount,
		targetCurrency,
		currencyList,
		isLoading,
		error,
		handleUahAmountChange,
		handleTargetAmountChange,
		handleTargetCurrencyChange,
	} = useConvertCurrency()

	if (isLoading) return <div className={cls.currency}>Завантаження...</div>
	if (error) return <div className={cls.currency}>Помилка: {error}</div>

	const currentTargetObj = currencyList.find(item => item.cc === targetCurrency)

	return (
		<div className={cls.currency}>
			<CurrencyInput
				amount={amountUAH}
				onAmountChange={handleUahAmountChange}
				selectedCurrency='UAH'
				currencyOptions={[UAH_CURRENCY]}
				onCurrencyChange={() => {}}
			/>

			<CurrencyInput
				amount={targetAmount}
				onAmountChange={handleTargetAmountChange}
				selectedCurrency={targetCurrency}
				currencyOptions={currencyList}
				onCurrencyChange={handleTargetCurrencyChange}
			/>

			{renderSaveAction && currentTargetObj && (
				<div className={cls.actions}>
					{renderSaveAction(
						currentTargetObj.cc,
						currentTargetObj.rate,
						amountUAH,
						targetAmount,
					)}
				</div>
			)}
		</div>
	)
}
