const mongoose = require('mongoose')

mongoose.connect('mongodb://127.0.0.1:27017/bagEcom').then(function(){
     console.log("connection successfully")
}).catch(function(err){
     console.log("Problem while connecting... ",err)
});

module.exports = mongoose.connect;
