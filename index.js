// import json server

const jsonserver = require('json-server')

// create  server app using json server
const server = jsonserver.create()
// create handlewarwe fo r handiling json condct
const middleware = jsonserver.defaults()

// to setup path for json server
const routes = jsonserver.router('db.json')
// use middleware & routes in server app
server.use(middleware)
server.use(routes)
const PORT = 3000

// to start app in browser
server.listen(PORT,()=>{
    console.log("server started");
    
})