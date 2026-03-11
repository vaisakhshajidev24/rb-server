//import json-server
const jsonServer = require('json-server')
//create server for resumeBuilder
const resumeServer= jsonServer.create()
//connet with db
const router = jsonServer.router('db.json')
//middileware
const middleware = jsonServer.defaults()

const PORT = 3000 || process.env.PORT

///return json
resumeServer.use(middleware)
///return slient request to db.json
resumeServer.use(router)


resumeServer.listen(PORT,() => {
    console.log(`resume-builder server strateed running at PORT:${PORT}... and waiting for client request  `)
})


