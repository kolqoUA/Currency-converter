export interface CurrencyItem {
	r030: number
	txt: string
	rate: number
	cc: string
	exchangedate: string
	special: string
}

export interface CurrencySchema {
	data: CurrencyItem[]
	isLoading: boolean
	error?: string
  selectedTargetCurrency?: string
  amountUAH?: string
  targetAmount?: string
}
