// 模拟博客文章数据
const mockPosts = [
    {
        title: "欢迎来到我的个人主页",
        date: "2024-01-15",
        url: "#welcome"
    },
    {
        title: "关于前端开发的一些思考",
        date: "2024-01-10",
        url: "#frontend"
    },
    {
        title: "生活记录：新的一年",
        date: "2024-01-01",
        url: "#new-year"
    }
];

// 社交媒体链接配置
const socialLinks = {
    weibo: 'https://weibo.com/u/3509081047',
    wechat: '#', // 微信通常用二维码
    qq: 'http://603504421.qzone.qq.com',
    douyin: 'https://v.douyin.com/KzDS7XIe6bY/',
    bilibili: 'https://b23.tv/mGFXCew',
    email: 'mailto:april.lucky.m@gmail.com'
};

// 随机背景图片功能（排除头像图片）
const backgroundImages = [
    'images/1.jpg',
    'images/2.png', 
    'images/3.png',
    'images/4.jpg',
    'images/5.png',
    'images/6.jpg',
    'images/7.png',
    'images/8.jpg',
    'images/9.png',
    'images/10.jpg',
    'images/11.jpg'
];

// 设置随机背景图片
function setRandomBackground() {
    const randomIndex = Math.floor(Math.random() * backgroundImages.length);
    const selectedImage = backgroundImages[randomIndex];
    const backgroundContainer = document.querySelector('.background-container');
    
    if (backgroundContainer) {
        backgroundContainer.style.backgroundImage = `url('${selectedImage}')`;
        console.log(`Background image set to: ${selectedImage}`);
    }
}

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    setRandomBackground(); // 设置随机背景
    initializePosts();
    initializeSocialLinks();
    addInteractiveEffects();
    addHeartClickEffect(); // 添加爱心点击特效
    initializeAdmin(); // 初始化管理功能
});

// 格式化日期
function formatDate(dateString) {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// 初始化文章列表
function initializePosts() {
    const postsContainer = document.getElementById('postsContainer');
    
    // 模拟加载延迟
    setTimeout(() => {
        postsContainer.innerHTML = '';
        
        // 从本地存储获取文章
        const savedPosts = getSavedPosts();
        const posts = savedPosts.length > 0 ? savedPosts : mockPosts;
        
        if (posts.length === 0) {
            postsContainer.innerHTML = '<div class="loading">暂无文章</div>';
            return;
        }
        
        posts.forEach(post => {
            const postElement = createPostElement(post);
            postsContainer.appendChild(postElement);
        });
    }, 1000);
}

// 创建文章元素
function createPostElement(post) {
    const postDiv = document.createElement('div');
    postDiv.className = 'post-item';
    
    const link = document.createElement('a');
    link.href = '#';
    link.className = 'post-title';
    link.textContent = post.title;
    link.addEventListener('click', function(e) {
        e.preventDefault();
        showPostDetail(post);
    });
    
    const date = document.createElement('div');
    date.className = 'post-date';
    date.textContent = formatDate(post.date);
    
    postDiv.appendChild(link);
    postDiv.appendChild(date);
    
    return postDiv;
}

// 显示文章详情
function showPostDetail(post) {
    // 创建模态框显示文章内容
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        cursor: pointer;
        backdrop-filter: blur(5px);
    `;
    
    const content = document.createElement('div');
    content.style.cssText = `
        background: rgba(255, 255, 255, 0.95);
        padding: 40px;
        border-radius: 15px;
        text-align: left;
        max-width: 600px;
        max-height: 80vh;
        overflow-y: auto;
        color: #333;
        position: relative;
        animation: modalSlideIn 0.3s ease;
    `;
    
    content.innerHTML = `
        <button class="close-post-btn" style="
            position: absolute;
            top: 15px;
            right: 15px;
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #666;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: all 0.3s ease;
        ">&times;</button>
        
        <h2 style="
            margin-bottom: 15px;
            color: #333;
            font-size: 1.5rem;
            line-height: 1.3;
            border-bottom: 2px solid #667eea;
            padding-bottom: 10px;
        ">${post.title}</h2>
        
        <div style="
            color: #999;
            font-size: 0.9rem;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 1px solid #eee;
        ">发布时间：${formatDate(post.date)}</div>
        
        <div style="
            color: #555;
            line-height: 1.6;
            font-size: 1rem;
            white-space: pre-wrap;
        ">${post.content}</div>
        
        <div style="
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #eee;
            text-align: center;
        ">
            <button class="close-post-btn" style="
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                border: none;
                padding: 10px 30px;
                border-radius: 8px;
                cursor: pointer;
                font-size: 1rem;
                transition: all 0.3s ease;
            ">关闭</button>
        </div>
    `;
    
    modal.appendChild(content);
    document.body.appendChild(modal);
    
    // 添加关闭事件
    const closeButtons = content.querySelectorAll('.close-post-btn');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            document.body.removeChild(modal);
        });
    });
    
    // 点击模态框外部关闭
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
    
    // 添加悬停效果
    closeButtons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// 初始化社交链接
function initializeSocialLinks() {
    const socialLinkElements = document.querySelectorAll('.social-link');
    
    socialLinkElements.forEach(link => {
        const platform = link.dataset.platform;
        if (socialLinks[platform]) {
            if (platform === 'wechat') {
                // 微信特殊处理，点击显示二维码提示
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    showWeChatQRCode();
                    trackSocialClick(platform);
                });
            } else {
                link.href = socialLinks[platform];
                // 添加点击统计，但不阻止默认行为
                link.addEventListener('click', function(e) {
                    trackSocialClick(platform);
                });
            }
        }
    });
}

// 显示微信二维码提示
function showWeChatQRCode() {
    // 创建模态框显示微信二维码
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        cursor: pointer;
        backdrop-filter: blur(5px);
        animation: fadeIn 0.3s ease;
    `;
    
    const content = document.createElement('div');
    content.style.cssText = `
        background: rgba(255, 255, 255, 0.95);
        padding: 40px;
        border-radius: 15px;
        text-align: center;
        max-width: 350px;
        color: #333;
        position: relative;
        animation: modalSlideIn 0.3s ease;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    `;
    
    content.innerHTML = `
        <button class="close-qr-btn" style="
            position: absolute;
            top: 15px;
            right: 15px;
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #666;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: all 0.3s ease;
        ">&times;</button>
        
        <h3 style="
            margin-bottom: 20px;
            color: #333;
            font-size: 1.3rem;
            border-bottom: 2px solid #07c160;
            padding-bottom: 10px;
        ">微信扫码添加</h3>
        
        <div style="
            width: 220px;
            height: 220px;
            margin: 0 auto 20px;
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
            border: 3px solid #07c160;
        ">
            <img src="images/wechat-qr.jpg" 
                 alt="微信二维码" 
                 style="
                     width: 100%;
                     height: 100%;
                     object-fit: cover;
                     display: block;
                 "
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div style="
                width: 100%;
                height: 100%;
                background: #f0f0f0;
                display: none;
                align-items: center;
                justify-content: center;
                flex-direction: column;
                color: #666;
                font-size: 14px;
            ">
                <i class="fas fa-qrcode" style="font-size: 3rem; margin-bottom: 10px; color: #07c160;"></i>
                <span>二维码图片加载失败</span>
            </div>
        </div>
        
        <p style="
            color: #666;
            font-size: 14px;
            margin-bottom: 20px;
            line-height: 1.5;
        ">请使用微信扫描上方二维码<br>添加我为好友</p>
        
        <button class="close-qr-btn" style="
            background: linear-gradient(135deg, #07c160 0%, #05a852 100%);
            color: white;
            border: none;
            padding: 12px 30px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 1rem;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(7, 193, 96, 0.3);
        ">关闭</button>
    `;
    
    modal.appendChild(content);
    document.body.appendChild(modal);
    
    // 添加关闭事件
    const closeButtons = content.querySelectorAll('.close-qr-btn');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            document.body.removeChild(modal);
        });
    });
    
    // 点击模态框外部关闭
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
    
    // 添加悬停效果
    closeButtons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// 添加交互效果
function addInteractiveEffects() {
    // 头像悬停效果（移除点击效果，改为CSS悬停效果）
    
    // 添加滚动动画
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // 观察需要动画的元素
    const animatedElements = document.querySelectorAll('.recent-posts, .social-links');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // 添加打字机效果
    addTypewriterEffect();
}

// 打字机效果
function addTypewriterEffect() {
    const bio = document.querySelector('.bio');
    if (bio) {
        const originalText = bio.textContent;
        bio.textContent = '';
        bio.style.borderRight = '2px solid #667eea';
        
        let index = 0;
        const typeInterval = setInterval(() => {
            if (index < originalText.length) {
                bio.textContent += originalText.charAt(index);
                index++;
            } else {
                clearInterval(typeInterval);
                setTimeout(() => {
                    bio.style.borderRight = 'none';
                }, 1000);
            }
        }, 50);
    }
}

// 社交链接点击统计
function trackSocialClick(platform) {
    console.log(`Social link clicked: ${platform}`);
    // 这里可以添加实际的统计代码，比如 Google Analytics
    // gtag('event', 'social_click', {
    //     'platform': platform
    // });
}

// 添加页面可见性变化监听
document.addEventListener('visibilitychange', function() {
    if (document.visibilityState === 'visible') {
        // 页面重新可见时可以刷新内容
        console.log('Page is visible again');
    }
});

// 爱心点击特效
function addHeartClickEffect() {
    document.addEventListener('click', function(e) {
        // 排除点击链接和按钮的情况
        if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('a') || e.target.closest('button')) {
            return;
        }
        
        createHeart(e.clientX, e.clientY);
    });
}

// 创建爱心元素
function createHeart(x, y) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '❤';
    
    // 设置初始位置
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    
    // 随机颜色变化
    const colors = ['#ff6b6b', '#ff4757', '#ee5a6f', '#ff6348', '#ff7675'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    heart.style.color = randomColor;
    
    // 随机大小变化
    const randomSize = Math.random() * 10 + 15; // 15-25px
    heart.style.fontSize = randomSize + 'px';
    
    // 添加到页面
    document.body.appendChild(heart);
    
    // 动画结束后移除元素，增加安全检查
    const cleanupTimer = setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 2000);
    
    // 添加页面卸载时的清理
    const cleanup = () => {
        clearTimeout(cleanupTimer);
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
        window.removeEventListener('beforeunload', cleanup);
    };
    window.addEventListener('beforeunload', cleanup);
}

// 添加键盘快捷键
document.addEventListener('keydown', function(e) {
    // 按 'R' 键刷新文章列表
    if (e.key === 'r' || e.key === 'R') {
        if (!e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            refreshPosts();
        }
    }
    
    // 按 'D' 键切换深色/浅色主题（预留功能）
    if (e.key === 'd' || e.key === 'D') {
        if (!e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            // toggleTheme(); // 预留主题切换功能
        }
    }
});

// 刷新文章列表
function refreshPosts() {
    const postsContainer = document.getElementById('postsContainer');
    postsContainer.innerHTML = '<div class="loading">刷新中...</div>';
    
    setTimeout(() => {
        initializePosts();
    }, 500);
}

// 添加平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        // 只处理页面内锚点，不处理社交链接
        if (href && href.startsWith('#') && href !== '#' && !this.classList.contains('social-link')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// 添加鼠标跟随效果（可选）
function addMouseFollower() {
    const follower = document.createElement('div');
    follower.className = 'mouse-follower';
    follower.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, rgba(102, 126, 234, 0.3) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s ease;
        transform: translate(-50%, -50%);
    `;
    document.body.appendChild(follower);
    
    document.addEventListener('mousemove', (e) => {
        follower.style.left = e.clientX + 'px';
        follower.style.top = e.clientY + 'px';
    });
    
    document.addEventListener('mousedown', () => {
        follower.style.transform = 'translate(-50%, -50%) scale(0.8)';
    });
    
    document.addEventListener('mouseup', () => {
        follower.style.transform = 'translate(-50%, -50%) scale(1)';
    });
}

// 可选：启用鼠标跟随效果
// addMouseFollower();

// ========== 文章管理功能 ==========

// 本地存储键名
const STORAGE_KEY = 'blogPosts';

// 初始化管理功能
function initializeAdmin() {
    // 检查是否需要显示管理按钮（简单密码保护）
    checkAdminAccess();
    
    // 绑定事件
    const adminBtn = document.getElementById('adminBtn');
    const closeAdmin = document.getElementById('closeAdmin');
    const addPost = document.getElementById('addPost');
    const adminModal = document.getElementById('adminModal');
    
    if (adminBtn) {
        adminBtn.addEventListener('click', openAdminModal);
    }
    
    if (closeAdmin) {
        closeAdmin.addEventListener('click', closeAdminModal);
    }
    
    if (addPost) {
        addPost.addEventListener('click', addNewPost);
    }
    
    // 点击模态框外部关闭
    if (adminModal) {
        adminModal.addEventListener('click', function(e) {
            if (e.target === adminModal) {
                closeAdminModal();
            }
        });
    }
    
    // 添加ESC键关闭模态框
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const adminModal = document.getElementById('adminModal');
            if (adminModal && adminModal.style.display === 'flex') {
                closeAdminModal();
            }
        }
    });
    
    // 添加表单验证和实时字数统计
    addFormValidation();
    
    // 绑定工具栏按钮事件
    bindToolbarEvents();
}

// 绑定工具栏事件
function bindToolbarEvents() {
    // 刷新按钮
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            loadPostsToAdmin();
            initializePosts();
            showNotification('文章列表已刷新', 'success');
        });
    }
    
    // 导出按钮
    const exportBtn = document.getElementById('exportBtn');
    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            const posts = getSavedPosts();
            if (posts.length === 0) {
                showNotification('没有文章可以导出', 'warning');
                return;
            }
            exportPosts();
            showNotification('文章导出成功', 'success');
        });
    }
    
    // 导入按钮
    const importBtn = document.getElementById('importBtn');
    const importFile = document.getElementById('importFile');
    if (importBtn && importFile) {
        importBtn.addEventListener('click', function() {
            importFile.click();
        });
        
        importFile.addEventListener('change', importPosts);
    }
    
    // 批量删除按钮
    const batchDeleteBtn = document.getElementById('batchDeleteBtn');
    if (batchDeleteBtn) {
        batchDeleteBtn.addEventListener('click', batchDeletePosts);
    }
    
    // 搜索功能
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.trim();
            if (query) {
                searchPosts(query);
            } else {
                loadPostsToAdmin();
            }
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const query = this.value.trim();
                if (query) {
                    searchPosts(query);
                }
            }
        });
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const query = searchInput.value.trim();
            if (query) {
                searchPosts(query);
            }
        });
    }
    
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', function() {
            searchInput.value = '';
            loadPostsToAdmin();
        });
    }
    
    // 取消编辑按钮
    const cancelEditBtn = document.getElementById('cancelEditBtn');
    if (cancelEditBtn) {
        cancelEditBtn.addEventListener('click', function() {
            clearForm();
            const addBtn = document.getElementById('addPost');
            addBtn.textContent = '添加文章';
            addBtn.onclick = addNewPost;
            this.style.display = 'none';
        });
    }
}

// 检查管理员访问权限
function checkAdminAccess() {
    // 使用简单的密码验证：在页面加载后按 Ctrl+Shift+A 显示管理按钮
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.shiftKey && e.key === 'A') {
            const adminBtn = document.getElementById('adminBtn');
            if (adminBtn) {
                adminBtn.style.display = 'flex';
                alert('管理功能已启用！点击页面底部的"管理文章"按钮开始编辑。');
            }
        }
    });
}

// 打开管理模态框
function openAdminModal() {
    const adminModal = document.getElementById('adminModal');
    if (adminModal) {
        adminModal.style.display = 'flex';
        loadPostsToAdmin();
    }
}

// 关闭管理模态框
function closeAdminModal() {
    const adminModal = document.getElementById('adminModal');
    if (adminModal) {
        adminModal.style.display = 'none';
        clearForm();
    }
}

// 清空表单
function clearForm() {
    document.getElementById('postTitle').value = '';
    document.getElementById('postContent').value = '';
    document.getElementById('postUrl').value = '';
}

// 获取保存的文章
function getSavedPosts() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch (error) {
        console.error('读取文章数据失败:', error);
        showNotification('读取文章数据失败，请检查浏览器存储权限', 'error');
        return [];
    }
}

// 保存文章到本地存储
function savePosts(posts) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    } catch (error) {
        console.error('保存文章数据失败:', error);
        showNotification('保存文章数据失败，请检查浏览器存储空间', 'error');
    }
}

// 添加新文章
function addNewPost() {
    const title = document.getElementById('postTitle').value.trim();
    const content = document.getElementById('postContent').value.trim();
    const url = document.getElementById('postUrl').value.trim();
    
    if (!title || !content) {
        showNotification('请填写文章标题和内容！', 'warning');
        return;
    }
    
    const newPost = {
        id: Date.now(), // 使用时间戳作为ID
        title: title,
        content: content,
        url: url || '#' + title.toLowerCase().replace(/\s+/g, '-'),
        date: new Date().toISOString().split('T')[0] // 格式：YYYY-MM-DD
    };
    
    const posts = getSavedPosts();
    posts.unshift(newPost); // 添加到开头
    savePosts(posts);
    
    clearForm();
    loadPostsToAdmin();
    initializePosts(); // 刷新主页显示
    
    showNotification('文章添加成功！', 'success');
}

// 加载文章到管理界面
function loadPostsToAdmin() {
    const postsList = document.getElementById('postsList');
    const postCount = document.getElementById('postCount');
    if (!postsList) return;
    
    const posts = getSavedPosts();
    
    // 更新文章计数
    if (postCount) {
        postCount.textContent = `(${posts.length})`;
    }
    
    if (posts.length === 0) {
        postsList.innerHTML = '<div style="text-align: center; color: #999; padding: 20px;">暂无文章，请添加新文章。</div>';
        return;
    }
    
    postsList.innerHTML = '';
    
    posts.forEach(post => {
        const postElement = createAdminPostElement(post);
        postsList.appendChild(postElement);
    });
}

// 创建管理界面的文章元素
function createAdminPostElement(post) {
    const postDiv = document.createElement('div');
    postDiv.className = 'post-item-admin';
    
    const title = document.createElement('h4');
    title.textContent = post.title;
    
    const content = document.createElement('p');
    content.textContent = post.content.length > 100 ? post.content.substring(0, 100) + '...' : post.content;
    
    const meta = document.createElement('div');
    meta.className = 'post-meta';
    meta.textContent = `日期: ${post.date} | 链接: ${post.url}`;
    
    const actions = document.createElement('div');
    actions.className = 'post-actions';
    
    const editBtn = document.createElement('button');
    editBtn.className = 'edit-btn';
    editBtn.textContent = '编辑';
    editBtn.onclick = () => editPost(post.id);
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = '删除';
    deleteBtn.onclick = () => deletePost(post.id);
    
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);
    
    postDiv.appendChild(title);
    postDiv.appendChild(content);
    postDiv.appendChild(meta);
    postDiv.appendChild(actions);
    
    return postDiv;
}

// 编辑文章
function editPost(postId) {
    const posts = getSavedPosts();
    const post = posts.find(p => p.id === postId);
    
    if (!post) {
        showNotification('文章不存在！', 'error');
        return;
    }
    
    // 填充表单
    document.getElementById('postTitle').value = post.title;
    document.getElementById('postContent').value = post.content;
    document.getElementById('postUrl').value = post.url;
    
    // 修改添加按钮为更新按钮
    const addBtn = document.getElementById('addPost');
    addBtn.innerHTML = '<i class="fas fa-save"></i> 更新文章';
    addBtn.onclick = () => updatePost(postId);
    
    // 显示取消编辑按钮
    const cancelEditBtn = document.getElementById('cancelEditBtn');
    if (cancelEditBtn) {
        cancelEditBtn.style.display = 'inline-block';
    }
    
    // 滚动到表单
    document.querySelector('.admin-section').scrollIntoView({ behavior: 'smooth' });
}

// 更新文章
function updatePost(postId) {
    const title = document.getElementById('postTitle').value.trim();
    const content = document.getElementById('postContent').value.trim();
    const url = document.getElementById('postUrl').value.trim();
    
    if (!title || !content) {
        showNotification('请填写文章标题和内容！', 'warning');
        return;
    }
    
    const posts = getSavedPosts();
    const postIndex = posts.findIndex(p => p.id === postId);
    
    if (postIndex === -1) {
        showNotification('文章不存在！', 'error');
        return;
    }
    
    posts[postIndex] = {
        id: postId,
        title: title,
        content: content,
        url: url || '#' + title.toLowerCase().replace(/\s+/g, '-'),
        date: posts[postIndex].date // 保持原日期
    };
    
    savePosts(posts);
    
    // 恢复添加按钮
    const addBtn = document.getElementById('addPost');
    addBtn.textContent = '添加文章';
    addBtn.onclick = addNewPost;
    
    clearForm();
    loadPostsToAdmin();
    initializePosts(); // 刷新主页显示
    
    showNotification('文章更新成功！', 'success');
}

// 删除文章
function deletePost(postId) {
    if (!confirm('确定要删除这篇文章吗？此操作不可恢复！')) {
        return;
    }
    
    const posts = getSavedPosts();
    const filteredPosts = posts.filter(p => p.id !== postId);
    
    savePosts(filteredPosts);
    loadPostsToAdmin();
    initializePosts(); // 刷新主页显示
    
    showNotification('文章删除成功！', 'success');
}

// 添加表单验证和字数统计
function addFormValidation() {
    const titleInput = document.getElementById('postTitle');
    const contentInput = document.getElementById('postContent');
    const urlInput = document.getElementById('postUrl');
    
    if (titleInput) {
        // 添加标题字数统计
        const titleCounter = document.createElement('div');
        titleCounter.className = 'char-counter';
        titleCounter.style.cssText = 'font-size: 0.8rem; color: #999; margin-top: 5px;';
        titleInput.parentNode.appendChild(titleCounter);
        
        titleInput.addEventListener('input', function() {
            const length = this.value.length;
            titleCounter.textContent = `${length}/100 字符`;
            
            if (length > 100) {
                titleCounter.style.color = '#dc3545';
                this.style.borderColor = '#dc3545';
            } else if (length > 80) {
                titleCounter.style.color = '#ffc107';
                this.style.borderColor = '#ffc107';
            } else {
                titleCounter.style.color = '#999';
                this.style.borderColor = '#ddd';
            }
        });
    }
    
    if (contentInput) {
        // 添加内容字数统计
        const contentCounter = document.createElement('div');
        contentCounter.className = 'char-counter';
        contentCounter.style.cssText = 'font-size: 0.8rem; color: #999; margin-top: 5px;';
        contentInput.parentNode.appendChild(contentCounter);
        
        contentInput.addEventListener('input', function() {
            const length = this.value.length;
            contentCounter.textContent = `${length}/5000 字符`;
            
            if (length > 5000) {
                contentCounter.style.color = '#dc3545';
                this.style.borderColor = '#dc3545';
            } else if (length > 4000) {
                contentCounter.style.color = '#ffc107';
                this.style.borderColor = '#ffc107';
            } else {
                contentCounter.style.color = '#999';
                this.style.borderColor = '#ddd';
            }
        });
    }
    
    if (urlInput) {
        // 添加URL格式验证
        urlInput.addEventListener('input', function() {
            const value = this.value.trim();
            if (value && !value.startsWith('#') && !value.startsWith('http')) {
                this.style.borderColor = '#ffc107';
                this.setCustomValidity('链接地址应以 # 或 http 开头');
            } else {
                this.style.borderColor = '#ddd';
                this.setCustomValidity('');
            }
        });
    }
}

// 导出文章数据
function exportPosts() {
    const posts = getSavedPosts();
    if (posts.length === 0) {
        showNotification('没有文章可以导出！', 'warning');
        return;
    }
    
    const dataStr = JSON.stringify(posts, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `blog_posts_${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    showNotification('文章导出成功', 'success');
}

// 导入文章数据
function importPosts(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const importedPosts = JSON.parse(e.target.result);
            
            if (!Array.isArray(importedPosts)) {
                throw new Error('导入的数据格式不正确');
            }
            
            // 验证数据格式
            const validPosts = importedPosts.filter(post => 
                post.title && post.content && post.date
            );
            
            if (validPosts.length === 0) {
                throw new Error('没有找到有效的文章数据');
            }
            
            if (confirm(`即将导入 ${validPosts.length} 篇文章，这将覆盖当前所有文章。确定继续吗？`)) {
                savePosts(validPosts);
                loadPostsToAdmin();
                initializePosts();
                showNotification('文章导入成功！', 'success');
            }
        } catch (error) {
            showNotification('导入失败：' + error.message, 'error');
        }
    };
    
    reader.readAsText(file);
}

// 搜索文章功能
function searchPosts(query) {
    const posts = getSavedPosts();
    const filteredPosts = posts.filter(post => 
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.content.toLowerCase().includes(query.toLowerCase())
    );
    
    const postsList = document.getElementById('postsList');
    if (!postsList) return;
    
    if (filteredPosts.length === 0) {
        postsList.innerHTML = '<div style="text-align: center; color: #999; padding: 20px;">没有找到匹配的文章。</div>';
        showNotification('没有找到匹配的文章', 'info');
        return;
    }
    
    postsList.innerHTML = '';
    filteredPosts.forEach(post => {
        const postElement = createAdminPostElement(post);
        postsList.appendChild(postElement);
    });
    showNotification(`找到 ${filteredPosts.length} 篇匹配的文章`, 'success');
}

// 批量删除文章
function batchDeletePosts() {
    const posts = getSavedPosts();
    if (posts.length === 0) {
        showNotification('没有文章可以删除！', 'warning');
        return;
    }
    
    if (confirm(`确定要删除所有 ${posts.length} 篇文章吗？此操作不可恢复！`)) {
        localStorage.removeItem(STORAGE_KEY);
        loadPostsToAdmin();
        initializePosts();
        showNotification('所有文章已删除！', 'success');
    }
}

// 显示通知消息
function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-size: 14px;
        z-index: 10001;
        max-width: 300px;
        word-wrap: break-word;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;
    
    // 根据类型设置背景色
    switch (type) {
        case 'success':
            notification.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
            break;
        case 'error':
            notification.style.background = 'linear-gradient(135deg, #dc3545, #c82333)';
            break;
        case 'warning':
            notification.style.background = 'linear-gradient(135deg, #ffc107, #e0a800)';
            break;
        default:
            notification.style.background = 'linear-gradient(135deg, #17a2b8, #138496)';
    }
    
    // 添加图标
    let icon = '';
    switch (type) {
        case 'success':
            icon = '<i class="fas fa-check-circle"></i> ';
            break;
        case 'error':
            icon = '<i class="fas fa-exclamation-circle"></i> ';
            break;
        case 'warning':
            icon = '<i class="fas fa-exclamation-triangle"></i> ';
            break;
        default:
            icon = '<i class="fas fa-info-circle"></i> ';
    }
    
    notification.innerHTML = icon + message;
    
    // 添加关闭按钮
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '&times;';
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 18px;
        cursor: pointer;
        margin-left: 10px;
        opacity: 0.8;
    `;
    closeBtn.addEventListener('click', function() {
        document.body.removeChild(notification);
    });
    notification.appendChild(closeBtn);
    
    // 添加到页面
    document.body.appendChild(notification);
    
    // 自动移除
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }
    }, 5000);
}

// 添加CSS动画
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyles);