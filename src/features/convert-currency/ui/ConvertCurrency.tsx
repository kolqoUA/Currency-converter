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

	// Красивий стан завантаження
	if (isLoading) {
		return (
			<div className={cls.statusContainer}>
				<div className={cls.spinner}></div>
				<p className={cls.statusText}>Оновлення курсів...</p>
			</div>
		)
	}

	// Красивий стан помилки
	if (error) {
		return (
			<div className={cls.statusContainer}>
				<div className={cls.errorIcon}>!</div>
				<p className={cls.errorText}>{error}</p>
			</div>
		)
	}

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
