export const CATEGORY_UNITS = {
    Vegetables: 'g',
    Fruits: 'pcs',
    Dairy: 'ml',
    Grains: 'g',
    Meat: 'g',
    Beverages: 'ml',
    Snacks: 'pcs',
    Other: 'pcs',
}

export function getUnit(category) {
    return CATEGORY_UNITS[category] || 'pcs'
}