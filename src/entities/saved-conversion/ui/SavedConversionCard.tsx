import cls from './SavedConversionCard.module.scss'

interface SavedConversionCardProps {
	fromAmount: string
	fromCurrency: string
	toAmount: string
	toCurrency: string
	rate: number
}

export const SavedConversionCard = (props: SavedConversionCardProps) => {
	const { fromAmount, fromCurrency, toAmount, toCurrency, rate } = props

	return (
		<div className={cls.card}>
			<div className={cls.amounts}>
				<span>
					{fromAmount} {fromCurrency}
				</span>
				<span> = </span>
				<span>
					{toAmount} {toCurrency}
				</span>
			</div>
			<div className={cls.rate}>Курс: {rate}</div>
		</div>
	)
}
