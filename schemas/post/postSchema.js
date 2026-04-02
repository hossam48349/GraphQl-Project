export const postSchema = `#graphql

    type Post {
        _id:ID 
        title:String
        content:String
        userId:ID
    }

    type Query {
        getAllPosts:[Post]
        getPostById(id:ID):Post
    }

    type Mutation {
        addPost(post:PostData):Post
        updatePost(id:ID,post:PostUpdateData):Post
        deletePost(id:ID):String
    }

    input PostData {
        title:String!
        content:String!
        userId:ID
    }

    input PostUpdateData {
        title:String
        content:String
        userId:ID}

   

`;
