import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'EUA Conecta – Hero';
export const size = { width: 1600, height: 900 };

export default function HeroImage() {
	return new ImageResponse(
		(
			<div
				style={{
					width: '100%',
					height: '100%',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					background: 'linear-gradient(135deg, #0F172A 0%, #1E40AF 50%, #2563EB 100%)',
					position: 'relative',
				}}
			>
				<div style={{
					position: 'absolute',
					inset: 0,
					background: 'radial-gradient(800px 400px at 20% 20%, rgba(255,255,255,0.15), transparent), radial-gradient(600px 300px at 80% 60%, rgba(255,255,255,0.12), transparent)'
				}} />
				<div style={{
					position: 'relative',
					color: '#FFFFFF',
					textAlign: 'center',
					padding: '40px',
				}}
				>
					<div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.1 }}>Sua transição para os EUA, planejada</div>
					<div style={{ marginTop: 16, fontSize: 28, opacity: 0.95 }}>Assessoria para pessoas e empresas – chegada, operação e crescimento</div>
				</div>
			</div>
		),
		{ width: size.width, height: size.height },
	);
}
