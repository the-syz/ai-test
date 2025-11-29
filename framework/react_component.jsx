// React组件测试文件
import React, { useState, useEffect, useContext } from 'react';
import PropTypes from 'prop-types';

// 上下文创建
const ThemeContext = React.createContext('light');

// 自定义Hook
const useCounter = (initialValue = 0) => {
    const [count, setCount] = useState(initialValue);
    
    const increment = () => setCount(prev => prev + 1);
    const decrement = () => setCount(prev => prev - 1);
    const reset = () => setCount(initialValue);
    
    return { count, increment, decrement, reset };
}

// 子组件
const CounterDisplay = ({ count }) => {
    return (
        <div className="counter-display">
            <h2>Current Count: {count}</h2>
        </div>
    );
};

CounterDisplay.propTypes = {
    count: PropTypes.number.isRequired
};

// 子组件
const ButtonGroup = ({ onIncrement, onDecrement, onReset }) => {
    return (
        <div className="button-group">
            <button onClick={onIncrement} className="btn btn-primary">
                Increment
            </button>
            <button onClick={onDecrement} className="btn btn-secondary">
                Decrement
            </button>
            <button onClick={onReset} className="btn btn-danger">
                Reset
            </button>
        </div>
    );
};

ButtonGroup.propTypes = {
    onIncrement: PropTypes.func.isRequired,
    onDecrement: PropTypes.func.isRequired,
    onReset: PropTypes.func.isRequired
};

// 主组件
const Counter = ({ initialValue = 0, maxValue = Infinity, minValue = -Infinity }) => {
    const { count, increment, decrement, reset } = useCounter(initialValue);
    const theme = useContext(ThemeContext);
    const [isMaxReached, setIsMaxReached] = useState(false);
    const [isMinReached, setIsMinReached] = useState(false);
    
    // 副作用
    useEffect(() => {
        document.title = `Counter: ${count}`;
        
        setIsMaxReached(count >= maxValue);
        setIsMaxReached(count <= minValue);
    }, [count, maxValue, minValue]);
    
    // 事件处理
    const handleIncrement = () => {
        if (count < maxValue) {
            increment();
        }
    };
    
    const handleDecrement = () => {
        if (count > minValue) {
            decrement();
        }
    };
    
    return (
        <div className={`counter-container ${theme}`}>
            <h1>React Counter</h1>
            <CounterDisplay count={count} />
            <ButtonGroup
                onIncrement={handleIncrement}
                onDecrement={handleDecrement}
                onReset={reset}
            />
            {isMaxReached && <p className="warning">Max value reached!</p>}
            {isMinReached && <p className="warning">Min value reached!</p>}
            <div className="counter-info">
                <p>Theme: {theme}</p>
                <p>Max Value: {maxValue}</p>
                <p>Min Value: {minValue}</p>
            </div>
        </div>
    );
};

Counter.propTypes = {
    initialValue: PropTypes.number,
    maxValue: PropTypes.number,
    minValue: PropTypes.number
};

// 表单组件
const UserForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        rememberMe: false
    });
    
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    
    // 表单验证
    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }
        
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }
        
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters';
        }
        
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    
    // 表单提交处理
    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (validateForm()) {
            setIsSubmitting(true);
            
            // 模拟API调用
            setTimeout(() => {
                console.log('Form submitted:', formData);
                setIsSubmitting(false);
                setIsSubmitted(true);
                
                // 重置表单
                setTimeout(() => {
                    setIsSubmitted(false);
                    setFormData({
                        name: '',
                        email: '',
                        password: '',
                        confirmPassword: '',
                        rememberMe: false
                    });
                }, 2000);
            }, 1000);
        }
    };
    
    // 表单输入变化处理
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };
    
    return (
        <div className="user-form-container">
            <h1>User Registration</h1>
            {isSubmitted ? (
                <div className="success-message">
                    <h2>Registration Successful!</h2>
                    <p>Your account has been created.</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="user-form">
                    <div className="form-group">
                        <label htmlFor="name">Name:</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className={errors.name ? 'error' : ''}
                        />
                        {errors.name && <span className="error-message">{errors.name}</span>}
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="email">Email:</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={errors.email ? 'error' : ''}
                        />
                        {errors.email && <span className="error-message">{errors.email}</span>}
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="password">Password:</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className={errors.password ? 'error' : ''}
                        />
                        {errors.password && <span className="error-message">{errors.password}</span>}
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="confirmPassword">Confirm Password:</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className={errors.confirmPassword ? 'error' : ''}
                        />
                        {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
                    </div>
                    
                    <div className="form-group checkbox-group">
                        <input
                            type="checkbox"
                            id="rememberMe"
                            name="rememberMe"
                            checked={formData.rememberMe}
                            onChange={handleChange}
                        />
                        <label htmlFor="rememberMe">Remember Me</label>
                    </div>
                    
                    <button 
                        type="submit" 
                        className="submit-btn"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Submitting...' : 'Register'}
                    </button>
                </form>
            )}
        </div>
    );
};

// 主应用组件
const App = () => {
    const [theme, setTheme] = useState('light');
    
    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };
    
    return (
        <ThemeContext.Provider value={theme}>
            <div className={`app ${theme}`}>
                <header className="app-header">
                    <h1>React Framework Test</h1>
                    <button onClick={toggleTheme} className="theme-toggle">
                        Toggle {theme === 'light' ? 'Dark' : 'Light'} Theme
                    </button>
                </header>
                
                <main className="app-main">
                    <section className="counter-section">
                        <Counter initialValue={0} maxValue={10} minValue={-5} />
                    </section>
                    
                    <section className="form-section">
                        <UserForm />
                    </section>
                </main>
                
                <footer className="app-footer">
                    <p>React Component Test © 2024</p>
                </footer>
            </div>
        </ThemeContext.Provider>
    );
};

export default App;
export { Counter, UserForm, ThemeContext };
