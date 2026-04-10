// 应用核心功能

// 更新购物车数量显示
function updateCartCount() {
    const cartCount = AppData.cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountEl = document.getElementById('cart-count');
    if (cartCountEl) {
        cartCountEl.textContent = cartCount;
    }
}

// 添加到购物车
function addToCart(productId, quantity = 1, isGroupBuy = false) {
    const product = AppData.products.find(p => p.id === productId);
    if (!product) {
        showMessage('商品不存在', 'error');
        return false;
    }
    
    if (product.stock < quantity) {
        showMessage('库存不足', 'error');
        return false;
    }
    
    const existingItem = AppData.cart.find(item => item.productId === productId && item.isGroupBuy === isGroupBuy);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        AppData.cart.push({
            productId: productId,
            product: product,
            quantity: quantity,
            isGroupBuy: isGroupBuy,
            price: isGroupBuy ? product.groupBuyPrice : product.price
        });
    }
    
    saveData();
    updateCartCount();
    showMessage('已添加到购物车', 'success');
    return true;
}

// 从购物车移除
function removeFromCart(index) {
    AppData.cart.splice(index, 1);
    saveData();
    updateCartCount();
    if (typeof renderCart === 'function') {
        renderCart();
    }
}

// 更新购物车商品数量
function updateCartQuantity(index, quantity) {
    if (quantity <= 0) {
        removeFromCart(index);
        return;
    }
    
    const item = AppData.cart[index];
    const product = AppData.products.find(p => p.id === item.productId);
    
    if (product.stock < quantity) {
        showMessage('库存不足', 'error');
        return;
    }
    
    item.quantity = quantity;
    saveData();
    if (typeof renderCart === 'function') {
        renderCart();
    }
}

// 获取商品信息
function getProduct(productId) {
    return AppData.products.find(p => p.id === productId);
}

// 获取果农故事
function getFarmerStory(farmerId) {
    return AppData.farmerStories.find(s => s.id === farmerId);
}

// 学生认证（改为调用后端）
function studentAuth(formData) {
    return fetch('http://localhost:3000/api/student-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
    })
    .then(res => res.json())
    .then(data => {
        if (!data.success) {
            showMessage('提交失败，请稍后重试', 'error');
            return null;
        }
        const user = data.user;
        // 同步到前端的 AppData，方便前端用 currentUser
        AppData.currentUser = user;
        saveData(); // 这里可以仅存 currentUser，用户列表交给后端
        showMessage('认证信息已提交，等待审核', 'success');
        return user;
    })
    .catch(err => {
        console.error('studentAuth error:', err);
        showMessage('网络错误，请稍后重试', 'error');
        return null;
    });
}

// 果农认证（改为调用后端）
function farmerAuth(formData) {
    return fetch('http://localhost:3000/api/farmer-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
    })
    .then(res => res.json())
    .then(data => {
        if (!data.success) {
            showMessage('提交失败，请稍后重试', 'error');
            return null;
        }
        const user = data.user;
        AppData.currentUser = user;
        saveData();
        showMessage('认证信息已提交，等待审核', 'success');
        return user;
    })
    .catch(err => {
        console.error('farmerAuth error:', err);
        showMessage('网络错误，请稍后重试', 'error');
        return null;
    });
}

// 显示消息提示
function showMessage(message, type = 'success') {
    // 移除现有消息
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // 创建新消息
    const messageEl = document.createElement('div');
    messageEl.className = `message message-${type}`;
    messageEl.textContent = message;
    
    // 插入到页面顶部
    const container = document.querySelector('.container') || document.body;
    container.insertBefore(messageEl, container.firstChild);
    
    // 3秒后自动移除
    setTimeout(() => {
        messageEl.remove();
    }, 3000);
}

// 检查用户登录状态
function checkAuth() {
    if (!AppData.currentUser) {
        return false;
    }
    
    // 更新个人中心链接
    const profileLink = document.getElementById('profile-link');
    if (profileLink) {
        profileLink.textContent = AppData.currentUser.name || '个人中心';
    }
    
    return true;
}

// 格式化价格
function formatPrice(price) {
    return '¥' + price.toFixed(2);
}

// 解析商品图片路径（兼容历史 emoji 数据）
function resolveProductImage(imageValue) {
    const emojiMap = {
        '🍎': 'image/apple-1.jpg',
        '🍊': 'image/orange-1.jpg',
        '🍒': 'image/cherry-1.jpg',
        '🍐': 'image/pear-1.jpg',
        '🥭': 'image/mango-1.jpg',
        '🥝': 'image/kiwi-1.jpg'
    };

    if (!imageValue) return 'image/apple-1.jpg';

    if (emojiMap[imageValue]) {
        return emojiMap[imageValue];
    }

    return imageValue;
}

// 生成统一商品图片 HTML
function renderProductImage(imageValue, altText) {
    const imagePath = resolveProductImage(imageValue);
    const safeAlt = altText || '商品图片';
    return `<img src="${imagePath}" alt="${safeAlt}" loading="lazy" onerror="this.src='image/apple-1.jpg'">`;
}

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    checkAuth();
});
