const express = require('express')
const router = express.Router();


router.get("/",(req,res)=>{
     res.send("hello Product router")
})


module.exports = router;