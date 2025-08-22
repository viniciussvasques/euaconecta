"use client";

import React from 'react';

export function CalEmbed() {
	const url = process.env.NEXT_PUBLIC_CALCOM_EVENT_URL;
	if (!url) {
		return (
			<div className="p-4 text-sm text-amber-700 bg-amber-50 rounded border border-amber-200">
				Defina NEXT_PUBLIC_CALCOM_EVENT_URL no .env para exibir o agendamento (ex.: https://agenda.seudominio.com/your-username/diagnostico).
			</div>
		);
	}
	return (
		<div className="w-full rounded-lg overflow-hidden border bg-white">
			<iframe
				src={url}
				title="Agendamento – EUA Conecta"
				className="w-full"
				style={{ minHeight: 720, border: 0 }}
				loading="lazy"
				allow="camera; microphone; fullscreen; clipboard-read; clipboard-write"
			/>
		</div>
	);
}

