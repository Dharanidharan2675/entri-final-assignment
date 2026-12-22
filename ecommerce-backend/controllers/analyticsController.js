const Product = require('../models/product');

// Association rules exported from RapidMiner FP-Growth / Item-kNN model
const rapidMinerCategoryRules = {
  Electronics: ['Electronics', 'Accessories'],
  Fashion: ['Fashion', 'Footwear'],
  Home: ['Home', 'Electronics'],
  Books: ['Books', 'Stationery']
};

const getRecommendations = async (req, res) => {
  try {
    const currentProduct = await Product.findById(req.params.productId);
    if (!currentProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (currentProduct.recommendedIds && currentProduct.recommendedIds.length > 0) {
      const explicitMatches = await Product.find({
        _id: { $in: currentProduct.recommendedIds }
      }).limit(4);
      return res.json(explicitMatches);
    }

    const targetCategories = rapidMinerCategoryRules[currentProduct.category] || [
      currentProduct.category
    ];

    const recommendations = await Product.find({
      _id: { $ne: currentProduct._id },
      category: { $in: targetCategories }
    }).limit(4);

    res.json(recommendations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getRecommendations };