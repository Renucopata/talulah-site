// Talulah menu — transcribed from brand-assets/menu1..6.jpeg. Prices in Bs.

export type Item = {
  name: string;
  desc?: string;
  price?: number | string;
  /** origin / airport-style code shown as a tag (e.g. "MX", "Cuba") */
  origin?: string;
};

export type TicketKind = "plane" | "bus" | "train" | "boat" | "speedboat" | "taxi";

export type Section =
  | { kind: "pass"; title: string; icon?: TicketKind; note?: string; items: Item[] }
  | { kind: "board"; title: string; note?: string; prices?: { label: string; price: number }[]; items: Item[] }
  | { kind: "table"; title: string; note?: string; columns: string[]; rows: { label: string; values: number[] }[] }
  | { kind: "list"; title: string; note?: string; items: { name: string; heat?: number }[] }
  | { kind: "stamps"; title: string; price: number; items: Item[] }
  | { kind: "postage"; title: string; note?: string; items: Item[] }
  | { kind: "kids"; title: string; price: number; perk: string; items: Item[] };

export type Tab = {
  id: string;
  label: string;
  /** departure-board gate code shown on the tab panel header */
  gate: string;
  /** index of original menu image in /public/menu (1-based) */
  source: number;
  sections: Section[];
};

export const MENU: Tab[] = [
  {
    id: "entradas",
    label: "Entradas",
    gate: "A1",
    source: 1,
    sections: [
      {
        kind: "pass",
        title: "Entradas",
        icon: "plane",
        items: [
          { name: "Nachos", desc: "Salsa de queso, guacamole, pico de gallo y crema agria", price: 69 },
          { name: "Mozzarella Sticks", desc: "6 bastones de queso empanizados y fritos, acompañados de salsa de tomate de la casa", price: 75 },
          { name: "Empanadas", desc: "Masa artesanal horneada rellena de carne de res picada", price: "6u 65 · 12u 120" },
          { name: "Mini Mozzarella", desc: "Cubitos de queso empanizados y fritos", price: 65 },
          { name: "Cheese Fries", desc: "Papas fritas con queso cheddar y tocino picado", price: 69 },
        ],
      },
      {
        kind: "pass",
        title: "Platters Talulah",
        icon: "plane",
        note: "Para compartir",
        items: [
          {
            name: "Platter Talulah",
            desc: "10 mini fingers, 10 mini mozzarella sticks con milanesa picada, acompañada de papas y salsas",
            price: 69,
          },
        ],
      },
    ],
  },
  {
    id: "sandwiches",
    label: "Sándwiches & Wings",
    gate: "A2",
    source: 1,
    sections: [
      {
        kind: "pass",
        title: "Sándwiches",
        icon: "plane",
        note: "Incluye papas",
        items: [
          {
            name: "Crispy Chicken",
            desc: "Filetes de pechuga crocantes acompañados de coleslaw de maracuyá, salsa blue cheese jalapeño y búfalo",
            price: 75,
          },
          {
            name: "Filadelfia",
            desc: "Pan baguette de la casa con carne de lomito picada, cebolla, morrones y champiñones cremosos. Gratinado con queso mozzarella",
            price: 75,
          },
          {
            name: "Lomito",
            desc: "Pan baguette de la casa con lomito, acompañado de lechuga, tomate, huevo frito y mayonesa de ajo",
            price: 75,
          },
        ],
      },
      {
        kind: "table",
        title: "Fingers y Wings",
        note: "Incluye papas",
        columns: ["Wings", "Fingers"],
        rows: [
          { label: "24 unidades + 3 salsas", values: [129, 145] },
          { label: "18 unidades + 2 salsas", values: [105, 119] },
          { label: "12 unidades + 2 salsas", values: [85, 90] },
          { label: "6 unidades + 1 salsa", values: [60, 71] },
        ],
      },
      {
        kind: "list",
        title: "Salsas",
        items: [{ name: "BBQ" }, { name: "Jack Daniel's" }, { name: "Sweet Garlic" }, { name: "Honey Mustard" }],
      },
      {
        kind: "list",
        title: "Salsas picantes",
        items: [
          { name: "Búfalo", heat: 2 },
          { name: "Ampuero", heat: 1 },
        ],
      },
    ],
  },
  {
    id: "burgers",
    label: "Burgers",
    gate: "B1",
    source: 2,
    sections: [
      {
        kind: "board",
        title: "Smash Burgers",
        note: "Incluyen papas",
        prices: [
          { label: "Simple", price: 65 },
          { label: "Doble", price: 80 },
          { label: "Triple", price: 90 },
        ],
        items: [
          { name: "Tradicional", desc: "Queso cheddar, tocino y pepinillos", origin: "BO" },
          { name: "Bacon Marmelade", desc: "Mermelada de tocino y queso cheddar", origin: "FR" },
          { name: "Crispy Morning", desc: "Queso cheddar, hilos de camote y huevo", origin: "US" },
          { name: "Guaca Smash", desc: "Guacamole al estilo mexicano y queso cheddar", origin: "MX" },
          { name: "Blue Cheese Jalapeño", desc: "Salsa de queso azul con jalapeños", origin: "FR" },
        ],
      },
      {
        kind: "board",
        title: "Grill Burgers",
        note: "Incluyen papas",
        items: [
          { name: "Tradicional", desc: "200 gr de carne a la parrilla, queso cheddar, lechuga repollada, tomate y pepinillos", price: 75 },
          { name: "Ocean Grill", desc: "200 gr de carne a la parrilla con langostinos en salsa de vino y cebolla, con salsa ranch", price: 85 },
          { name: "Criolla", desc: "200 gr de carne a la parrilla con cebolla caramelizada, queso criollo, chorrellana y tatemada", price: 75 },
          { name: "Tropic Heat", desc: "200 gr de carne a la parrilla con piña al grill y mermelada de piña con tocino", price: 75 },
        ],
      },
    ],
  },
  {
    id: "fuertes",
    label: "Parrilla & Fuertes",
    gate: "C1",
    source: 3,
    sections: [
      {
        kind: "pass",
        title: "Especiales a la parrilla",
        icon: "bus",
        items: [
          {
            name: "Bife Angosto con Cowboy Butter / Chamoy",
            desc: "400 gr de bife angosto a la parrilla, con mantequilla de especias o salsa chamoy de la casa",
            price: 109,
          },
          {
            name: "Rib Eye Steak Jack Daniel's w/ Shrimp",
            desc: "400 gr de rib eye a la parrilla con langostinos en salsa Jack Daniel's",
            price: 139,
          },
          { name: "Rib Eye Steak", desc: "400 gr de rib eye a la parrilla", price: 109 },
          { name: "Grill Chicken", desc: "Medio pollo deshuesado a la parrilla", price: 95 },
          { name: "Trucha a la Mantequilla", desc: "Filete de trucha a la mantequilla con romero y vino blanco", price: 95 },
        ],
      },
      {
        kind: "pass",
        title: "Costillitas BBQ",
        icon: "train",
        items: [{ name: "Costillitas BBQ", desc: "400 g de costillas de cerdo braseadas por 8 horas y glaseadas con salsa BBQ", price: 105 }],
      },
      {
        kind: "pass",
        title: "Milanesas",
        icon: "taxi",
        note: "Res o pollo · 109 Bs",
        items: [
          { name: "Americana", desc: "Filete marinado en especias, empanizado, con queso cheddar, tocino y salsa BBQ", price: 109 },
          { name: "Napolitana", desc: "Filete marinado en especias, empanizado, con salsa de tomate, jamón, queso y orégano", price: 109 },
          { name: "Montada", desc: "Filete marinado en especias, empanizado, con huevo y pico de gallo", price: 109 },
          { name: "Tradicional", desc: "Filete marinado en especias y empanizado", price: 109 },
        ],
      },
      {
        kind: "list",
        title: "Guarniciones",
        note: "Escoge dos",
        items: [{ name: "Arroz chaufa" }, { name: "Papas fritas" }, { name: "Puré de papa" }, { name: "Yuca frita" }, { name: "Ensalada" }],
      },
      {
        kind: "pass",
        title: "Tex-Mex",
        icon: "speedboat",
        note: "+15 Bs res / pollo en quesadillas",
        items: [
          {
            name: "Huge Burrito",
            desc: "Tortilla de harina de trigo rellena de carne, frijoles refritos y arroz, cubierta de queso y acompañada de nachos",
            price: 95,
          },
          {
            name: "Quesabirria",
            desc: "Cuatro tacos rellenos de res al estilo birria, queso derretido, servidos con consomé de ají de padilla",
            price: 80,
          },
          { name: "Quesadillas", desc: "Cuatro tortillas rellenas de queso mozzarella", price: 60 },
        ],
      },
      {
        kind: "pass",
        title: "Salad",
        icon: "boat",
        items: [{ name: "Salad", desc: "Lechuga repollada con pollo al grill, salsa César, parmesano y crutones", price: 65 }],
      },
    ],
  },
  {
    id: "cocteles",
    label: "Cócteles & Cervezas",
    gate: "D1",
    source: 4,
    sections: [
      {
        kind: "stamps",
        title: "Cócteles clásicos",
        price: 40,
        items: [
          { name: "Mojito Cubano", origin: "Cuba", desc: "Ron, hojas de hierba buena, almíbar simple, agua con gas y zumo de limón" },
          { name: "Caipiriña", origin: "Brasil", desc: "Cachaça, limón y almíbar simple" },
          { name: "Gin & Tonic", origin: "Netherlands", desc: "Gin y agua tónica (limón, toronja, naranja o frutilla)" },
          { name: "Mimosa", origin: "Francia", desc: "Naranja y espumante" },
          { name: "Margarita", origin: "México", desc: "Limón, tequila y almíbar" },
          { name: "Aperol Spritz", origin: "Italia", desc: "Aperol, jugo de pomelo y espumante" },
          { name: "Cantarito", origin: "México", desc: "Tequila, gaseosa de pomelo, limón y granadina" },
          { name: "Orgasm", origin: "Irlanda", desc: "Baileys, licor de café y amaretto" },
          { name: "Expreso Martini", origin: "Londres", desc: "Vodka, café espresso y licor de café" },
          { name: "Fernet Cola", origin: "Córdoba, AR", desc: "Fernet con gaseosa de cola" },
          { name: "Chuflay", origin: "Bolivia", desc: "Singani con ginger ale" },
          { name: "Cubata", origin: "Rep. de Cuba", desc: "Ron con gaseosa de cola" },
        ],
      },
      {
        kind: "stamps",
        title: "Cócteles de autor",
        price: 45,
        items: [
          { name: "Talulah", origin: "La Paz", desc: "Ron blanco, almíbar de frutos rojos y extracto de flor de Jamaica" },
          { name: "Singani Sour", origin: "Bolivia", desc: "Gin, zumo de limón, clara de huevo y almíbar de frutos rojos" },
          { name: "Sugar Daddy", origin: "Premium", desc: "Gin, zumo de limón, clara de huevo y almíbar de frutos rojos" },
          { name: "Samba", origin: "Brasil", desc: "Cachaça, limón, almíbar simple, jugo de maracuyá y leche" },
        ],
      },
      {
        kind: "list",
        title: "Shots · 35 Bs",
        items: [{ name: "Jäger" }, { name: "Vodka" }, { name: "Tequila" }],
      },
      {
        kind: "table",
        title: "Chops & Cervezas",
        columns: ["Bs"],
        rows: [
          { label: "Chop 300 ml", values: [25] },
          { label: "Chop 500 ml", values: [35] },
          { label: "Huari 300 ml", values: [25] },
          { label: "Huari Miel 300 ml", values: [25] },
          { label: "Corona 330 ml", values: [25] },
          { label: "Prost 500 ml", values: [45] },
          { label: "Amstel 620 ml", values: [40] },
        ],
      },
    ],
  },
  {
    id: "bebidas",
    label: "Bebidas",
    gate: "E1",
    source: 5,
    sections: [
      {
        kind: "postage",
        title: "Bebidas especiales",
        note: "Pídelos frapeados +10 Bs",
        items: [
          { name: "Piña Morango", desc: "Piña con fresas", price: 25 },
          { name: "Tropical Punch", desc: "Naranja, piña y mango", price: 25 },
          { name: "Piña Fresca", desc: "Piña con hierba buena", price: 25 },
          { name: "Pink Lemonade", desc: "Limonada endulzada con almíbar de frutos rojos", price: 22 },
          { name: "Hibiscus", desc: "Infusión de jamaica endulzada con almíbar de frutos rojos", price: 22 },
          { name: "Limonada Fresca", desc: "Limón y hierba buena con almíbar", price: 22 },
          { name: "Ice Tea", desc: "Infusión de té endulzado con miel", price: 22 },
          { name: "Limonada Brasileña", desc: "Limonada con leche condensada", price: 35 },
          { name: "Copoazú y Sandía", desc: "Zumo natural · Amazonas, Brasil", price: 25 },
          { name: "Tamarindo y Mango", desc: "Zumo natural · Amazonas, Brasil", price: 25 },
          { name: "Gaseosas 500 ml", desc: "Pepsi Black, Pepsi Blue, Coca-Cola, Guaraná, Antarctica, Fanta, Margarina, 7Up", price: 15 },
          { name: "Gaseosas ilimitadas", desc: "Coca-Cola, Coca-Cola Zero, Fanta", price: 25 },
          { name: "Té e infusiones", desc: "Mates de coca, manzanilla, anís, trimate", price: 15 },
        ],
      },
    ],
  },
  {
    id: "kids",
    label: "Kids",
    gate: "K1",
    source: 6,
    sections: [
      {
        kind: "kids",
        title: "Menú Kids Talulah",
        price: 65,
        perk: "Premium ticket · acceso al parque",
        items: [
          { name: "Isla de Alitas y Fingers", desc: "Alitas y fingers con salsa de tomate" },
          { name: "Isla de la Milanesa", desc: "Milanesa con papas fritas" },
          { name: "Isla de la Hamburguesa", desc: "Hamburguesa kids" },
          { name: "Puerto de Bebidas y Postres", desc: "Bebida y postre para cerrar el viaje" },
        ],
      },
    ],
  },
];

export function formatPrice(price: number | string) {
  return typeof price === "number" ? `${price} Bs` : price;
}
