import { useEffect, useState } from 'react'
import { getSavedConversionsFromStorage } from '@/shared/lib/storage/currencyStorage'
import { SavedConversionCard } from '@/entities/saved-conversion'
import cls from './SavedConversionsBoard.module.scss'

export const SavedConversionsBoard = () => {
	const [savedItems, setSavedItems] = useState<any[]>([])

	const updateList = () => {
		const items = getSavedConversionsFromStorage()
		setSavedItems(items)
	}

	useEffect(() => {
		updateList()
		window.addEventListener('conversions_updated', updateList)

		return () => {
			window.removeEventListener('conversions_updated', updateList)
		}
	}, []) 

	if (savedItems.length === 0) {
		return null
	}

	return (
		<div className={cls.board}>
			<h3>Збережені розрахунки</h3>
			<div className={cls.list}>
				{savedItems.map((item, index) => (
					<SavedConversionCard
						key={index}
						fromAmount={item.fromAmount}
						fromCurrency={item.fromCurrency}
						toAmount={item.toAmount}
						toCurrency={item.toCurrency}
						rate={item.rate}
					/>
				))}
			</div>
		</div>
	)
}
