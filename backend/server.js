require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { ApolloServer } = require('apollo-server-express');
const jwt = require('jsonwebtoken');

const typeDefs = require('./graphql/typeDefs');
const resolvers = require('./graphql/resolvers');

const app = express();

app.use(cors());

const getUserFromToken = (token) => {
  try {
    if (!token) {
      return null;
    }

    const cleanedToken = token.replace('Bearer ', '');
    const decoded = jwt.verify(cleanedToken, process.env.JWT_SECRET);
    return decoded;
  } catch (error) {
    return null;
  }
};

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');

    const server = new ApolloServer({
      typeDefs,
      resolvers,
      context: ({ req }) => {
        const authHeader = req.headers.authorization || '';
        const user = getUserFromToken(authHeader);

        return { user };
      },
    });

    await server.start();
    server.applyMiddleware({
      app,
      path: '/graphql',
      cors: false,
    });

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}${server.graphqlPath}`);
    });
  } catch (error) {
    console.error('Server startup error:', error.message);
  }
}

startServer();