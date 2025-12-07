const graphql = require('graphql');
const model = require('../models/model');
const {GraphQLObjectType, GraphQLID, GraphQLString, GraphQLBoolean} = require("graphql");

const modelType = new GraphQLObjectType({
    name: 'Model',
    fields: () => {
        return {
            id: {type: GraphQLID},
            title: {type: GraphQLString},
            noticeType: {type: GraphQLString},
            department: {type: GraphQLString},
            targetDepartment: {type: GraphQLString},
            employeeId: {type: GraphQLString},
            employeeName: {type: GraphQLString},
            position: {type: GraphQLString},
            publishDate: {type: GraphQLString},
            publishedOn: {type: GraphQLString},
            noticeBody: {type: GraphQLString},
            status: {type: GraphQLString},
            isPublished: {type: GraphQLBoolean},
            createdAt: {type: GraphQLString},
            updatedAt: {type: GraphQLString},
        }
    }
});

module.exports = {modelType};


