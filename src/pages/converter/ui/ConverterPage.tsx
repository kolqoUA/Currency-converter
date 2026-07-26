import { CurrencyBoard } from '@/widgets/currency-board'
import { SavedConversionsBoard } from '@/widgets/saved-conversions-board'

import cls from './ConverterPage.module.scss'

export const ConverterPage = () => {
	return (
		<div className={cls.page}>
			<div className={cls.converterContainer}>
				<CurrencyBoard />
				<SavedConversionsBoard />
			</div>
		</div>
	)
}
