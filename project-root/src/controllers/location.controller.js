import prisma from "../config/db.js";


export const getStates = async (req, res) => {
  try {
    const states = await prisma.state.findMany();

    res.json({
      success: true,
      count: states.length,
      data: states,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const getDistricts = async (req, res) => {
  try {
    const { stateId } = req.params;

    const districts = await prisma.district.findMany({
      where: { stateId: Number(stateId) },
    });

    res.json({
      success: true,
      count: districts.length,
      data: districts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getVillages = async (req, res) => {
  try {
    const { districtId } = req.params;

    const villages = await prisma.village.findMany({
      where: {
        subDistrict: {
          districtId: Number(districtId),
        },
      },
      include: {
        subDistrict: true,
      },
    });

    res.json({
      success: true,
      count: villages.length,
      data: villages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};