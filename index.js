const http = require("http")
const fs = require("fs")
const url = require("url")
const myServer = http.createServer((req, res) => {
    if(req.url === "/favicon.ico") return res.end()
    const log = `${Date.now()} ${req.url}  : New request received\n`
const myUrl = url.parse(req.url,true)
console.log(myUrl)
    fs.appendFile("log.txt", log, (err, data) => {
        switch (myUrl.pathname) {
            case "/": res.end("HomePage");
                break;
            case "/about":
                const username = myUrl.query.name;
                 res.end(`hi, ${username}`)
                break;
            default: res.end("404 page not found")





        }



    })

})
myServer.listen(8001, () => console.log("server started succesfully"))