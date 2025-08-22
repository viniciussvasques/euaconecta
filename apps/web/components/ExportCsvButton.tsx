'use client';

import { Button } from '@/components/ui/Button';
import { PRICING_PLANS, INTERVIEW } from '@/lib/pricing';

function buildCsv(): string {
	const headers = ['Pacote','Ideal Para','Preço Médio (USD)','Serviços Inclusos'];
	const rows = [INTERVIEW, ...PRICING_PLANS].map(p => [
		p.name,
		p.idealFor,
		p.priceUsd === 'custom' ? 'Sob consulta' : String(p.priceUsd),
		p.features.join(' | ')
	]);
	return [headers, ...rows]
		.map(r => r.map(v => '"' + v.replace(/"/g,'""') + '"').join(','))
		.join('\n');
}

export function ExportCsvButton() {
	return (
		<Button onClick={() => {
			const csv = buildCsv();
			const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
			const url = URL.createObjectURL(blob);
			const a = document.createElement('a');
			a.href = url;
			a.download = 'pacotes-eua-conecta.csv';
			a.click();
		}}>Exportar CSV</Button>
	);
}

