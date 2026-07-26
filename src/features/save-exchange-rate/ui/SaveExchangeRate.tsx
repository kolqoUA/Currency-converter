import { useState } from 'react'
import { Button } from '@/shared/ui'
import { saveConversionToStorage } from '@/shared/lib/storage/currencyStorage'

interface SaveExchangeRateProps {
	currencyCode: string
	rate: number
	amountUAH: string
	targetAmount: string
}

export const SaveExchangeRate = ({
	currencyCode,
	rate,
	amountUAH,
	targetAmount,
}: SaveExchangeRateProps) => {
	const [isSaved, setIsSaved] = useState(false)

	const handleSave = () => {
		if (amountUAH && targetAmount) {
			saveConversionToStorage({
				fromAmount: amountUAH,
				fromCurrency: 'UAH',
				toAmount: targetAmount,
				toCurrency: currencyCode,
				rate: rate,
				date: new Date().toISOString(),
			})
			setIsSaved(true)
			setTimeout(() => setIsSaved(false), 2000)
		}
	}

	return (
		<Button onClick={handleSave} disabled={isSaved}>
			{isSaved ? 'Збережено' : 'Зберегти'}
		</Button>
	)
}
