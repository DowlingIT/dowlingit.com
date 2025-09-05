FROM node:24-alpine3.21
# Env
ENV TIME_ZONE=UTC

# Create Directory for the Container
WORKDIR /usr/src/app

# Only copy the package.json file to work directory
COPY package.json .

# Copy all other source code to work directory
ADD . /usr/src/app

# Start
CMD [ "npm", "start" ]
EXPOSE 4000