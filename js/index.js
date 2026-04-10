// 首页特定功能

// 渲染推荐商品
function renderFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;
    
    // 显示前6个商品
    const featured = AppData.products.slice(0, 6);
    
    container.innerHTML = featured.map(product => `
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

// 渲染果农故事
function renderStories() {
    const container = document.getElementById('stories-grid');
    if (!container) return;
    
    container.innerHTML = AppData.farmerStories.slice(0, 3).map(story => `
        <div class="story-card">
            <div class="story-title">${story.farmerName} - ${story.studentName}的故事</div>
            <div class="story-content">
                ${story.story.substring(0, 150)}...
            </div>
            <a href="product-detail.html?farmerId=${story.id}" class="story-link">查看详情 →</a>
        </div>
    `).join('');
}

// 页面加载时渲染
document.addEventListener('DOMContentLoaded', function() {
    renderFeaturedProducts();
    renderStories();
});
