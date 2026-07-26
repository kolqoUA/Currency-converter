import { Button } from "@/shared/ui"

import cls from "./WelcomePage.module.scss"
import { useNavigate } from "react-router-dom"

export const WelcomePage = () => {
  const navigate = useNavigate()
  return (
		<div className={cls.welcomeContainer}>
			<Button onClick={() => navigate('/converter')}>Get Started</Button>
		</div>
	)
}