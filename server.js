// server.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// 数据文件路径
const DB_PATH = path.join(__dirname, 'data.json');

// 初始化数据文件
function loadDB() {
  if (!fs.existsSync(DB_PATH)) {
    const initData = {
      pendingUsers: [],
      allUsers: [],
      orders: [],
      products: [] // 以后可以把商品也迁到后端
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(initData, null, 2), 'utf-8');
  }
  const raw = fs.readFileSync(DB_PATH, 'utf-8') || '{}';
  return JSON.parse(raw);
}

function saveDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

app.use(cors());
app.use(bodyParser.json());

// 学生认证
app.post('/api/student-auth', (req, res) => {
  const formData = req.body;
  const db = loadDB();

  const user = {
    id: Date.now(),
    type: 'student',
    name: formData.name,
    studentId: formData.studentId,
    university: formData.university,
    phone: formData.phone,
    email: formData.email,
    authStatus: 'pending',
    submitTime: new Date().toLocaleString()
  };

  db.pendingUsers.push(user);
  db.allUsers.push(user);
  saveDB(db);

  res.json({ success: true, user });
});

// 果农认证
app.post('/api/farmer-auth', (req, res) => {
  const formData = req.body;
  const db = loadDB();

  const user = {
    id: Date.now(),
    type: 'farmer',
    name: formData.name,
    studentName: formData.studentName,
    studentUniversity: formData.studentUniversity,
    studentId: formData.studentId,
    location: formData.location,
    phone: formData.phone,
    email: formData.email,
    story: formData.story || '',
    authStatus: 'pending',
    submitTime: new Date().toLocaleString()
  };

  db.pendingUsers.push(user);
  db.allUsers.push(user);
  saveDB(db);

  res.json({ success: true, user });
});

// 获取待审核用户
app.get('/api/pending-users', (req, res) => {
  const db = loadDB();
  res.json(db.pendingUsers);
});

// 获取所有用户
app.get('/api/all-users', (req, res) => {
  const db = loadDB();
  res.json(db.allUsers);
});

// 审核用户（通过 / 拒绝）
app.post('/api/review-user', (req, res) => {
  const { userId, status } = req.body; // status: 'approved' | 'rejected'
  const db = loadDB();

  const user = db.allUsers.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ success: false, message: '用户不存在' });
  }

  user.authStatus = status;
  user.reviewTime = new Date().toLocaleString();

  // 从待审核列表移除
  db.pendingUsers = db.pendingUsers.filter(u => u.id !== userId);

  saveDB(db);
  res.json({ success: true, user });
});

// 用 Node 同时托管前端静态页面
app.use(express.static(__dirname));

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});