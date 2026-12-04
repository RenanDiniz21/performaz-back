/**
 * Seed de demonstração: Trivale Distribuidora (distribuidora de alimentos fictícia).
 *
 * Uso:
 *   pnpm db:seed:trivale            -> insere os dados (falha se já existirem)
 *   pnpm db:seed:trivale --reset    -> APAGA todos os dados das tabelas e insere do zero
 *
 * Datas são relativas ao dia da execução: 8 semanas de histórico até hoje.
 * Todos os dados são fictícios (CNPJs inválidos, e-mails em domínio de exemplo).
 */
import * as bcrypt from "bcryptjs";
import "dotenv/config";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool, { schema });
const RESET = process.argv.includes("--reset");

// ── PRNG determinístico ─────────────────────────────────────────────
let seed = 20261204;
const rand = () => {
	seed = (seed * 1664525 + 1013904223) % 4294967296;
	return seed / 4294967296;
};
const pick = <T>(arr: T[]) => arr[Math.floor(rand() * arr.length)];
const randInt = (min: number, max: number) =>
	min + Math.floor(rand() * (max - min + 1));
const round2 = (n: number) => Math.round(n * 100) / 100;

const DOMAIN = "trivale.example.com";
const CENTER = { lat: -23.5917, lng: -48.0531 }; // Itapetininga (SP)

// ── Datas ───────────────────────────────────────────────────────────
const today = new Date();
today.setHours(0, 0, 0, 0);
const addDays = (d: Date, n: number) => {
	const x = new Date(d);
	x.setDate(x.getDate() + n);
	return x;
};
const at = (d: Date, h: number, m: number) => {
	const x = new Date(d);
	x.setHours(h, m, 0, 0);
	return x;
};
const isWeekday = (d: Date) => d.getDay() !== 0 && d.getDay() !== 6;
const startOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1);
const endOfMonth = (d: Date) =>
	new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59);
const startOfWeek = (d: Date) => addDays(d, -((d.getDay() + 6) % 7));

// ── Dados base ──────────────────────────────────────────────────────
const VENDORS = [
	{
		name: "Marcos Oliveira",
		matricula: "TRV001",
		region: "Centro",
		phone: "(15) 99812-3401",
	},
	{
		name: "Juliana Martins",
		matricula: "TRV002",
		region: "Vila Rio Branco",
		phone: "(15) 99812-3402",
	},
	{
		name: "Rafael Mendes",
		matricula: "TRV003",
		region: "Jardim Bela Vista",
		phone: "(15) 99812-3403",
	},
	{
		name: "Camila Rocha",
		matricula: "TRV004",
		region: "Vila Nova",
		phone: "(15) 99812-3404",
	},
	{
		name: "Diego Almeida",
		matricula: "TRV005",
		region: "Chapadinha",
		phone: "(15) 99812-3405",
	},
	{
		name: "Patrícia Lopes",
		matricula: "TRV006",
		region: "Taboãozinho",
		phone: "(15) 99812-3406",
	},
];

const PRODUCTS = [
	{
		code: "ALM-001",
		name: "Arroz Tipo 1 – Fardo 6x5 kg",
		category: "Grãos",
		unit: "fardo",
		price: 164.9,
		stock: 420,
	},
	{
		code: "ALM-002",
		name: "Feijão Carioca – Fardo 10x1 kg",
		category: "Grãos",
		unit: "fardo",
		price: 79.9,
		stock: 380,
	},
	{
		code: "ALM-003",
		name: "Café Torrado e Moído – Caixa 20x500 g",
		category: "Bebidas",
		unit: "caixa",
		price: 239.9,
		stock: 150,
	},
	{
		code: "ALM-004",
		name: "Açúcar Cristal – Fardo 10x1 kg",
		category: "Mercearia",
		unit: "fardo",
		price: 46.9,
		stock: 510,
	},
	{
		code: "ALM-005",
		name: "Óleo de Soja – Caixa 20x900 ml",
		category: "Mercearia",
		unit: "caixa",
		price: 149.9,
		stock: 260,
	},
	{
		code: "ALM-006",
		name: "Farinha de Trigo – Fardo 10x1 kg",
		category: "Mercearia",
		unit: "fardo",
		price: 54.9,
		stock: 340,
	},
	{
		code: "ALM-007",
		name: "Macarrão Espaguete – Fardo 20x500 g",
		category: "Massas",
		unit: "fardo",
		price: 72.9,
		stock: 300,
	},
	{
		code: "ALM-008",
		name: "Leite UHT Integral – Caixa 12x1 L",
		category: "Laticínios",
		unit: "caixa",
		price: 62.9,
		stock: 85,
	},
	{
		code: "ALM-009",
		name: "Sal Refinado – Fardo 10x1 kg",
		category: "Mercearia",
		unit: "fardo",
		price: 21.9,
		stock: 600,
	},
	{
		code: "ALM-010",
		name: "Molho de Tomate – Caixa 24x340 g",
		category: "Enlatados",
		unit: "caixa",
		price: 58.9,
		stock: 220,
	},
	{
		code: "ALM-011",
		name: "Biscoito Cream Cracker – Caixa 20x200 g",
		category: "Biscoitos",
		unit: "caixa",
		price: 69.9,
		stock: 190,
	},
	{
		code: "ALM-012",
		name: "Achocolatado em Pó – Caixa 12x400 g",
		category: "Bebidas",
		unit: "caixa",
		price: 98.9,
		stock: 140,
	},
	{
		code: "ALM-013",
		name: "Margarina 500 g – Caixa 12 un",
		category: "Laticínios",
		unit: "caixa",
		price: 84.9,
		stock: 70,
	},
	{
		code: "ALM-014",
		name: "Fubá Mimoso – Fardo 10x1 kg",
		category: "Grãos",
		unit: "fardo",
		price: 39.9,
		stock: 280,
	},
	{
		code: "ALM-015",
		name: "Sardinha em Óleo – Caixa 50x125 g",
		category: "Enlatados",
		unit: "caixa",
		price: 229.9,
		stock: 95,
	},
	{
		code: "ALM-016",
		name: "Milho Verde – Caixa 24x170 g",
		category: "Enlatados",
		unit: "caixa",
		price: 67.9,
		stock: 210,
	},
	{
		code: "ALM-017",
		name: "Refrigerante Cola 2 L – Fardo 6 un",
		category: "Bebidas",
		unit: "fardo",
		price: 47.9,
		stock: 330,
	},
	{
		code: "ALM-018",
		name: "Água Mineral 500 ml – Fardo 12 un",
		category: "Bebidas",
		unit: "fardo",
		price: 18.9,
		stock: 450,
	},
];

const SEGMENTS: Record<string, string[]> = {
	Supermercado: [
		"Supermercado Vila Nova",
		"Supermercado Bom Preço",
		"Supermercado Itapê",
		"Supermercado São Roque",
		"Supermercado Primavera",
		"Supermercado Central",
		"Supermercado Família",
	],
	Mercearia: [
		"Mercearia Dois Irmãos",
		"Mercearia do Zé",
		"Mercearia Santa Rita",
		"Mercearia Boa Esperança",
		"Mercearia Estrela",
		"Mercearia Paraíso",
		"Mercearia Real",
	],
	Padaria: [
		"Padaria Pão Dourado",
		"Padaria Trigo de Ouro",
		"Padaria Nossa Senhora",
		"Padaria Bela Vista",
		"Padaria Pão Nosso",
		"Padaria Doce Lar",
		"Padaria Imperial",
	],
	Lanchonete: [
		"Lanchonete do Terminal",
		"Lanchonete Sabor da Praça",
		"Lanchonete Ponto Certo",
		"Lanchonete Estação",
		"Lanchonete Rota 270",
		"Lanchonete Bom Lanche",
		"Lanchonete Avenida",
	],
	Restaurante: [
		"Restaurante Sabor Caseiro",
		"Restaurante Fogão a Lenha",
		"Restaurante Tempero da Vó",
		"Restaurante Panela de Ferro",
		"Restaurante Paulista",
		"Restaurante Recanto",
		"Restaurante Bom Prato",
		"Restaurante Primo",
	],
};
const STREETS = [
	"Rua Campos Salles",
	"Av. Peixoto Gomide",
	"Rua Monsenhor Soares",
	"Rua Dr. Coutinho",
	"Av. Wenceslau Braz",
	"Rua Prudente de Moraes",
	"Rua Quintino Bocaiúva",
	"Av. José de Almeida Carvalho",
	"Rua Saldanha Marinho",
	"Rua Silva Jardim",
];
const SUFFIX: Record<string, string> = {
	Supermercado: "Ltda",
	Mercearia: "ME",
	Padaria: "ME",
	Lanchonete: "ME",
	Restaurante: "Ltda",
};

const QUESTS = [
	{
		title: "Rota completa",
		description: "Visite todos os clientes da rota do dia",
		type: "diaria",
		category: "visitas",
		target: 1,
		xpReward: 50,
		icon: "🗺️",
	},
	{
		title: "Semana cheia",
		description: "Registre 8 pedidos nesta semana",
		type: "semanal",
		category: "vendas",
		target: 8,
		xpReward: 150,
		icon: "🛒",
	},
	{
		title: "Meta de receita semanal",
		description: "Venda R$ 6.000,00 nesta semana",
		type: "semanal",
		category: "receita",
		target: 6000,
		xpReward: 200,
		icon: "💰",
	},
	{
		title: "Semana do café",
		description: "Venda 10 caixas de café torrado e moído",
		type: "semanal",
		category: "produto",
		target: 10,
		xpReward: 120,
		icon: "☕",
	},
	{
		title: "Cliente de volta",
		description: "Reative um cliente sem pedidos há mais de 30 dias",
		type: "unica",
		category: "reativacao",
		target: 1,
		xpReward: 100,
		icon: "🔁",
	},
] as const;

const ACHIEVEMENTS = [
	{
		name: "Primeira venda",
		description: "Registre seu primeiro pedido",
		icon: "🥇",
		xpReward: 50,
		condition: '{"type":"vendas","target":1}',
	},
	{
		name: "Rota perfeita",
		description: "Conclua uma rota visitando todos os clientes",
		icon: "🧭",
		xpReward: 100,
		condition: '{"type":"rota_completa","target":1}',
	},
	{
		name: "Vendedor do mês",
		description: "Fique em 1º lugar em receita no mês",
		icon: "🏆",
		xpReward: 300,
		condition: '{"type":"ranking_receita","target":1}',
	},
	{
		name: "Centenário",
		description: "Realize 100 check-ins",
		icon: "💯",
		xpReward: 200,
		condition: '{"type":"checkins","target":100}',
	},
];

function jitter(spread = 0.03) {
	return {
		lat: round2((CENTER.lat + (rand() - 0.5) * spread) * 1e4) / 1e4,
		lng: round2((CENTER.lng + (rand() - 0.5) * spread) * 1e4) / 1e4,
	};
}

async function main() {
	if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL não definida");
	console.log("🌱 Seed Trivale Distribuidora");

	if (RESET) {
		console.log("⚠️  --reset: limpando tabelas...");
		await db.execute(sql`TRUNCATE TABLE
			notification_recipients, notifications, quest_progress, quests,
			vendor_achievements, achievements, xp_activities, goals,
			route_clients, routes, check_ins, vendor_locations,
			order_items, orders, clients, products, vendors, users
			RESTART IDENTITY CASCADE`);
	}

	// ── Gestor ──────────────────────────────────────────────────────
	const [gestor] = await db
		.insert(schema.users)
		.values({
			name: "Fernanda Trivale",
			email: `gestor@${DOMAIN}`,
			passwordHash: await bcrypt.hash("trivale123", 10),
			role: "GESTOR",
		})
		.returning();

	// ── Vendedores ──────────────────────────────────────────────────
	const vendorHash = await bcrypt.hash("vendedor123", 10);
	const vendors = await db
		.insert(schema.vendors)
		.values(
			VENDORS.map((v) => ({
				...v,
				email: `${v.name.split(" ")[0].normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()}@${DOMAIN}`,
				passwordHash: vendorHash,
				joinedAt: addDays(today, -120),
			})),
		)
		.returning();

	// ── Produtos ────────────────────────────────────────────────────
	const products = await db
		.insert(schema.products)
		.values(PRODUCTS)
		.returning();

	// ── Clientes (6 por vendedor) ───────────────────────────────────
	const clientRows: (typeof schema.clients.$inferInsert)[] = [];
	let n = 0;
	for (const [segment, names] of Object.entries(SEGMENTS)) {
		for (const name of names) {
			const v = vendors[n % vendors.length];
			const pos = jitter();
			clientRows.push({
				name: `${name} ${SUFFIX[segment]}`,
				cnpj: `00.${String(100 + n).padStart(3, "0")}.${String(200 + n * 7).slice(-3)}/0001-${String(n).padStart(2, "0")}`,
				address: `${pick(STREETS)}, ${randInt(50, 1900)} – Itapetininga, SP`,
				city: "Itapetininga",
				state: "SP",
				phone: `(15) 3271-${String(1000 + n * 37).slice(-4)}`,
				email: `compras${n + 1}@clientes.${DOMAIN}`,
				segment,
				latitude: pos.lat,
				longitude: pos.lng,
				vendorId: v.id,
				createdAt: addDays(today, -100),
			});
			n++;
		}
	}
	const clients = await db
		.insert(schema.clients)
		.values(clientRows)
		.returning();
	console.log(
		`✓ gestor, ${vendors.length} vendedores, ${products.length} produtos, ${clients.length} clientes`,
	);

	// Totais acumulados
	const vStats = new Map(
		vendors.map((v) => [v.id, { xp: 0, sales: 0, revenue: 0 }]),
	);
	const cStats = new Map(
		clients.map((c) => [
			c.id,
			{
				orders: 0,
				revenue: 0,
				last: null as Date | null,
				status: "pendente" as string,
			},
		]),
	);

	const orderRows: (typeof schema.orders.$inferInsert & { id: string })[] = [];
	const itemRows: (typeof schema.orderItems.$inferInsert)[] = [];
	const checkinRows: (typeof schema.checkIns.$inferInsert)[] = [];
	const xpRows: (typeof schema.xpActivities.$inferInsert)[] = [];
	const routeRows: (typeof schema.routes.$inferInsert & { id: string })[] = [];
	const routeClientRows: (typeof schema.routeClients.$inferInsert)[] = [];
	const coffeeId = products[2].id;

	const makeOrder = (
		vendorId: string,
		clientId: string,
		when: Date,
		status: "confirmado" | "pendente" | "cancelado",
	) => {
		const id = crypto.randomUUID();
		const chosen = [...products]
			.sort(() => rand() - 0.5)
			.slice(0, randInt(2, 5));
		let total = 0;
		for (const p of chosen) {
			const quantity = p.id === coffeeId ? randInt(1, 3) : randInt(1, 6);
			const subtotal = round2(p.price * quantity);
			total += subtotal;
			itemRows.push({
				orderId: id,
				productId: p.id,
				quantity,
				unitPrice: p.price,
				subtotal,
			});
		}
		total = round2(total);
		orderRows.push({
			id,
			vendorId,
			clientId,
			total,
			status,
			createdAt: when,
			updatedAt: when,
			notes: rand() < 0.2 ? "Entregar pela manhã" : null,
		});
		if (status !== "cancelado") {
			const vs = vStats.get(vendorId)!;
			vs.sales++;
			vs.revenue += total;
			vs.xp += 50;
			const cs = cStats.get(clientId)!;
			cs.orders++;
			cs.revenue += total;
			if (!cs.last || when > cs.last) cs.last = when;
			xpRows.push({
				vendorId,
				type: "venda",
				description: "Pedido registrado",
				xpEarned: 50,
				createdAt: when,
			});
		}
		return total;
	};

	// ── 8 semanas de rotas, check-ins e pedidos ─────────────────────
	const demoVendorId = vendors[0].id; // Marcos: sem rota hoje, para criar ao vivo na demonstração
	for (let d = addDays(today, -56); d <= today; d = addDays(d, 1)) {
		if (!isWeekday(d)) continue;
		const isToday = d.getTime() === today.getTime();
		for (const v of vendors) {
			if (isToday && v.id === demoVendorId) continue;
			const mine = clients.filter((c) => c.vendorId === v.id);
			const dayIdx = Math.floor(
				(d.getTime() - addDays(today, -56).getTime()) / 864e5,
			);
			const stops = [0, 1, 2].map((k) => mine[(dayIdx * 3 + k) % mine.length]);
			const routeId = crypto.randomUUID();
			let visited = 0;
			let sales = 0;
			stops.forEach((c, i) => {
				const pending = isToday && i >= 1 + (vendors.indexOf(v) % 2);
				let status = "pendente";
				let checkInTime: Date | null = null;
				let visitReason:
					| "cliente_fechado"
					| "sem_interesse"
					| "vai_comprar_depois"
					| null = null;
				if (!pending) {
					checkInTime = at(d, 8 + i * 2, randInt(0, 59));
					visited++;
					checkinRows.push({
						vendorId: v.id,
						clientId: c.id,
						lat: c.latitude,
						lng: c.longitude,
						createdAt: checkInTime,
					});
					xpRows.push({
						vendorId: v.id,
						type: "checkin",
						description: `Check-in em ${c.name}`,
						xpEarned: 10,
						createdAt: checkInTime,
					});
					vStats.get(v.id)!.xp += 10;
					if (rand() < 0.68) {
						const st =
							rand() < 0.93
								? "confirmado"
								: rand() < 0.5
									? "pendente"
									: "cancelado";
						makeOrder(v.id, c.id, addDays(checkInTime, 0), st);
						if (st !== "cancelado") sales++;
						status = "venda_realizada";
					} else {
						status = "sem_venda";
						visitReason = pick([
							"cliente_fechado",
							"sem_interesse",
							"vai_comprar_depois",
						]);
					}
				}
				if (isToday) cStats.get(c.id)!.status = status;
				routeClientRows.push({
					routeId,
					clientId: c.id,
					order: i + 1,
					status: status as never,
					checkInTime,
					visitReason,
				});
			});
			routeRows.push({
				id: routeId,
				vendorId: v.id,
				date: at(d, 7, 30),
				status:
					visited === stops.length
						? "concluida"
						: visited > 0
							? "em_andamento"
							: "nao_iniciada",
				totalClients: stops.length,
				visitedClients: visited,
				salesMade: sales,
				createdAt: at(d, 7, 30),
			});
		}
	}

	const chunk = async <T>(rows: T[], fn: (r: T[]) => Promise<unknown>) => {
		for (let i = 0; i < rows.length; i += 200) await fn(rows.slice(i, i + 200));
	};
	await chunk(orderRows, (r) => db.insert(schema.orders).values(r));
	await chunk(itemRows, (r) => db.insert(schema.orderItems).values(r));
	await chunk(checkinRows, (r) => db.insert(schema.checkIns).values(r));
	await chunk(routeRows, (r) => db.insert(schema.routes).values(r));
	await chunk(routeClientRows, (r) => db.insert(schema.routeClients).values(r));
	console.log(
		`✓ ${routeRows.length} rotas, ${checkinRows.length} check-ins, ${orderRows.length} pedidos`,
	);

	// ── Metas (mês anterior e atual) ────────────────────────────────
	const goalRows: (typeof schema.goals.$inferInsert)[] = [];
	let goalsHitByVendor = new Map<string, { hit: number; total: number }>();
	for (const monthStart of [
		startOfMonth(addDays(startOfMonth(today), -1)),
		startOfMonth(today),
	]) {
		const monthEnd = endOfMonth(monthStart);
		for (const v of vendors) {
			const os = orderRows.filter(
				(o) =>
					o.vendorId === v.id &&
					o.status !== "cancelado" &&
					o.createdAt! >= monthStart &&
					o.createdAt! <= monthEnd,
			);
			const visits = checkinRows.filter(
				(c) =>
					c.vendorId === v.id &&
					c.createdAt! >= monthStart &&
					c.createdAt! <= monthEnd,
			).length;
			const revenue = round2(os.reduce((s, o) => s + o.total, 0));
			const targets = { receita: 40000, vendas: 40, visitas: 60 };
			const currents = { receita: revenue, vendas: os.length, visitas: visits };
			for (const type of ["receita", "vendas", "visitas"] as const) {
				goalRows.push({
					vendorId: v.id,
					period: "mensal",
					type,
					target: targets[type],
					current: currents[type],
					startDate: monthStart,
					endDate: monthEnd,
				});
				const g = goalsHitByVendor.get(v.id) ?? { hit: 0, total: 0 };
				g.total++;
				if (currents[type] >= targets[type]) g.hit++;
				goalsHitByVendor.set(v.id, g);
			}
		}
	}
	await db.insert(schema.goals).values(goalRows);

	// ── Missões ─────────────────────────────────────────────────────
	const wkStart = startOfWeek(today);
	const quests = await db
		.insert(schema.quests)
		.values(
			QUESTS.map((q) => ({
				...q,
				startDate: q.type === "unica" ? addDays(today, -14) : wkStart,
				endDate:
					q.type === "diaria"
						? at(today, 23, 59)
						: q.type === "semanal"
							? at(addDays(wkStart, 6), 23, 59)
							: addDays(today, 30),
			})),
		)
		.returning();
	const progressRows: (typeof schema.questProgress.$inferInsert)[] = [];
	for (const v of vendors) {
		const weekOrders = orderRows.filter(
			(o) =>
				o.vendorId === v.id &&
				o.status !== "cancelado" &&
				o.createdAt! >= wkStart,
		);
		const weekRevenue = weekOrders.reduce((s, o) => s + o.total, 0);
		const weekCoffee = itemRows
			.filter(
				(i) =>
					i.productId === coffeeId &&
					weekOrders.some((o) => o.id === i.orderId),
			)
			.reduce((s, i) => s + i.quantity, 0);
		const todayRoute = routeRows.find(
			(r) => r.vendorId === v.id && r.date >= today,
		);
		const values = [
			todayRoute?.status === "concluida" ? 1 : 0,
			weekOrders.length,
			round2(weekRevenue),
			weekCoffee,
			rand() < 0.3 ? 1 : 0,
		];
		quests.forEach((q, i) => {
			const completed = values[i] >= q.target;
			progressRows.push({
				questId: q.id,
				vendorId: v.id,
				current: Math.min(values[i], q.target),
				completed,
				completedAt: completed ? new Date() : null,
			});
			if (completed) vStats.get(v.id)!.xp += q.xpReward;
		});
	}
	await db.insert(schema.questProgress).values(progressRows);

	// ── Conquistas ──────────────────────────────────────────────────
	const achievements = await db
		.insert(schema.achievements)
		.values(ACHIEVEMENTS)
		.returning();
	const vaRows: (typeof schema.vendorAchievements.$inferInsert)[] = [];
	const ranking = [...vendors].sort(
		(a, b) => vStats.get(b.id)!.revenue - vStats.get(a.id)!.revenue,
	);
	for (const v of vendors) {
		vaRows.push({
			vendorId: v.id,
			achievementId: achievements[0].id,
			unlockedAt: addDays(today, -55),
		});
		vaRows.push({
			vendorId: v.id,
			achievementId: achievements[1].id,
			unlockedAt: addDays(today, -50),
		});
		vStats.get(v.id)!.xp += 150;
		if (checkinRows.filter((c) => c.vendorId === v.id).length >= 100) {
			vaRows.push({
				vendorId: v.id,
				achievementId: achievements[3].id,
				unlockedAt: addDays(today, -3),
			});
			vStats.get(v.id)!.xp += 200;
		}
	}
	vaRows.push({
		vendorId: ranking[0].id,
		achievementId: achievements[2].id,
		unlockedAt: startOfMonth(today),
	});
	vStats.get(ranking[0].id)!.xp += 300;
	await db.insert(schema.vendorAchievements).values(vaRows);
	await chunk(xpRows, (r) => db.insert(schema.xpActivities).values(r));

	// ── Notificações ────────────────────────────────────────────────
	const notifs = await db
		.insert(schema.notifications)
		.values([
			{
				title: "Campanha Semana do Café",
				message:
					"Nesta semana, cada caixa de café vendida conta para a missão especial. Bora vender!",
				type: "info",
				targetAll: true,
				sentById: gestor.id,
				sentAt: at(wkStart, 7, 0),
			},
			{
				title: "Parabéns pelo mês!",
				message: `${ranking[0].name} lidera o ranking de receita do mês. Excelente trabalho!`,
				type: "achievement",
				targetAll: true,
				sentById: gestor.id,
				sentAt: at(addDays(today, -2), 18, 0),
			},
			{
				title: "Estoque baixo de leite UHT",
				message: "Priorize outros laticínios até a reposição de sexta-feira.",
				type: "alert",
				targetAll: true,
				sentById: gestor.id,
				sentAt: at(addDays(today, -1), 9, 15),
			},
			{
				title: "Rotas do dia liberadas",
				message: "Confira sua rota no aplicativo antes de sair.",
				type: "route",
				targetAll: true,
				sentById: gestor.id,
				sentAt: at(today, 7, 30),
			},
		])
		.returning();
	await db
		.insert(schema.notificationRecipients)
		.values(
			notifs.flatMap((nt, i) =>
				vendors.map((v) => ({
					notificationId: nt.id,
					vendorId: v.id,
					readAt: i < 2 ? addDays(nt.sentAt, 0) : null,
				})),
			),
		);

	// ── Última posição dos vendedores (mapa ao vivo) ────────────────
	await db
		.insert(schema.vendorLocations)
		.values(
			vendors.map((v) => ({
				vendorId: v.id,
				...jitter(0.04),
				updatedAt: new Date(),
			})),
		);

	// ── Totais de vendedores e clientes ─────────────────────────────
	for (const v of vendors) {
		const s = vStats.get(v.id)!;
		const g = goalsHitByVendor.get(v.id)!;
		await db
			.update(schema.vendors)
			.set({
				xp: s.xp,
				level: Math.floor(s.xp / 1000) + 1,
				totalSales: s.sales,
				totalRevenue: round2(s.revenue),
				goalsHit: g.hit,
				goalsTotal: g.total,
			})
			.where(sql`${schema.vendors.id} = ${v.id}`);
	}
	for (const c of clients) {
		const s = cStats.get(c.id)!;
		await db
			.update(schema.clients)
			.set({
				totalOrders: s.orders,
				totalRevenue: round2(s.revenue),
				lastOrderDate: s.last,
				status: s.status as never,
			})
			.where(sql`${schema.clients.id} = ${c.id}`);
	}

	console.log("✓ metas, missões, conquistas, notificações e localizações");
	console.log("\nAcessos de demonstração:");
	console.log(`  Gestor (painel):  gestor@${DOMAIN} / trivale123`);
	console.log(
		`  Vendedor (app):   marcos@${DOMAIN} / vendedor123  (sem rota hoje: criar ao vivo)`,
	);
	console.log(`  Demais vendedores: <nome>@${DOMAIN} / vendedor123`);
}

main()
	.then(() => pool.end())
	.catch(async (e) => {
		console.error("❌ Seed falhou:", e);
		await pool.end();
		process.exit(1);
	});
