const express = require('express');

module.exports = (sequelize, Post) => {
  const router = express.Router();

  router.get('/view', async (req, res) => {
    const { id } = req.query;
    try {
      const sql = `SELECT * FROM Posts WHERE id = ${id}`;
      console.log('[VULNERABLE SQL]', sql);
      
      const result = await sequelize.query(sql, {
        type: sequelize.QueryTypes.SELECT
      });

      if (result.length > 0) {
        res.json({ success: true, post: result[0] });
      } else {
        res.json({ success: false, message: '게시글 없음' });
      }
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  router.get('/search', async (req, res) => {
    const { keyword } = req.query;
    try {
      const sql = `SELECT * FROM Posts WHERE title LIKE '%${keyword}%' OR content LIKE '%${keyword}%'`;
      console.log('[VULNERABLE SQL]', sql);
      
      const result = await sequelize.query(sql, {
        type: sequelize.QueryTypes.SELECT
      });

      res.json({ success: true, posts: result });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  router.get('/list', async (req, res) => {
    try {
      const posts = await Post.findAll();
      res.json({ success: true, posts });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  return router;
};