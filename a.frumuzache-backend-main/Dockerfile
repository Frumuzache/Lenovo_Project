FROM nexus-lss4.lenovo-summer-school.net/node:24-alpine
 
WORKDIR /app
 
COPY sourceCode/package*.json .
 
RUN npm install
 
COPY sourceCode/ .
 
EXPOSE 3000
 
CMD ["node", "server.js"]
 