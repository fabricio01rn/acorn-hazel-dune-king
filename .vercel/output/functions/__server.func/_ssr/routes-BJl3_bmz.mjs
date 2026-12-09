import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Crosshair, c as Bluetooth, i as LocateFixed, o as Cpu, r as Radio, s as Compass, t as Wrench } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BJl3_bmz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PLACES = [
	{
		id: "copa",
		name: "Copacabana",
		lat: -22.9711,
		lon: -43.1823
	},
	{
		id: "pao",
		name: "Pão de Açúcar",
		lat: -22.9486,
		lon: -43.1566
	},
	{
		id: "cristo",
		name: "Cristo Redentor",
		lat: -22.9519,
		lon: -43.2105
	},
	{
		id: "maraca",
		name: "Maracanã",
		lat: -22.9122,
		lon: -43.2302
	},
	{
		id: "sdumont",
		name: "Santos Dumont",
		lat: -22.9101,
		lon: -43.1632
	},
	{
		id: "niteroi",
		name: "Niterói",
		lat: -22.9068,
		lon: -43.1245
	}
];
var DEFAULT_ME = {
	lat: PLACES[0].lat,
	lon: PLACES[0].lon
};
var DEFAULT_PARTNER = {
	lat: PLACES[1].lat,
	lon: PLACES[1].lon
};
var PARTS = [
	{
		id: "mcu",
		name: "Microcontrolador",
		model: "ESP32-C3 SuperMini",
		specs: "22,52 × 18,0 × 11,5 mm · RISC-V 160 MHz · Wi-Fi + BLE 5.0 · ME6211 3,3 V",
		role: "Recebe o pacote BLE, lê a bússola por I2C, calcula rota e desenha o radar no SPI."
	},
	{
		id: "lcd",
		name: "Display redondo",
		model: "IPS 1,28\" GC9A01",
		specs: "PCB 45,5 × 48,0 mm · área ativa Ø 32,4 mm · 240×240 · SPI · sem pino BLK",
		role: "Mostra o radar verde, a seta, a distância e o alerta vermelho de ping."
	},
	{
		id: "compass",
		name: "Bússola magnética",
		model: "GY-273 (QMC5883L)",
		specs: "13,5 × 18,5 mm · I2C 3,3 V · SDA GPIO 8 · SCL GPIO 9",
		role: "Dá o norte magnético para a seta descontar a frente física do distintivo."
	},
	{
		id: "bat",
		name: "Bateria",
		model: "LiPo SD 503035",
		specs: "5,0 × 30,0 × 35,0 mm · 3,7 V · 500 mAh · vermelho +, preto −, branco NTC",
		role: "Alimenta o conjunto direto no pino 5 V do ESP32, sem conversor MT3608."
	},
	{
		id: "chg",
		name: "Carregador",
		model: "TP4056 USB-C (HW-373 V1.2)",
		specs: "17,2 × 26,2 mm · entrada 5 V · proteção de carga, descarga e curto",
		role: "Recarrega a 503035 na base dupla ou pelo USB-C lateral."
	},
	{
		id: "sw",
		name: "Chave liga/desliga",
		model: "SS12D00G3",
		specs: "Corpo 8,5 × 3,7 mm · SPDT · 3 terminais",
		role: "Interrompe o positivo entre o OUT+ do TP4056 e o pino 5 V do ESP32-C3."
	},
	{
		id: "bz",
		name: "Alerta sonoro",
		model: "Buzzer passivo 12 mm",
		specs: "Ø 12,0 × 9,5 mm · 3,3 V PWM",
		role: "Som de arranque e bipe agudo quando o parceiro aciona o ping."
	},
	{
		id: "wire",
		name: "Cabeamento",
		model: "Jumpers Dupont fêmea-fêmea",
		specs: "24 AWG · 12 cm · terminal de 6 mm · kit de 20",
		role: "Interliga os módulos. As capas pretas saem nos pinos verticais do SuperMini."
	}
];
var FLOW = [
	{
		n: "01",
		title: "O celular lê o próprio GPS",
		body: "Cada Android publica latitude e longitude no Firebase Realtime Database, no nó Encanador_01 ou Encanador_02."
	},
	{
		n: "02",
		title: "O app monta o pacote e manda por BLE",
		body: "Lê a posição do parceiro e transmite MINHA_LAT, MINHA_LON, ALVO_LAT, ALVO_LON, PING ao distintivo, via NimBLE."
	},
	{
		n: "03",
		title: "O distintivo aponta",
		body: "O ESP32-C3 aplica Haversine e o azimute verdadeiro, subtrai a bússola e gira a seta verde na direção física do parceiro."
	}
];
var BENCH_TOOLS = [
	"Ferro de 30 W a 60 W, ponta fina, estanho com fluxo",
	"Termo-retrátil 1,5 mm e 2,0 mm — fio branco da bateria, emendas em Y de 3,3 V e GND, terminais sem capa",
	"Fita Kapton e dupla-face espuma para bússola e bateria",
	"Alicate de corte rente, bico fino e estilete para soltar as capas Dupont",
	"Multímetro: 3,7 V a 4,2 V na saída do TP4056 e continuidade antes de ligar o ESP32"
];
var PRINT_TOOLS = [
	"Creality Ender 3 V3 SE, mesa 220 × 220 mm",
	"Filamento PETG — a trava twist-lock de 45° e o pino-trava pedem mais resistência que PLA",
	"Espátula, lixa grão 400 ou escareador nos canais do twist-lock e no furo do pino"
];
var FILES = [
	{
		group: "Firmware · Arduino IDE",
		items: ["calibracao_bussola_qmc5883l.ino — eixos X/Y/Z nos GPIO 8 e 9", "distintivo_encanador_definitivo.ino — LovyanGFX, QMC5883LCompass e NimBLE-Arduino"]
	},
	{
		group: "Android · MIT App Inventor",
		items: ["Extensão edu.mit.appinventor.ble-20240822.aix", "Firebase com regras só nos nós Encanador_01 e Encanador_02"]
	},
	{
		group: "3D · STL manifold v3",
		items: [
			"Carcaça frontal",
			"Tampa traseira twist-lock",
			"Pino-trava puxável",
			"Base dupla de carregamento"
		]
	}
];
var NETS = [
	{
		from: "QMC5883L SDA",
		to: "GPIO 8",
		note: "I2C confirmado na calibração"
	},
	{
		from: "QMC5883L SCL",
		to: "GPIO 9",
		note: "I2C confirmado na calibração"
	},
	{
		from: "QMC5883L VCC / GND",
		to: "3,3 V / GND",
		note: "Emenda em Y com termo-retrátil"
	},
	{
		from: "GC9A01 VCC / GND",
		to: "3,3 V / GND",
		note: "Placa de 7 pinos a 90°. Sem BLK."
	},
	{
		from: "GC9A01 CLK, DIN, DC, CS, RST",
		to: "SPI do firmware",
		note: "Pinos no distintivo_encanador_definitivo.ino — não inventar GPIO aqui"
	},
	{
		from: "Buzzer +",
		to: "GPIO PWM 3,3 V",
		note: "Pino definido no .ino"
	},
	{
		from: "Buzzer −",
		to: "GND",
		note: "Passivo, onda quadrada"
	},
	{
		from: "LiPo vermelho / preto",
		to: "TP4056 B+ / B−",
		note: "503035 com BMS"
	},
	{
		from: "LiPo branco (NTC)",
		to: "Isolado",
		note: "Não conectar. Termo-retrátil."
	},
	{
		from: "TP4056 OUT+",
		to: "SS12D00G3",
		note: "A chave corta o positivo"
	},
	{
		from: "Chave, lado da carga",
		to: "ESP32 pino 5 V",
		note: "Sem MT3608"
	},
	{
		from: "TP4056 OUT−",
		to: "GND do ESP32",
		note: "Comum do sistema"
	}
];
var CAL_STEPS = [
	"Grave calibracao_bussola_qmc5883l.ino com SDA no GPIO 8 e SCL no GPIO 9.",
	"Gire o distintivo em oito, devagar, nos três eixos, longe de mesa de metal e do ferro de solda.",
	"Anote os mínimos e máximos de X, Y e Z e passe os offsets para o firmware definitivo.",
	"Confira neste console: mesma dupla de coordenadas deve dar o mesmo azimute do serial."
];
function BenchView() {
	const [milliamps, setMilliamps] = (0, import_react.useState)(120);
	const hours = 500 / milliamps;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "kicker",
						children: "500 mAh"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 font-display text-2xl",
						children: "Conta da carga"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-muted",
						children: "O dossiê estima 110 a 130 mA no conjunto. A autonomia é capacidade dividida pela corrente, sem contar o corte do BMS."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 flex flex-col gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "kicker",
							children: [
								"Corrente média · ",
								milliamps,
								" mA"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "dial",
							type: "range",
							min: 80,
							max: 180,
							step: 5,
							value: milliamps,
							"aria-valuemin": 80,
							"aria-valuemax": 180,
							"aria-valuenow": milliamps,
							"aria-label": "Corrente média em miliampères",
							onChange: (event) => setMilliamps(Number(event.target.value))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "num mt-3 text-4xl",
						children: [hours.toLocaleString("pt-BR", {
							minimumFractionDigits: 1,
							maximumFractionDigits: 1
						}), " h"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted",
						children: "Em 110 mA dá cerca de 4,5 h. Em 130 mA, cerca de 3,8 h. A faixa do dossiê fecha."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "kicker",
						children: "Netlist"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 font-display text-2xl",
						children: "O que já está definido"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-muted",
						children: "GPIO 8 e 9 saem do sketch de calibração. Os pinos SPI do GC9A01 ficam no firmware definitivo — esta lista não inventa número de pino."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 flex flex-col gap-3",
						children: NETS.map((net) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-2xl border border-border bg-bg p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-lg font-bold",
									children: net.from
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "num text-base",
									children: net.to
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted",
									children: net.note
								})
							]
						}, net.from))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "kicker",
						children: "QMC5883L"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 font-display text-2xl",
						children: "Calibração da bússola"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-4 flex flex-col gap-3",
						children: CAL_STEPS.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "num",
								children: index + 1
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: step })]
						}, step))
					})
				]
			})
		]
	});
}
function CoordField({ label, value, kind, onCommit }) {
	const [text, setText] = (0, import_react.useState)(() => value.toFixed(6));
	const [focused, setFocused] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!focused) setText(value.toFixed(6));
	}, [value, focused]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex flex-col gap-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "kicker",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: "field",
			inputMode: "decimal",
			autoComplete: "off",
			spellCheck: false,
			value: text,
			"aria-label": label,
			onFocus: () => setFocused(true),
			onChange: (event) => setText(event.target.value),
			onBlur: () => {
				setFocused(false);
				const parsed = Number(text.replace(",", "."));
				const limit = kind === "lat" ? 90 : 180;
				if (Number.isFinite(parsed) && Math.abs(parsed) <= limit) onCommit(parsed);
				else setText(value.toFixed(6));
			}
		})]
	});
}
function DossierView() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "kicker",
						children: "Arquitetura"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 font-display text-2xl",
						children: "Dois distintivos, um alvo"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-muted",
						children: "Cada distintivo é um rastreador direcional. O celular publica o GPS, o Firebase troca as coordenadas e o BLE entrega o pacote ao ESP32-C3. A seta na tela redonda aponta para o parceiro no mundo real, não para o norte do mapa."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-4 flex flex-col gap-3",
						children: FLOW.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-3 rounded-2xl border border-border bg-bg p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "num text-xl",
								children: step.n
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-lg font-bold",
								children: step.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted",
								children: step.body
							})] })]
						}, step.n))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "kicker",
						children: "Por distintivo"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 font-display text-2xl",
						children: "Componentes"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 flex flex-col gap-3",
						children: PARTS.map((part) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-2xl border border-border bg-bg p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "kicker",
									children: part.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-xl font-bold text-primary",
									children: part.model
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 font-mono text-sm text-muted",
									children: part.specs
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2",
									children: part.role
								})
							]
						}, part.id))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "kicker",
						children: "Autonomia"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 font-display text-2xl",
						children: "3,5 a 4,5 horas"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-muted",
						children: "LiPo de 500 mAh com o conjunto em 110 a 130 mA — ESP32-C3 em BLE, tela IPS 1,28\" e bússola. Na bancada dá para variar a corrente e ver a conta."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-4 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "kicker",
							children: "Bancada"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-1 font-display text-2xl",
							children: "Solda"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 flex flex-col gap-2 text-muted",
							children: BENCH_TOOLS.map((tool) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "border-t border-border pt-2",
								children: tool
							}, tool))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "kicker",
							children: "Ender 3 V3 SE"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-1 font-display text-2xl",
							children: "Impressão"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 flex flex-col gap-2 text-muted",
							children: PRINT_TOOLS.map((tool) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "border-t border-border pt-2",
								children: tool
							}, tool))
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "kicker",
						children: "Arquivos do projeto"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 font-display text-2xl",
						children: "Firmware, app e STL"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 grid gap-4 md:grid-cols-3",
						children: FILES.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-lg font-bold",
							children: group.group
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 flex flex-col gap-2 text-muted",
							children: group.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item))
						})] }, group.group))
					})
				]
			})
		]
	});
}
var EARTH_M = 6371e3;
function haversine(a, b) {
	const φ1 = a.lat * Math.PI / 180;
	const φ2 = b.lat * Math.PI / 180;
	const Δφ = (b.lat - a.lat) * Math.PI / 180;
	const Δλ = (b.lon - a.lon) * Math.PI / 180;
	const h = Math.sin(Δφ / 2) ** 2 + Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;
	return 2 * EARTH_M * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}
/** Azimute verdadeiro, graus a partir do norte, sentido horário. */
function bearing(a, b) {
	const φ1 = a.lat * Math.PI / 180;
	const φ2 = b.lat * Math.PI / 180;
	const Δλ = (b.lon - a.lon) * Math.PI / 180;
	const y = Math.sin(Δλ) * Math.cos(φ2);
	const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
	return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}
/** Seta do distintivo: azimute real menos a proa da bússola. 0 = frente. */
function relativeBearing(azimuth, heading) {
	return (azimuth - heading + 360) % 360;
}
function formatDistance(meters) {
	if (!Number.isFinite(meters)) return "—";
	if (meters < 1e3) return `${Math.round(meters)} m`;
	return `${(meters / 1e3).toLocaleString("pt-BR", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	})} km`;
}
function formatDeg(deg) {
	if (!Number.isFinite(deg)) return "—";
	return `${Math.round((deg + 360) % 360)}°`;
}
function cardinal(deg) {
	return [
		"N",
		"NE",
		"L",
		"SE",
		"S",
		"SO",
		"O",
		"NO"
	][Math.round((deg % 360 + 360) % 360 / 45) % 8] ?? "N";
}
function relativePhrase(rel) {
	const a = (rel % 360 + 360) % 360;
	if (a < 15 || a >= 345) return "Parceiro à frente";
	if (a < 60) return "À frente, à direita";
	if (a < 120) return "À direita";
	if (a < 165) return "Atrás, à direita";
	if (a < 195) return "Parceiro atrás";
	if (a < 240) return "Atrás, à esquerda";
	if (a < 300) return "À esquerda";
	return "À frente, à esquerda";
}
function blePacket(me, target, ping) {
	const f = (n) => n.toFixed(6);
	return `${f(me.lat)},${f(me.lon)},${f(target.lat)},${f(target.lon)},${ping ? 1 : 0}`;
}
/** Enquadra os pontos sem distorcer graus (corrige a convergência do meridiano). */
function fitBounds(points, aspect) {
	const lat0 = points.reduce((sum, p) => sum + p.lat, 0) / points.length;
	const cos = Math.max(.2, Math.cos(lat0 * Math.PI / 180));
	let minX = Infinity;
	let maxX = -Infinity;
	let minY = Infinity;
	let maxY = -Infinity;
	for (const p of points) {
		const x = p.lon * cos;
		minX = Math.min(minX, x);
		maxX = Math.max(maxX, x);
		minY = Math.min(minY, p.lat);
		maxY = Math.max(maxY, p.lat);
	}
	const cx = (minX + maxX) / 2;
	const cy = (minY + maxY) / 2;
	let halfW = Math.max((maxX - minX) / 2, .006 * cos) * 1.55;
	let halfH = Math.max((maxY - minY) / 2, .006) * 1.55;
	const safeAspect = Math.max(.4, aspect);
	if (halfW / halfH > safeAspect) halfH = halfW / safeAspect;
	else halfW = halfH * safeAspect;
	return {
		north: cy + halfH,
		south: cy - halfH,
		west: (cx - halfW) / cos,
		east: (cx + halfW) / cos
	};
}
function project(p, bounds, width, height) {
	return {
		x: (p.lon - bounds.west) / (bounds.east - bounds.west) * width,
		y: (bounds.north - p.lat) / (bounds.north - bounds.south) * height
	};
}
function unproject(x, y, bounds, width, height) {
	return {
		lon: bounds.west + x / width * (bounds.east - bounds.west),
		lat: bounds.north - y / height * (bounds.north - bounds.south)
	};
}
function paintVar(name, fallback) {
	return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}
function FieldPlot({ me, partner, meId, moveTarget, onMove }) {
	const canvasRef = (0, import_react.useRef)(null);
	const dragRef = (0, import_react.useRef)(null);
	const boundsRef = (0, import_react.useRef)(null);
	const offsetRef = (0, import_react.useRef)({
		x: 0,
		y: 0
	});
	const propsRef = (0, import_react.useRef)({
		me,
		partner,
		meId,
		onMove,
		moveTarget
	});
	propsRef.current = {
		me,
		partner,
		meId,
		onMove,
		moveTarget
	};
	const paint = (0, import_react.useCallback)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const { me: a, partner: b, meId: id } = propsRef.current;
		const rect = canvas.getBoundingClientRect();
		if (rect.width < 2 || rect.height < 2) return;
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const w = Math.floor(rect.width * dpr);
		const h = Math.floor(rect.height * dpr);
		if (canvas.width !== w || canvas.height !== h) {
			canvas.width = w;
			canvas.height = h;
		}
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		let bounds = boundsRef.current;
		if (!dragRef.current || !bounds) {
			bounds = fitBounds([a, b], rect.width / rect.height);
			boundsRef.current = bounds;
		}
		const green = paintVar("--color-primary", "#3ee87a");
		const fg = paintVar("--color-fg", "#e8f6ea");
		const muted = paintVar("--color-muted", "#8eae96");
		const bg = paintVar("--color-bg", "#07110c");
		const border = paintVar("--color-border", "#234232");
		ctx.clearRect(0, 0, w, h);
		ctx.fillStyle = bg;
		ctx.fillRect(0, 0, w, h);
		const latSpan = bounds.north - bounds.south;
		const step = latSpan > .4 ? .1 : latSpan > .12 ? .05 : latSpan > .04 ? .01 : .005;
		ctx.strokeStyle = border;
		ctx.fillStyle = muted;
		ctx.lineWidth = dpr;
		ctx.font = `${Math.floor(11 * dpr)}px "Share Tech Mono", ui-monospace, monospace`;
		const latStart = Math.ceil(bounds.south / step) * step;
		for (let lat = latStart; lat < bounds.north; lat += step) {
			const y = project({
				lat,
				lon: bounds.west
			}, bounds, w, h).y;
			ctx.globalAlpha = .7;
			ctx.beginPath();
			ctx.moveTo(0, y);
			ctx.lineTo(w, y);
			ctx.stroke();
			ctx.globalAlpha = 1;
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillText(lat.toFixed(3), 8 * dpr, y + 4 * dpr);
		}
		const lonStart = Math.ceil(bounds.west / step) * step;
		for (let lon = lonStart; lon < bounds.east; lon += step) {
			const x = project({
				lat: bounds.north,
				lon
			}, bounds, w, h).x;
			ctx.globalAlpha = .7;
			ctx.beginPath();
			ctx.moveTo(x, 0);
			ctx.lineTo(x, h);
			ctx.stroke();
			ctx.globalAlpha = 1;
			ctx.textAlign = "center";
			ctx.textBaseline = "bottom";
			ctx.fillText(lon.toFixed(3), x, h - 6 * dpr);
		}
		const pa = project(a, bounds, w, h);
		const pb = project(b, bounds, w, h);
		ctx.strokeStyle = green;
		ctx.setLineDash([6 * dpr, 6 * dpr]);
		ctx.lineWidth = 1.5 * dpr;
		ctx.beginPath();
		ctx.moveTo(pa.x, pa.y);
		ctx.lineTo(pb.x, pb.y);
		ctx.stroke();
		ctx.setLineDash([]);
		ctx.font = `${Math.floor(13 * dpr)}px Rajdhani, sans-serif`;
		ctx.textAlign = "left";
		ctx.textBaseline = "bottom";
		ctx.fillStyle = muted;
		for (const place of PLACES) {
			if (place.lat <= bounds.south || place.lat >= bounds.north || place.lon <= bounds.west || place.lon >= bounds.east) continue;
			const spot = project(place, bounds, w, h);
			ctx.beginPath();
			ctx.arc(spot.x, spot.y, 2.5 * dpr, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillText(place.name, spot.x + 6 * dpr, spot.y - 4 * dpr);
		}
		drawMark(ctx, pb, `EN-${id === "01" ? "02" : "01"}`, false, dpr, green, fg, bg);
		drawMark(ctx, pa, `EN-${id}`, true, dpr, green, fg, bg);
	}, []);
	(0, import_react.useEffect)(() => {
		paint();
	}, [
		paint,
		me,
		partner,
		meId
	]);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const observer = new ResizeObserver(() => {
			if (!dragRef.current) {
				boundsRef.current = null;
				paint();
			}
		});
		observer.observe(canvas);
		return () => observer.disconnect();
	}, [paint]);
	const moveAt = (who, localX, localY) => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const rect = canvas.getBoundingClientRect();
		const { me: a, partner: b, onMove: commit } = propsRef.current;
		const next = unproject(localX, localY, boundsRef.current ?? fitBounds([a, b], rect.width / Math.max(rect.height, 1)), rect.width, rect.height);
		commit(who, {
			lat: Math.min(85, Math.max(-85, next.lat)),
			lon: Math.min(180, Math.max(-180, next.lon))
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref: canvasRef,
		className: "plot border border-border bg-bg",
		"aria-label": "Plotador de coordenadas. Arraste os marcadores ou toque o mapa para posicionar o alvo escolhido.",
		onPointerDown: (event) => {
			const canvas = canvasRef.current;
			if (!canvas) return;
			const rect = canvas.getBoundingClientRect();
			const x = event.clientX - rect.left;
			const y = event.clientY - rect.top;
			const { me: a, partner: b, moveTarget: target } = propsRef.current;
			const bounds = boundsRef.current ?? fitBounds([a, b], rect.width / Math.max(rect.height, 1));
			boundsRef.current = bounds;
			const pa = project(a, bounds, rect.width, rect.height);
			const pb = project(b, bounds, rect.width, rect.height);
			const dMe = Math.hypot(x - pa.x, y - pa.y);
			const dPa = Math.hypot(x - pb.x, y - pb.y);
			let who = target;
			if (dMe < 36 && dMe <= dPa) {
				who = "me";
				offsetRef.current = {
					x: x - pa.x,
					y: y - pa.y
				};
			} else if (dPa < 36) {
				who = "partner";
				offsetRef.current = {
					x: x - pb.x,
					y: y - pb.y
				};
			} else {
				offsetRef.current = {
					x: 0,
					y: 0
				};
				moveAt(who, x, y);
			}
			dragRef.current = who;
			canvas.setPointerCapture(event.pointerId);
		},
		onPointerMove: (event) => {
			if (!dragRef.current) return;
			const canvas = canvasRef.current;
			if (!canvas) return;
			const rect = canvas.getBoundingClientRect();
			moveAt(dragRef.current, event.clientX - rect.left - offsetRef.current.x, event.clientY - rect.top - offsetRef.current.y);
		},
		onPointerUp: () => {
			dragRef.current = null;
			boundsRef.current = null;
			paint();
		},
		onPointerCancel: () => {
			dragRef.current = null;
			boundsRef.current = null;
			paint();
		}
	});
}
function drawMark(ctx, point, label, filled, dpr, green, fg, bg) {
	ctx.beginPath();
	ctx.lineWidth = 2 * dpr;
	ctx.strokeStyle = green;
	ctx.fillStyle = filled ? green : bg;
	ctx.arc(point.x, point.y, 9 * dpr, 0, Math.PI * 2);
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = fg;
	ctx.font = `700 ${Math.floor(12 * dpr)}px Rajdhani, sans-serif`;
	ctx.textAlign = "center";
	ctx.textBaseline = "top";
	ctx.fillText(label, point.x, point.y + 14 * dpr);
}
function cssVar(name, fallback) {
	if (typeof window === "undefined") return fallback;
	return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}
function RadarFace({ powered, booting, bootLabel, distanceLabel, relativeDeg, headingDeg, alerting, targetCallsign, phrase }) {
	const canvasRef = (0, import_react.useRef)(null);
	const stateRef = (0, import_react.useRef)({
		powered,
		booting,
		relativeDeg,
		headingDeg,
		alerting
	});
	stateRef.current = {
		powered,
		booting,
		relativeDeg,
		headingDeg,
		alerting
	};
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		let frame = 0;
		let sweep = 0;
		let stopped = false;
		const draw = () => {
			if (stopped) return;
			const parent = canvas.parentElement;
			const size = parent ? Math.min(parent.clientWidth, parent.clientHeight) : 320;
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			const px = Math.max(32, Math.floor(size * dpr));
			if (canvas.width !== px || canvas.height !== px) {
				canvas.width = px;
				canvas.height = px;
			}
			const ctx = canvas.getContext("2d");
			if (!ctx) return;
			const live = stateRef.current;
			const green = cssVar("--color-primary", "#3ee87a");
			const dim = cssVar("--color-primary-dim", "#1c6b3c");
			const alertC = cssVar("--color-alert", "#ff4d5e");
			const fg = cssVar("--color-fg", "#e8f6ea");
			const bg = cssVar("--color-bg", "#07110c");
			const border = cssVar("--color-border", "#234232");
			const w = canvas.width;
			const cx = w / 2;
			const cy = w / 2;
			const r = w * .46;
			ctx.clearRect(0, 0, w, w);
			ctx.fillStyle = bg;
			ctx.beginPath();
			ctx.arc(cx, cy, r, 0, Math.PI * 2);
			ctx.fill();
			ctx.strokeStyle = live.powered ? dim : border;
			ctx.lineWidth = Math.max(1, w * .004);
			ctx.globalAlpha = live.powered ? 1 : .55;
			for (const k of [
				.34,
				.67,
				1
			]) {
				ctx.beginPath();
				ctx.arc(cx, cy, r * k, 0, Math.PI * 2);
				ctx.stroke();
			}
			for (let d = 0; d < 360; d += 10) {
				const a = (d - 90) * Math.PI / 180;
				const inner = r * (d % 30 === 0 ? .88 : .94);
				ctx.beginPath();
				ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
				ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
				ctx.stroke();
			}
			ctx.globalAlpha = 1;
			if (live.powered) {
				if (!live.booting && !reduce) sweep = (sweep + .015) % (Math.PI * 2);
				ctx.save();
				ctx.translate(cx, cy);
				ctx.rotate(reduce ? -Math.PI / 2 : sweep);
				ctx.beginPath();
				ctx.moveTo(0, 0);
				ctx.arc(0, 0, r * .98, -.42, 0);
				ctx.closePath();
				ctx.fillStyle = live.alerting ? "rgba(255, 77, 94, 0.18)" : "rgba(62, 232, 122, 0.16)";
				ctx.fill();
				ctx.restore();
				const north = (-live.headingDeg - 90) * Math.PI / 180;
				ctx.fillStyle = fg;
				ctx.font = `${Math.floor(w * .05)}px "Share Tech Mono", ui-monospace, monospace`;
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				ctx.fillText("N", cx + Math.cos(north) * r * .76, cy + Math.sin(north) * r * .76);
				if (!live.booting) {
					ctx.save();
					ctx.translate(cx, cy);
					ctx.rotate(live.relativeDeg * Math.PI / 180);
					ctx.fillStyle = green;
					ctx.beginPath();
					ctx.moveTo(0, -r * .58);
					ctx.lineTo(r * .085, -r * .18);
					ctx.lineTo(r * .032, -r * .18);
					ctx.lineTo(r * .032, r * .2);
					ctx.lineTo(-r * .032, r * .2);
					ctx.lineTo(-r * .032, -r * .18);
					ctx.lineTo(-r * .085, -r * .18);
					ctx.closePath();
					ctx.fill();
					ctx.restore();
				}
				ctx.fillStyle = live.alerting ? alertC : green;
				ctx.beginPath();
				ctx.arc(cx, cy, Math.max(3, w * .016), 0, Math.PI * 2);
				ctx.fill();
			}
			ctx.fillStyle = fg;
			ctx.beginPath();
			ctx.moveTo(cx, cy - r - w * .01);
			ctx.lineTo(cx - w * .02, cy - r + w * .018);
			ctx.lineTo(cx + w * .02, cy - r + w * .018);
			ctx.closePath();
			ctx.fill();
			frame = requestAnimationFrame(draw);
		};
		frame = requestAnimationFrame(draw);
		return () => {
			stopped = true;
			cancelAnimationFrame(frame);
		};
	}, []);
	const label = powered ? `Tela do distintivo apontando para ${targetCallsign}. ${phrase}. ${distanceLabel}.` : "Tela do distintivo desligada.";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto w-full max-w-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "kicker mb-2 text-center",
			children: "Frente do distintivo"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `bezel relative aspect-square w-full p-5 ${alerting && powered ? "bezel-alert" : ""}`,
			role: "img",
			"aria-label": label,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative h-full w-full",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
					ref: canvasRef,
					className: "absolute inset-0 h-full w-full"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-none absolute inset-0",
					children: [
						powered && booting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "num absolute inset-0 flex items-center justify-center text-xl",
							children: bootLabel
						}) : null,
						powered && !booting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `num absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-surface px-3 py-1 text-2xl ${alerting ? "num-alert" : ""}`,
							children: distanceLabel
						}) : null,
						!powered ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "absolute inset-0 flex items-center justify-center font-display text-2xl font-bold text-muted",
							children: "Desligado"
						}) : null
					]
				})]
			})
		})]
	});
}
var ctx = null;
function context() {
	if (typeof window === "undefined") return null;
	const AC = window.AudioContext || window.webkitAudioContext;
	if (!AC) return null;
	if (!ctx) ctx = new AC();
	if (ctx.state === "suspended") ctx.resume();
	return ctx;
}
function tone(audio, frequency, start, duration, gainValue) {
	const osc = audio.createOscillator();
	const gain = audio.createGain();
	osc.type = "square";
	osc.frequency.setValueAtTime(frequency, start);
	gain.gain.setValueAtTime(gainValue, start);
	gain.gain.exponentialRampToValueAtTime(1e-4, start + duration);
	osc.connect(gain);
	gain.connect(audio.destination);
	osc.start(start);
	osc.stop(start + duration + .02);
}
function playBoot() {
	const audio = context();
	if (!audio) return;
	const t = audio.currentTime;
	tone(audio, 660, t, .09, .03);
	tone(audio, 990, t + .1, .09, .03);
	tone(audio, 1480, t + .2, .14, .035);
}
function playPing() {
	const audio = context();
	if (!audio) return;
	const t = audio.currentTime;
	tone(audio, 2400, t, .07, .04);
	tone(audio, 2400, t + .14, .07, .04);
	tone(audio, 2400, t + .28, .11, .045);
}
var BOOT = [
	"3V3 OK",
	"QMC5883L",
	"NIMBLE",
	"HAVERSINE"
];
function near(a, b) {
	return Math.abs(a.lat - b.lat) < 4e-4 && Math.abs(a.lon - b.lon) < 4e-4;
}
function Console() {
	const [tab, setTab] = (0, import_react.useState)("op");
	const [powered, setPowered] = (0, import_react.useState)(true);
	const [booting, setBooting] = (0, import_react.useState)(false);
	const [bootStep, setBootStep] = (0, import_react.useState)(0);
	const [meId, setMeId] = (0, import_react.useState)("01");
	const [me, setMe] = (0, import_react.useState)(DEFAULT_ME);
	const [partner, setPartner] = (0, import_react.useState)(DEFAULT_PARTNER);
	const [heading, setHeading] = (0, import_react.useState)(0);
	const [compassMode, setCompassMode] = (0, import_react.useState)("manual");
	const [moveTarget, setMoveTarget] = (0, import_react.useState)("partner");
	const [gps, setGps] = (0, import_react.useState)("idle");
	const [accuracy, setAccuracy] = (0, import_react.useState)(null);
	const [soundOn, setSoundOn] = (0, import_react.useState)(true);
	const [alertUntil, setAlertUntil] = (0, import_react.useState)(0);
	const [now, setNow] = (0, import_react.useState)(0);
	const [copied, setCopied] = (0, import_react.useState)(false);
	const gpsWatch = (0, import_react.useRef)(null);
	const compassOn = (0, import_react.useRef)(false);
	const orientationRef = (0, import_react.useRef)(() => {});
	const orientationListener = (0, import_react.useRef)(null);
	const partnerId = meId === "01" ? "02" : "01";
	const distance = haversine(me, partner);
	const azimuth = bearing(me, partner);
	const relative = relativeBearing(azimuth, heading);
	const phrase = relativePhrase(relative);
	const alerting = powered && alertUntil > now;
	const packet = (0, import_react.useMemo)(() => blePacket(me, partner, alerting), [
		me,
		partner,
		alerting
	]);
	(0, import_react.useEffect)(() => {
		if (!booting) return;
		if (bootStep >= BOOT.length) {
			setBooting(false);
			return;
		}
		const timer = window.setTimeout(() => setBootStep((step) => step + 1), 520);
		return () => window.clearTimeout(timer);
	}, [booting, bootStep]);
	(0, import_react.useEffect)(() => {
		if (alertUntil <= Date.now()) return;
		const timer = window.setInterval(() => setNow(Date.now()), 120);
		return () => window.clearInterval(timer);
	}, [alertUntil]);
	(0, import_react.useEffect)(() => {
		orientationRef.current = (event) => {
			const apple = event;
			if (typeof apple.webkitCompassHeading === "number" && !Number.isNaN(apple.webkitCompassHeading)) {
				setHeading(apple.webkitCompassHeading);
				setCompassMode("absolute");
				return;
			}
			if (event.alpha == null || Number.isNaN(event.alpha)) return;
			setHeading((360 - event.alpha) % 360);
			setCompassMode(event.absolute ? "absolute" : "relative");
		};
		const listener = (event) => orientationRef.current(event);
		orientationListener.current = listener;
		return () => {
			if (gpsWatch.current != null) navigator.geolocation.clearWatch(gpsWatch.current);
			window.removeEventListener("deviceorientation", listener);
		};
	}, []);
	async function enableCompass() {
		const orientation = DeviceOrientationEvent;
		try {
			if (typeof orientation.requestPermission === "function") {
				if (await orientation.requestPermission() !== "granted") {
					setCompassMode("manual");
					return;
				}
			}
		} catch {
			setCompassMode("manual");
			return;
		}
		const listener = orientationListener.current;
		if (!compassOn.current && listener) {
			window.addEventListener("deviceorientation", listener);
			compassOn.current = true;
		}
		setCompassMode("absolute");
	}
	function useManualHeading(value) {
		setHeading(value);
		setCompassMode("manual");
		if (compassOn.current && orientationListener.current) {
			window.removeEventListener("deviceorientation", orientationListener.current);
			compassOn.current = false;
		}
	}
	function togglePower() {
		if (powered) {
			setPowered(false);
			setBooting(false);
			setAlertUntil(0);
			return;
		}
		setPowered(true);
		setBooting(true);
		setBootStep(0);
		if (soundOn) playBoot();
	}
	function sendPing() {
		if (!powered || booting) return;
		const until = Date.now() + 2600;
		setAlertUntil(until);
		setNow(Date.now());
		if (soundOn) playPing();
	}
	function toggleGps() {
		if (gps === "lock" || gps === "searching") {
			if (gpsWatch.current != null) navigator.geolocation.clearWatch(gpsWatch.current);
			gpsWatch.current = null;
			setGps("idle");
			setAccuracy(null);
			return;
		}
		if (!("geolocation" in navigator)) {
			setGps("unsupported");
			return;
		}
		setGps("searching");
		gpsWatch.current = navigator.geolocation.watchPosition((position) => {
			setMe({
				lat: position.coords.latitude,
				lon: position.coords.longitude
			});
			setAccuracy(position.coords.accuracy);
			setGps("lock");
		}, () => {
			setGps("denied");
			setAccuracy(null);
		}, {
			enableHighAccuracy: true,
			maximumAge: 2e3,
			timeout: 12e3
		});
	}
	async function copyPacket() {
		try {
			await navigator.clipboard.writeText(packet);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1400);
		} catch {
			setCopied(false);
		}
	}
	const gpsLabel = gps === "lock" ? `GPS ±${Math.round(accuracy ?? 0)} m` : gps === "searching" ? "Buscando GPS" : gps === "denied" ? "GPS negado" : gps === "unsupported" ? "Sem GPS neste aparelho" : "GPS do celular";
	const compassLabel = compassMode === "manual" ? "Proa manual" : compassMode === "absolute" ? "Bússola do celular" : "Proa sem norte absoluto";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "deck min-h-screen pb-28 md:pb-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-start justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "kicker",
							children: "Corpo de Encanadores · telemetria"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-1 font-display text-3xl font-bold md:text-4xl",
							children: "Rastreadores dos Encanadores"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 max-w-xl text-muted",
							children: "Console de bancada do distintivo. A seta usa a mesma conta do firmware: azimute verdadeiro menos a bússola."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, {})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hidden gap-2 md:flex",
					role: "tablist",
					"aria-label": "Seções",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, {
							id: "op",
							current: tab,
							onSelect: setTab,
							label: "Operação"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, {
							id: "dossier",
							current: tab,
							onSelect: setTab,
							label: "Dossiê"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, {
							id: "bench",
							current: tab,
							onSelect: setTab,
							label: "Bancada"
						})
					]
				}),
				tab === "op" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "tabpanel",
					"aria-label": "Operação",
					className: "grid gap-6 lg:grid-cols-2 lg:items-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 flex-col gap-4 lg:sticky lg:top-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadarFace, {
								powered,
								booting,
								bootLabel: BOOT[bootStep] ?? "PRONTO",
								distanceLabel: formatDistance(distance),
								relativeDeg: relative,
								headingDeg: heading,
								alerting,
								targetCallsign: `Encanador ${partnerId}`,
								phrase
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
										label: "Distância",
										value: formatDistance(distance)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
										label: `Azimute ${cardinal(azimuth)}`,
										value: formatDeg(azimuth)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
										label: "Seta",
										value: formatDeg(relative),
										alert: alerting
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-center font-display text-xl font-bold",
								children: powered && !booting ? phrase : "Distintivo em espera"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 flex-col gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "panel flex flex-col gap-4 p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "kicker",
											children: "SS12D00G3"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display text-lg font-bold",
											children: powered ? booting ? "Armando" : "Em operação" : "Desligado"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											role: "switch",
											className: "switch",
											"aria-checked": powered,
											"aria-label": powered ? "Desligar distintivo" : "Ligar distintivo",
											onClick: togglePower,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "switch-knob" })
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: `btn ${meId === "01" ? "btn-on" : ""}`,
											onClick: () => setMeId("01"),
											children: "Eu sou 01"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: `btn ${meId === "02" ? "btn-on" : ""}`,
											onClick: () => setMeId("02"),
											children: "Eu sou 02"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												className: "btn",
												onClick: toggleGps,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocateFixed, {
													className: "size-4",
													"aria-hidden": true
												}), gpsLabel]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "btn",
												onClick: () => {
													setMe(partner);
													setPartner(me);
												},
												children: "Trocar lados"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: `btn ${soundOn ? "btn-on" : ""}`,
												onClick: () => setSoundOn((value) => !value),
												"aria-pressed": soundOn,
												children: soundOn ? "Buzzer ligado" : "Buzzer mudo"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: `btn ${alerting ? "btn-alert" : "btn-primary"}`,
										disabled: !powered || booting,
										onClick: sendPing,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, {
											className: "size-4",
											"aria-hidden": true
										}), alerting ? "Ping no ar" : "Disparar ping"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted",
										children: "No hardware o bipe sai no distintivo do parceiro. Aqui o GC9A01 e o buzzer deste lado disparam juntos para você conferir o alerta."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "panel flex flex-col gap-3 p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "kicker",
											children: ["QMC5883L · ", compassLabel]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "num text-3xl",
											children: formatDeg(heading)
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: "btn",
											onClick: () => void enableCompass(),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, {
												className: "size-4",
												"aria-hidden": true
											}), "Usar bússola"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex flex-col gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "kicker",
											children: "Proa manual — 0° é o norte, sentido horário"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: "dial",
											type: "range",
											min: 0,
											max: 359,
											value: Math.round(heading) % 360,
											"aria-label": "Proa do distintivo em graus",
											onChange: (event) => useManualHeading(Number(event.target.value))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-4 gap-2",
										children: [
											["N", 0],
											["L", 90],
											["S", 180],
											["O", 270]
										].map(([label, deg]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "btn",
											onClick: () => useManualHeading(Number(deg)),
											children: label
										}, label))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono text-sm text-muted",
										children: [
											"seta = (",
											formatDeg(azimuth),
											" − ",
											formatDeg(heading),
											") mod 360 = ",
											formatDeg(relative)
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "panel flex flex-col gap-3 p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "kicker",
											children: "Plotador lat/lon"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-mono text-sm text-muted",
											children: "arraste EN-01 ou EN-02"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: `btn ${moveTarget === "me" ? "btn-on" : ""}`,
											onClick: () => setMoveTarget("me"),
											children: "Mover eu"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: `btn ${moveTarget === "partner" ? "btn-on" : ""}`,
											onClick: () => setMoveTarget("partner"),
											children: "Mover alvo"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldPlot, {
										me,
										partner,
										meId,
										moveTarget,
										onMove: (who, next) => who === "me" ? setMe(next) : setPartner(next)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex w-full min-w-0 gap-2 overflow-x-auto pb-1",
										children: PLACES.map((place) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: `chip ${near(partner, place) ? "chip-on" : ""}`,
											onClick: () => setPartner({
												lat: place.lat,
												lon: place.lon
											}),
											children: place.name
										}, place.id))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted",
										children: "Os pontos do Rio são referência. O chip marca o alvo. O GPS, quando permitido, move só a sua posição."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoordField, {
												label: "Minha lat",
												kind: "lat",
												value: me.lat,
												onCommit: (lat) => setMe({
													...me,
													lat
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoordField, {
												label: "Minha lon",
												kind: "lon",
												value: me.lon,
												onCommit: (lon) => setMe({
													...me,
													lon
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoordField, {
												label: "Alvo lat",
												kind: "lat",
												value: partner.lat,
												onCommit: (lat) => setPartner({
													...partner,
													lat
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoordField, {
												label: "Alvo lon",
												kind: "lon",
												value: partner.lon,
												onCommit: (lon) => setPartner({
													...partner,
													lon
												})
											})
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "panel flex flex-col gap-3 p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bluetooth, {
											className: "size-4 text-primary",
											"aria-hidden": true
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "kicker",
											children: "Pacote BLE"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "break-all font-mono text-sm text-primary",
										children: packet
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted",
										children: "MINHA_LAT, MINHA_LON, ALVO_LAT, ALVO_LON, PING"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "btn",
										onClick: () => void copyPacket(),
										children: copied ? "Copiado" : "Copiar pacote"
									})
								]
							})
						]
					})]
				}) : null,
				tab === "dossier" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "tabpanel",
					"aria-label": "Dossiê",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DossierView, {})
				}) : null,
				tab === "bench" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "tabpanel",
					"aria-label": "Bancada",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BenchView, {})
				}) : null
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			className: "fixed inset-x-0 bottom-0 z-20 flex border-t border-border bg-surface md:hidden",
			role: "tablist",
			"aria-label": "Seções",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					role: "tab",
					className: "tab",
					"aria-selected": tab === "op",
					onClick: () => setTab("op"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crosshair, {
						className: "size-4",
						"aria-hidden": true
					}), "Operação"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					role: "tab",
					className: "tab",
					"aria-selected": tab === "dossier",
					onClick: () => setTab("dossier"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, {
						className: "size-4",
						"aria-hidden": true
					}), "Dossiê"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					role: "tab",
					className: "tab",
					"aria-selected": tab === "bench",
					onClick: () => setTab("bench"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, {
						className: "size-4",
						"aria-hidden": true
					}), "Bancada"]
				})
			]
		})]
	});
}
function Stat({ label, value, alert = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "panel px-2 py-3 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "kicker",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: `num mt-1 text-xl ${alert ? "num-alert" : ""}`,
			children: value
		})]
	});
}
function TabButton({ id, current, label, onSelect }) {
	const selected = current === id;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		role: "tab",
		"aria-selected": selected,
		className: `btn ${selected ? "btn-on" : ""}`,
		onClick: () => onSelect(id),
		children: label
	});
}
function Mark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 48 48",
		className: "size-12 shrink-0 text-primary",
		"aria-hidden": true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "24",
				cy: "24",
				r: "20",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "24",
				cy: "24",
				r: "3",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M24 4v7M24 37v7M4 24h7M37 24h7",
				stroke: "currentColor",
				strokeWidth: "1.5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M24 14l5 10H19z",
				fill: "currentColor"
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Console, {});
}
//#endregion
export { Home as component };
