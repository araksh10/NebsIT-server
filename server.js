const express = require('express');
const cors = require('cors');
const {graphqlHTTP} = require('express-graphql');

const app = express();

app.use(cors());
app.use(express.json());

app.use(
    "/graphql",
    graphqlHTTP({
        schema,
        graphiql: true,
    })
);

const port = process.env.PORT || 3000;
app.listen(PORT, () => {console.log(`Server started on PORT: ${PORT}`)});

