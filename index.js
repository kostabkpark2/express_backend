import express from "express"
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World! -- express get method')
})

app.post('/', (req, res) => {
  res.send('post 요청이 처리되었습니다.')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
