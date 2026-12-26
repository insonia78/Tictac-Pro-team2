import { NavLink } from "react-router-dom";

const navItems = [
	{ label: "Profile", to: "/profile", icon: "profile" },
	{ label: "Stats", to: "/stats", icon: "stats" },
	{ label: "Instructions", to: "/instructions", icon: "instructions" },
	{ label: "Play", to: "/play", icon: "play" },
	{ label: "Settings", to: "/settings", icon: "settings" },
	{ label: "Logout", to: "/logout", icon: "logout" },
] as const;

function NavIcon({ name }: { name: (typeof navItems)[number]["icon"] }) {
	const iconClass = "h-12 w-12";

	if (name === "profile") {
		return (
			<svg className={iconClass} viewBox="0 0 48 48" fill="none" aria-hidden="true">
				<circle cx="24" cy="13" r="9" fill="#ef1e31" stroke="#172d63" strokeWidth="2" />
				<path d="M7 43v-7c0-10 7-17 17-17s17 7 17 17v7H7Z" fill="#ef1e31" stroke="#172d63" strokeWidth="2" />
			</svg>
		);
	}

	if (name === "stats") {
		return (
			<svg className={iconClass} viewBox="0 0 48 48" fill="none" aria-hidden="true">
				<path d="M8 38V20h7v18H8Zm12 0V10h8v28h-8Zm13 0V25h7v13h-7Z" fill="#7892dc" stroke="#172d63" strokeWidth="2" />
				<path d="M5 40h38" stroke="#172d63" strokeWidth="3" />
			</svg>
		);
	}

	if (name === "instructions") {
		return (
			<svg className={iconClass} viewBox="0 0 48 48" fill="none" aria-hidden="true">
				<path d="M14 8h20l5 5v29H14V8Z" fill="#7892dc" stroke="#172d63" strokeWidth="2" />
				<path d="M34 8v7h7M20 20h13M20 27h13M20 34h8" stroke="#172d63" strokeWidth="2" />
			</svg>
		);
	}

	if (name === "play") {
		return (
			<svg className={iconClass} viewBox="0 0 48 48" fill="none" aria-hidden="true">
				<path d="M10 18c2-5 6-8 11-8h6c5 0 9 3 11 8l4 13c1 4-2 7-6 7-3 0-5-2-6-4H18c-1 2-3 4-6 4-4 0-7-3-6-7l4-13Z" fill="#7892dc" stroke="#172d63" strokeWidth="2" />
				<circle cx="18" cy="20" r="2" fill="#172d63" />
				<circle cx="13" cy="25" r="2" fill="#172d63" />
				<circle cx="34" cy="20" r="2" fill="#172d63" />
				<circle cx="30" cy="25" r="2" fill="#172d63" />
			</svg>
		);
	}

	if (name === "settings") {
		return (
			<svg className={iconClass} viewBox="0 0 48 48" fill="none" aria-hidden="true">
				<path d="m19 5-2 6-5 2-5-3-4 7 5 4v6l-5 4 4 7 6-3 5 2 2 6h8l2-6 5-2 6 3 4-7-5-4v-6l5-4-4-7-6 3-5-2-2-6h-8Z" fill="#7892dc" stroke="#172d63" strokeWidth="2" />
				<circle cx="23" cy="27" r="7" fill="#172d63" />
			</svg>
		);
	}

	return (
		<svg className={iconClass} viewBox="0 0 48 48" fill="none" aria-hidden="true">
			<path d="M20 7H9v34h11" stroke="#ef1e31" strokeWidth="4" />
			<path d="M21 24h18M33 15l9 9-9 9" stroke="#ef1e31" strokeWidth="4" strokeLinejoin="round" />
		</svg>
	);
}

export default function NavigationBar() {
	return (
		<aside className="w-[260px] shrink-0 bg-[#1d2e64] text-white">
			<div className="pt-12 pb-5 text-center text-sm font-black italic tracking-tight text-[#ef1e31]">
				TICTAC PRO
			</div>
			<nav aria-label="Main navigation" className="flex flex-col items-center">
				{navItems.map((item) => (
					<NavLink
						key={item.to}
						to={item.to}
						className={({ isActive }) =>
							`flex h-[88px] w-full flex-col items-center justify-center gap-1 text-[16px] no-underline ${
								isActive ? "bg-[#304b91] text-white" : "text-[#dbe4ff]"
							}`
						}
					>
						<NavIcon name={item.icon} />
						<span>{item.label}</span>
					</NavLink>
				))}
			</nav>
		</aside>
	);
}
