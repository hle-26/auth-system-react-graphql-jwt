const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const createToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );
};

const resolvers = {
  Query: {
    currentUser: async (_, __, context) => {
      if (!context.user) {
        return null;
      }

      const user = await User.findById(context.user.id);
      return user;
    },
  },

  Mutation: {
    register: async (_, { username, email, password }) => {
      const existingUserByEmail = await User.findOne({ email: email.toLowerCase() });
      if (existingUserByEmail) {
        throw new Error('Email is already registered');
      }

      const existingUserByUsername = await User.findOne({ username });
      if (existingUserByUsername) {
        throw new Error('Username is already taken');
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = new User({
        username,
        email: email.toLowerCase(),
        password: hashedPassword,
        role: 'user',
        authProvider: 'local',
      });

      await newUser.save();

      const token = createToken(newUser);

      return {
        token,
        user: newUser,
      };
    },

    login: async (_, { email, password }) => {
      const user = await User.findOne({ email: email.toLowerCase() });
      if (!user) {
        throw new Error('Invalid email or password');
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        throw new Error('Invalid email or password');
      }

      const token = createToken(user);

      return {
        token,
        user,
      };
    },

    logout: async () => {
      return 'Logout successful';
    },
  },
};

module.exports = resolvers;