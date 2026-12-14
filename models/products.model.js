const mongoose = require("mongoose");

const productSchema = new mongoose.Schema ({

    productName : {
        type : String,
        required: true
    },

    category : {
        type :String,
        required : true
    },

    price : {
        type : Number,
        required : true
    },

    stock : {
        type : Number,
        required : true
    }


});

const products = mongoose.model("products", productSchema);

module.exports = products;