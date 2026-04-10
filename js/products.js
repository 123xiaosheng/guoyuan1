// 商品浏览页功能

let currentCategory = 'all';

// 渲染商品列表
function renderProducts(category = 'all') {
    const container = document.getElementById('products-grid');
    if (!container) return;
    
    let products = AppData.products;
    
    if (category !== 'all') {
        products = products.filter(p => p.category === category);
    }
    
    if (products.length === 0) {
        container.innerHTML = '<div style="text-align: center; padding: 40px; color: #999;">暂无商品</div>';
        return;
    }
    
    container.innerHTML = products.map(product => `
        <div class="product-card" onclick="window.location.href='product-detail.html?id=${product.id}'">
            <div class="product-image">${renderProductImage(product.image, product.name)}</div>
            <div class="product-info">
                <div class="product-title">${product.name}</div>
                <div class="product-farmer">来自：${product.farmer}</div>
                <div class="product-price">
                    <div>
                        <span class="price">${formatPrice(product.price)}</span>
                        <span class="original-price">${formatPrice(product.originalPrice)}</span>
                    </div>
                    <button class="btn-add-cart" onclick="event.stopPropagation(); addToCart(${product.id})">加入购物车</button>
                </div>
                ${product.groupBuyPrice ? `<div class="group-buy-badge">拼团价 ${formatPrice(product.groupBuyPrice)}</div>` : ''}
            </div>
        </div>
    `).join('');
}

// 分类按钮事件
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // 更新活动状态
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // 更新分类
            currentCategory = this.dataset.category;
            renderProducts(currentCategory);
        });
    });
});
