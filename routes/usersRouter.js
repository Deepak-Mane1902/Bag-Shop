const express = require('express')
const router = express.Router();


router.get("/",(req,res)=>{
     res.send("hello User router")
})


module.exports = router;