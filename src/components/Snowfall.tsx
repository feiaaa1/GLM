import React from "react";

const Snowfall: React.FC = () => {
	const snowflakes = Array.from({ length: 50 }, (_, i) => ({
		id: i,
		left: `${Math.random() * 100}%`,
		delay: `${Math.random() * 5}s`,
		duration: `${5 + Math.random() * 10}s`,
		size: `${2 + Math.random() * 4}px`,
		opacity: `${0.3 + Math.random() * 0.7}`,
	}));

	return (
		<div className="fixed inset-0 pointer-events-none z-0">
			{snowflakes.map((flake) => (
				<div
					key={flake.id}
					className="snowflake absolute text-white"
					style={{
						left: flake.left,
						fontSize: flake.size,
						animationDelay: flake.delay,
						animationDuration: flake.duration,
						opacity: flake.opacity,
					}}
				>
					❄
				</div>
			))}
		</div>
	);
};

export default Snowfall;
