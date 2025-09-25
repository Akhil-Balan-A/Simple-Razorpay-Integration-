const razorpayInstance = require('../config/Razorpay');
const { RAZORPAY_ID_KEY } = process.env;


exports.loadProducts=async(req,res)=>{
    try {
        res.render('product');
        
    } catch (error) {
        console.log('error while loading the product page',error)
    }
}

exports.createOrder=async(req,res)=>{
    try {
        const amount = req.body.amount*100
        const options = {
            amount:amount,
            currency:'INR',
            receipt:'akhilbalan121@gmail.com'
        }

        razorpayInstance.orders.create(options,(err,order)=>{
            if(!err){
                res.status(200).send({
                    success:true,
                    msg:"Order Created",
                    order_id:order.id,
                    amount:amount,
                    key_id:RAZORPAY_ID_KEY,
                    product_name:req.body.name,
                    description:req.body.description,
                    contact:'9946241133',
                    name:'Akhil Balan A',
                    email:'akhilbalan121@gmail.com'
                });
            }else{
                res.status(400).send({success:false,msg:'Something went wrong!'})
            }
        })
        
    } catch (error) {
        res.status(500).send({ success: false, msg: 'Order creation failed', error: error.message });
    }
    

}