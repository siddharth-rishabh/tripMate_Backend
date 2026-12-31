const pool = require("../config/db");

const getUsers = async (req, res)=>{
    try{
        const result= await pool.query(
            "SELECT id, name , email, created_at FROM users"
       );
       res.status(200).json({
        success: true,
        count: result.rows.length,
        users: result.rows
       });
    }catch(error){
        console.error("Error fetching the users: ",error.message);

        res.status(500).json({
            success: false,
            message: "Internal server error!!"
        });
    }
};

module.exports = { getUsers };