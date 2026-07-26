import cls from './Select.module.scss'

import { useState } from 'react'

interface SelectProps {
	options: string[]
	selected?: string | null
	onChange?: (value: string) => void
}

export const Select = ({ selected, options, onChange }: SelectProps) => {
	const [isOpen, setIsOpen] = useState(false)

	const currentValue = selected || options[0]

	const handleOptionClick = (option: string) => {
		onChange?.(option) 
		setIsOpen(false) 
	}

	return (
		<div>
			<div onClick={() => setIsOpen(!isOpen)}>{currentValue}</div>

			{isOpen && (
				<div>
					{options.map(option => (
						<div key={option} onClick={() => handleOptionClick(option)}>
							{option}
						</div>
					))}
				</div>
			)}
		</div>
	)
}