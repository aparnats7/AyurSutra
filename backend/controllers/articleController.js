const Article = require('../models/Article');

// Get all articles
exports.getAllArticles = async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = {};

    if (category) {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const articles = await Article.find(query)
      .populate('doctorId', 'name specialization')
      .sort({ createdAt: -1 });

    res.json({ articles });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get single article
exports.getArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id)
      .populate('doctorId', 'name specialization');
    
    if (!article) {
      return res.status(404).json({ message: 'Article not found' });
    }

    res.json({ article });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create article (doctor only)
exports.createArticle = async (req, res) => {
  try {
    const { title, content, tags, category, imageUrl } = req.body;

    const article = await Article.create({
      doctorId: req.user._id,
      title,
      content,
      tags,
      category,
      imageUrl
    });

    res.status(201).json({
      message: 'Article created successfully',
      article
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update article
exports.updateArticle = async (req, res) => {
  try {
    const { title, content, tags, category, imageUrl } = req.body;

    const article = await Article.findByIdAndUpdate(
      req.params.id,
      { title, content, tags, category, imageUrl },
      { new: true }
    );

    res.json({
      message: 'Article updated successfully',
      article
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete article
exports.deleteArticle = async (req, res) => {
  try {
    await Article.findByIdAndDelete(req.params.id);
    res.json({ message: 'Article deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
