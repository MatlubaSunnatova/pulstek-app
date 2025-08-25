import express from "express"
import cors from "cors"
import { MongoClient } from "mongodb"

const server = express()

server.use( cors() )
server.use( express.json() )

const ages = []

server.get( "/ages", ( req, res ) => {

    res.send( ages )
})

server.post( "/ages", ( req, res ) => {

    ages.push( req.body.age )

    res.send( { ok:1 } )
})

server.listen( 3_000, () => console.info(3_000) )
