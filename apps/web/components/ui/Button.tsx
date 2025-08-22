'use client';

import React from 'react';
import classNames from 'classnames';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: 'primary' | 'secondary' | 'ghost';
	size?: 'sm' | 'md' | 'lg';
};

export function Button({ variant = 'primary', size = 'md', className, ...props }: ButtonProps) {
	const classes = classNames(
		'inline-flex items-center justify-center rounded-md font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2',
		{
			'bg-accent text-white hover:opacity-95 focus:ring-accent': variant === 'primary',
			'bg-slate-100 text-slate-900 hover:bg-slate-200 focus:ring-slate-300': variant === 'secondary',
			'bg-transparent text-accent hover:bg-slate-100 focus:ring-slate-200': variant === 'ghost',
		},
		{
			'px-3 py-2 text-sm': size === 'sm',
			'px-4 py-2': size === 'md',
			'px-6 py-3 text-lg': size === 'lg',
		},
		className,
	);
	return <button className={classes} {...props} />;
}
