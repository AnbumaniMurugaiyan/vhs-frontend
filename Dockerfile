FROM node:20.15-alpine

# Create and set the working directory
WORKDIR /home/svm-sss-fe

# Copy the application code to the container
COPY . .

# Install dependencies (use --legacy-peer-deps if needed for compatibility issues)
RUN yarn install

# Install serve globally
RUN yarn global add serve

# Build the React application
RUN yarn build

# Expose the port the app will run on
EXPOSE 3000

# Define the command to run the application
CMD [ "yarn", "start" ]
##

