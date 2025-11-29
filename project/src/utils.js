// 工具函数

/**
 * 生成唯一ID
 * @returns {string} 唯一ID
 */
export function generateId() {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

/**
 * 验证邮箱格式
 * @param {string} email - 邮箱地址
 * @returns {boolean} 是否有效
 */
export function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * 验证密码强度
 * @param {string} password - 密码
 * @returns {boolean} 是否有效
 */
export function validatePassword(password) {
    return password.length >= 8;
}

/**
 * 哈希密码
 * @param {string} password - 原始密码
 * @returns {string} 哈希后的密码
 */
export function hashPassword(password) {
    // 简单的哈希实现，实际应用中应使用bcrypt等安全算法
    return password + '_hashed';
}

/**
 * 验证密码
 * @param {string} password - 原始密码
 * @param {string} hashedPassword - 哈希后的密码
 * @returns {boolean} 是否匹配
 */
export function verifyPassword(password, hashedPassword) {
    return hashPassword(password) === hashedPassword;
}

/**
 * 格式化日期
 * @param {Date} date - 日期对象
 * @returns {string} 格式化后的日期字符串
 */
export function formatDate(date) {
    return new Date(date).toISOString();
}

/**
 * 生成JWT令牌
 * @param {object} payload - 令牌负载
 * @returns {string} JWT令牌
 */
export function generateToken(payload) {
    // 简单的JWT实现，实际应用中应使用jsonwebtoken库
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payloadStr = btoa(JSON.stringify(payload));
    const signature = btoa('secret_signature');
    return `${header}.${payloadStr}.${signature}`;
}

/**
 * 解析JWT令牌
 * @param {string} token - JWT令牌
 * @returns {object|null} 解析后的负载
 */
export function parseToken(token) {
    try {
        const [header, payloadStr, signature] = token.split('.');
        return JSON.parse(atob(payloadStr));
    } catch (error) {
        return null;
    }
}

/**
 * 验证JWT令牌
 * @param {string} token - JWT令牌
 * @returns {boolean} 是否有效
 */
export function verifyToken(token) {
    const payload = parseToken(token);
    return payload !== null;
}

/**
 * 防抖函数
 * @param {Function} func - 要执行的函数
 * @param {number} wait - 等待时间（毫秒）
 * @returns {Function} 防抖后的函数
 */
export function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * 节流函数
 * @param {Function} func - 要执行的函数
 * @param {number} limit - 时间限制（毫秒）
 * @returns {Function} 节流后的函数
 */
export function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
