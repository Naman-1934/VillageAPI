import dotenv from "dotenv";
dotenv.config();

import prisma from "./config/db.js";

async function main() {
  const country = await prisma.country.create({
    data: {
      name: "India",
      code: "IN",
    },
  });

  const state = await prisma.state.create({
    data: {
      name: "Maharashtra",
      code: "27",
      countryId: country.id,
    },
  });

  const district = await prisma.district.create({
    data: {
      name: "Pune",
      stateId: state.id,
    },
  });

  const subDistrict = await prisma.subDistrict.create({
    data: {
      name: "Haveli",
      districtId: district.id,
    },
  });

  await prisma.village.createMany({
    data: [
      {
        name: "Shivaji Nagar",
        subDistrictId: subDistrict.id,
      },
      {
        name: "Kothrud",
        subDistrictId: subDistrict.id,
      }
    ],
  });

  console.log("✅ Full hierarchy inserted");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());