// 用户模型
import { generateId, formatDate } from '../utils.js';

class User {
    /**
     * 创建用户实例
     * @param {string} name - 用户名
     * @param {string} email - 邮箱
     * @param {string} password - 密码
     * @param {string} role - 角色
     */
    constructor(name, email, password, role = 'user') {
        this.id = generateId();
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
        this.isActive = true;
        this.createdAt = formatDate(new Date());
        this.updatedAt = this.createdAt;
    }

    /**
     * 更新用户信息
     * @param {object} updateData - 更新数据
     */
    update(updateData) {
        if (updateData.name) {
            this.name = updateData.name;
        }
        if (updateData.email) {
            this.email = updateData.email;
        }
        if (updateData.password) {
            this.password = updateData.password;
        }
        if (updateData.role) {
            this.role = updateData.role;
        }
        if (updateData.isActive !== undefined) {
            this.isActive = updateData.isActive;
        }
        this.updatedAt = formatDate(new Date());
    }

    /**
     * 停用用户
     */
    deactivate() {
        this.isActive = false;
        this.updatedAt = formatDate(new Date());
    }

    /**
     * 激活用户
     */
    activate() {
        this.isActive = true;
        this.updatedAt = formatDate(new Date());
    }

    /**
     * 转换为JSON格式
     * @returns {object} JSON格式的用户数据
     */
    toJSON() {
        return {
            id: this.id,
            name: this.name,
            email: this.email,
            role: this.role,
            isActive: this.isActive,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt
        };
    }
}

// 用户存储
class UserStore {
    constructor() {
        this.users = new Map();
    }

    /**
     * 创建用户
     * @param {string} name - 用户名
     * @param {string} email - 邮箱
     * @param {string} password - 密码
     * @param {string} role - 角色
     * @returns {User} 用户实例
     */
    createUser(name, email, password, role = 'user') {
        const user = new User(name, email, password, role);
        this.users.set(user.id, user);
        return user;
    }

    /**
     * 根据ID获取用户
     * @param {string} id - 用户ID
     * @returns {User|null} 用户实例或null
     */
    getUserById(id) {
        return this.users.get(id) || null;
    }

    /**
     * 根据邮箱获取用户
     * @param {string} email - 邮箱
     * @returns {User|null} 用户实例或null
     */
    getUserByEmail(email) {
        for (const user of this.users.values()) {
            if (user.email === email) {
                return user;
            }
        }
        return null;
    }

    /**
     * 获取所有用户
     * @returns {User[]} 用户实例数组
     */
    getUsers() {
        return Array.from(this.users.values());
    }

    /**
     * 获取活跃用户
     * @returns {User[]} 活跃用户实例数组
     */
    getActiveUsers() {
        return this.getUsers().filter(user => user.isActive);
    }

    /**
     * 更新用户
     * @param {string} id - 用户ID
     * @param {object} updateData - 更新数据
     * @returns {User|null} 更新后的用户实例或null
     */
    updateUser(id, updateData) {
        const user = this.getUserById(id);
        if (user) {
            user.update(updateData);
            return user;
        }
        return null;
    }

    /**
     * 删除用户
     * @param {string} id - 用户ID
     * @returns {boolean} 是否删除成功
     */
    deleteUser(id) {
        return this.users.delete(id);
    }

    /**
     * 搜索用户
     * @param {string} query - 搜索关键词
     * @returns {User[]} 匹配的用户实例数组
     */
    searchUsers(query) {
        const lowerQuery = query.toLowerCase();
        return this.getUsers().filter(user => 
            user.name.toLowerCase().includes(lowerQuery) ||
            user.email.toLowerCase().includes(lowerQuery)
        );
    }
}

// 导出用户模型和存储
const userStore = new UserStore();
export { User, userStore };
