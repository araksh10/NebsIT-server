const graphql = require('graphql');
const model = require('../models/model');
const {modelType} = require('./type');
const {GraphQLObjectType, GraphQLID, GraphQLString, GraphQLBoolean} = require("graphql");

const Mutation = new GraphQLObjectType({
    name: 'Mutation',
    fields: () => ({
    //     add
        addModel: {
            type: modelType,
            args: {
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
            },
            resolve(parent, args) {
                const data = new model({
                    ...args,
                });
                return data.save();
            },
        },
    //     delete
        deleteModel: {

        }
    })
});