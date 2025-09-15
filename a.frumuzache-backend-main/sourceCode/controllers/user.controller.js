const AuthService = require("../services/auth.service");

const UserController = {

    loginUser: async (req, res) => {
        const userData = req.body;
        const users = AuthService.getAllUsers();

        const user = users.find((currentUser) =>{ return currentUser.username === userData.username } )

        if (!user || user.password !== userData.password)
            return res.status(401).send('Invalid username or password')

         // This is with bcrypt
         // const passwordMatch = await bcrypt.compare(
        //   userData.password,
        //   user.password
        // );
        // if (!passwordMatch) {
        //   return res.status(401).send("Wrong credentials");
        // }


        let newUser = {username: user.username, type: user.type};;
        const token = AuthService.signJWT(newUser);

        res.status(200).json({message: 'User logged in!', token})
    },

    registerUser : async (req, res) => {
        const userData = req.body;
        const users = AuthService.getAllUsers();
        
        if (users.find((currentUser) =>{ return currentUser.username === userData.username } ))
            return res.status(409).send('An account with the same email already exists')

        users.push(userData);
        res.status(201).send({message: 'User registered!'})
    }
    
    

}

module.exports = UserController;
