// 认证控制器
import { userStore } from '../models/user.js';
import { validateEmail, validatePassword, hashPassword, verifyPassword, generateToken, verifyToken } from '../utils.js';

class AuthController {
    /**
     * 注册新用户
     * @param {object} req - 请求对象
     * @param {object} res - 响应对象
     */
    async register(req, res) {
        try {
            const { name, email, password, role } = req.body;
            
            // 验证输入
            if (!name || !email || !password) {
                return res.status(400).json({ error: 'Name, email, and password are required' });
            }
            
            if (!validateEmail(email)) {
                return res.status(400).json({ error: 'Invalid email format' });
            }
            
            if (!validatePassword(password)) {
                return res.status(400).json({ error: 'Password must be at least 8 characters long' });
            }
            
            // 检查邮箱是否已存在
            const existingUser = userStore.getUserByEmail(email);
            if (existingUser) {
                return res.status(409).json({ error: 'Email already in use' });
            }
            
            // 哈希密码
            const hashedPassword = hashPassword(password);
            
            // 创建用户
            const user = userStore.createUser(name, email, hashedPassword, role);
            
            // 生成令牌
            const token = generateToken({ userId: user.id, email: user.email, role: user.role });
            
            return res.status(201).json({
                message: 'User registered successfully',
                user: user.toJSON(),
                token
            });
        } catch (error) {
            return res.status(500).json({ error: 'Internal server error' });
        }
    }

    /**
     * 用户登录
     * @param {object} req - 请求对象
     * @param {object} res - 响应对象
     */
    async login(req, res) {
        try {
            const { email, password } = req.body;
            
            // 验证输入
            if (!email || !password) {
                return res.status(400).json({ error: 'Email and password are required' });
            }
            
            // 查找用户
            const user = userStore.getUserByEmail(email);
            if (!user) {
                return res.status(401).json({ error: 'Invalid email or password' });
            }
            
            // 验证密码
            if (!verifyPassword(password, user.password)) {
                return res.status(401).json({ error: 'Invalid email or password' });
            }
            
            // 检查用户是否活跃
            if (!user.isActive) {
                return res.status(403).json({ error: 'User account is inactive' });
            }
            
            // 生成令牌
            const token = generateToken({ userId: user.id, email: user.email, role: user.role });
            
            return res.status(200).json({
                message: 'Login successful',
                user: user.toJSON(),
                token
            });
        } catch (error) {
            return res.status(500).json({ error: 'Internal server error' });
        }
    }

    /**
     * 获取当前用户信息
     * @param {object} req - 请求对象
     * @param {object} res - 响应对象
     */
    async getCurrentUser(req, res) {
        try {
            const { userId } = req.user;
            
            // 查找用户
            const user = userStore.getUserById(userId);
            if (!user) {
                return res.status(404).json({ error: 'User not found' });
            }
            
            return res.status(200).json(user.toJSON());
        } catch (error) {
            return res.status(500).json({ error: 'Internal server error' });
        }
    }

    /**
     * 更新用户信息
     * @param {object} req - 请求对象
     * @param {object} res - 响应对象
     */
    async updateUser(req, res) {
        try {
            const { userId } = req.user;
            const updateData = req.body;
            
            // 验证输入
            if (updateData.email && !validateEmail(updateData.email)) {
                return res.status(400).json({ error: 'Invalid email format' });
            }
            
            if (updateData.password && !validatePassword(updateData.password)) {
                return res.status(400).json({ error: 'Password must be at least 8 characters long' });
            }
            
            // 哈希新密码
            if (updateData.password) {
                updateData.password = hashPassword(updateData.password);
            }
            
            // 更新用户
            const updatedUser = userStore.updateUser(userId, updateData);
            if (!updatedUser) {
                return res.status(404).json({ error: 'User not found' });
            }
            
            return res.status(200).json({
                message: 'User updated successfully',
                user: updatedUser.toJSON()
            });
        } catch (error) {
            return res.status(500).json({ error: 'Internal server error' });
        }
    }

    /**
     * 注销用户
     * @param {object} req - 请求对象
     * @param {object} res - 响应对象
     */
    async logout(req, res) {
        try {
            // 在实际应用中，这里会处理令牌失效逻辑
            return res.status(200).json({ message: 'Logout successful' });
        } catch (error) {
            return res.status(500).json({ error: 'Internal server error' });
        }
    }

    /**
     * 验证令牌
     * @param {object} req - 请求对象
     * @param {object} res - 响应对象
     * @param {function} next - 下一个中间件
     */
    async authenticateToken(req, res, next) {
        try {
            const authHeader = req.headers['authorization'];
            const token = authHeader && authHeader.split(' ')[1];
            
            if (!token) {
                return res.status(401).json({ error: 'Access token is required' });
            }
            
            // 验证令牌
            const payload = verifyToken(token);
            if (!payload) {
                return res.status(403).json({ error: 'Invalid or expired token' });
            }
            
            // 查找用户
            const user = userStore.getUserById(payload.userId);
            if (!user) {
                return res.status(404).json({ error: 'User not found' });
            }
            
            // 检查用户是否活跃
            if (!user.isActive) {
                return res.status(403).json({ error: 'User account is inactive' });
            }
            
            // 将用户信息添加到请求对象
            req.user = payload;
            next();
        } catch (error) {
            return res.status(500).json({ error: 'Internal server error' });
        }
    }

    /**
     * 检查管理员权限
     * @param {object} req - 请求对象
     * @param {object} res - 响应对象
     * @param {function} next - 下一个中间件
     */
    async checkAdmin(req, res, next) {
        try {
            const { role } = req.user;
            
            if (role !== 'admin') {
                return res.status(403).json({ error: 'Admin access required' });
            }
            
            next();
        } catch (error) {
            return res.status(500).json({ error: 'Internal server error' });
        }
    }
}

// 导出认证控制器实例
const authController = new AuthController();
export { authController };
