import { pool } from "../db";

// POST user logic goes here 
const postUserToDB = async(payload:any ) => {
    console.log(">>> PAYLOAD  :  ", await payload);
    const {name, email, password, age} = await payload;
    
    const result = await pool.query(
      `
        INSERT INTO users (name, email, password, age) 
        VALUES ($1, $2, $3, $4) RETURNING *
        `,
      [name, email, password, age],
    );
    return result
}

// GET all users logic goes here 
const getAllUsersFromDB = async() => {
    const result = await pool.query(`
    SELECT * FROM users
    `);

    return result;
}


export const userService = {
    postUserToDB,
    getAllUsersFromDB
}