from node:latest
run mkdir /simha
copy package*.json /simha
workdir /simha
run npm install
copy . .
expose 3000
entrypoint ["npm","start"]
