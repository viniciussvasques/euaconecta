export type PricingPlan = {
	key: string;
	name: string;
	tagline: string;
	idealFor: string;
	priceUsd: number | 'custom';
	features: string[];
};

export const INTERVIEW: PricingPlan = {
	key: 'interview',
	name: 'Entrevista Prévia',
	tagline: 'Diagnóstico por videoconferência (até 1h) + checklist personalizado',
	idealFor: 'Início do planejamento com um norte claro',
	priceUsd: 50,
	features: [
		'Videoconferência de diagnóstico (até 1h)',
		'Checklist personalizado com próximos passos',
		'Valor abatido na contratação de qualquer pacote',
	],
};

export const PRICING_PLANS: PricingPlan[] = [
	{
		key: 'basic',
		name: 'Básico – Chegada Segura',
		tagline: 'Suporte inicial essencial',
		idealFor: 'Quem já tem moradia definida e precisa apenas do suporte inicial',
		priceUsd: 490,
		features: [
			'Transfer do aeroporto para hotel/casa',
			'Auxílio presencial na abertura de conta bancária',
			'Compra e ativação de chip de celular',
			'Suporte online via WhatsApp por 7 dias',
		],
	},
	{
		key: 'intermediate',
		name: 'Intermediário – Primeiros Passos',
		tagline: 'Mais conforto e orientação nas primeiras semanas',
		idealFor: 'Famílias ou pessoas que buscam orientação na primeira semana',
		priceUsd: 1150,
		features: [
			'Todos os serviços do Básico',
			'Acompanhamento em compras iniciais (supermercado, itens para casa)',
			'Tour de ambientação pela cidade (locais essenciais e regras)',
			'Suporte online via WhatsApp por 15 dias',
		],
	},
	{
		key: 'premium',
		name: 'Premium – Adaptação Completa',
		tagline: 'Suporte nas decisões mais importantes do primeiro mês',
		idealFor: 'Quem precisa de suporte nas principais burocracias do primeiro mês',
		priceUsd: 2600,
		features: [
			'Todos os serviços do Intermediário',
			'Assessoria na compra de carro (visitas e negociação)',
			'Suporte na busca e aplicação para aluguel de imóvel',
			'Suporte online via WhatsApp por 30 dias',
		],
	},
	{
		key: 'vip',
		name: 'VIP – Experiência Exclusiva',
		tagline: 'Serviço totalmente personalizado e sem preocupações',
		idealFor: 'Executivos, famílias com alto poder aquisitivo e quem deseja atendimento dedicado',
		priceUsd: 4500,
		features: [
			'Todos os serviços do Premium',
			'Acompanhamento presencial exclusivo por 5 dias (8h/dia)',
			'Consultoria completa e personalizada para todas as necessidades',
			'Suporte prioritário via WhatsApp por 60 dias',
		],
	},
];

