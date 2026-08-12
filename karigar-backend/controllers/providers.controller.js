const { providers, CATEGORIES, getNextId } = require("../data/providers");

// GET /api/providers?category=&area=&q=
function getAllProviders(req, res) {
  const { category, area, q } = req.query;
  let results = providers;

  if (category) {
    results = results.filter((p) => p.category === category);
  }
  if (area) {
    results = results.filter((p) => p.area.toLowerCase() === String(area).toLowerCase());
  }
  if (q) {
    const query = String(q).toLowerCase();
    results = results.filter(
      (p) => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)
    );
  }

  res.status(200).json({
    success: true,
    count: results.length,
    data: results
  });
}

// GET /api/providers/:id
function getProviderById(req, res) {
  const id = Number(req.params.id);
  const provider = providers.find((p) => p.id === id);

  if (!provider) {
    return res.status(404).json({ success: false, error: `No provider found with id ${id}` });
  }

  res.status(200).json({ success: true, data: provider });
}

// POST /api/providers   (body already validated by validateProvider middleware)
function createProvider(req, res) {
  const { name, category, area, bio, phone, tags } = req.body;

  const newProvider = {
    id: getNextId(),
    name: name.trim(),
    category,
    area: area.trim(),
    bio: bio.trim(),
    phone,
    tags: tags || [],
    rating: 0,
    reviews: 0,
    verified: false // new listings start unverified until manually reviewed
  };

  providers.push(newProvider);

  res.status(201).json({
    success: true,
    message: "Provider listed successfully. It will appear as unverified until reviewed.",
    data: newProvider
  });
}

// GET /api/categories
function getCategories(req, res) {
  res.status(200).json({ success: true, data: CATEGORIES });
}

module.exports = { getAllProviders, getProviderById, createProvider, getCategories };
