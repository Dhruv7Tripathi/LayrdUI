'use client';

import React, { ComponentProps, ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion'; // corrected import
import { GithubIcon, LinkedinIcon, TwitterIcon } from 'lucide-react';

interface FooterLink {
	title: string;
	href: string;
	icon?: React.ComponentType<{ className?: string }>;
}

interface FooterSection {
	label: string;
	links: FooterLink[];
}

const footerLinks: FooterSection[] = [
	{
		label: 'Product',
		links: [
			{ title: 'Features', href: '#features' },
			{ title: 'Pricing', href: '#pricing' },
			{ title: 'Testimonials', href: '#testimonials' },
			{ title: 'Integration', href: '/' },
		],
	},
	{
		label: 'Company',
		links: [
			{ title: 'FAQs', href: '/faqs' },
			{ title: 'About Us', href: '/about' },
			{ title: 'Privacy Policy', href: '/privacy' },
			{ title: 'Terms of Services', href: '/terms' },
		],
	},
	{
		label: 'Resources',
		links: [
			{ title: 'Blog', href: '/blog' },
			{ title: 'Changelog', href: '/changelog' },
			{ title: 'Brand', href: '/brand' },
			{ title: 'Help', href: '/help' },
		],
	},
	{
		label: 'Social Links',
		links: [
			{ title: 'GitHub', href: 'https://github.com/dhruv7tripathi', icon: GithubIcon },
			{ title: 'Twitter', href: 'https://twitter.com/dhruvtripathi77', icon: TwitterIcon },
			{ title: 'LinkedIn', href: 'https://www.linkedin.com/in/dhruv-tripathi-9848792aa/', icon: LinkedinIcon },
		],
	},
];

export function Footer() {
	return (
		<div className="relative z-10 w-full bg-background">
			{/* Background Text */}
			<div className="flex items-center justify-center pointer-events-none">
				<motion.div
					initial={{ opacity: 0, scale: 0.8 }}
					whileInView={{ opacity: 1, scale: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 1.5, ease: 'easeOut' }}
					className="text-[8rem] sm:text-[16rem] md:text-[20rem] lg:text-[19rem] font-bold text-gray-600/10 select-none"
				>
					LayrdUI
				</motion.div>
			</div>

			{/* Footer */}
			<footer className="relative w-full max-w-8xl mx-auto mb-8 px-6 py-12 lg:py-16 border-t rounded-t-4xl bg-[radial-gradient(35%_128px_at_50%_0%,theme(backgroundColor.white/8%),transparent)]">
				{/* Blur Line */}
				<div className="absolute top-0 left-1/2 right-1/2 h-px w-1/3 -translate-x-1/2 -translate-y-1/2 rounded-full blur bg-background" />

				<div className="grid gap-12 xl:grid-cols-3 xl:gap-16">
					{/* Logo + Text */}
					<div className="space-y-4">
						<div className="flex items-center gap-4">
							<div className="flex items-center justify-center h-10 w-10 rounded-md bg-background">
								<svg
									viewBox="0 0 100 100"
									fill="none"
									xmlns="http://www.w3.org/2000/svg"
									className="w-6 h-6 text-gray-100"
									aria-label="LayrdUI Logo"
								>
									<path d="M20 35 L50 20 L80 35 L50 50 Z" stroke="currentColor" strokeWidth="4" fill="none" />
									<path d="M20 50 L50 35 L80 50 L50 65 Z" stroke="currentColor" strokeWidth="4" fill="none" />
									<path d="M20 65 L50 50 L80 65 L50 80 Z" stroke="currentColor" strokeWidth="4" fill="none" />
								</svg>
							</div>
							<h1 className="text-lg font-bold">LayrdUI</h1>
						</div>
						<p className="text-sm text-muted-foreground">
							Beautiful, responsive UI components and templates built with React, TypeScript, and Tailwind CSS.
							<br />
							Ship faster with our production-ready blocks.
						</p>
					</div>

					{/* Footer Links */}
					<div className="grid grid-cols-2 gap-8 md:grid-cols-4 xl:col-span-2">
						{footerLinks.map((section, index) => (
							<AnimatedContainer key={section.label} delay={0.1 + index * 0.1}>
								<div>
									<h3 className="text-xs font-medium text-foreground mb-3">{section.label}</h3>
									<ul className="space-y-2 text-sm text-muted-foreground">
										{section.links.map((link) => (
											<li key={link.title}>
												<a
													href={link.href}
													target="_blank"
													rel="noopener noreferrer"
													className="inline-flex items-center gap-1 hover:text-foreground transition-all"
												>
													{link.icon && <link.icon className="size-4" />}
													{link.title}
												</a>
											</li>
										))}
									</ul>
								</div>
							</AnimatedContainer>
						))}
					</div>
				</div>
			</footer>
		</div>
	);
}

type ViewAnimationProps = {
	delay?: number;
	className?: ComponentProps<typeof motion.div>['className'];
	children: ReactNode;
};

function AnimatedContainer({ className, delay = 0.1, children }: ViewAnimationProps) {
	const shouldReduceMotion = useReducedMotion();

	if (shouldReduceMotion) {
		return <div className={className}>{children}</div>;
	}

	return (
		<motion.div
			initial={{ filter: 'blur(4px)', translateY: -8, opacity: 0 }}
			whileInView={{ filter: 'blur(0px)', translateY: 0, opacity: 1 }}
			viewport={{ once: true }}
			transition={{ delay, duration: 0.8 }}
			className={className}
		>
			{children}
		</motion.div>
	);
}
