import { ConvertCurrency } from '@/features/convert-currency'
import { SaveExchangeRate } from '@/features/save-exchange-rate'
import cls from './CurrencyBoard.module.scss'

export const CurrencyBoard = () => {
	return (
		<div className={cls.converterContainer}>
			<ConvertCurrency
				renderSaveAction={(currencyCode, rate, amountUAH, targetAmount) => (
					<SaveExchangeRate
						currencyCode={currencyCode}
						rate={rate}
						amountUAH={amountUAH}
						targetAmount={targetAmount}
					/>
				)}
			/>
		</div>
	)
}
