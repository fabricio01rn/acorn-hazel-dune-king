import type { LatLon } from "@/lib/nav";

export type Place = LatLon & { id: string; name: string };

export const PLACES: Place[] = [
  { id: "copa", name: "Copacabana", lat: -22.9711, lon: -43.1823 },
  { id: "pao", name: "Pão de Açúcar", lat: -22.9486, lon: -43.1566 },
  { id: "cristo", name: "Cristo Redentor", lat: -22.9519, lon: -43.2105 },
  { id: "maraca", name: "Maracanã", lat: -22.9122, lon: -43.2302 },
  { id: "sdumont", name: "Santos Dumont", lat: -22.9101, lon: -43.1632 },
  { id: "niteroi", name: "Niterói", lat: -22.9068, lon: -43.1245 },
];

export const DEFAULT_ME: LatLon = { lat: PLACES[0].lat, lon: PLACES[0].lon };
export const DEFAULT_PARTNER: LatLon = { lat: PLACES[1].lat, lon: PLACES[1].lon };

export type Part = {
  id: string;
  name: string;
  model: string;
  specs: string;
  role: string;
};

export const PARTS: Part[] = [
  {
    id: "mcu",
    name: "Microcontrolador",
    model: "ESP32-C3 SuperMini",
    specs: "22,52 × 18,0 × 11,5 mm · RISC-V 160 MHz · Wi-Fi + BLE 5.0 · ME6211 3,3 V",
    role: "Recebe o pacote BLE, lê a bússola por I2C, calcula rota e desenha o radar no SPI.",
  },
  {
    id: "lcd",
    name: "Display redondo",
    model: "IPS 1,28\" GC9A01",
    specs: "PCB 45,5 × 48,0 mm · área ativa Ø 32,4 mm · 240×240 · SPI · sem pino BLK",
    role: "Mostra o radar verde, a seta, a distância e o alerta vermelho de ping.",
  },
  {
    id: "compass",
    name: "Bússola magnética",
    model: "GY-273 (QMC5883L)",
    specs: "13,5 × 18,5 mm · I2C 3,3 V · SDA GPIO 8 · SCL GPIO 9",
    role: "Dá o norte magnético para a seta descontar a frente física do distintivo.",
  },
  {
    id: "bat",
    name: "Bateria",
    model: "LiPo SD 503035",
    specs: "5,0 × 30,0 × 35,0 mm · 3,7 V · 500 mAh · vermelho +, preto −, branco NTC",
    role: "Alimenta o conjunto direto no pino 5 V do ESP32, sem conversor MT3608.",
  },
  {
    id: "chg",
    name: "Carregador",
    model: "TP4056 USB-C (HW-373 V1.2)",
    specs: "17,2 × 26,2 mm · entrada 5 V · proteção de carga, descarga e curto",
    role: "Recarrega a 503035 na base dupla ou pelo USB-C lateral.",
  },
  {
    id: "sw",
    name: "Chave liga/desliga",
    model: "SS12D00G3",
    specs: "Corpo 8,5 × 3,7 mm · SPDT · 3 terminais",
    role: "Interrompe o positivo entre o OUT+ do TP4056 e o pino 5 V do ESP32-C3.",
  },
  {
    id: "bz",
    name: "Alerta sonoro",
    model: "Buzzer passivo 12 mm",
    specs: "Ø 12,0 × 9,5 mm · 3,3 V PWM",
    role: "Som de arranque e bipe agudo quando o parceiro aciona o ping.",
  },
  {
    id: "wire",
    name: "Cabeamento",
    model: "Jumpers Dupont fêmea-fêmea",
    specs: "24 AWG · 12 cm · terminal de 6 mm · kit de 20",
    role: "Interliga os módulos. As capas pretas saem nos pinos verticais do SuperMini.",
  },
];

export const FLOW = [
  {
    n: "01",
    title: "O celular lê o próprio GPS",
    body: "Cada Android publica latitude e longitude no Firebase Realtime Database, no nó Encanador_01 ou Encanador_02.",
  },
  {
    n: "02",
    title: "O app monta o pacote e manda por BLE",
    body: "Lê a posição do parceiro e transmite MINHA_LAT, MINHA_LON, ALVO_LAT, ALVO_LON, PING ao distintivo, via NimBLE.",
  },
  {
    n: "03",
    title: "O distintivo aponta",
    body: "O ESP32-C3 aplica Haversine e o azimute verdadeiro, subtrai a bússola e gira a seta verde na direção física do parceiro.",
  },
];

export const BENCH_TOOLS = [
  "Ferro de 30 W a 60 W, ponta fina, estanho com fluxo",
  "Termo-retrátil 1,5 mm e 2,0 mm — fio branco da bateria, emendas em Y de 3,3 V e GND, terminais sem capa",
  "Fita Kapton e dupla-face espuma para bússola e bateria",
  "Alicate de corte rente, bico fino e estilete para soltar as capas Dupont",
  "Multímetro: 3,7 V a 4,2 V na saída do TP4056 e continuidade antes de ligar o ESP32",
];

export const PRINT_TOOLS = [
  "Creality Ender 3 V3 SE, mesa 220 × 220 mm",
  "Filamento PETG — a trava twist-lock de 45° e o pino-trava pedem mais resistência que PLA",
  "Espátula, lixa grão 400 ou escareador nos canais do twist-lock e no furo do pino",
];

export const FILES = [
  {
    group: "Firmware · Arduino IDE",
    items: [
      "calibracao_bussola_qmc5883l.ino — eixos X/Y/Z nos GPIO 8 e 9",
      "distintivo_encanador_definitivo.ino — LovyanGFX, QMC5883LCompass e NimBLE-Arduino",
    ],
  },
  {
    group: "Android · MIT App Inventor",
    items: [
      "Extensão edu.mit.appinventor.ble-20240822.aix",
      "Firebase com regras só nos nós Encanador_01 e Encanador_02",
    ],
  },
  {
    group: "3D · STL manifold v3",
    items: [
      "Carcaça frontal",
      "Tampa traseira twist-lock",
      "Pino-trava puxável",
      "Base dupla de carregamento",
    ],
  },
];

export const NETS: { from: string; to: string; note: string }[] = [
  { from: "QMC5883L SDA", to: "GPIO 8", note: "I2C confirmado na calibração" },
  { from: "QMC5883L SCL", to: "GPIO 9", note: "I2C confirmado na calibração" },
  { from: "QMC5883L VCC / GND", to: "3,3 V / GND", note: "Emenda em Y com termo-retrátil" },
  { from: "GC9A01 VCC / GND", to: "3,3 V / GND", note: "Placa de 7 pinos a 90°. Sem BLK." },
  {
    from: "GC9A01 CLK, DIN, DC, CS, RST",
    to: "SPI do firmware",
    note: "Pinos no distintivo_encanador_definitivo.ino — não inventar GPIO aqui",
  },
  { from: "Buzzer +", to: "GPIO PWM 3,3 V", note: "Pino definido no .ino" },
  { from: "Buzzer −", to: "GND", note: "Passivo, onda quadrada" },
  { from: "LiPo vermelho / preto", to: "TP4056 B+ / B−", note: "503035 com BMS" },
  { from: "LiPo branco (NTC)", to: "Isolado", note: "Não conectar. Termo-retrátil." },
  { from: "TP4056 OUT+", to: "SS12D00G3", note: "A chave corta o positivo" },
  { from: "Chave, lado da carga", to: "ESP32 pino 5 V", note: "Sem MT3608" },
  { from: "TP4056 OUT−", to: "GND do ESP32", note: "Comum do sistema" },
];

export const CAL_STEPS = [
  "Grave calibracao_bussola_qmc5883l.ino com SDA no GPIO 8 e SCL no GPIO 9.",
  "Gire o distintivo em oito, devagar, nos três eixos, longe de mesa de metal e do ferro de solda.",
  "Anote os mínimos e máximos de X, Y e Z e passe os offsets para o firmware definitivo.",
  "Confira neste console: mesma dupla de coordenadas deve dar o mesmo azimute do serial.",
];
