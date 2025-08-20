let path = require('path');
let express = require('express');
require('dotenv').config();
let bodyParser = require('body-parser');

let app = express();

//absolute paths
absolutePath = __dirname + '/views/index.html';
absolutePath2 = __dirname + '/Public';


// root level middleware logger
app.use((req, res, next) => {
    console.log(`${req.method} ${req.path} - ${req.ip}`);
    next();
})

// root level middleware parser
app.use(bodyParser.urlencoded({ extended:false }));


/* send hello express
app.get("/", function(req, res) {
    res.send('Hello Express')
})
*/


// show html form
app.get("/", function(req, res){
    res.sendFile(absolutePath);
})


// return a json on /json path
app.get("/json" , (req, res) => {
    let response = {"message":"Hello json"};

    if (process.env.MESSAGE_STYLE === 'uppercase'){
        response.message = response.message.toUpperCase();
    }

    res.json(response);
})


// middleware function implementation time add on
app.get(
    "/now",
    // middleware function
    (req, res, next) => {
        req.time = new Date().toString();
        next();
    },
    // handler function final
    (req, res) => {
        res.json({"time": req.time});
    }
)

// get function with parameters
app.get('/:word/echo', (req, res) => {
  res.json({ echo: req.params.word });
});

app.route('/name')
// get function with parameters using ?
.get((req, res) => {
  const { first = '', last = '' } = req.query;          
  res.json({ name : `${first} ${last}`.trim() });                      
})
// post /name 
.post((req, res) => {
    const { first = '', last = ''} = req.body;
    res.json({ name : `${first} ${last}`.trim() });
})


// show css styling by serving /Public files
app.use('/Public' , express.static(absolutePath2))

 module.exports = app;
