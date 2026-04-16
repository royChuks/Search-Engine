const { search } = require("../services/searchServices");

async function searchController(req, res, next) {
  try {
    const response = await search(req.query);
    return res.status(200).json(response);
  } catch (error) {
    return next(error);
  }
}

module.exports = { searchController };
