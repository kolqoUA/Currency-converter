import { CurrencyBoard } from '@/widgets/сurrency-board'
import { SavedConversionsBoard } from '@/widgets/saved-conversions-board'

import cls from './ConverterPage.module.scss'

export const ConverterPage = () => {
	return (
		<div className={cls.converterContainer}>
			<CurrencyBoard/>
      <SavedConversionsBoard/>
		</div>
	)
}