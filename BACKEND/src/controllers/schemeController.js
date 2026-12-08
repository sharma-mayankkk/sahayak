import Scheme from "../models/Scheme.js";

// Get all schemes
export const getAllSchemes = async (req, res) => {
  try {
    const {
      category,
      search,
      state,
      page = 1,
      limit = 10,
    } = req.query;

    const filter = { isActive: true };

    if (category) {
      filter.category = category;
    }

    if (state) {
      filter.state = state;
    }

    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }

    const skip = (Number(page) - 1) * Number(limit);

    const schemes = await Scheme.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const totalSchemes = await Scheme.countDocuments(filter);

    res.status(200).json({
      success: true,
      totalSchemes,
      currentPage: Number(page),
      totalPages: Math.ceil(totalSchemes / Number(limit)),
      schemes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch schemes",
      error: error.message,
    });
  }
};

// Get scheme by ID
export const getSchemeById = async (req, res) => {
  try {
    const scheme = await Scheme.findOne({
      _id: req.params.id,
      isActive: true,
    });

    if (!scheme) {
      return res.status(404).json({
        success: false,
        message: "Scheme not found",
      });
    }

    res.status(200).json({
      success: true,
      scheme,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch scheme",
      error: error.message,
    });
  }
};