// 购物车页面功能

function renderCart() {
    const container = document.getElementById('cart-items');
    const summaryContainer = document.getElementById('cart-summary');
    
    if (!container || !summaryContainer) return;
    
    if (AppData.cart.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 60px; background: white; border-radius: 10px;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">🛒</div>
                <p style="color: #999; margin-bottom: 2rem;">购物车是空的</p>
                <a href="products.html" class="btn btn-primary">去购物</a>
            </div>
        `;
        summaryContainer.innerHTML = '';
        return;
    }
    
    // 渲染购物车商品
    container.innerHTML = AppData.cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-image">${renderProductImage(item.product.image, item.product.name)}</div>
                <div style="font-weight: bold; margin-bottom: 0.5rem;">${item.product.name}</div>
                <div style="color: #666; margin-bottom: 0.5rem;">来自：${item.product.farmer}</div>
                <div style="color: #ff6b6b; font-weight: bold; font-size: 1.2rem;">
                    ${formatPrice(item.price)} ${item.isGroupBuy ? '<span style="background: #ff6b6b; color: white; padding: 2px 8px; border-radius: 8px; font-size: 0.8rem; margin-left: 0.5rem;">拼团</span>' : ''}
                </div>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="updateCartQuantity(${index}, ${item.quantity - 1})">-</button>
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" 
                           onchange="updateCartQuantity(${index}, parseInt(this.value))">
                    <button class="quantity-btn" onclick="updateCartQuantity(${index}, ${item.quantity + 1})">+</button>
                </div>
                <div style="font-weight: bold; margin: 0 1rem;">
                    ${formatPrice(item.price * item.quantity)}
                </div>
                <button class="btn btn-outline" onclick="removeFromCart(${index})" style="padding: 8px 20px;">删除</button>
            </div>
        </div>
    `).join('');
    
    // 计算总价
    const total = AppData.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalItems = AppData.cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // 渲染汇总
    summaryContainer.innerHTML = `
        <div class="cart-summary-row">
            <span>商品数量：</span>
            <span>${totalItems} 件</span>
        </div>
        <div class="cart-summary-row">
            <span>商品总价：</span>
            <span>${formatPrice(total)}</span>
        </div>
        <div class="cart-summary-row">
            <span>运费：</span>
            <span>${total >= 50 ? '免运费' : formatPrice(10)}</span>
        </div>
        <div class="cart-summary-row cart-total">
            <span>合计：</span>
            <span>${formatPrice(total + (total >= 50 ? 0 : 10))}</span>
        </div>
        <div style="margin-top: 2rem; text-align: center;">
            <button class="btn btn-primary" style="width: 100%; padding: 15px; font-size: 1.2rem;" onclick="checkout()">
                去结算
            </button>
        </div>
    `;
}

// 结算
function checkout() {
    if (AppData.cart.length === 0) {
        showMessage('购物车是空的', 'error');
        return;
    }
    
    if (!AppData.currentUser) {
        showMessage('请先完成学生认证', 'error');
        setTimeout(() => {
            window.location.href = 'student-auth.html';
        }, 1500);
        return;
    }
    
    // 模拟支付流程
    const total = AppData.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = total >= 50 ? 0 : 10;
    const finalTotal = total + shipping;
    
    if (confirm(`确认支付 ${formatPrice(finalTotal)} 吗？\n\n（这是演示版本，实际需要接入微信支付）`)) {
        // 创建订单
        const order = {
            id: Date.now(),
            userId: AppData.currentUser ? AppData.currentUser.id : null,
            userName: AppData.currentUser ? AppData.currentUser.name : null,
            items: [...AppData.cart],
            total: finalTotal,
            status: 'paid',
            createTime: new Date().toLocaleString()
        };
        
        AppData.orders.push(order);
        AppData.cart = [];
        
        // 确保数据保存成功
        saveData();
        
        // 验证订单是否保存成功
        const savedOrders = localStorage.getItem('orders');
        if (savedOrders) {
            const ordersData = JSON.parse(savedOrders);
            console.log('保存后的订单数量:', ordersData.length);
            console.log('最新订单:', ordersData[ordersData.length - 1]);
        }
        
        updateCartCount();
        
        showMessage('订单提交成功！', 'success');
        
        setTimeout(() => {
            window.location.href = 'profile.html';
        }, 1500);
    }
}

// 页面加载时渲染
document.addEventListener('DOMContentLoaded', function() {
    renderCart();
});
