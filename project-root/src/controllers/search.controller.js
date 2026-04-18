import { searchService } from "../services/search.service.js";

export const searchLocation = async (req, res, next) => {
  try {
    const { name } = req.query;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Name query is required",
      });
    }

    const data = await searchService(name);

    res.status(200).json({
      success: true,
      data,
    });

  } catch (error) {
    next(error); // send to middleware
  }
};