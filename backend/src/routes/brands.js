const express = require('express');
const router = express.Router();

const brands = [
    { name: 'UltraTech', category: 'Cement', logo: '🏗️' },
    { name: 'ACC', category: 'Cement', logo: '🏗️' },
    { name: 'Ambuja', category: 'Cement', logo: '🏗️' },
    { name: 'JSW Steel', category: 'Steel', logo: '⚙️' },
    { name: 'TATA Steel', category: 'Steel', logo: '⚙️' },
    { name: 'Asian Paints', category: 'Paints', logo: '🎨' },
    { name: 'Berger', category: 'Paints', logo: '🎨' },
    { name: 'Nerolac', category: 'Paints', logo: '🎨' },
    { name: 'Kajaria', category: 'Tiles', logo: '🔲' },
    { name: 'Somany', category: 'Tiles', logo: '🔲' },
    { name: 'Finolex', category: 'Electrical', logo: '⚡' },
    { name: 'Havells', category: 'Electrical', logo: '⚡' },
    { name: 'Supreme', category: 'Plumbing', logo: '💧' },
    { name: 'Astral', category: 'Plumbing', logo: '💧' },
    { name: 'Stanley', category: 'Tools', logo: '🔧' },
    { name: 'Bosch', category: 'Tools', logo: '🔧' },
];

router.get('/', (req, res) => res.json(brands));

module.exports = router;
