const Link = require("../Modals/Links");
const createError = require("http-errors");

const SiteController = {
  createSite: async (req, res, next) => {
    try {
      const { siteUrl, title, description, category } = req.body;

      let coverImagePath = null;
      if (req.file) {
        coverImagePath = `/coverImage/${req.file.filename}`;
      }

      const newLink = new Link({
        siteUrl,
        title,
        description,
        category,
        coverImage: coverImagePath,
      });

      await newLink.save();
      res.status(201).json({ success: true, link: newLink });

    } catch (err) {
      if (err.code === 11000 && err.keyPattern?.title) {
        return res.status(400).json({
          success: false,
          message: "Title must be unique. This title already exists.",
        });
      }
      next(err);
    }
  },

  getAllSites: async (req, res, next) => {
    try {
      let { page = 1, limit = 10 } = req.query;
      page = parseInt(page);
      limit = parseInt(limit);

      const skip = (page - 1) * limit;

      const links = await Link.find().skip(skip).limit(limit);

      const total = await Link.countDocuments();

      res.json({
        success: true,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        totalItems: total,
        links,
      });
    } catch (err) {
      next(err);
    }
  },

  getSiteById: async (req, res, next) => {
    try {
      const link = await Link.findOne({ id: req.params.id });
      if (!link) throw createError.NotFound("Link not found");
      res.json({ success: true, link });
    } catch (err) {
      next(err);
    }
  },

  updateSite: async (req, res, next) => {
    try {
      let updateData = { ...req.body };

      if (req.file) {
        updateData.coverImage = `/coverImage/${req.file.filename}`;
      }

      const updatedLink = await Link.findOneAndUpdate(
        { id: req.params.id },
        updateData,
        { new: true }
      );

      if (!updatedLink) throw createError.NotFound("Link not found");

      res.json({ success: true, link: updatedLink });
    } catch (err) {
      next(err);
    }
  },

  deleteSite: async (req, res, next) => {
    try {
      const deleted = await Link.findOneAndDelete({ id: req.params.id });
      if (!deleted) throw createError.NotFound("Link not found");
      res.json({ success: true, message: "Link deleted" });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = SiteController;
