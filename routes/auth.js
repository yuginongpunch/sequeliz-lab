const express = require('express');

module.exports = (sequelize, User) => {
  const router = express.Router();

  router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
      
      const sql = `SELECT * FROM Users WHERE username = '${username}' AND password = '${password}'`;
      console.log('[VULNERABLE SQL]', sql);
      
      const result = await sequelize.query(sql, {
        type: sequelize.QueryTypes.SELECT
      });

      if (result.length > 0) {
        res.json({ 
          success: true, 
          message: '로그인 성공', 
          user: result[0] 
        });
      } else {
        res.json({ success: false, message: '로그인 실패' });
      }
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  router.get('/view', async (req, res) => {
    const { id } = req.query;
    try {
      const sql = `SELECT id, username, email FROM Users WHERE id = ${id}`;
      console.log('[VULNERABLE SQL]', sql);
      
      const result = await sequelize.query(sql, {
        type: sequelize.QueryTypes.SELECT
      });

      if (result.length > 0) {
        res.json({ success: true, user: result[0] });
      } else {
        res.json({ success: false, message: '사용자 없음' });
      }
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  router.get('/list', async (req, res) => {
    try {
      const users = await User.findAll({ raw: true });
      res.json({ success: true, users });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  return router;
};