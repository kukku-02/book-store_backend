const User = require('../Models/userModels')
const jwt = require('jsonwebtoken')

// logic for register
exports.userRegister = async (req, res) => {
    console.log("Inside register function");
    // res.send('request received...')

    const { username, email, password } = req.body

    try {
        const existingUser = await User.findOne({ email })

        if (existingUser) {
            res.status(401).json("Already User Existed")
        }
        else {
            const newUser = new User({ username, email, password })
            await newUser.save()
            res.status(200).json({ message: "Register succefully", newUser })
        }
    } catch (error) {
        res.status(500).json(err)
    }
}

exports.userLogin = async (req, res) => {
    console.log("inside login function");

    const { email, password } = req.body

    try {
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            if (password == existingUser.password) {
                // token generation
                const token = jwt.sign({ userMail: existingUser.email, role: existingUser.role }, process.env.jwtKey)
                console.log(token);

                res.status(200).json({ message: "Login succefully", existingUser, token })

            }
            else {
                res.status(401).json("password is incorrected")
            }
        }
        else {
            res.status(401).json("user not found")
        }
    } catch (error) {
        res.status(500).json(error)
    }
}


exports.GoogleLogin = async (req, res) => {
    console.log("inside google login");
    const { email, profile, password, username } = req.body

    try {
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            // token generation
            const token = jwt.sign({ userMail: existingUser.email, role: existingUser.role }, process.env.jwtKey)
            console.log(token);
            res.status(200).json({ message: "Login succefully", existingUser, token })
        }
        else {
            const newUser = new User({ email, profile, password, username })
            await newUser.save()
            // token generation
            const token = jwt.sign({ userMail: newUser.email, role: newUser.role }, process.env.jwtKey)
            console.log(token);
            res.status(200).json({ existingUser: newUser, token })
        }

    } catch (error) {
        res.status(500).json(error)
    }

}

exports.viewUsers = async (req, res) => {
    // console.log("viweing users");

    try {
        const allUsers = await User.find({ role: { $ne: "Admin" } })   //({role:{$ne:"Admin"}})-it avoid admin
        res.status(200).json(allUsers)

    } catch (error) {
        console.log("error" + error);

    }

}


exports.adminUpdate = async (req, res) => {
    console.log("inside admin");
    const { username, password, bio, profile } = req.body
    // get email:payload
    const email = req.payload

    // 
    const role = req.role
    // update profile photpo :req.file

    const updateProfile = req.file ? req.file.filename : profile

    try {
        const updateAdmin = await User.findOneAndUpdate({ email }, { username, email, password, profile: updateProfile, bio, role }, { new: true })    //{new:true}-for update
        await updateAdmin.save()
        res.status(200).json({ message: "Update succefully", updateAdmin })
    } catch (error) {
        console.log("error" + error);
    }
}

// for in update first show the stored content
exports.getAdmin = async (req, res) => {
    // console.log("viweing users");

    try {
        const getAdmin = await User.findOne({ role:"Admin"})   //({role:{$ne:"Admin"}})-it avoid admin
        res.status(200).json(getAdmin)

    } catch (error) {
        console.log("error" + error);

    }

}


exports.userUpdate = async (req, res) => {
    console.log("inside admin");
    const { username, password, bio, profile } = req.body
    // get email:payload
    const email = req.payload

    // 
    const role = req.role
    // update profile photpo :req.file

    const updateProfile = req.file ? req.file.filename : profile

    try {
        const updateUser = await User.findOneAndUpdate({ email }, { username, email, password, profile: updateProfile, bio, role }, { new: true })    //{new:true}-for update
        await updateUser.save()
        res.status(200).json({ message: "Update succefully", updateUser })
    } catch (error) {
        console.log("error" + error);
    }
}

exports.getUser = async (req, res) => {
    // console.log("viweing users");

    try {
         const email = req.payload  
    const getUser = await User.findOne({ email })
    res.status(200).json(getUser)

    } catch (error) {
        console.log("error" + error);

    }

}