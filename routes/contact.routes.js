const express = require('express')
const { body, validationResult } = require('express-validator')
const router  = express.Router()

const contact = require('../model/contact.model')


router.get('/', (req,res)=>{
    res.render('index')
})

router.get('/contact',(req,res)=>{
    res.render('contact')
})

router.post('/contact',
   body('name').trim().isLength({min: 3}),
   body('email').trim().isEmail().isLength({min: 11}),
   body('message').trim().isLength({max: 1000}),
    
    async(req,res)=>{

        const errors= validationResult(req)

        if(!errors.isEmpty()){
            return res.status(400).json({
                errors:errors.array(),
                message:'invalid data'
            })
        }

        const {name, email,message}= req.body
        const newcontact = await contact.create({
            name:name,
            email:email,
            message:message
        })
        res.json(newcontact)
})


module.exports = router