import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";

function PagePlaceholder() {
	return (
		<div className="flex min-h-[calc(100vh-3rem)] items-center justify-center text-center text-white">
			<p className="text-lg">Page content will appear here.</p>
		</div>
	);
}

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<MainLayout />}>
					<Route index element={<PagePlaceholder />} />
					<Route path="*" element={<PagePlaceholder />} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}

export default App
