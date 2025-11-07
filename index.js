import express from "express"
import mysql from "mysql2"

const app = express()
const port = 3000
const db = mysql.createConnection({
    host: "127.0.0.1",
    user: "user_ex",
    password: "1111",
    port: "3306",
    database: "db_ex"
});

db.connect((err)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log("db 접속 성공 !!!")
});

app.use(express.json())

app.get('/', (req, res) => {
  res.send('기본 주소 요청')
})

app.get('/qs', (req, res) => {
    console.log(req.query);
    const {p1, p2} = req.query;
    console.log(p1, p2);
    res.send('query string 요청')
})

app.get('/:id', (req, res) => {
    //console.log(req.params);
    //const id = req.params.id;
    const { id } = req.params;
    console.log(id);
    res.send('path param 요청')
})

app.get('/hello', (req, res) => {
  res.send('hello 주소 요청')
})

app.post('/', (req, res) => {
  res.send('post 요청이 처리되었습니다.')
})

app.post('/post-req', (req, res) => {
    console.log(req.body);
    const {name, age} = req.body;
  res.send(`name : ${name}, age : ${age} 값이 서버로 전달되었습니다.`)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
