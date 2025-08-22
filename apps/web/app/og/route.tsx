import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'EUA Conecta';
export const size = { width: 1200, height: 630 };

export async function GET() {
	return new ImageResponse(
		(
			<div
				style={{
					fontSize: 64,
					background: 'linear-gradient(135deg, #ffffff, #e6f0ff)',
					width: '100%',
					height: '100%',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					color: '#0F172A',
				}}
			>
				<b>EUA</b>&nbsp;<span style={{ color: '#2563EB' }}>Conecta</span>
			</div>
		),
		{ width: size.width, height: size.height },
	);
}

