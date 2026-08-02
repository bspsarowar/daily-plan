import { Routes, Route, Navigate } from "react-router-dom";
import SignInPage from "./pages/SignIn";
import TipsPage from "./pages/Tips";
import ProfilePage from "./pages/Profile";

export default function App() {
	return (
		<Routes>
			<Route path="/" element={<SignInPage />} />
			<Route path="/tips" element={<TipsPage />} />
			<Route path="/profile" element={<ProfilePage />} />
			<Route path="*" element={<Navigate to="/" replace />} />
		</Routes>
	);
}
