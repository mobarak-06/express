import type { Request, Response } from "express";
import { pool } from "../../db";

const createProfileIntoDB = async (payload: any) => {
  const { user_id, bio, address, phone, gender } = payload;

  const user = await pool.query(
    `
       SELECT * FROM users
       where id = $1
    `,
    [user_id],
  );

  if (user.rowCount === 0) {
    throw new Error("User Not Found");
  }

  const existingProfile = await pool.query(
    `
       SELECT id FROM profile
       where user_id = $1
    `,
    [user_id],
  );

  console.log(existingProfile);

   if (existingProfile.rowCount !== 0) {
     throw new Error("Profile Already Exist");
   }

  const result = await pool.query(
    `
        INSERT INTO profile (user_id,bio,address,phone,gender)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
        `,
    [user_id, bio, address, phone, gender],
  );

  return result;
};

const getAllProfileFromDB = async () => {
  const result = await pool.query(`
    SELECT * FROM profile
    `);
  return result;
};

export const profileService = {
  createProfileIntoDB,
  getAllProfileFromDB,
};
