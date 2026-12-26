import { Outlet } from "react-router-dom";
import NavigationBar from "../../navigation/NavigationBar";

export default function MainLayout() {
	return (
		<div className="flex min-h-screen bg-[#233a78]">
			<NavigationBar />
			<main className="min-w-0 flex-1 p-6">
				<Outlet />
			</main>
		</div>
	);
}
