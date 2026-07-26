import { useState } from 'react'
import cls from './Select.module.scss'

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
		<div className={cls.selectWrapper}>
			<div className={cls.trigger} onClick={() => setIsOpen(!isOpen)}>
				{currentValue}
				<span className={isOpen ? cls.arrowOpen : cls.arrow}>▼</span>
			</div>

			{isOpen && (
				<div className={cls.dropdown}>
					{options.map(option => (
						<div
							key={option}
							className={cls.option}
							onClick={() => handleOptionClick(option)}
						>
							{option}
						</div>
					))}
				</div>
			)}
		</div>
	)
}
