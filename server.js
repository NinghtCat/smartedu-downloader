const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 启用CORS
app.use(cors());
app.use(express.json());

// 静态文件服务
app.use(express.static(path.join(__dirname)));

// 代理API请求
app.get('/api/proxy', async (req, res) => {
    try {
        const { url, token } = req.query;
        
        if (!url) {
            return res.status(400).json({ error: '缺少URL参数' });
        }

        const headers = {};
        if (token) {
            headers['X-ND-AUTH'] = `MAC id="${token}",nonce="0",mac="0"`;
        }

        const response = await axios.get(url, {
            headers: headers,
            timeout: 10000
        });

        res.json(response.data);
    } catch (error) {
        console.error('Proxy error:', error.message);
        res.status(500).json({ 
            error: error.message,
            status: error.response?.status 
        });
    }
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`\n🚀 服务器已启动！`);
    console.log(`📍 访问地址: http://localhost:${PORT}`);
    console.log(`💡 按 Ctrl+C 停止服务器\n`);
});
