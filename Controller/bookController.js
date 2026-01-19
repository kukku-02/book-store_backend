// import Stripe from 'stripe';
// const stripe = new Stripe(process.env.paymentKey);
const stripe = require('stripe')(process.env.paymentKey);
const books=require('../Models/bookModel')

exports.addBook=async(req,res)=>{
    console.log("inside addbook");
    console.log(req.body);
    const{title,author,noofpages,imageUrl,price,dprice,abstract,publisher,language,isbn,category}=req.body
    
    // image file to only filename
    console.log(req.files); //for images array of object
    const UploadedImages=[]
    req.files.map(item=>UploadedImages.push(item.filename))
    console.log(UploadedImages);
    // get usermail from jwt verification (jwtmiddleware.js)
    const userMail=req.payload
    console.log(userMail);

   

    try {
        const existingBook=await books.findOne({title,userMail})
        if(existingBook){
            res.status(401).json("Books Already Existed")
        }else{
            const newBook=new books({title,author,noofpages,imageUrl,price,dprice,abstract,publisher,language,isbn,category,userMail,UploadedImages})
            await newBook.save()
            res.status(200).json({message:"Book added succefully",newBook})
        }
    } catch (error) {
        res.status(500).json(error)
    }
    
    
   // res.send("request received")
    
}

exports.getAllBooks=async(req,res)=>{
    console.log(req.query);
    console.log(req.query.search);
    searchKey=req.query.search
    
   try {
    const query={
        title:{
            $regex:searchKey,
            // case sensitive
            $options:"i"    
        }
    }


     const getbook=await books.find(query)
    res.status(200).json(getbook)
   } catch (error) {
    res.status(500).json(error)
   }
}

exports.getHomeBooks=async(req,res)=>{
    try {
        const latestBook=await books.find().sort({_id:-1}).limit(4)
        res.status(200).json(latestBook)
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.getViewBooks=async(req,res)=>{
    console.log(req.params);
    // res.send("recevied....")

    const{id}=req.params
    try {
        const viewBooks=await books.findOne({_id:id}) //url id assign to mongobd _id
        res.status(200).json(viewBooks)
    } catch (error) {
        console.log("error"+error);
        
    }
}

// exports.getAllViewBooks=async(req,res)=>{
//         try {
//             const allBooks = await books.find()   
//             res.status(200).json(allBooks)
    
//         } catch (error) {
//             console.log("error" + error);
    
//         }
// }



// for payment
// exports.buyBook=async(req,res)=>{
//     console.log("inside payment");
//     const{bookDetails}=req.body
//     email=req.payload.userMail
//     try {
//         const existingBook=await books.findByIdAndUpdate(
//             bookDetails._id,{
//                 title:bookDetails.title,
//                 author:bookDetails.author,
//                 noofpages:bookDetails.noofpages,
//                 imageUrl:bookDetails.imageUrl,
//                 price:bookDetails.price,
//                 dprice:bookDetails.dprice,
//                 abstract:bookDetails.abstract,
//                 publisher:bookDetails.publisher,
//                 language:bookDetails.language,
//                 isbn:bookDetails.isbn,
//                 category:bookDetails.category,
//                 UploadedImages:bookDetails.UploadedImages,
//                 status:"sold",
//                 userMail:bookDetails.userMail,
//                 brought:email
//             },{new:true}
//         )

//         const line_items = [
//       {
//         price_data: {
//           currency: "usd",
//           product_data: {
//             name: bookDetails.title,
//             description: `${bookDetails.author} | ${bookDetails.publisher}`,
//             images: [bookDetails.imageUrl],
//             metadata: {
//               title: bookDetails.title,
//               author: bookDetails.author,
//               noofpages: bookDetails.noofpages,
//               imageUrl: bookDetails.imageUrl,
//               price: bookDetails.price,
//               dprice: bookDetails.dprice,
//               abstract: bookDetails.abstract,
//               publisher: bookDetails.publisher,
//               language: bookDetails.language,
//               isbn: bookDetails.isbn,
//               category: bookDetails.category,
//               UploadedImages: bookDetails.UploadedImages,
//               status: "sold",
//               userMail: bookDetails.userMail,
//               brought: email,
//             },
//           },
//           unit_amount: Math.round(Number(bookDetails.dprice) * 100),
//         },
//         quantity: 1,
//       },
//     ];
//         const session = await stripe.checkout.sessions.create({
//             payment_method_type:['card'],
//   success_url: 'http://localhost:5173/payment-success',
//   cancel_url:"http://localhost:5173/payment-error",
//       line_items,
//   mode: 'payment',
// });
//         res.status(200).json({message:"Success",session})     //,sessionID:session.id
//     } catch (error) {
//         console.log("error"+error);
        
//     }
    
// }


exports.buyBook=async(req,res)=>{
  console.log("inside payment");
  const {bookDetails}=req.body
  email=req.payload.userMail

  try{
   const existingBook=await books.findByIdAndUpdate(
            bookDetails._id,{
                title:bookDetails.title,
                author:bookDetails.author,
                noofpages:bookDetails.noofpages,
                imageUrl:bookDetails.imageUrl,
                price:bookDetails.price,
                dprice:bookDetails.dprice,
                abstract:bookDetails.abstract,
                publisher:bookDetails.publisher,
                language:bookDetails.language,
                isbn:bookDetails.isbn,
                category:bookDetails.category,
                UploadedImages:bookDetails.UploadedImages,
                status:"sold",
                userMail:bookDetails.userMail,
                brought:email
            },{new:true}
        )

        // ** pased from site

    
        const line_items = [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: bookDetails.title,
            description: `${bookDetails.author} | ${bookDetails.publisher}`,
            images: [bookDetails.imageUrl],
            metadata: {
              title: bookDetails.title,
              author: bookDetails.author,
              noofpages: bookDetails.noofpages,
              imageUrl: bookDetails.imageUrl,
              price: bookDetails.price,
              dprice: bookDetails.dprice,
              abstract: bookDetails.abstract,
              publisher: bookDetails.publisher,
              language: bookDetails.language,
              isbn: bookDetails.isbn,
              category: bookDetails.category,
              UploadedImages: bookDetails.UploadedImages,
              status: "sold",
              userMail: bookDetails.userMail,
              brought: email,
            },
          },
          unit_amount: Math.round(Number(bookDetails.dprice) * 100),
        },
        quantity: 1,
      },
    ];

const session = await stripe.checkout.sessions.create({
  payment_method_types:['card'],
  success_url: 'http://localhost:5173/payment-success',
  cancel_url:"http://localhost:5173/payment-error",
  line_items,
  mode: 'payment',
});

        res.status(200).json({message:"success",session,sessionID:session.id})
  }catch(error){
    res.status(500).json("payment Err"+error)
    
  }
}