import { Outlet } from "react-router-dom";
import NavigationBar from "../../navigation/NavigationBar";

export default function MainLayout() {
	return (
		<div className="flex min-h-screen flex-col bg-[#233a78] md:flex-row">
			<NavigationBar />
			<main className="min-w-0 flex-1 p-6">
				<Outlet />
			</main>
		</div>
	);
}
