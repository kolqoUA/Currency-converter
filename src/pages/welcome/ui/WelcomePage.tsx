import { Button } from '@/shared/ui'
import { useNavigate } from 'react-router-dom'
import cls from './WelcomePage.module.scss'

export const WelcomePage = () => {
	const navigate = useNavigate()

	return (
		<div className={cls.welcomeContainer}>
			<div className={cls.content}>
				<div className={cls.textBlock}>
					<h1 className={cls.title}>Currency Converter</h1>
					<p className={cls.subtitle}>Test task</p>
				</div>

				<div className={cls.action}>
					<Button onClick={() => navigate('/converter')}>Get Started</Button>
				</div>
			</div>
		</div>
	)
}
