export const filterGroups = [
  {
    id: "all",
    name: "Todas as Indústrias",
    value: "ALL",
  },
  {
    id: "brand",
    name: "Identidade & Marca",
    children: [
      { name: "Identidade Visual", value: "BRAND IDENTITY" },
      { name: "Identidade Visual & Impresso", value: "BRAND IDENTITY & PRINT" },
      { name: "Merchandising & Embalagem", value: "MERCHANDISING & PACKAGING" },
    ],
  },
  {
    id: "editorial",
    name: "Editorial & Direção",
    children: [
      {
        name: "Editorial & Direção de Arte",
        value: "EDITORIAL & ART DIRECTION",
      },
      {
        name: "Editorial & Arquivo de Marca",
        value: "EDITORIAL & BRAND ARCHIVE",
      },
      { name: "Editorial & Impresso", value: "EDITORIAL & PRINT" },
      { name: "Campanha & Direção de Arte", value: "CAMPAIGN & ART DIRECTION" },
      {
        name: "Automotivo & Direção de Arte",
        value: "AUTOMOTIVE & ART DIRECTION",
      },
      {
        name: "Alimentos & Bebidas",
        value: "FOOD & BEVERAGE ART DIRECTION",
      },
      {
        name: "Skincare & Fotografia de Produto",
        value: "SKINCARE & PRODUCT PHOTOGRAPHY",
      },
      { name: "Moda & Lookbook", value: "FASHION & LOOKBOOK" },
    ],
  },
  {
    id: "digital",
    name: "Web & Produto Digital",
    children: [
      { name: "Agência & Web Design", value: "AGENCY & WEB DESIGN" },
      { name: "Design Responsivo & UI", value: "RESPONSIVE DESIGN & UI" },
      { name: "Música & Produto Digital", value: "MUSIC & DIGITAL PRODUCT" },
      { name: "Skincare & Produto Mobile", value: "SKINCARE & MOBILE PRODUCT" },
      { name: "Ecossistema de Portfólio", value: "PORTFOLIO ECOSYSTEM" },
    ],
  },
  {
    id: "visual",
    name: "3D & Interação",
    children: [
      {
        name: "Visualização 3D & Produto",
        value: "3D & PRODUCT VISUALIZATION",
      },
      {
        name: "Luxo & Visualização de Produto",
        value: "LUXURY & PRODUCT VISUALIZATION",
      },
      {
        name: "Interiores & Design de Objeto",
        value: "INTERIOR & OBJECT DESIGN",
      },
      { name: "Arquivo & Interação", value: "ARCHIVE & INTERACTION" },
      { name: "Narrativa Visual & Web", value: "VISUAL STORYTELLING & WEB" },
    ],
  },
];
export const sortOptions = [
  { name: "Padrão (01–25)", value: "DEFAULT" },
  { name: "Mais recentes", value: "YEAR_DESC" },
  { name: "Mais antigos", value: "YEAR_ASC" },
  { name: "A → Z", value: "ALPHA_ASC" },
  { name: "Z → A", value: "ALPHA_DESC" },
];
