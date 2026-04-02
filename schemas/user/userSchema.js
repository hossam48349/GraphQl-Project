export const userSchema = `#graphql

    type User {

        _id:ID 
        name:String
        email:String
        password:String
        role:ROLE

    }

    type Query {
        getAllUsers:[User]
    }

    type Mutation {
        signup(user:signupData):User
        login(user:LoginData):LoginResponse
    }

    type LoginResponse {
        accessToken:String
        refreshToken:String
    }

    input signupData {
        name:String!
        email:String!
        password:String!
        role:ROLE
    }

    input LoginData {
        email:String!
        password:String!
    }

    enum ROLE {
        USER
        ADMIN
    }

`;
