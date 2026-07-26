export const saveConversionToStorage = (newRecord: any) => {
	try {
		const existingData = localStorage.getItem('saved_conversions')
		const parsedData = existingData ? JSON.parse(existingData) : []

		parsedData.push(newRecord)

		localStorage.setItem('saved_conversions', JSON.stringify(parsedData))

		window.dispatchEvent(new Event('conversions_updated'))
	} catch (error) {
		console.error('Помилка збереження в localStorage', error)
	}
}

export const getSavedConversionsFromStorage = () => {
	try {
		const data = localStorage.getItem('saved_conversions')
		return data ? JSON.parse(data) : []
	} catch (error) {
		console.error('Помилка читання з localStorage', error)
		return []
	}
}
