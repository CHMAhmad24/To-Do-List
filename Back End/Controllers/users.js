import Users from '../Schemas/userModel.js'

// const userss = [
//     {
//         id: 2,
//         name: 'Ahmad',
//         age: 22,
//     }
// ]

export const getUsers = async (req, res) => {
    try {
        const users = await Users.find();
        res.status(200).json({ success: true, users })
    }
    catch (err) {
        res.status(500).json({ success: false, message: "Internal Server Error" })
    }
}

export const createUsers = async (req, res) => {
    try {
        console.log(req.body)
        const { email } = req.body
        const existingUser = await Users.findOne({ email });
        if (existingUser) {
            return res.status(404).json({ success: false, message: "User Already Exists" });
        }
        const user = await Users.create(req.body); 
        console.log(user)
        res.json({ success: true, users: user });
    }
    catch (err) {
        console.log( 'Error --->', err.message)
        res.status(500).json({ message: err });
    }
}

export const updateUser = async (req, res) => {
    try{
        const id = req.params.userId
        const user = await Users.findByIdAndUpdate( id, req.body, { new: true } )
        res.json({ success: true, user})
    }
    catch(err){
        console.log('Error --->', err)
        res.status(500).json({ success: false, message: "Internal Server Error" })
    }

}

export const deleteUser = async (req, res) => {
    try{
        const userId = req.params.userId
        const user = await Users.findByIdAndDelete( userId )
        res.json({ success: true, user})
    }
    catch(err){
        console.log('Error --->', err)
        res.status(500).json({ success: false, message: "Internal Server Error" })
    }

}
