export const commentSchema = `#graphql

    type Comment {
        _id:ID 
        content:String
        userId:ID
    }

    type Query {
        getAllComments:[Comment]
        getCommentById(id:ID):Comment
    }

    type Mutation {
        addComment(comment:CommentData):Comment
        updateComment(id:ID,comment:CommentUpdateData):Comment
        deleteComment(id:ID):String
    }

   

    input CommentData {
        content:String!
        userId:ID
    }

    input CommentUpdateData {
        content:String
        userId:ID}

   

`;
