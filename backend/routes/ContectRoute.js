const express = require('express')
const Contect = require('../models/Contect')
const router = express.Router()

router.post('/' , async(req , res) => {
    try {
        console.log(req.body)
        const contect = new Contect(req.body)
        await contect.save()
        res.status(201).json(contect)
    } catch (error) {
        console.log(error)
        res.status(500).json({message :error.message})
    }
})

router.get('/' , async(req , res) => {
    try {
        const {status , search} = req.query
        let filter = {}
        if(status) filter.status = status
        if(search){
            const regex = new RegExp(search , "i")
            filter.$or = [ {name : regex} , {search : regex} ]
        }

        const contects = await Contect.find(filter).sort({createdAt : -1})
        res.status(201).json(contects)
    } catch (error) {
        console.log(error)
        res.status(500).json({message :error.message})
    }
})

router.put('/:id' , async(req , res) => {
    try {
        const contect = await Contect.findByIdAndUpdate(req.params.id , req.body , {new:true})
        res.status(201).json(contect)
    } catch (error) {
        console.log(error)
        res.status(500).json({message :error.message})
    }
})

router.delete('/:id' , async(req , res) => {
    try {
        await Contect.findByIdAndDelete(req.params.id)
        res.status(201).json({message : "Contect deleted successfully"})
    } catch (error) {
        console.log(error)
        res.status(500).json({message : error.message})
    }
})

module.exports = router;