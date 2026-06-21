const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// SQLite DB 연결
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.db',
  logging: (sql) => console.log('[SQL]', sql)  
});

// 모델 
const User = require('./models/user')(sequelize, DataTypes);
const Post = require('./models/post')(sequelize, DataTypes);

// 라우터 
const authRouter = require('./routes/auth')(sequelize, User);
const postRouter = require('./routes/post')(sequelize, Post);

app.use('/auth', authRouter);
app.use('/post', postRouter);

// DB 초기화 + 데이터 삽입
async function init() {
  await sequelize.sync({ force: true });

  // 유저
  await User.create({ username: 'admin', password: 'admin1234', email: 'admin@lab.com' });
  await User.create({ username: 'alice', password: 'alice5678', email: 'alice@lab.com' });

  // 게시글
  await Post.create({ title: 'test1', content: 'hello', author: 'admin' });
  await Post.create({ title: 'test2', content: '테스트', author: 'alice' });

  console.log('DB 초기화 완료');
}

init().then(() => {
  app.listen(3000, () => {
    console.log('서버 실행 중: http://localhost:3000');
  });
});