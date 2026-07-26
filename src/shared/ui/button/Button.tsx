import cls from './Button.module.scss'

interface ButtonProps {
	children?: React.ReactNode
	disabled?: boolean
	onClick?: () => void
}

export const Button = ({ children, disabled, onClick }: ButtonProps) => {
	return (
		<button className={cls.button} disabled={disabled} onClick={onClick}>
			{children}
		</button>
	)
}
