// 后台管理系统核心功能

// 格式化价格函数（如果app.js未加载则使用此函数）
if (typeof formatPrice === 'undefined') {
    function formatPrice(price) {
        return '¥' + price.toFixed(2);
    }
}

// 检查管理员登录状态
function checkAdminLogin() {
    const isLoggedIn = localStorage.getItem('adminLoggedIn');
    if (!isLoggedIn || isLoggedIn !== 'true') {
        window.location.href = 'admin-login.html';
        return false;
    }
    return true;
}

// 退出登录
function logout() {
    if (confirm('确定要退出登录吗？')) {
        localStorage.removeItem('adminLoggedIn');
        window.location.href = 'admin-login.html';
    }
}

// 切换菜单
function switchSection(sectionId) {
    // 隐藏所有section
    document.querySelectorAll('.admin-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // 显示选中的section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // 更新菜单状态
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');
    
    // 更新页面标题
    const titles = {
        'dashboard': '数据概览',
        'auth-review': '认证审核',
        'users': '用户管理',
        'products': '商品管理',
        'orders': '订单管理'
    };
    document.getElementById('page-title').textContent = titles[sectionId] || '后台管理';
    
    // 加载对应数据
    loadSectionData(sectionId);
}

// 加载section数据
function loadSectionData(sectionId) {
    // 每次切换section时重新加载数据，确保数据是最新的
    loadData();
    
    // 等待一小段时间确保DOM已准备好
    setTimeout(function() {
        switch(sectionId) {
            case 'dashboard':
                loadDashboard();
                break;
            case 'auth-review':
                loadAuthReview();
                break;
            case 'users':
                loadUsers();
                break;
            case 'products':
                // 确保商品section已显示
                const productsSection = document.getElementById('products');
                if (productsSection && productsSection.classList.contains('active')) {
                    loadProducts();
                } else {
                    console.warn('商品管理section未激活，延迟加载');
                    setTimeout(() => loadProducts(), 100);
                }
                break;
            case 'orders':
                // 确保订单section已显示
                const ordersSection = document.getElementById('orders');
                if (ordersSection && ordersSection.classList.contains('active')) {
                    loadOrders();
                } else {
                    console.warn('订单管理section未激活，延迟加载');
                    setTimeout(() => loadOrders(), 100);
                }
                break;
        }
    }, 50);
}

// 加载数据概览
function loadDashboard() {
    // 确保数据是最新的
    loadData();
    
    const pendingCount = AppData.pendingUsers.length;
    const totalUsers = AppData.allUsers.length;
    const totalProducts = AppData.products.length;
    const totalOrders = AppData.orders.length;
    
    // 调试信息
    console.log('数据概览 - 商品数量:', totalProducts, '订单数量:', totalOrders);
    
    document.getElementById('stat-pending').textContent = pendingCount;
    document.getElementById('stat-users').textContent = totalUsers;
    document.getElementById('stat-products').textContent = totalProducts;
    document.getElementById('stat-orders').textContent = totalOrders;
}

// 加载认证审核列表（从后端获取）
function loadAuthReview() {
    const tbody = document.getElementById('auth-review-table');

    fetch('http://localhost:3000/api/pending-users')
        .then(res => res.json())
        .then(pendingUsers => {
            if (!Array.isArray(pendingUsers) || pendingUsers.length === 0) {
                tbody.innerHTML = '<tr><td colspan="8" style="text-align: center; padding: 2rem; color: #999;">暂无待审核用户</td></tr>';
                return;
            }

            tbody.innerHTML = pendingUsers.map(user => {
                const typeText = user.type === 'student' ? '学生' : '果农';
                const locationText = user.type === 'student' ? user.university : user.location;

                return `
                    <tr>
                        <td>${user.id}</td>
                        <td>${typeText}</td>
                        <td>${user.name}</td>
                        <td>${locationText}</td>
                        <td>${user.phone || '-'}</td>
                        <td>${user.submitTime || '-'}</td>
                        <td><span class="badge badge-pending">待审核</span></td>
                        <td>
                            <button class="btn btn-primary btn-small" onclick="reviewUser(${user.id}, 'approved')">通过</button>
                            <button class="btn btn-outline btn-small" onclick="reviewUser(${user.id}, 'rejected')">拒绝</button>
                            <button class="btn btn-outline btn-small" onclick="viewUserDetail(${user.id})">详情</button>
                        </td>
                    </tr>
                `;
            }).join('');
        })
        .catch(err => {
            console.error('loadAuthReview error:', err);
            tbody.innerHTML = '<tr><td colspan="8" style="text-align: center; padding: 2rem; color: #999;">加载失败，请检查服务器</td></tr>';
        });
}

// 审核用户
// 审核用户（调用后端）
function reviewUser(userId, status) {
    const action = status === 'approved' ? '通过' : '拒绝';
    if (!confirm(`确定要${action}该用户的认证吗？`)) {
        return;
    }

    fetch('http://localhost:3000/api/review-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, status })
    })
    .then(res => res.json())
    .then(data => {
        if (!data.success) {
            alert('审核失败：' + (data.message || '未知错误'));
            return;
        }
        alert(`已${action}该用户认证`);
        loadAuthReview();
        loadUsers();
        loadDashboard();
    })
    .catch(err => {
        console.error('reviewUser error:', err);
        alert('审核失败，请检查服务器');
    });
}

// 查看用户详情
function viewUserDetail(userId) {
    const user = AppData.allUsers.find(u => u.id === userId);
    if (!user) {
        alert('用户不存在');
        return;
    }
    
    let detail = `用户ID: ${user.id}\n`;
    detail += `类型: ${user.type === 'student' ? '学生' : '果农'}\n`;
    detail += `姓名: ${user.name}\n`;
    
    if (user.type === 'student') {
        detail += `学号: ${user.studentId}\n`;
        detail += `学校: ${user.university}\n`;
    } else {
        detail += `学生姓名: ${user.studentName}\n`;
        detail += `学生学号: ${user.studentId}\n`;
        detail += `学生学校: ${user.studentUniversity}\n`;
        detail += `产地: ${user.location}\n`;
        if (user.story) {
            detail += `\n家庭故事:\n${user.story}\n`;
        }
    }
    
    detail += `\n手机: ${user.phone || '-'}\n`;
    detail += `邮箱: ${user.email || '-'}\n`;
    detail += `提交时间: ${user.submitTime || '-'}\n`;
    detail += `状态: ${user.authStatus === 'pending' ? '待审核' : user.authStatus === 'approved' ? '已通过' : '已拒绝'}\n`;
    
    alert(detail);
}

// 加载用户列表（从后端获取）
function loadUsers() {
    const tbody = document.getElementById('users-table');

    fetch('http://localhost:3000/api/all-users')
        .then(res => res.json())
        .then(allUsers => {
            AppData.allUsers = allUsers;
            if (!Array.isArray(allUsers) || allUsers.length === 0) {
                tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 2rem; color: #999;">暂无用户</td></tr>';
                return;
            }

            tbody.innerHTML = allUsers.map(user => {
                const typeText = user.type === 'student' ? '学生' : '果农';
                const locationText = user.type === 'student' ? user.university : user.location;
                let statusBadge = '';
                if (user.authStatus === 'pending') {
                    statusBadge = '<span class="badge badge-pending">待审核</span>';
                } else if (user.authStatus === 'approved') {
                    statusBadge = '<span class="badge badge-approved">已通过</span>';
                } else {
                    statusBadge = '<span class="badge badge-rejected">已拒绝</span>';
                }

                return `
                    <tr>
                        <td>${user.id}</td>
                        <td>${typeText}</td>
                        <td>${user.name}</td>
                        <td>${locationText}</td>
                        <td>${user.phone || '-'}</td>
                        <td>${statusBadge}</td>
                        <td>
                            <button class="btn btn-outline btn-small" onclick="viewUserDetail(${user.id})">详情</button>
                            ${user.authStatus === 'pending' ? `
                                <button class="btn btn-primary btn-small" onclick="reviewUser(${user.id}, 'approved')">通过</button>
                                <button class="btn btn-outline btn-small" onclick="reviewUser(${user.id}, 'rejected')">拒绝</button>
                            ` : ''}
                        </td>
                    </tr>
                `;
            }).join('');
        })
        .catch(err => {
            console.error('loadUsers error:', err);
            tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 2rem; color: #999;">加载失败，请检查服务器</td></tr>';
        });
}
// 商品列表数据（用于筛选）
let filteredProducts = [];

// 加载商品列表
function loadProducts() {
    // 确保数据是最新的
    loadData();
    
    // 再次从localStorage加载，确保数据是最新的
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
        try {
            const productsData = JSON.parse(savedProducts);
            if (Array.isArray(productsData) && productsData.length > 0) {
                AppData.products = productsData;
            }
        } catch (e) {
            console.error('解析商品数据失败:', e);
        }
    }
    
    // 调试信息
    console.log('加载商品列表，当前商品数量:', AppData.products.length);
    console.log('商品数据:', AppData.products);
    
    filteredProducts = [...AppData.products];
    
    // 确保表格元素存在后再渲染
    const tbody = document.getElementById('products-table');
    if (tbody) {
        renderProducts();
        loadProductCategories();
    } else {
        console.error('商品表格元素不存在，延迟渲染');
        setTimeout(() => {
            if (document.getElementById('products-table')) {
                renderProducts();
                loadProductCategories();
            }
        }, 200);
    }
}

// 渲染商品列表
function renderProducts() {
    const tbody = document.getElementById('products-table');
    
    if (!tbody) {
        console.error('商品表格元素不存在！');
        return;
    }
    
    console.log('渲染商品列表，过滤后商品数量:', filteredProducts.length);
    
    if (filteredProducts.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" style="text-align: center; padding: 2rem; color: #999;">暂无商品</td></tr>';
        return;
    }
    
    tbody.innerHTML = filteredProducts.map(product => {
        return `
            <tr>
                <td>${product.id}</td>
                <td class="table-image">
                    <img class="product-image-preview" src="${resolveProductImage(product.image)}" alt="${product.name}" onerror="this.src='image/apple-1.jpg'">
                </td>
                <td>${product.name}</td>
                <td>${product.category || '其他'}</td>
                <td>${product.farmer}</td>
                <td>${formatPrice(product.price)}</td>
                <td>${product.originalPrice ? formatPrice(product.originalPrice) : '-'}</td>
                <td>${product.stock}</td>
                <td>
                    <button class="btn btn-outline btn-small" onclick="editProduct(${product.id})">编辑</button>
                    <button class="btn btn-outline btn-small" onclick="deleteProduct(${product.id})">删除</button>
                </td>
            </tr>
        `;
    }).join('');
}

// 加载商品分类到筛选器
function loadProductCategories() {
    const categories = [...new Set(AppData.products.map(p => p.category || '其他'))];
    const filter = document.getElementById('product-category-filter');
    if (filter) {
        const currentValue = filter.value;
        filter.innerHTML = '<option value="">所有分类</option>' + 
            categories.map(cat => `<option value="${cat}">${cat}</option>`).join('');
        filter.value = currentValue;
    }
}

// 筛选商品
function filterProducts() {
    const searchText = document.getElementById('product-search')?.value.toLowerCase() || '';
    const category = document.getElementById('product-category-filter')?.value || '';
    
    filteredProducts = AppData.products.filter(product => {
        const matchSearch = !searchText || product.name.toLowerCase().includes(searchText);
        const matchCategory = !category || (product.category || '其他') === category;
        return matchSearch && matchCategory;
    });
    
    renderProducts();
}

// 显示添加商品表单
function showAddProductForm() {
    document.getElementById('product-modal-title').textContent = '添加商品';
    document.getElementById('product-form').reset();
    document.getElementById('product-id').value = '';
    
    // 设置默认值
    document.getElementById('product-group-buy-min').value = 3;
    document.getElementById('product-group-buy-current').value = 0;
    
    document.getElementById('product-modal').classList.add('active');
}

// 编辑商品
function editProduct(productId) {
    const product = AppData.products.find(p => p.id === productId);
    if (!product) {
        alert('商品不存在');
        return;
    }
    
    document.getElementById('product-modal-title').textContent = '编辑商品';
    document.getElementById('product-id').value = product.id;
    document.getElementById('product-name').value = product.name;
    document.getElementById('product-farmer').value = product.farmer;
    document.getElementById('product-category').value = product.category || '其他';
    document.getElementById('product-image').value = product.image || '';
    document.getElementById('product-description').value = product.description || '';
    document.getElementById('product-price').value = product.price;
    document.getElementById('product-original-price').value = product.originalPrice || '';
    document.getElementById('product-stock').value = product.stock;
    document.getElementById('product-farmer-id').value = product.farmerId || '';
    document.getElementById('product-group-buy-price').value = product.groupBuyPrice || '';
    document.getElementById('product-group-buy-min').value = product.groupBuyMin || 3;
    document.getElementById('product-group-buy-current').value = product.groupBuyCurrent || 0;
    
    document.getElementById('product-modal').classList.add('active');
}

// 保存商品
function saveProduct(event) {
    event.preventDefault();
    
    const productId = document.getElementById('product-id').value;
    const isEdit = !!productId;
    
    const productData = {
        name: document.getElementById('product-name').value,
        farmer: document.getElementById('product-farmer').value,
        category: document.getElementById('product-category').value,
        image: document.getElementById('product-image').value || 'image/apple-1.jpg',
        description: document.getElementById('product-description').value,
        price: parseFloat(document.getElementById('product-price').value),
        originalPrice: parseFloat(document.getElementById('product-original-price').value) || null,
        stock: parseInt(document.getElementById('product-stock').value),
        farmerId: parseInt(document.getElementById('product-farmer-id').value) || AppData.products.length + 1,
        groupBuyPrice: parseFloat(document.getElementById('product-group-buy-price').value) || null,
        groupBuyMin: parseInt(document.getElementById('product-group-buy-min').value) || 3,
        groupBuyCurrent: parseInt(document.getElementById('product-group-buy-current').value) || 0
    };
    
    if (isEdit) {
        // 编辑模式
        const product = AppData.products.find(p => p.id === parseInt(productId));
        if (product) {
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
    
    saveData();
    closeProductModal();
    loadProducts();
    loadDashboard();
    alert(isEdit ? '商品已更新' : '商品已添加');
}

// 关闭商品模态框
function closeProductModal() {
    document.getElementById('product-modal').classList.remove('active');
}

// 删除商品
function deleteProduct(productId) {
    if (!confirm('确定要删除这个商品吗？删除后无法恢复！')) {
        return;
    }
    
    AppData.products = AppData.products.filter(p => p.id !== productId);
    saveData();
    alert('商品已删除');
    loadProducts();
    loadDashboard();
}

// 订单列表数据（用于筛选）
let filteredOrders = [];

// 加载订单列表
function loadOrders() {
    // 确保数据是最新的
    loadData();
    
    // 再次从localStorage加载，确保数据是最新的
    const savedOrders = localStorage.getItem('orders');
    if (savedOrders) {
        try {
            const ordersData = JSON.parse(savedOrders);
            if (Array.isArray(ordersData) && ordersData.length > 0) {
                AppData.orders = ordersData;
            }
        } catch (e) {
            console.error('解析订单数据失败:', e);
        }
    }
    
    // 调试信息
    console.log('加载订单列表，当前订单数量:', AppData.orders.length);
    console.log('订单数据:', AppData.orders);
    
    filteredOrders = [...AppData.orders];
    
    // 确保表格元素存在后再渲染
    const tbody = document.getElementById('orders-table');
    if (tbody) {
        renderOrders();
    } else {
        console.error('订单表格元素不存在，延迟渲染');
        setTimeout(() => {
            if (document.getElementById('orders-table')) {
                renderOrders();
            }
        }, 200);
    }
}

// 渲染订单列表
function renderOrders() {
    const tbody = document.getElementById('orders-table');
    
    if (!tbody) {
        console.error('订单表格元素不存在！');
        return;
    }
    
    console.log('渲染订单列表，过滤后订单数量:', filteredOrders.length);
    
    if (filteredOrders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 2rem; color: #999;">暂无订单</td></tr>';
        return;
    }
    
    tbody.innerHTML = filteredOrders.map(order => {
        const itemsText = order.items.map(item => `${item.product.name} x${item.quantity}`).join(', ');
        const userName = order.userName || (order.userId ? `用户${order.userId}` : '游客');
        const statusBadge = getOrderStatusBadge(order.status);
        
        return `
            <tr>
                <td>${order.id}</td>
                <td>${userName}</td>
                <td>${itemsText.length > 50 ? itemsText.substring(0, 50) + '...' : itemsText}</td>
                <td>${formatPrice(order.total)}</td>
                <td>${statusBadge}</td>
                <td>${order.createTime || '-'}</td>
                <td>
                    <button class="btn btn-outline btn-small" onclick="viewOrderDetail(${order.id})">详情</button>
                    ${order.status === 'paid' ? `<button class="btn btn-primary btn-small" onclick="updateOrderStatus(${order.id}, 'shipped')">发货</button>` : ''}
                    ${order.status === 'shipped' ? `<button class="btn btn-primary btn-small" onclick="updateOrderStatus(${order.id}, 'completed')">完成</button>` : ''}
                    ${order.status === 'pending' ? `<button class="btn btn-outline btn-small" onclick="updateOrderStatus(${order.id}, 'cancelled')">取消</button>` : ''}
                </td>
            </tr>
        `;
    }).join('');
}

// 获取订单状态徽章
function getOrderStatusBadge(status) {
    const statusMap = {
        'pending': { class: 'badge-pending-order', text: '待支付' },
        'paid': { class: 'badge-paid', text: '已支付' },
        'shipped': { class: 'badge-shipped', text: '已发货' },
        'completed': { class: 'badge-completed', text: '已完成' },
        'cancelled': { class: 'badge-cancelled', text: '已取消' }
    };
    
    const statusInfo = statusMap[status] || { class: 'badge-pending-order', text: status };
    return `<span class="badge ${statusInfo.class}">${statusInfo.text}</span>`;
}

// 筛选订单
function filterOrders() {
    const searchText = document.getElementById('order-search')?.value.toLowerCase() || '';
    const status = document.getElementById('order-status-filter')?.value || '';
    const dateFrom = document.getElementById('order-date-from')?.value || '';
    const dateTo = document.getElementById('order-date-to')?.value || '';
    
    filteredOrders = AppData.orders.filter(order => {
        // 搜索匹配
        const matchSearch = !searchText || 
            order.id.toString().includes(searchText) ||
            (order.userName && order.userName.toLowerCase().includes(searchText)) ||
            (order.userId && order.userId.toString().includes(searchText));
        
        // 状态匹配
        const matchStatus = !status || order.status === status;
        
        // 日期匹配
        let matchDate = true;
        if (dateFrom || dateTo) {
            const orderDate = order.createTime ? new Date(order.createTime.split(' ')[0]) : null;
            if (orderDate) {
                if (dateFrom) {
                    const fromDate = new Date(dateFrom);
                    matchDate = matchDate && orderDate >= fromDate;
                }
                if (dateTo) {
                    const toDate = new Date(dateTo);
                    toDate.setHours(23, 59, 59, 999);
                    matchDate = matchDate && orderDate <= toDate;
                }
            } else {
                matchDate = false;
            }
        }
        
        return matchSearch && matchStatus && matchDate;
    });
    
    renderOrders();
}

// 更新订单状态
function updateOrderStatus(orderId, newStatus) {
    const order = AppData.orders.find(o => o.id === orderId);
    if (!order) {
        alert('订单不存在');
        return;
    }
    
    const statusMap = {
        'shipped': '发货',
        'completed': '完成',
        'cancelled': '取消'
    };
    
    const action = statusMap[newStatus] || '更新';
    if (!confirm(`确定要将订单状态更新为"${action}"吗？`)) {
        return;
    }
    
    order.status = newStatus;
    if (newStatus === 'shipped') {
        order.shipTime = new Date().toLocaleString();
    } else if (newStatus === 'completed') {
        order.completeTime = new Date().toLocaleString();
    } else if (newStatus === 'cancelled') {
        order.cancelTime = new Date().toLocaleString();
    }
    
    saveData();
    alert(`订单状态已更新为"${action}"`);
    loadOrders();
    loadDashboard();
}

// 查看订单详情
function viewOrderDetail(orderId) {
    const order = AppData.orders.find(o => o.id === orderId);
    if (!order) {
        alert('订单不存在');
        return;
    }
    
    const userName = order.userName || (order.userId ? `用户${order.userId}` : '游客');
    const statusBadge = getOrderStatusBadge(order.status);
    
    let detailHTML = `
        <div style="line-height: 2;">
            <div style="margin-bottom: 1rem;"><strong>订单号：</strong>${order.id}</div>
            <div style="margin-bottom: 1rem;"><strong>用户：</strong>${userName}</div>
            <div style="margin-bottom: 1rem;"><strong>状态：</strong>${statusBadge}</div>
            <div style="margin-bottom: 1rem;"><strong>下单时间：</strong>${order.createTime || '-'}</div>
            ${order.shipTime ? `<div style="margin-bottom: 1rem;"><strong>发货时间：</strong>${order.shipTime}</div>` : ''}
            ${order.completeTime ? `<div style="margin-bottom: 1rem;"><strong>完成时间：</strong>${order.completeTime}</div>` : ''}
            ${order.cancelTime ? `<div style="margin-bottom: 1rem;"><strong>取消时间：</strong>${order.cancelTime}</div>` : ''}
            
            <div style="margin-top: 1.5rem; margin-bottom: 1rem;"><strong>商品明细：</strong></div>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 1rem;">
                <thead>
                    <tr style="background: #f5f5f5;">
                        <th style="padding: 0.5rem; text-align: left; border-bottom: 1px solid #ddd;">商品名称</th>
                        <th style="padding: 0.5rem; text-align: center; border-bottom: 1px solid #ddd;">数量</th>
                        <th style="padding: 0.5rem; text-align: right; border-bottom: 1px solid #ddd;">单价</th>
                        <th style="padding: 0.5rem; text-align: right; border-bottom: 1px solid #ddd;">小计</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    order.items.forEach(item => {
        const itemTotal = (item.price || item.product.price) * item.quantity;
        detailHTML += `
            <tr>
                <td style="padding: 0.5rem; border-bottom: 1px solid #eee;">${item.product.name}</td>
                <td style="padding: 0.5rem; text-align: center; border-bottom: 1px solid #eee;">${item.quantity}</td>
                <td style="padding: 0.5rem; text-align: right; border-bottom: 1px solid #eee;">${formatPrice(item.price || item.product.price)}</td>
                <td style="padding: 0.5rem; text-align: right; border-bottom: 1px solid #eee;">${formatPrice(itemTotal)}</td>
            </tr>
        `;
    });
    
    detailHTML += `
                </tbody>
                <tfoot>
                    <tr>
                        <td colspan="3" style="padding: 0.5rem; text-align: right; font-weight: bold; border-top: 2px solid #ddd;">合计：</td>
                        <td style="padding: 0.5rem; text-align: right; font-weight: bold; border-top: 2px solid #ddd;">${formatPrice(order.total)}</td>
                    </tr>
                </tfoot>
            </table>
        </div>
    `;
    
    document.getElementById('order-detail-content').innerHTML = detailHTML;
    document.getElementById('order-detail-modal').classList.add('active');
}

// 关闭订单详情模态框
function closeOrderDetailModal() {
    document.getElementById('order-detail-modal').classList.remove('active');
}

// 强制刷新数据
function forceRefreshData() {
    // 从localStorage重新加载所有数据
    const savedProducts = localStorage.getItem('products');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedProducts) {
        try {
            const productsData = JSON.parse(savedProducts);
            if (Array.isArray(productsData)) {
                AppData.products = productsData;
                console.log('强制刷新 - 商品数量:', AppData.products.length);
                console.log('商品列表:', AppData.products);
            }
        } catch (e) {
            console.error('解析商品数据失败:', e);
        }
    } else {
        console.warn('localStorage中没有商品数据');
    }
    
    if (savedOrders) {
        try {
            const ordersData = JSON.parse(savedOrders);
            if (Array.isArray(ordersData)) {
                AppData.orders = ordersData;
                console.log('强制刷新 - 订单数量:', AppData.orders.length);
                console.log('订单列表:', AppData.orders);
            }
        } catch (e) {
            console.error('解析订单数据失败:', e);
        }
    } else {
        console.warn('localStorage中没有订单数据');
    }
    
    // 重新加载当前section的数据
    const activeSection = document.querySelector('.admin-section.active');
    if (activeSection) {
        const sectionId = activeSection.id;
        console.log('当前激活的section:', sectionId);
        
        // 直接调用对应的加载函数
        if (sectionId === 'products') {
            loadProducts();
        } else if (sectionId === 'orders') {
            loadOrders();
        } else {
            loadSectionData(sectionId);
        }
    }
    
    alert('数据已刷新！\n商品数量：' + AppData.products.length + '\n订单数量：' + AppData.orders.length);
}

// 页面初始化
document.addEventListener('DOMContentLoaded', function() {
    // 检查登录状态
    if (!checkAdminLogin()) {
        return;
    }
    
    // 强制重新加载数据
    loadData();
    
    // 等待一小段时间确保数据加载完成
    setTimeout(function() {
        // 验证数据是否加载成功
        console.log('后台初始化 - 商品数量:', AppData.products.length);
        console.log('后台初始化 - 订单数量:', AppData.orders.length);
        console.log('localStorage商品:', localStorage.getItem('products') ? '存在' : '不存在');
        console.log('localStorage订单:', localStorage.getItem('orders') ? '存在' : '不存在');
        
        // 如果数据为空，尝试从localStorage重新加载
        if (AppData.products.length === 0) {
            const savedProducts = localStorage.getItem('products');
            if (savedProducts) {
                try {
                    const productsData = JSON.parse(savedProducts);
                    if (Array.isArray(productsData) && productsData.length > 0) {
                        AppData.products = productsData;
                        console.log('从localStorage恢复商品数据，数量:', AppData.products.length);
                    }
                } catch (e) {
                    console.error('解析商品数据失败:', e);
                }
            }
        }
        
        if (AppData.orders.length === 0) {
            const savedOrders = localStorage.getItem('orders');
            if (savedOrders) {
                try {
                    const ordersData = JSON.parse(savedOrders);
                    if (Array.isArray(ordersData) && ordersData.length > 0) {
                        AppData.orders = ordersData;
                        console.log('从localStorage恢复订单数据，数量:', AppData.orders.length);
                    }
                } catch (e) {
                    console.error('解析订单数据失败:', e);
                }
            }
        }
        
        // 重新加载数据概览
        loadDashboard();
    }, 100);
    
    // 绑定菜单点击事件
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.dataset.section;
            if (sectionId) {
                switchSection(sectionId);
            }
        });
    });
    
    // 点击模态框外部关闭
    document.getElementById('product-modal')?.addEventListener('click', function(e) {
        if (e.target === this) {
            closeProductModal();
        }
    });
    
    document.getElementById('order-detail-modal')?.addEventListener('click', function(e) {
        if (e.target === this) {
            closeOrderDetailModal();
        }
    });
    
    // 注意：loadDashboard 会在 setTimeout 中调用，确保数据加载完成
});
