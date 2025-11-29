// 大型JavaScript文件测试 - 1000+行

// 常量定义
const APP_NAME = "aiIDE";
const APP_VERSION = "1.0.0";
const MAX_ITEMS = 1000;
const DEFAULT_TIMEOUT = 3000;

// 工具函数
function formatDate(date) {
    return new Date(date).toISOString();
}

function generateId() {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^\d{10,15}$/;
    return re.test(phone);
}

function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

function truncateString(string, maxLength) {
    if (string.length <= maxLength) {
        return string;
    }
    return string.slice(0, maxLength - 3) + '...';
}

function debounce(func, wait) {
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

function throttle(func, limit) {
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

// 数据模型
class User {
    constructor(id, name, email, phone, createdAt) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.createdAt = createdAt;
        this.isActive = true;
        this.roles = ['user'];
        this.profile = {
            avatar: '',
            bio: '',
            location: '',
            website: ''
        };
        this.settings = {
            notifications: true,
            theme: 'light',
            language: 'en'
        };
    }

    updateProfile(profileData) {
        this.profile = { ...this.profile, ...profileData };
    }

    updateSettings(settingsData) {
        this.settings = { ...this.settings, ...settingsData };
    }

    addRole(role) {
        if (!this.roles.includes(role)) {
            this.roles.push(role);
        }
    }

    removeRole(role) {
        this.roles = this.roles.filter(r => r !== role);
    }

    deactivate() {
        this.isActive = false;
    }

    activate() {
        this.isActive = true;
    }

    toJSON() {
        return {
            id: this.id,
            name: this.name,
            email: this.email,
            phone: this.phone,
            createdAt: this.createdAt,
            isActive: this.isActive,
            roles: this.roles,
            profile: this.profile,
            settings: this.settings
        };
    }
}

class Product {
    constructor(id, name, description, price, category, createdAt) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.category = category;
        this.createdAt = createdAt;
        this.updatedAt = createdAt;
        this.stock = 0;
        this.isAvailable = true;
        this.tags = [];
        this.images = [];
        this.reviews = [];
        this.rating = 0;
    }

    updatePrice(newPrice) {
        this.price = newPrice;
        this.updatedAt = new Date().toISOString();
    }

    updateStock(newStock) {
        this.stock = newStock;
        this.isAvailable = this.stock > 0;
        this.updatedAt = new Date().toISOString();
    }

    addTag(tag) {
        if (!this.tags.includes(tag)) {
            this.tags.push(tag);
            this.updatedAt = new Date().toISOString();
        }
    }

    removeTag(tag) {
        this.tags = this.tags.filter(t => t !== tag);
        this.updatedAt = new Date().toISOString();
    }

    addImage(imageUrl) {
        this.images.push(imageUrl);
        this.updatedAt = new Date().toISOString();
    }

    addReview(review) {
        this.reviews.push(review);
        this.updateRating();
        this.updatedAt = new Date().toISOString();
    }

    updateRating() {
        if (this.reviews.length === 0) {
            this.rating = 0;
            return;
        }
        const sum = this.reviews.reduce((acc, review) => acc + review.rating, 0);
        this.rating = sum / this.reviews.length;
    }

    toJSON() {
        return {
            id: this.id,
            name: this.name,
            description: this.description,
            price: this.price,
            category: this.category,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt,
            stock: this.stock,
            isAvailable: this.isAvailable,
            tags: this.tags,
            images: this.images,
            reviews: this.reviews,
            rating: this.rating
        };
    }
}

class Order {
    constructor(id, userId, products, totalAmount, createdAt) {
        this.id = id;
        this.userId = userId;
        this.products = products;
        this.totalAmount = totalAmount;
        this.createdAt = createdAt;
        this.updatedAt = createdAt;
        this.status = 'pending';
        this.shippingAddress = null;
        this.billingAddress = null;
        this.paymentMethod = null;
        this.paymentStatus = 'unpaid';
        this.trackingNumber = null;
    }

    updateStatus(newStatus) {
        this.status = newStatus;
        this.updatedAt = new Date().toISOString();
    }

    updatePaymentStatus(newStatus) {
        this.paymentStatus = newStatus;
        this.updatedAt = new Date().toISOString();
    }

    setShippingAddress(address) {
        this.shippingAddress = address;
        this.updatedAt = new Date().toISOString();
    }

    setBillingAddress(address) {
        this.billingAddress = address;
        this.updatedAt = new Date().toISOString();
    }

    setPaymentMethod(method) {
        this.paymentMethod = method;
        this.updatedAt = new Date().toISOString();
    }

    setTrackingNumber(trackingNumber) {
        this.trackingNumber = trackingNumber;
        this.updatedAt = new Date().toISOString();
    }

    toJSON() {
        return {
            id: this.id,
            userId: this.userId,
            products: this.products,
            totalAmount: this.totalAmount,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt,
            status: this.status,
            shippingAddress: this.shippingAddress,
            billingAddress: this.billingAddress,
            paymentMethod: this.paymentMethod,
            paymentStatus: this.paymentStatus,
            trackingNumber: this.trackingNumber
        };
    }
}

// 服务类
class UserService {
    constructor() {
        this.users = new Map();
    }

    createUser(name, email, phone) {
        const id = generateId();
        const createdAt = new Date().toISOString();
        const user = new User(id, name, email, phone, createdAt);
        this.users.set(id, user);
        return user;
    }

    getUserById(id) {
        return this.users.get(id);
    }

    getUsers() {
        return Array.from(this.users.values());
    }

    getActiveUsers() {
        return this.getUsers().filter(user => user.isActive);
    }

    updateUser(id, updateData) {
        const user = this.getUserById(id);
        if (user) {
            if (updateData.name) user.name = updateData.name;
            if (updateData.email) user.email = updateData.email;
            if (updateData.phone) user.phone = updateData.phone;
            if (updateData.profile) user.updateProfile(updateData.profile);
            if (updateData.settings) user.updateSettings(updateData.settings);
            return user;
        }
        return null;
    }

    deleteUser(id) {
        return this.users.delete(id);
    }

    searchUsers(query) {
        const lowerQuery = query.toLowerCase();
        return this.getUsers().filter(user => 
            user.name.toLowerCase().includes(lowerQuery) ||
            user.email.toLowerCase().includes(lowerQuery) ||
            user.phone.includes(query)
        );
    }
}

class ProductService {
    constructor() {
        this.products = new Map();
        this.categories = new Set();
    }

    createProduct(name, description, price, category) {
        const id = generateId();
        const createdAt = new Date().toISOString();
        const product = new Product(id, name, description, price, category, createdAt);
        this.products.set(id, product);
        this.categories.add(category);
        return product;
    }

    getProductById(id) {
        return this.products.get(id);
    }

    getProducts() {
        return Array.from(this.products.values());
    }

    getProductsByCategory(category) {
        return this.getProducts().filter(product => product.category === category);
    }

    getAvailableProducts() {
        return this.getProducts().filter(product => product.isAvailable);
    }

    updateProduct(id, updateData) {
        const product = this.getProductById(id);
        if (product) {
            if (updateData.name) product.name = updateData.name;
            if (updateData.description) product.description = updateData.description;
            if (updateData.price) product.updatePrice(updateData.price);
            if (updateData.stock) product.updateStock(updateData.stock);
            if (updateData.category) {
                product.category = updateData.category;
                this.categories.add(updateData.category);
            }
            return product;
        }
        return null;
    }

    deleteProduct(id) {
        return this.products.delete(id);
    }

    searchProducts(query) {
        const lowerQuery = query.toLowerCase();
        return this.getProducts().filter(product => 
            product.name.toLowerCase().includes(lowerQuery) ||
            product.description.toLowerCase().includes(lowerQuery) ||
            product.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
        );
    }

    getCategories() {
        return Array.from(this.categories);
    }
}

class OrderService {
    constructor() {
        this.orders = new Map();
    }

    createOrder(userId, products, totalAmount) {
        const id = generateId();
        const createdAt = new Date().toISOString();
        const order = new Order(id, userId, products, totalAmount, createdAt);
        this.orders.set(id, order);
        return order;
    }

    getOrderById(id) {
        return this.orders.get(id);
    }

    getOrders() {
        return Array.from(this.orders.values());
    }

    getOrdersByUserId(userId) {
        return this.getOrders().filter(order => order.userId === userId);
    }

    getOrdersByStatus(status) {
        return this.getOrders().filter(order => order.status === status);
    }

    updateOrder(id, updateData) {
        const order = this.getOrderById(id);
        if (order) {
            if (updateData.status) order.updateStatus(updateData.status);
            if (updateData.paymentStatus) order.updatePaymentStatus(updateData.paymentStatus);
            if (updateData.shippingAddress) order.setShippingAddress(updateData.shippingAddress);
            if (updateData.billingAddress) order.setBillingAddress(updateData.billingAddress);
            if (updateData.paymentMethod) order.setPaymentMethod(updateData.paymentMethod);
            if (updateData.trackingNumber) order.setTrackingNumber(updateData.trackingNumber);
            return order;
        }
        return null;
    }

    deleteOrder(id) {
        return this.orders.delete(id);
    }
}

// 模拟数据生成
function generateMockUsers(count) {
    const userService = new UserService();
    const firstNames = ['John', 'Jane', 'Bob', 'Alice', 'Charlie', 'David', 'Eve', 'Frank', 'Grace', 'Henry'];
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
    const domains = ['example.com', 'test.com', 'aiide.com', 'demo.com', 'sample.com'];
    
    for (let i = 0; i < count; i++) {
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const name = `${firstName} ${lastName}`;
        const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${domains[Math.floor(Math.random() * domains.length)]}`;
        const phone = `1${Math.floor(Math.random() * 900000000) + 100000000}`;
        userService.createUser(name, email, phone);
    }
    
    return userService;
}

function generateMockProducts(count) {
    const productService = new ProductService();
    const productNames = ['Laptop', 'Smartphone', 'Tablet', 'Headphones', 'Smart Watch', 'Camera', 'Monitor', 'Keyboard', 'Mouse', 'Speaker'];
    const categories = ['Electronics', 'Clothing', 'Home', 'Books', 'Toys', 'Sports', 'Beauty', 'Food', 'Automotive', 'Tools'];
    
    for (let i = 0; i < count; i++) {
        const name = `${productNames[Math.floor(Math.random() * productNames.length)]} ${i + 1}`;
        const description = `This is a high-quality ${name} with advanced features.`;
        const price = Math.floor(Math.random() * 1000) + 100;
        const category = categories[Math.floor(Math.random() * categories.length)];
        const product = productService.createProduct(name, description, price, category);
        
        // Add random stock
        product.updateStock(Math.floor(Math.random() * 100));
        
        // Add random tags
        const tags = ['new', 'popular', 'sale', 'best-seller', 'limited', 'exclusive'];
        const tagCount = Math.floor(Math.random() * 3) + 1;
        for (let j = 0; j < tagCount; j++) {
            product.addTag(tags[Math.floor(Math.random() * tags.length)]);
        }
    }
    
    return productService;
}

function generateMockOrders(count, userService, productService) {
    const orderService = new OrderService();
    const users = userService.getUsers();
    const products = productService.getProducts();
    
    for (let i = 0; i < count; i++) {
        const user = users[Math.floor(Math.random() * users.length)];
        const productCount = Math.floor(Math.random() * 5) + 1;
        const orderProducts = [];
        let totalAmount = 0;
        
        for (let j = 0; j < productCount; j++) {
            const product = products[Math.floor(Math.random() * products.length)];
            const quantity = Math.floor(Math.random() * 3) + 1;
            orderProducts.push({
                productId: product.id,
                name: product.name,
                price: product.price,
                quantity
            });
            totalAmount += product.price * quantity;
        }
        
        orderService.createOrder(user.id, orderProducts, totalAmount);
    }
    
    return orderService;
}

// 应用配置
const appConfig = {
    apiUrl: 'https://api.aiide.com',
    wsUrl: 'wss://ws.aiide.com',
    environment: 'development',
    debug: true,
    features: {
        authentication: true,
        authorization: true,
        analytics: true,
        notifications: true,
        logging: true,
        caching: true,
        offline: false
    },
    limits: {
        maxUsersPerRequest: 100,
        maxProductsPerRequest: 200,
        maxOrdersPerRequest: 50,
        rateLimit: 1000,
        rateLimitWindow: 60000
    },
    security: {
        jwtSecret: 'your-secret-key',
        jwtExpiresIn: '24h',
        passwordSaltRounds: 10,
        encryptionAlgorithm: 'aes-256-cbc'
    },
    logging: {
        level: 'info',
        format: 'json',
        destinations: ['console', 'file'],
        file: 'app.log'
    },
    caching: {
        enabled: true,
        ttl: 3600,
        maxSize: 10000
    }
};

// 日志系统
class Logger {
    constructor(config) {
        this.config = config;
    }

    log(level, message, metadata = {}) {
        if (this.shouldLog(level)) {
            const logEntry = {
                timestamp: new Date().toISOString(),
                level,
                message,
                ...metadata
            };
            this.output(logEntry);
        }
    }

    debug(message, metadata = {}) {
        this.log('debug', message, metadata);
    }

    info(message, metadata = {}) {
        this.log('info', message, metadata);
    }

    warn(message, metadata = {}) {
        this.log('warn', message, metadata);
    }

    error(message, metadata = {}) {
        this.log('error', message, metadata);
    }

    fatal(message, metadata = {}) {
        this.log('fatal', message, metadata);
    }

    shouldLog(level) {
        const levels = ['debug', 'info', 'warn', 'error', 'fatal'];
        return levels.indexOf(level) >= levels.indexOf(this.config.level);
    }

    output(logEntry) {
        if (this.config.destinations.includes('console')) {
            console.log(JSON.stringify(logEntry));
        }
        // File logging would be implemented here
    }
}

// 缓存系统
class Cache {
    constructor(config) {
        this.config = config;
        this.store = new Map();
        this.expirations = new Map();
    }

    set(key, value, ttl = this.config.ttl) {
        if (this.store.size >= this.config.maxSize) {
            this.evict();
        }
        this.store.set(key, value);
        if (ttl > 0) {
            const expiration = Date.now() + ttl * 1000;
            this.expirations.set(key, expiration);
        }
    }

    get(key) {
        if (this.expirations.has(key)) {
            const expiration = this.expirations.get(key);
            if (Date.now() > expiration) {
                this.delete(key);
                return null;
            }
        }
        return this.store.get(key);
    }

    delete(key) {
        this.store.delete(key);
        this.expirations.delete(key);
    }

    clear() {
        this.store.clear();
        this.expirations.clear();
    }

    has(key) {
        return this.get(key) !== null;
    }

    evict() {
        // Simple LRU eviction
        const oldestKey = this.store.keys().next().value;
        this.delete(oldestKey);
    }
}

// 事件系统
class EventEmitter {
    constructor() {
        this.events = new Map();
    }

    on(event, listener) {
        if (!this.events.has(event)) {
            this.events.set(event, []);
        }
        this.events.get(event).push(listener);
    }

    off(event, listener) {
        if (this.events.has(event)) {
            this.events.set(event, this.events.get(event).filter(l => l !== listener));
        }
    }

    emit(event, ...args) {
        if (this.events.has(event)) {
            this.events.get(event).forEach(listener => listener(...args));
        }
    }

    once(event, listener) {
        const onceListener = (...args) => {
            listener(...args);
            this.off(event, onceListener);
        };
        this.on(event, onceListener);
    }
}

// API客户端
class ApiClient {
    constructor(config) {
        this.config = config;
        this.baseUrl = config.apiUrl;
        this.cache = new Cache(config.caching);
        this.logger = new Logger(config.logging);
        this.eventEmitter = new EventEmitter();
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseUrl}${endpoint}`;
        const cacheKey = `${endpoint}:${JSON.stringify(options)}`;
        
        // Check cache
        if (this.config.caching.enabled && options.method !== 'POST' && options.method !== 'PUT' && options.method !== 'DELETE') {
            const cachedResponse = this.cache.get(cacheKey);
            if (cachedResponse) {
                this.logger.debug('Cache hit', { endpoint, cacheKey });
                return cachedResponse;
            }
        }
        
        try {
            this.logger.debug('Making API request', { url, options });
            const response = await fetch(url, {
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                ...options
            });
            
            if (!response.ok) {
                throw new Error(`API request failed with status ${response.status}`);
            }
            
            const data = await response.json();
            
            // Cache response
            if (this.config.caching.enabled && options.method !== 'POST' && options.method !== 'PUT' && options.method !== 'DELETE') {
                this.cache.set(cacheKey, data);
            }
            
            this.logger.info('API request successful', { url, status: response.status });
            this.eventEmitter.emit('api:success', { url, data });
            
            return data;
        } catch (error) {
            this.logger.error('API request failed', { url, error: error.message });
            this.eventEmitter.emit('api:error', { url, error: error.message });
            throw error;
        }
    }

    get(endpoint, options = {}) {
        return this.request(endpoint, { ...options, method: 'GET' });
    }

    post(endpoint, data, options = {}) {
        return this.request(endpoint, { ...options, method: 'POST', body: JSON.stringify(data) });
    }

    put(endpoint, data, options = {}) {
        return this.request(endpoint, { ...options, method: 'PUT', body: JSON.stringify(data) });
    }

    delete(endpoint, options = {}) {
        return this.request(endpoint, { ...options, method: 'DELETE' });
    }
}

// 应用类
class App {
    constructor(config) {
        this.config = config;
        this.logger = new Logger(config.logging);
        this.apiClient = new ApiClient(config);
        this.eventEmitter = new EventEmitter();
        this.services = {
            user: new UserService(),
            product: new ProductService(),
            order: new OrderService()
        };
        this.isInitialized = false;
    }

    async init() {
        try {
            this.logger.info('Initializing application', { appName: APP_NAME, version: APP_VERSION });
            
            // Initialize services
            await this.initializeServices();
            
            // Set up event listeners
            this.setupEventListeners();
            
            // Generate mock data for testing
            this.generateMockData();
            
            this.isInitialized = true;
            this.logger.info('Application initialized successfully');
            this.eventEmitter.emit('app:initialized');
        } catch (error) {
            this.logger.error('Failed to initialize application', { error: error.message });
            this.eventEmitter.emit('app:error', { error: error.message });
            throw error;
        }
    }

    async initializeServices() {
        this.logger.debug('Initializing services');
        // Service initialization logic would go here
    }

    setupEventListeners() {
        this.logger.debug('Setting up event listeners');
        
        // API event listeners
        this.apiClient.eventEmitter.on('api:success', (data) => {
            this.logger.info('API request successful', data);
        });
        
        this.apiClient.eventEmitter.on('api:error', (data) => {
            this.logger.error('API request failed', data);
        });
    }

    generateMockData() {
        this.logger.debug('Generating mock data');
        
        // Generate mock users
        const userService = generateMockUsers(50);
        this.services.user = userService;
        this.logger.info(`Generated ${userService.getUsers().length} users`);
        
        // Generate mock products
        const productService = generateMockProducts(100);
        this.services.product = productService;
        this.logger.info(`Generated ${productService.getProducts().length} products`);
        
        // Generate mock orders
        const orderService = generateMockOrders(20, userService, productService);
        this.services.order = orderService;
        this.logger.info(`Generated ${orderService.getOrders().length} orders`);
    }

    getService(name) {
        return this.services[name];
    }

    shutdown() {
        this.logger.info('Shutting down application');
        this.isInitialized = false;
        this.eventEmitter.emit('app:shutdown');
    }
}

// 主应用实例
const app = new App(appConfig);

// 初始化应用
app.init().then(() => {
    console.log('Application started successfully');
}).catch((error) => {
    console.error('Failed to start application:', error);
});

// 导出模块
export {
    APP_NAME,
    APP_VERSION,
    MAX_ITEMS,
    DEFAULT_TIMEOUT,
    formatDate,
    generateId,
    validateEmail,
    validatePhone,
    capitalizeFirstLetter,
    truncateString,
    debounce,
    throttle,
    User,
    Product,
    Order,
    UserService,
    ProductService,
    OrderService,
    appConfig,
    Logger,
    Cache,
    EventEmitter,
    ApiClient,
    App,
    app
};

// 额外的测试代码，用于增加文件行数
for (let i = 0; i < 500; i++) {
    // 模拟大量重复代码
    function testFunction${i}(param1, param2) {
        const result${i} = param1 + param2;
        return result${i};
    }
    
    const variable${i} = i * 2;
    const array${i} = [1, 2, 3, 4, 5].map(item => item * i);
    const object${i} = {
        id: i,
        name: `Test Object ${i}`,
        value: i * 10,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: i % 2 === 0,
        tags: [`tag${i}`, `category${i % 5}`],
        metadata: {
            source: 'test',
            version: APP_VERSION,
            environment: appConfig.environment
        }
    };
}

console.log('Large file generated successfully');
