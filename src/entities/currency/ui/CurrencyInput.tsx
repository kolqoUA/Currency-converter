import { Input, Select } from '@/shared/ui'
import type { CurrencyItem } from '../model/types/currency'

import cls from './CurrencyInput.module.scss'

interface CurrencyInputProps {
	amount: string
	onAmountChange: (value: string) => void
	selectedCurrency?: string
	currencyOptions: CurrencyItem[]
	onCurrencyChange: (value: string) => void
}

export const CurrencyInput = (props: CurrencyInputProps) => {
	const {
		amount,
		onAmountChange,
		selectedCurrency,
		currencyOptions,
		onCurrencyChange,
	} = props

	const selectOptions = currencyOptions.map(item => item.cc)

	return (
		<div className={cls.currencyInput}>
			<Input value={amount} onChange={onAmountChange} />
			<Select
				selected={selectedCurrency || undefined}
				options={selectOptions}
				onChange={onCurrencyChange}
			/>
		</div>
	)
}
