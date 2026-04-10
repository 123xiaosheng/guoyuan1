// 商品详情页功能

function renderProductDetail() {
    // 获取URL参数
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const farmerId = parseInt(urlParams.get('farmerId'));
    
    let product = null;
    let story = null;
    
    if (productId) {
        product = getProduct(productId);
        if (product) {
            story = getFarmerStory(product.farmerId);
        }
    } else if (farmerId) {
        story = getFarmerStory(farmerId);
        // 找到该果农的商品
        product = AppData.products.find(p => p.farmerId === farmerId);
    }
    
    if (!product && !story) {
        document.getElementById('product-detail-main').innerHTML = 
            '<div style="text-align: center; padding: 40px;">商品不存在</div>';
        return;
    }
    
    // 渲染商品详情
    if (product) {
        const mainContainer = document.getElementById('product-detail-main');
        mainContainer.innerHTML = `
            <div class="product-detail-image">${renderProductImage(product.image, product.name)}</div>
            <div class="product-detail-info">
                <h1>${product.name}</h1>
                <p style="color: #666; margin: 1rem 0;">${product.description}</p>
                <div style="margin: 2rem 0;">
                    <div style="font-size: 2rem; color: #ff6b6b; font-weight: bold; margin-bottom: 1rem;">
                        ${formatPrice(product.price)}
                        <span style="font-size: 1rem; color: #999; text-decoration: line-through; margin-left: 0.5rem;">
                            ${formatPrice(product.originalPrice)}
                        </span>
                    </div>
                    <div style="color: #666; margin-bottom: 1rem;">库存：${product.stock}件</div>
                </div>
                
                ${product.groupBuyPrice ? `
                    <div class="group-buy-section">
                        <h3>🎁 拼团优惠</h3>
                        <div class="group-buy-info">
                            <div>
                                <div>拼团价：<span class="group-buy-price">${formatPrice(product.groupBuyPrice)}</span></div>
                                <div style="font-size: 0.9rem; color: #666; margin-top: 0.5rem;">
                                    需${product.groupBuyMin}人成团，当前已有${product.groupBuyCurrent}人
                                </div>
                            </div>
                            <button class="btn btn-primary" onclick="joinGroupBuy(${product.id})">参与拼团</button>
                        </div>
                        <div class="group-buy-progress">
                            <div class="group-buy-progress-bar" style="width: ${(product.groupBuyCurrent / product.groupBuyMin) * 100}%">
                                ${product.groupBuyCurrent}/${product.groupBuyMin}
                            </div>
                        </div>
                    </div>
                ` : ''}
                
                <div style="margin-top: 2rem; display: flex; gap: 1rem;">
                    <button class="btn btn-primary" style="flex: 1;" onclick="addToCart(${product.id})">
                        加入购物车
                    </button>
                    <button class="btn btn-secondary" style="flex: 1;" onclick="buyNow(${product.id})">
                        立即购买
                    </button>
                </div>
            </div>
        `;
    }
    
    // 渲染果农故事
    if (story) {
        const storyContainer = document.getElementById('farmer-story-section');
        storyContainer.innerHTML = `
            <h2>${story.farmerName}的助学故事</h2>
            <div class="story-content">
                <p><strong>学生姓名：</strong>${story.studentName}</p>
                <p><strong>就读学校：</strong>${story.university}</p>
                <p><strong>产地：</strong>${story.location}</p>
                <div style="margin-top: 1.5rem; line-height: 1.8;">
                    ${story.story}
                </div>
            </div>
        `;
    } else if (product) {
        // 如果没有故事，显示占位
        const storyContainer = document.getElementById('farmer-story-section');
        storyContainer.innerHTML = `
            <h2>${product.farmer}的助学故事</h2>
            <div class="story-content">
                <p>该果农的故事正在完善中...</p>
            </div>
        `;
    }
}

// 参与拼团
function joinGroupBuy(productId) {
    const product = getProduct(productId);
    if (!product) return;
    
    if (product.groupBuyCurrent >= product.groupBuyMin) {
        showMessage('该拼团已满，请选择其他拼团或单独购买', 'error');
        return;
    }
    
    // 添加到购物车（拼团）
    addToCart(productId, 1, true);
}

// 立即购买
function buyNow(productId) {
    addToCart(productId, 1, false);
    // 跳转到购物车
    setTimeout(() => {
        window.location.href = 'cart.html';
    }, 500);
}

// 页面加载时渲染
document.addEventListener('DOMContentLoaded', function() {
    renderProductDetail();
});
