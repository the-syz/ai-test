// 主入口文件
import { createServer } from 'http';
import { authController } from './controllers/auth.js';
import { userStore } from './models/user.js';

// 简单的路由处理函数
function handleRequest(req, res) {
    // 设置CORS头
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    
    // 处理OPTIONS请求
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }
    
    // 解析请求体
    function parseBody(req) {
        return new Promise((resolve, reject) => {
            let body = '';
            req.on('data', chunk => {
                body += chunk.toString();
            });
            req.on('end', () => {
                try {
                    resolve(body ? JSON.parse(body) : {});
                } catch (error) {
                    reject(new Error('Invalid JSON'));
                }
            });
            req.on('error', reject);
        });
    }
    
    // 路由处理
    async function route() {
        try {
            const url = new URL(req.url, `http://${req.headers.host}`);
            const pathname = url.pathname;
            const method = req.method;
            
            // 解析请求体
            const body = await parseBody(req);
            
            // 模拟请求对象
            const mockReq = {
                url: url,
                method: method,
                headers: req.headers,
                body: body
            };
            
            // 模拟响应对象
            const mockRes = {
                statusCode: 200,
                headers: {},
                json(data) {
                    this.data = data;
                },
                status(code) {
                    this.statusCode = code;
                    return this;
                }
            };
            
            // 路由匹配
            // 认证路由
            if (pathname === '/api/auth/register' && method === 'POST') {
                await authController.register(mockReq, mockRes);
            } else if (pathname === '/api/auth/login' && method === 'POST') {
                await authController.login(mockReq, mockRes);
            } else if (pathname === '/api/auth/logout' && method === 'POST') {
                // 模拟认证中间件
                mockReq.user = { userId: 'test-user-id', role: 'user' };
                await authController.logout(mockReq, mockRes);
            } else if (pathname === '/api/auth/me' && method === 'GET') {
                // 模拟认证中间件
                mockReq.user = { userId: 'test-user-id', role: 'user' };
                await authController.getCurrentUser(mockReq, mockRes);
            } else if (pathname === '/api/auth/me' && method === 'PUT') {
                // 模拟认证中间件
                mockReq.user = { userId: 'test-user-id', role: 'user' };
                await authController.updateUser(mockReq, mockRes);
            } 
            // 用户管理路由（需要管理员权限）
            else if (pathname === '/api/users' && method === 'GET') {
                // 模拟认证中间件
                mockReq.user = { userId: 'admin-user-id', role: 'admin' };
                // 模拟管理员权限检查
                await authController.checkAdmin(mockReq, mockRes, () => {
                    const users = userStore.getUsers().map(user => user.toJSON());
                    mockRes.status(200).json({ users });
                });
            } else if (pathname.startsWith('/api/users/') && method === 'GET') {
                // 模拟认证中间件
                mockReq.user = { userId: 'admin-user-id', role: 'admin' };
                // 模拟管理员权限检查
                await authController.checkAdmin(mockReq, mockRes, () => {
                    const userId = pathname.split('/')[3];
                    const user = userStore.getUserById(userId);
                    if (user) {
                        mockRes.status(200).json(user.toJSON());
                    } else {
                        mockRes.status(404).json({ error: 'User not found' });
                    }
                });
            } 
            // 404路由
            else {
                mockRes.status(404).json({ error: 'Route not found' });
            }
            
            // 发送响应
            res.writeHead(mockRes.statusCode, {
                'Content-Type': 'application/json',
                ...mockRes.headers
            });
            res.end(JSON.stringify(mockRes.data));
        } catch (error) {
            console.error('Error handling request:', error);
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Internal server error' }));
        }
    }
    
    route();
}

// 创建服务器
const server = createServer(handleRequest);

// 服务器配置
const PORT = process.env.PORT || 3000;
const HOST = 'localhost';

// 启动服务器
server.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}/`);
    console.log('Available routes:');
    console.log('  POST   /api/auth/register - Register a new user');
    console.log('  POST   /api/auth/login    - Login a user');
    console.log('  POST   /api/auth/logout   - Logout a user');
    console.log('  GET    /api/auth/me       - Get current user');
    console.log('  PUT    /api/auth/me       - Update current user');
    console.log('  GET    /api/users         - Get all users (admin only)');
    console.log('  GET    /api/users/:id     - Get user by ID (admin only)');
});

// 优雅关闭
process.on('SIGTERM', () => {
    console.log('\nServer shutting down...');
    server.close(() => {
        console.log('Server closed');
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    console.log('\nServer shutting down...');
    server.close(() => {
        console.log('Server closed');
        process.exit(0);
    });
});
