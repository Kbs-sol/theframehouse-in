// ── Business Constants & Configuration ──

export const SITE_CONFIG = {
  name: 'The Frame House',
  url: 'https://theframehouse.in',
  currency: 'INR',
  currencySymbol: 'Rs.',
  freeShippingThreshold: 999,
  codFee: 50,
} as const

export const CATEGORIES = [
  { name: 'Supercars', icon: 'fas fa-car-side', slug: 'supercars' },
  { name: 'Divine Deities', icon: 'fas fa-om', slug: 'divine' },
  { name: 'Classic Wooden', icon: 'fas fa-tree', slug: 'classic' },
  { name: 'Modern Minimal', icon: 'fas fa-cube', slug: 'modern' },
  { name: 'Vintage', icon: 'fas fa-clock', slug: 'vintage' },
  { name: 'Gallery Walls', icon: 'fas fa-th', slug: 'gallery' },
  { name: 'Collage', icon: 'fas fa-grip-vertical', slug: 'collage' },
  { name: 'Floating', icon: 'fas fa-wind', slug: 'floating' },
] as const

export const FRAME_STYLES = [
  { name: 'Natural Wood', color: '#8B6914' },
  { name: 'Dark Walnut', color: '#3E2723' },
  { name: 'Matte Black', color: '#1A1A1A' },
  { name: 'White', color: '#F5F5F5' },
  { name: 'Gold', color: '#C8A96E' },
  { name: 'Silver', color: '#A0A0A0' },
  { name: 'Bamboo', color: '#D4A459' },
  { name: 'Oak Natural', color: '#B8860B' },
] as const

export const CUSTOM_SIZES = [
  { size: '6x8', price: 599 },
  { size: '8x10', price: 799 },
  { size: '8x12', price: 899 },
  { size: '10x14', price: 1099 },
  { size: '12x16', price: 1399 },
  { size: 'A3', price: 1599 },
] as const

export const PRODUCT_SIZES = [
  { size: '4x6', price: 299 },
  { size: '5x7', price: 399 },
  { size: '6x8', price: 499 },
  { size: '8x10', price: 699 },
  { size: '8x12', price: 799 },
  { size: '10x14', price: 999 },
  { size: '12x16', price: 1299 },
] as const

export const TRUST_MARKERS = {
  happyCustomers: '2000+',
  rating: 4.9,
  frameStyles: '50+',
} as const
