import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

type GradientDotsProps = React.ComponentProps<typeof motion.div> & {
	dotSize?: number;
	spacing?: number;
	duration?: number;
	colorCycleDuration?: number;
	backgroundColor?: string;
};

function useAutoThemeBg(explicitBg?: string) {
	const [bg, setBg] = useState(() => {
		if (explicitBg) return explicitBg;
		if (typeof window === 'undefined') return '#ffffff';
		return document.documentElement.classList.contains('dark') ? '#050505' : '#ffffff';
	});

	useEffect(() => {
		if (explicitBg) { setBg(explicitBg); return; }
		const observer = new MutationObserver(() => {
			setBg(document.documentElement.classList.contains('dark') ? '#050505' : '#ffffff');
		});
		observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
		return () => observer.disconnect();
	}, [explicitBg]);

	return bg;
}

export function GradientDots({
	dotSize = 8,
	spacing = 10,
	duration = 30,
	colorCycleDuration = 6,
	backgroundColor,
	className,
	...props
}: GradientDotsProps) {
	const bg = useAutoThemeBg(backgroundColor);
	const hexSpacing = spacing * 1.732;

	return (
		<motion.div
			className={`absolute inset-0 ${className || ''}`}
			style={{
				backgroundColor: bg,
				backgroundImage: `
          radial-gradient(circle at 50% 50%, transparent 1.5px, ${bg} 0 ${dotSize}px, transparent ${dotSize}px),
          radial-gradient(circle at 50% 50%, transparent 1.5px, ${bg} 0 ${dotSize}px, transparent ${dotSize}px),
          radial-gradient(circle at 50% 50%, #f00, transparent 60%),
          radial-gradient(circle at 50% 50%, #ff0, transparent 60%),
          radial-gradient(circle at 50% 50%, #0f0, transparent 60%),
          radial-gradient(ellipse at 50% 50%, #00f, transparent 60%)
        `,
				backgroundSize: `
          ${spacing}px ${hexSpacing}px,
          ${spacing}px ${hexSpacing}px,
          200% 200%,
          200% 200%,
          200% 200%,
          200% ${hexSpacing}px
        `,
				backgroundPosition: `
          0px 0px, ${spacing / 2}px ${hexSpacing / 2}px,
          0% 0%,
          0% 0%,
          0% 0px
        `,
			}}
			animate={{
				backgroundPosition: [
					`0px 0px, ${spacing / 2}px ${hexSpacing / 2}px, 800% 400%, 1000% -400%, -1200% -600%, 400% ${hexSpacing}px`,
					`0px 0px, ${spacing / 2}px ${hexSpacing / 2}px, 0% 0%, 0% 0%, 0% 0%, 0% 0%`,
				],
				filter: ['hue-rotate(0deg)', 'hue-rotate(360deg)'],
			}}
			transition={{
				backgroundPosition: {
					duration: duration,
					ease: 'linear',
					repeat: Number.POSITIVE_INFINITY,
				},
				filter: {
					duration: colorCycleDuration,
					ease: 'linear',
					repeat: Number.POSITIVE_INFINITY,
				},
			}}
			{...props}
		/>
	);
}
