# 大型Python文件测试 - 1000+行

# 常量定义
APP_NAME = "aiIDE"
APP_VERSION = "1.0.0"
MAX_ITEMS = 1000
DEFAULT_TIMEOUT = 3000

# 工具函数
def format_date(date):
    """格式化日期"""
    from datetime import datetime
    if isinstance(date, str):
        date = datetime.fromisoformat(date)
    return date.isoformat()

def generate_id():
    """生成唯一ID"""
    import uuid
    return str(uuid.uuid4())

def validate_email(email):
    """验证邮箱格式"""
    import re
    pattern = r'^[^\s@]+@[^\s@]+\.[^\s@]+$'
    return bool(re.match(pattern, email))

def validate_phone(phone):
    """验证电话号码格式"""
    import re
    pattern = r'^\d{10,15}$'
    return bool(re.match(pattern, phone))

def capitalize_first_letter(string):
    """首字母大写"""
    return string.capitalize()

def truncate_string(string, max_length):
    """截断字符串"""
    if len(string) <= max_length:
        return string
    return string[:max_length-3] + '...'

def debounce(func, wait):
    """防抖装饰器"""
    import time
    from functools import wraps
    
    @wraps(func)
    def debounced(*args, **kwargs):
        def call_func():
            func(*args, **kwargs)
        
        debounced.timer = time.time()
        current = debounced.timer
        
        def delayed_call():
            if current == debounced.timer:
                call_func()
        
        import threading
        threading.Timer(wait / 1000, delayed_call).start()
    
    debounced.timer = time.time()
    return debounced

def throttle(func, limit):
    """节流装饰器"""
    import time
    from functools import wraps
    
    @wraps(func)
    def throttled(*args, **kwargs):
        current = time.time()
        if current - throttled.last_call > limit / 1000:
            throttled.last_call = current
            return func(*args, **kwargs)
    
    throttled.last_call = 0
    return throttled

# 数据模型
class User:
    """用户模型"""
    
    def __init__(self, id, name, email, phone, created_at):
        self.id = id
        self.name = name
        self.email = email
        self.phone = phone
        self.created_at = created_at
        self.is_active = True
        self.roles = ['user']
        self.profile = {
            'avatar': '',
            'bio': '',
            'location': '',
            'website': ''
        }
        self.settings = {
            'notifications': True,
            'theme': 'light',
            'language': 'en'
        }
    
    def update_profile(self, profile_data):
        """更新用户资料"""
        self.profile.update(profile_data)
    
    def update_settings(self, settings_data):
        """更新用户设置"""
        self.settings.update(settings_data)
    
    def add_role(self, role):
        """添加角色"""
        if role not in self.roles:
            self.roles.append(role)
    
    def remove_role(self, role):
        """移除角色"""
        if role in self.roles:
            self.roles.remove(role)
    
    def deactivate(self):
        """停用用户"""
        self.is_active = False
    
    def activate(self):
        """激活用户"""
        self.is_active = True
    
    def to_dict(self):
        """转换为字典"""
        return {
            'id': self.id,
            'name': self.name,
            'email': self.email,
            'phone': self.phone,
            'created_at': self.created_at,
            'is_active': self.is_active,
            'roles': self.roles,
            'profile': self.profile,
            'settings': self.settings
        }
    
    def __str__(self):
        return f"User({self.name}, {self.email})"
    
    def __repr__(self):
        return f"User(id='{self.id}', name='{self.name}', email='{self.email}')"

class Product:
    """产品模型"""
    
    def __init__(self, id, name, description, price, category, created_at):
        self.id = id
        self.name = name
        self.description = description
        self.price = price
        self.category = category
        self.created_at = created_at
        self.updated_at = created_at
        self.stock = 0
        self.is_available = True
        self.tags = []
        self.images = []
        self.reviews = []
        self.rating = 0.0
    
    def update_price(self, new_price):
        """更新价格"""
        from datetime import datetime
        self.price = new_price
        self.updated_at = datetime.now().isoformat()
    
    def update_stock(self, new_stock):
        """更新库存"""
        from datetime import datetime
        self.stock = new_stock
        self.is_available = self.stock > 0
        self.updated_at = datetime.now().isoformat()
    
    def add_tag(self, tag):
        """添加标签"""
        from datetime import datetime
        if tag not in self.tags:
            self.tags.append(tag)
            self.updated_at = datetime.now().isoformat()
    
    def remove_tag(self, tag):
        """移除标签"""
        from datetime import datetime
        if tag in self.tags:
            self.tags.remove(tag)
            self.updated_at = datetime.now().isoformat()
    
    def add_image(self, image_url):
        """添加图片"""
        from datetime import datetime
        self.images.append(image_url)
        self.updated_at = datetime.now().isoformat()
    
    def add_review(self, review):
        """添加评论"""
        from datetime import datetime
        self.reviews.append(review)
        self.update_rating()
        self.updated_at = datetime.now().isoformat()
    
    def update_rating(self):
        """更新评分"""
        if not self.reviews:
            self.rating = 0.0
            return
        total = sum(review['rating'] for review in self.reviews)
        self.rating = total / len(self.reviews)
    
    def to_dict(self):
        """转换为字典"""
        return {
            'id': self.id,
            'name': self.name,
            'description': self.description,
            'price': self.price,
            'category': self.category,
            'created_at': self.created_at,
            'updated_at': self.updated_at,
            'stock': self.stock,
            'is_available': self.is_available,
            'tags': self.tags,
            'images': self.images,
            'reviews': self.reviews,
            'rating': self.rating
        }
    
    def __str__(self):
        return f"Product({self.name}, ${self.price})"
    
    def __repr__(self):
        return f"Product(id='{self.id}', name='{self.name}', price={self.price})"

class Order:
    """订单模型"""
    
    def __init__(self, id, user_id, products, total_amount, created_at):
        self.id = id
        self.user_id = user_id
        self.products = products
        self.total_amount = total_amount
        self.created_at = created_at
        self.updated_at = created_at
        self.status = 'pending'
        self.shipping_address = None
        self.billing_address = None
        self.payment_method = None
        self.payment_status = 'unpaid'
        self.tracking_number = None
    
    def update_status(self, new_status):
        """更新订单状态"""
        from datetime import datetime
        self.status = new_status
        self.updated_at = datetime.now().isoformat()
    
    def update_payment_status(self, new_status):
        """更新支付状态"""
        from datetime import datetime
        self.payment_status = new_status
        self.updated_at = datetime.now().isoformat()
    
    def set_shipping_address(self, address):
        """设置 shipping_address"""
        from datetime import datetime
        self.shipping_address = address
        self.updated_at = datetime.now().isoformat()
    
    def set_billing_address(self, address):
        """设置 billing_address"""
        from datetime import datetime
        self.billing_address = address
        self.updated_at = datetime.now().isoformat()
    
    def set_payment_method(self, method):
        """设置支付方式"""
        from datetime import datetime
        self.payment_method = method
        self.updated_at = datetime.now().isoformat()
    
    def set_tracking_number(self, tracking_number):
        """设置 tracking_number"""
        from datetime import datetime
        self.tracking_number = tracking_number
        self.updated_at = datetime.now().isoformat()
    
    def to_dict(self):
        """转换为字典"""
        return {
            'id': self.id,
            'user_id': self.user_id,
            'products': self.products,
            'total_amount': self.total_amount,
            'created_at': self.created_at,
            'updated_at': self.updated_at,
            'status': self.status,
            'shipping_address': self.shipping_address,
            'billing_address': self.billing_address,
            'payment_method': self.payment_method,
            'payment_status': self.payment_status,
            'tracking_number': self.tracking_number
        }
    
    def __str__(self):
        return f"Order({self.id}, User: {self.user_id}, Status: {self.status})"
    
    def __repr__(self):
        return f"Order(id='{self.id}', user_id='{self.user_id}', status='{self.status}')"

# 服务类
class UserService:
    """用户服务"""
    
    def __init__(self):
        self.users = {}
    
    def create_user(self, name, email, phone):
        """创建用户"""
        from datetime import datetime
        user_id = generate_id()
        created_at = datetime.now().isoformat()
        user = User(user_id, name, email, phone, created_at)
        self.users[user_id] = user
        return user
    
    def get_user_by_id(self, user_id):
        """根据ID获取用户"""
        return self.users.get(user_id)
    
    def get_users(self):
        """获取所有用户"""
        return list(self.users.values())
    
    def get_active_users(self):
        """获取活跃用户"""
        return [user for user in self.users.values() if user.is_active]
    
    def update_user(self, user_id, **update_data):
        """更新用户信息"""
        user = self.get_user_by_id(user_id)
        if not user:
            return None
        
        if 'name' in update_data:
            user.name = update_data['name']
        if 'email' in update_data:
            user.email = update_data['email']
        if 'phone' in update_data:
            user.phone = update_data['phone']
        if 'profile' in update_data:
            user.update_profile(update_data['profile'])
        if 'settings' in update_data:
            user.update_settings(update_data['settings'])
        
        return user
    
    def delete_user(self, user_id):
        """删除用户"""
        if user_id in self.users:
            del self.users[user_id]
            return True
        return False
    
    def search_users(self, query):
        """搜索用户"""
        query = query.lower()
        results = []
        for user in self.users.values():
            if (query in user.name.lower() or 
                query in user.email.lower() or 
                query in user.phone):
                results.append(user)
        return results

class ProductService:
    """产品服务"""
    
    def __init__(self):
        self.products = {}
        self.categories = set()
    
    def create_product(self, name, description, price, category):
        """创建产品"""
        from datetime import datetime
        product_id = generate_id()
        created_at = datetime.now().isoformat()
        product = Product(product_id, name, description, price, category, created_at)
        self.products[product_id] = product
        self.categories.add(category)
        return product
    
    def get_product_by_id(self, product_id):
        """根据ID获取产品"""
        return self.products.get(product_id)
    
    def get_products(self):
        """获取所有产品"""
        return list(self.products.values())
    
    def get_products_by_category(self, category):
        """根据分类获取产品"""
        return [product for product in self.products.values() if product.category == category]
    
    def get_available_products(self):
        """获取可用产品"""
        return [product for product in self.products.values() if product.is_available]
    
    def update_product(self, product_id, **update_data):
        """更新产品信息"""
        product = self.get_product_by_id(product_id)
        if not product:
            return None
        
        if 'name' in update_data:
            product.name = update_data['name']
        if 'description' in update_data:
            product.description = update_data['description']
        if 'price' in update_data:
            product.update_price(update_data['price'])
        if 'stock' in update_data:
            product.update_stock(update_data['stock'])
        if 'category' in update_data:
            product.category = update_data['category']
            self.categories.add(update_data['category'])
        
        return product
    
    def delete_product(self, product_id):
        """删除产品"""
        if product_id in self.products:
            del self.products[product_id]
            return True
        return False
    
    def search_products(self, query):
        """搜索产品"""
        query = query.lower()
        results = []
        for product in self.products.values():
            if (query in product.name.lower() or 
                query in product.description.lower() or 
                any(query in tag.lower() for tag in product.tags)):
                results.append(product)
        return results
    
    def get_categories(self):
        """获取所有分类"""
        return sorted(list(self.categories))

class OrderService:
    """订单服务"""
    
    def __init__(self):
        self.orders = {}
    
    def create_order(self, user_id, products, total_amount):
        """创建订单"""
        from datetime import datetime
        order_id = generate_id()
        created_at = datetime.now().isoformat()
        order = Order(order_id, user_id, products, total_amount, created_at)
        self.orders[order_id] = order
        return order
    
    def get_order_by_id(self, order_id):
        """根据ID获取订单"""
        return self.orders.get(order_id)
    
    def get_orders(self):
        """获取所有订单"""
        return list(self.orders.values())
    
    def get_orders_by_user_id(self, user_id):
        """根据用户ID获取订单"""
        return [order for order in self.orders.values() if order.user_id == user_id]
    
    def get_orders_by_status(self, status):
        """根据状态获取订单"""
        return [order for order in self.orders.values() if order.status == status]
    
    def update_order(self, order_id, **update_data):
        """更新订单信息"""
        order = self.get_order_by_id(order_id)
        if not order:
            return None
        
        if 'status' in update_data:
            order.update_status(update_data['status'])
        if 'payment_status' in update_data:
            order.update_payment_status(update_data['payment_status'])
        if 'shipping_address' in update_data:
            order.set_shipping_address(update_data['shipping_address'])
        if 'billing_address' in update_data:
            order.set_billing_address(update_data['billing_address'])
        if 'payment_method' in update_data:
            order.set_payment_method(update_data['payment_method'])
        if 'tracking_number' in update_data:
            order.set_tracking_number(update_data['tracking_number'])
        
        return order
    
    def delete_order(self, order_id):
        """删除订单"""
        if order_id in self.orders:
            del self.orders[order_id]
            return True
        return False

# 模拟数据生成
def generate_mock_users(count):
    """生成模拟用户数据"""
    user_service = UserService()
    first_names = ['John', 'Jane', 'Bob', 'Alice', 'Charlie', 'David', 'Eve', 'Frank', 'Grace', 'Henry']
    last_names = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez']
    domains = ['example.com', 'test.com', 'aiide.com', 'demo.com', 'sample.com']
    
    import random
    for _ in range(count):
        first_name = random.choice(first_names)
        last_name = random.choice(last_names)
        name = f"{first_name} {last_name}"
        email = f"{first_name.lower()}.{last_name.lower()}@{random.choice(domains)}"
        phone = f"1{random.randint(100000000, 999999999)}"
        user_service.create_user(name, email, phone)
    
    return user_service

def generate_mock_products(count):
    """生成模拟产品数据"""
    product_service = ProductService()
    product_names = ['Laptop', 'Smartphone', 'Tablet', 'Headphones', 'Smart Watch', 'Camera', 'Monitor', 'Keyboard', 'Mouse', 'Speaker']
    categories = ['Electronics', 'Clothing', 'Home', 'Books', 'Toys', 'Sports', 'Beauty', 'Food', 'Automotive', 'Tools']
    
    import random
    for i in range(count):
        name = f"{random.choice(product_names)} {i+1}"
        description = f"This is a high-quality {name} with advanced features."
        price = round(random.uniform(100, 1000), 2)
        category = random.choice(categories)
        product = product_service.create_product(name, description, price, category)
        
        # 添加随机库存
        product.update_stock(random.randint(0, 100))
        
        # 添加随机标签
        tags = ['new', 'popular', 'sale', 'best-seller', 'limited', 'exclusive']
        tag_count = random.randint(1, 3)
        for _ in range(tag_count):
            product.add_tag(random.choice(tags))
    
    return product_service

def generate_mock_orders(count, user_service, product_service):
    """生成模拟订单数据"""
    order_service = OrderService()
    users = user_service.get_users()
    products = product_service.get_products()
    
    import random
    for _ in range(count):
        if not users or not products:
            break
        
        user = random.choice(users)
        product_count = random.randint(1, 5)
        order_products = []
        total_amount = 0.0
        
        for _ in range(product_count):
            product = random.choice(products)
            quantity = random.randint(1, 3)
            order_products.append({
                'product_id': product.id,
                'name': product.name,
                'price': product.price,
                'quantity': quantity
            })
            total_amount += product.price * quantity
        
        order_service.create_order(user.id, order_products, round(total_amount, 2))
    
    return order_service

# 应用配置
app_config = {
    'api_url': 'https://api.aiide.com',
    'ws_url': 'wss://ws.aiide.com',
    'environment': 'development',
    'debug': True,
    'features': {
        'authentication': True,
        'authorization': True,
        'analytics': True,
        'notifications': True,
        'logging': True,
        'caching': True,
        'offline': False
    },
    'limits': {
        'max_users_per_request': 100,
        'max_products_per_request': 200,
        'max_orders_per_request': 50,
        'rate_limit': 1000,
        'rate_limit_window': 60000
    },
    'security': {
        'jwt_secret': 'your-secret-key',
        'jwt_expires_in': '24h',
        'password_salt_rounds': 10,
        'encryption_algorithm': 'aes-256-cbc'
    },
    'logging': {
        'level': 'info',
        'format': 'json',
        'destinations': ['console', 'file'],
        'file': 'app.log'
    },
    'caching': {
        'enabled': True,
        'ttl': 3600,
        'max_size': 10000
    }
}

# 日志系统
class Logger:
    """日志记录器"""
    
    def __init__(self, config):
        self.config = config
        self.level = config['logging']['level']
        self.format = config['logging']['format']
        self.destinations = config['logging']['destinations']
        self.log_file = config['logging']['file']
    
    def log(self, level, message, **metadata):
        """记录日志"""
        from datetime import datetime
        import json
        
        levels = ['debug', 'info', 'warn', 'error', 'fatal']
        if levels.index(level) < levels.index(self.level):
            return
        
        log_entry = {
            'timestamp': datetime.now().isoformat(),
            'level': level,
            'message': message,
            **metadata
        }
        
        if self.format == 'json':
            log_str = json.dumps(log_entry)
        else:
            log_str = f"[{log_entry['timestamp']}] {log_entry['level'].upper()}: {log_entry['message']}"
        
        if 'console' in self.destinations:
            print(log_str)
        
        if 'file' in self.destinations:
            with open(self.log_file, 'a') as f:
                f.write(f"{log_str}\n")
    
    def debug(self, message, **metadata):
        """记录调试日志"""
        self.log('debug', message, **metadata)
    
    def info(self, message, **metadata):
        """记录信息日志"""
        self.log('info', message, **metadata)
    
    def warn(self, message, **metadata):
        """记录警告日志"""
        self.log('warn', message, **metadata)
    
    def error(self, message, **metadata):
        """记录错误日志"""
        self.log('error', message, **metadata)
    
    def fatal(self, message, **metadata):
        """记录致命错误日志"""
        self.log('fatal', message, **metadata)

# 缓存系统
class Cache:
    """缓存系统"""
    
    def __init__(self, config):
        self.config = config
        self.store = {}
        self.expirations = {}
        self.max_size = config['caching']['max_size']
        self.ttl = config['caching']['ttl']
    
    def set(self, key, value, ttl=None):
        """设置缓存"""
        from time import time
        
        if len(self.store) >= self.max_size:
            self.evict()
        
        self.store[key] = value
        if ttl is None:
            ttl = self.ttl
        
        if ttl > 0:
            self.expirations[key] = time() + ttl
    
    def get(self, key):
        """获取缓存"""
        from time import time
        
        if key not in self.store:
            return None
        
        if key in self.expirations:
            if time() > self.expirations[key]:
                self.delete(key)
                return None
        
        return self.store[key]
    
    def delete(self, key):
        """删除缓存"""
        if key in self.store:
            del self.store[key]
        if key in self.expirations:
            del self.expirations[key]
    
    def clear(self):
        """清空缓存"""
        self.store.clear()
        self.expirations.clear()
    
    def has(self, key):
        """检查缓存是否存在"""
        return self.get(key) is not None
    
    def evict(self):
        """移除最旧的缓存项"""
        if not self.store:
            return
        
        # 简单的LRU算法
        oldest_key = next(iter(self.store))
        self.delete(oldest_key)

# 事件系统
class EventEmitter:
    """事件发射器"""
    
    def __init__(self):
        self.events = {}
    
    def on(self, event, listener):
        """注册事件监听器"""
        if event not in self.events:
            self.events[event] = []
        self.events[event].append(listener)
    
    def off(self, event, listener):
        """移除事件监听器"""
        if event in self.events:
            self.events[event] = [l for l in self.events[event] if l != listener]
    
    def emit(self, event, *args, **kwargs):
        """触发事件"""
        if event in self.events:
            for listener in self.events[event]:
                listener(*args, **kwargs)
    
    def once(self, event, listener):
        """注册一次性事件监听器"""
        def once_listener(*args, **kwargs):
            listener(*args, **kwargs)
            self.off(event, once_listener)
        self.on(event, once_listener)

# API客户端
class ApiClient:
    """API客户端"""
    
    def __init__(self, config):
        self.config = config
        self.base_url = config['api_url']
        self.cache = Cache(config)
        self.logger = Logger(config)
        self.event_emitter = EventEmitter()
    
    async def request(self, endpoint, method='GET', headers=None, data=None):
        """发送API请求"""
        import httpx
        
        url = f"{self.base_url}{endpoint}"
        cache_key = f"{method}:{endpoint}:{str(data)}"
        
        # 检查缓存
        if self.config['caching']['enabled'] and method in ['GET', 'HEAD', 'OPTIONS']:
            cached_response = self.cache.get(cache_key)
            if cached_response:
                self.logger.debug('Cache hit', endpoint=endpoint, cache_key=cache_key)
                return cached_response
        
        try:
            self.logger.debug('Making API request', url=url, method=method)
            async with httpx.AsyncClient() as client:
                response = await client.request(
                    method=method,
                    url=url,
                    headers=headers or {'Content-Type': 'application/json'},
                    json=data
                )
                
            response.raise_for_status()
            data = response.json()
            
            # 缓存响应
            if self.config['caching']['enabled'] and method in ['GET', 'HEAD', 'OPTIONS']:
                self.cache.set(cache_key, data)
            
            self.logger.info('API request successful', url=url, status_code=response.status_code)
            self.event_emitter.emit('api:success', url=url, status_code=response.status_code, data=data)
            
            return data
        except httpx.HTTPError as e:
            self.logger.error('API request failed', url=url, error=str(e))
            self.event_emitter.emit('api:error', url=url, error=str(e))
            raise
    
    async def get(self, endpoint, headers=None):
        """发送GET请求"""
        return await self.request(endpoint, method='GET', headers=headers)
    
    async def post(self, endpoint, data, headers=None):
        """发送POST请求"""
        return await self.request(endpoint, method='POST', headers=headers, data=data)
    
    async def put(self, endpoint, data, headers=None):
        """发送PUT请求"""
        return await self.request(endpoint, method='PUT', headers=headers, data=data)
    
    async def delete(self, endpoint, headers=None):
        """发送DELETE请求"""
        return await self.request(endpoint, method='DELETE', headers=headers)

# 应用类
class App:
    """主应用类"""
    
    def __init__(self, config):
        self.config = config
        self.logger = Logger(config)
        self.api_client = ApiClient(config)
        self.event_emitter = EventEmitter()
        self.services = {
            'user': UserService(),
            'product': ProductService(),
            'order': OrderService()
        }
        self.is_initialized = False
    
    async def init(self):
        """初始化应用"""
        try:
            self.logger.info('Initializing application', app_name=APP_NAME, version=APP_VERSION)
            
            # 初始化服务
            await self.initialize_services()
            
            # 设置事件监听器
            self.setup_event_listeners()
            
            # 生成模拟数据
            self.generate_mock_data()
            
            self.is_initialized = True
            self.logger.info('Application initialized successfully')
            self.event_emitter.emit('app:initialized')
        except Exception as e:
            self.logger.error('Failed to initialize application', error=str(e))
            self.event_emitter.emit('app:error', error=str(e))
            raise
    
    async def initialize_services(self):
        """初始化服务"""
        self.logger.debug('Initializing services')
        # 服务初始化逻辑
    
    def setup_event_listeners(self):
        """设置事件监听器"""
        self.logger.debug('Setting up event listeners')
        
        # API事件监听器
        def on_api_success(url, status_code, data):
            self.logger.info('API request successful', url=url, status_code=status_code)
        
        def on_api_error(url, error):
            self.logger.error('API request failed', url=url, error=error)
        
        self.api_client.event_emitter.on('api:success', on_api_success)
        self.api_client.event_emitter.on('api:error', on_api_error)
    
    def generate_mock_data(self):
        """生成模拟数据"""
        self.logger.debug('Generating mock data')
        
        # 生成模拟用户
        user_service = generate_mock_users(50)
        self.services['user'] = user_service
        self.logger.info(f'Generated {len(user_service.get_users())} users')
        
        # 生成模拟产品
        product_service = generate_mock_products(100)
        self.services['product'] = product_service
        self.logger.info(f'Generated {len(product_service.get_products())} products')
        
        # 生成模拟订单
        order_service = generate_mock_orders(20, user_service, product_service)
        self.services['order'] = order_service
        self.logger.info(f'Generated {len(order_service.get_orders())} orders')
    
    def get_service(self, name):
        """获取服务实例"""
        return self.services.get(name)
    
    def shutdown(self):
        """关闭应用"""
        self.logger.info('Shutting down application')
        self.is_initialized = False
        self.event_emitter.emit('app:shutdown')

# 主应用实例
app = App(app_config)

# 初始化应用
import asyncio
async def main():
    try:
        await app.init()
        print('Application started successfully')
    except Exception as e:
        print(f'Failed to start application: {e}')

# 运行应用
if __name__ == '__main__':
    asyncio.run(main())

# 导出模块
__all__ = [
    'APP_NAME',
    'APP_VERSION',
    'MAX_ITEMS',
    'DEFAULT_TIMEOUT',
    'format_date',
    'generate_id',
    'validate_email',
    'validate_phone',
    'capitalize_first_letter',
    'truncate_string',
    'debounce',
    'throttle',
    'User',
    'Product',
    'Order',
    'UserService',
    'ProductService',
    'OrderService',
    'app_config',
    'Logger',
    'Cache',
    'EventEmitter',
    'ApiClient',
    'App',
    'app'
]

# 额外的测试代码，用于增加文件行数
for i in range(500):
    # 模拟大量重复代码
    def test_function_{}(param1, param2):
        result_{} = param1 + param2
        return result_{}
    
    variable_{} = i * 2
    array_{} = [x * i for x in range(1, 6)]
    dict_{} = {
        'id': i,
        'name': f'Test Object {i}',
        'value': i * 10,
        'created_at': format_date('2024-01-01'),
        'updated_at': format_date('2024-01-01'),
        'is_active': i % 2 == 0,
        'tags': [f'tag_{i}', f'category_{i % 5}'],
        'metadata': {
            'source': 'test',
            'version': APP_VERSION,
            'environment': app_config['environment']
        }
    }

print('Large file generated successfully')
