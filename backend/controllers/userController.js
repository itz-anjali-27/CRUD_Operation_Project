import Student from '../models/userModel.js';

const create = async (req, res) => {
    try {
        if (!req.body) {
            return res.status(400).json({
                message: "Request body is missing"
            });
        }

        const { fname, lname, email, password } = req.body;

        if (!fname || !lname || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const user = new Student({
            fname,
            lname,
            email,
            password
        });

        await user.save();

        res.status(201).json({
            user,
            message: "User created successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


const getAll = async (req, res) => {
    try {
        const users = await Student.find();

        if (!users) {
            return res.status(404).json({
                message: "No users found"
            });
        }

        res.status(200).json({
            users,
            message: "Users retrieved successfully"
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


const getOne = async (req, res) => {
    try {
        const user = await Student.findById(req.params.id);
        res.status(200).json({
            user,
            message: "User retrieved successfully"
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }

};
    
const update = async (req, res) => {
    try {
        const id = req.params.id;
        const user = await Student.findById(id);
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const updatedUser = await Student.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json({
            updatedUser,
            message: "User updated successfully"
        });
    }
    catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


const deleteUser = async (req, res) => {
    try {
        const id = req.params.id;
        const user = await Student.findById(id);
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        await Student.findByIdAndDelete(id);
        res.status(200).json({
            message: "User deleted successfully"
        });
    }
    catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

export { create ,getAll,getOne,update,deleteUser};