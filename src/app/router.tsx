import { createBrowserRouter, Navigate } from "react-router-dom"

import { WelcomePage } from "../pages/welcome/ui/WelcomePage"
import { ConverterPage } from "../pages/converter/ui/ConverterPage"

const router = createBrowserRouter([
	{
		path: '/',
		element: <Navigate to='/welcome' replace />,
	},
	{
		path: '/welcome',
		element: <WelcomePage />,
	},
	{
		path: '/converter',
		element: <ConverterPage />,
	},
	{
    
		path: '*',
		element: <Navigate to='/welcome' replace />,
	},
])

export default router