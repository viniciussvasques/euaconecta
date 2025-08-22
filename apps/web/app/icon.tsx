import { ImageResponse } from 'next/og';

export const size = { width: 256, height: 256 };
export const contentType = 'image/png';
export const runtime = 'edge';

export default function Icon() {
	return new ImageResponse(
		(
			<div
				style={{
					width: '100%',
					height: '100%',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					background: 'linear-gradient(135deg, #ffffff, #e6f0ff)',
					color: '#2563EB',
					fontSize: 128,
					fontWeight: 800,
				}}
			>
				EC
			</div>
		),
		{ width: size.width, height: size.height },
	);
}
