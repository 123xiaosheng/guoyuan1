// 个人中心页面功能

function renderProfile() {
    const profileContainer = document.getElementById('profile-content');
    const ordersContainer = document.getElementById('orders-content');
    
    if (!profileContainer || !ordersContainer) return;
    
    if (!AppData.currentUser) {
        profileContainer.innerHTML = `
            <div style="text-align: center; padding: 40px;">
                <p style="color: #999; margin-bottom: 2rem;">您还未登录</p>
                <div style="display: flex; gap: 1rem; justify-content: center;">
                    <a href="student-auth.html" class="btn btn-primary">学生认证</a>
                    <a href="farmer-auth.html" class="btn btn-secondary">果农认证</a>
                </div>
            </div>
        `;
        ordersContainer.innerHTML = '';
        return;
    }
    
    const user = AppData.currentUser;
    const isStudent = user.type === 'student';
    const isFarmer = user.type === 'farmer';
    
    // 渲染用户信息
    profileContainer.innerHTML = `
        <div class="profile-header">
            <div class="profile-avatar">${isStudent ? '🎓' : '👨‍🌾'}</div>
            <div class="profile-info">
                <h2>${user.name || '用户'}</h2>
                <div>
                    <span class="user-badge ${isStudent ? 'badge-student' : 'badge-farmer'}">
                        ${isStudent ? '学生' : '果农'}
                    </span>
                    <span style="margin-left: 1rem; color: #666;">
                        ${user.authStatus === 'approved' ? '✅ 已认证' : 
                          user.authStatus === 'pending' ? '⏳ 审核中' : '❌ 未认证'}
                    </span>
                </div>
            </div>
        </div>
        
        <div style="margin-top: 2rem;">
            <h3 style="margin-bottom: 1rem; color: #667eea;">个人信息</h3>
            <div style="line-height: 2;">
                ${isStudent ? `
                    <p><strong>学号：</strong>${user.studentId || '-'}</p>
                    <p><strong>学校：</strong>${user.university || '-'}</p>
                ` : `
                    <p><strong>学生姓名：</strong>${user.studentName || '-'}</p>
                    <p><strong>学生学号：</strong>${user.studentId || '-'}</p>
                    <p><strong>学生学校：</strong>${user.studentUniversity || '-'}</p>
                    <p><strong>产地：</strong>${user.location || '-'}</p>
                `}
                <p><strong>手机：</strong>${user.phone || '-'}</p>
                <p><strong>邮箱：</strong>${user.email || '-'}</p>
            </div>
        </div>
        
        <div style="margin-top: 2rem; text-align: center;">
            <button class="btn btn-outline" onclick="logout()">退出登录</button>
        </div>
    `;
    
    // 渲染订单列表（只显示当前用户的订单）
    const userOrders = AppData.orders.filter(order => 
        order.userId === user.id || order.userName === user.name
    );
    
    if (userOrders.length === 0) {
        ordersContainer.innerHTML = `
            <h3 style="margin-bottom: 1rem; color: #667eea;">我的订单</h3>
            <div style="text-align: center; padding: 40px; color: #999;">
                暂无订单
            </div>
        `;
    } else {
        ordersContainer.innerHTML = `
            <h3 style="margin-bottom: 1rem; color: #667eea;">我的订单</h3>
            ${userOrders.map(order => {
                const statusText = {
                    'pending': '待支付',
                    'paid': '已支付',
                    'shipped': '已发货',
                    'completed': '已完成',
                    'cancelled': '已取消'
                }[order.status] || order.status;
                
                const statusColor = {
                    'pending': '#ffc107',
                    'paid': '#28a745',
                    'shipped': '#17a2b8',
                    'completed': '#6c757d',
                    'cancelled': '#dc3545'
                }[order.status] || '#666';
                
                return `
                <div style="border: 1px solid #eee; border-radius: 10px; padding: 1.5rem; margin-bottom: 1rem;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                        <div>
                            <strong>订单号：</strong>${order.id}
                        </div>
                        <div>
                            <span style="color: ${statusColor}; font-weight: bold;">${statusText}</span>
                        </div>
                    </div>
                    <div style="margin-bottom: 1rem;">
                        ${order.items.map(item => `
                            <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid #f0f0f0;">
                                <span>${item.product.name} x ${item.quantity}</span>
                                <span>${formatPrice(item.price * item.quantity)}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div style="text-align: right; font-size: 1.2rem; font-weight: bold; color: #ff6b6b;">
                        合计：${formatPrice(order.total)}
                    </div>
                    <div style="margin-top: 0.5rem; color: #999; font-size: 0.9rem;">
                        下单时间：${order.createTime}
                    </div>
                </div>
            `;
            }).join('')}
        `;
    }
    
    // 如果是果农且已认证，显示商品管理功能
    if (isFarmer && user.authStatus === 'approved') {
        renderFarmerProducts();
    }
}

// 渲染果农商品管理
function renderFarmerProducts() {
    const user = AppData.currentUser;
    if (!user || user.type !== 'farmer' || user.authStatus !== 'approved') {
        return;
    }
    
    // 获取该果农的商品
    const farmerProducts = AppData.products.filter(p => 
        p.farmer === user.name || p.farmerId === user.id
    );
    
    // 创建商品管理容器
    let productsContainer = document.getElementById('farmer-products-content');
    if (!productsContainer) {
        productsContainer = document.createElement('div');
        productsContainer.id = 'farmer-products-content';
        productsContainer.className = 'profile-card';
        productsContainer.style.marginTop = '2rem';
        document.querySelector('.profile-container').appendChild(productsContainer);
    }
    
    productsContainer.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
            <h3 style="color: #667eea; margin: 0;">我的商品管理</h3>
            <button class="btn btn-primary" onclick="showAddFarmerProductForm()">+ 添加商品</button>
        </div>
        ${farmerProducts.length === 0 ? `
            <div style="text-align: center; padding: 40px; color: #999;">
                暂无商品，点击上方按钮添加商品
            </div>
        ` : `
            <div style="overflow-x: auto;">
                <table style="width: 100%; border-collapse: collapse;">
                    <thead>
                        <tr style="background: #f5f5f5;">
                            <th style="padding: 0.75rem; text-align: left; border-bottom: 2px solid #ddd;">商品</th>
                            <th style="padding: 0.75rem; text-align: left; border-bottom: 2px solid #ddd;">分类</th>
                            <th style="padding: 0.75rem; text-align: right; border-bottom: 2px solid #ddd;">价格</th>
                            <th style="padding: 0.75rem; text-align: center; border-bottom: 2px solid #ddd;">库存</th>
                            <th style="padding: 0.75rem; text-align: center; border-bottom: 2px solid #ddd;">操作</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${farmerProducts.map(product => `
                            <tr style="border-bottom: 1px solid #eee;">
                                <td style="padding: 0.75rem;">
                                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                                        <span style="font-size: 1.5rem;">${product.image || '🍎'}</span>
                                        <div>
                                            <div style="font-weight: bold;">${product.name}</div>
                                            <div style="font-size: 0.85rem; color: #666;">${product.description || ''}</div>
                                        </div>
                                    </div>
                                </td>
                                <td style="padding: 0.75rem;">${product.category || '其他'}</td>
                                <td style="padding: 0.75rem; text-align: right;">
                                    <div style="color: #ff6b6b; font-weight: bold;">${formatPrice(product.price)}</div>
                                    ${product.originalPrice ? `<div style="font-size: 0.85rem; color: #999; text-decoration: line-through;">${formatPrice(product.originalPrice)}</div>` : ''}
                                </td>
                                <td style="padding: 0.75rem; text-align: center;">${product.stock}</td>
                                <td style="padding: 0.75rem; text-align: center;">
                                    <button class="btn btn-outline btn-small" onclick="editFarmerProduct(${product.id})">编辑</button>
                                    <button class="btn btn-outline btn-small" onclick="deleteFarmerProduct(${product.id})" style="margin-left: 0.5rem;">删除</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `}
    `;
}

// 显示添加商品表单
function showAddFarmerProductForm() {
    const user = AppData.currentUser;
    if (!user || user.type !== 'farmer' || user.authStatus !== 'approved') {
        alert('只有已认证的果农才能添加商品');
        return;
    }
    
    // 检查是否已有模态框
    let modal = document.getElementById('farmer-product-modal');
    if (!modal) {
        createFarmerProductModal();
        modal = document.getElementById('farmer-product-modal');
    }
    
    // 重置表单
    document.getElementById('farmer-product-form').reset();
    document.getElementById('farmer-product-id').value = '';
    document.getElementById('farmer-product-modal-title').textContent = '添加商品';
    document.getElementById('farmer-product-farmer').value = user.name;
    document.getElementById('farmer-product-farmer-id').value = user.id;
    document.getElementById('farmer-product-group-buy-min').value = 3;
    document.getElementById('farmer-product-group-buy-current').value = 0;
    
    modal.classList.add('active');
}

// 创建果农商品模态框
function createFarmerProductModal() {
    const modal = document.createElement('div');
    modal.id = 'farmer-product-modal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2 id="farmer-product-modal-title">添加商品</h2>
                <button class="close" onclick="closeFarmerProductModal()">&times;</button>
            </div>
            <form id="farmer-product-form" onsubmit="saveFarmerProduct(event)">
                <input type="hidden" id="farmer-product-id" value="">
                <input type="hidden" id="farmer-product-farmer" value="">
                <input type="hidden" id="farmer-product-farmer-id" value="">
                <div class="form-group">
                    <label for="farmer-product-name">商品名称 *</label>
                    <input type="text" id="farmer-product-name" required>
                </div>
                <div class="form-group">
                    <label for="farmer-product-category">商品分类 *</label>
                    <select id="farmer-product-category" required>
                        <option value="">请选择分类</option>
                        <option value="苹果">苹果</option>
                        <option value="橙子">橙子</option>
                        <option value="樱桃">樱桃</option>
                        <option value="梨">梨</option>
                        <option value="芒果">芒果</option>
                        <option value="猕猴桃">猕猴桃</option>
                        <option value="其他">其他</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="farmer-product-image">商品图标（Emoji）</label>
                    <input type="text" id="farmer-product-image" placeholder="例如: 🍎" maxlength="2">
                </div>
                <div class="form-group">
                    <label for="farmer-product-description">商品描述</label>
                    <textarea id="farmer-product-description" placeholder="请输入商品描述..."></textarea>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div class="form-group">
                        <label for="farmer-product-price">售价（元）*</label>
                        <input type="number" id="farmer-product-price" step="0.01" min="0" required>
                    </div>
                    <div class="form-group">
                        <label for="farmer-product-original-price">原价（元）</label>
                        <input type="number" id="farmer-product-original-price" step="0.01" min="0">
                    </div>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div class="form-group">
                        <label for="farmer-product-stock">库存 *</label>
                        <input type="number" id="farmer-product-stock" min="0" required>
                    </div>
                    <div class="form-group">
                        <label for="farmer-product-group-buy-price">团购价（元）</label>
                        <input type="number" id="farmer-product-group-buy-price" step="0.01" min="0">
                    </div>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div class="form-group">
                        <label for="farmer-product-group-buy-min">团购最低人数</label>
                        <input type="number" id="farmer-product-group-buy-min" min="1" value="3">
                    </div>
                    <div class="form-group">
                        <label for="farmer-product-group-buy-current">当前团购人数</label>
                        <input type="number" id="farmer-product-group-buy-current" min="0" value="0">
                    </div>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-outline" onclick="closeFarmerProductModal()">取消</button>
                    <button type="submit" class="btn btn-primary">保存</button>
                </div>
            </form>
        </div>
    `;
    document.body.appendChild(modal);
    
    // 点击外部关闭
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeFarmerProductModal();
        }
    });
}

// 保存果农商品
function saveFarmerProduct(event) {
    event.preventDefault();
    
    const user = AppData.currentUser;
    if (!user || user.type !== 'farmer' || user.authStatus !== 'approved') {
        alert('只有已认证的果农才能添加商品');
        return;
    }
    
    const productId = document.getElementById('farmer-product-id').value;
    const isEdit = !!productId;
    
    const productData = {
        name: document.getElementById('farmer-product-name').value,
        farmer: user.name,
        farmerId: user.id,
        category: document.getElementById('farmer-product-category').value,
        image: document.getElementById('farmer-product-image').value || '🍎',
        description: document.getElementById('farmer-product-description').value,
        price: parseFloat(document.getElementById('farmer-product-price').value),
        originalPrice: parseFloat(document.getElementById('farmer-product-original-price').value) || null,
        stock: parseInt(document.getElementById('farmer-product-stock').value),
        groupBuyPrice: parseFloat(document.getElementById('farmer-product-group-buy-price').value) || null,
        groupBuyMin: parseInt(document.getElementById('farmer-product-group-buy-min').value) || 3,
        groupBuyCurrent: parseInt(document.getElementById('farmer-product-group-buy-current').value) || 0
    };
    
    if (isEdit) {
        // 编辑模式
        const product = AppData.products.find(p => p.id === parseInt(productId));
        if (product) {
            // 检查权限：只能编辑自己的商品
            if (product.farmer !== user.name && product.farmerId !== user.id) {
                alert('您没有权限编辑此商品');
                return;
            }
            Object.assign(product, productData);
        }
    } else {
        // 添加模式
        const newProduct = {
            id: Date.now(),
            ...productData,
            originalPrice: productData.originalPrice || productData.price * 1.3,
            groupBuyPrice: productData.groupBuyPrice || productData.price * 0.9
        };
        AppData.products.push(newProduct);
    }
    
    // 确保数据保存成功
    saveData();
    
    // 验证数据是否保存成功
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
        const productsData = JSON.parse(savedProducts);
        console.log('保存后的商品数量:', productsData.length);
        console.log('最新商品:', productsData[productsData.length - 1]);
    }
    
    closeFarmerProductModal();
    renderProfile();
    showMessage(isEdit ? '商品已更新' : '商品已添加', 'success');
}

// 编辑果农商品
function editFarmerProduct(productId) {
    const user = AppData.currentUser;
    if (!user || user.type !== 'farmer' || user.authStatus !== 'approved') {
        alert('只有已认证的果农才能编辑商品');
        return;
    }
    
    const product = AppData.products.find(p => p.id === productId);
    if (!product) {
        alert('商品不存在');
        return;
    }
    
    // 检查权限
    if (product.farmer !== user.name && product.farmerId !== user.id) {
        alert('您没有权限编辑此商品');
        return;
    }
    
    // 检查是否已有模态框
    let modal = document.getElementById('farmer-product-modal');
    if (!modal) {
        createFarmerProductModal();
        modal = document.getElementById('farmer-product-modal');
    }
    
    document.getElementById('farmer-product-modal-title').textContent = '编辑商品';
    document.getElementById('farmer-product-id').value = product.id;
    document.getElementById('farmer-product-name').value = product.name;
    document.getElementById('farmer-product-category').value = product.category || '其他';
    document.getElementById('farmer-product-image').value = product.image || '';
    document.getElementById('farmer-product-description').value = product.description || '';
    document.getElementById('farmer-product-price').value = product.price;
    document.getElementById('farmer-product-original-price').value = product.originalPrice || '';
    document.getElementById('farmer-product-stock').value = product.stock;
    document.getElementById('farmer-product-group-buy-price').value = product.groupBuyPrice || '';
    document.getElementById('farmer-product-group-buy-min').value = product.groupBuyMin || 3;
    document.getElementById('farmer-product-group-buy-current').value = product.groupBuyCurrent || 0;
    
    modal.classList.add('active');
}

// 删除果农商品
function deleteFarmerProduct(productId) {
    const user = AppData.currentUser;
    if (!user || user.type !== 'farmer' || user.authStatus !== 'approved') {
        alert('只有已认证的果农才能删除商品');
        return;
    }
    
    const product = AppData.products.find(p => p.id === productId);
    if (!product) {
        alert('商品不存在');
        return;
    }
    
    // 检查权限
    if (product.farmer !== user.name && product.farmerId !== user.id) {
        alert('您没有权限删除此商品');
        return;
    }
    
    if (!confirm('确定要删除这个商品吗？删除后无法恢复！')) {
        return;
    }
    
    AppData.products = AppData.products.filter(p => p.id !== productId);
    saveData();
    showMessage('商品已删除', 'success');
    renderProfile();
}

// 关闭果农商品模态框
function closeFarmerProductModal() {
    const modal = document.getElementById('farmer-product-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// 退出登录
function logout() {
    if (confirm('确定要退出登录吗？')) {
        AppData.currentUser = null;
        saveData();
        checkAuth();
        renderProfile();
        showMessage('已退出登录', 'success');
    }
}

// 页面加载时渲染
document.addEventListener('DOMContentLoaded', function() {
    renderProfile();
});
