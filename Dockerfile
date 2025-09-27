# Use the official Node.js 20 LTS image
FROM node:20-alpine

# Create app directory
WORKDIR /usr/src/app

# Install app dependencies
COPY package*.json ./
RUN npm ci --only=production

# Bundle app source
COPY src ./src

# Expose port
ENV PORT=8080
EXPOSE 8080

# Start the app
CMD [ "node", "src/index.js" ]
