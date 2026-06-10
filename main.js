// ========================================
// NCT WISH 成员数据
// ========================================
const membersData = [
    {
        id: 1,
        name: "SION",
        nameKr: "오시온",
        nameCn: "吴是温",
        birthday: "2002.05.11",
        birthplace: "韩国木浦",
        position: "队长",
        emoji: "🌷",
        // 在这里添加成员图片路径
        image: "images/sion.jpg"
    },
    {
        id: 2,
        name: "RIKU",
        nameJP: "前田陸",
        nameCn: "前田陆",
        birthday: "2003.6.28",
        birthplace: "日本福井",
        position: "主rap",
        emoji: "🐿️",
        image: "images/riku.jpg"
    },
    {
        id: 3,
        name: "YUSHI",
        nameJP: "得能勇志",
        nameCn: "得能勇志",
        birthday: "2004.04.05",
        birthplace: "日本东京",
        position: "主舞",
        emoji: "⭐️",
        image: "images/yushi.jpg"
    },
    {
        id: 4,
        name: "JAEHEE",
        nameKr: "김재희",
        nameCn: "金栽禧",
        birthday: "2005.6.21",
        birthplace: "韩国大邱",
        position: "主唱",
        emoji: "🌳",
        image: "images/jaehee.jpg"
    },
    {
        id: 5,
        name: "RYO",
        nameJP: "廣瀬遼",
        nameCn: "广濑辽",
        birthday: "2007.08.04",
        birthplace: "日本京都",
        position: "忙内",
        emoji: "🦭",
        image: "images/ryo.jpg"
    },
    {
        id: 6,
        name: "SAKUYA",
        nameJP: "藤永咲哉",
        nameCn: "藤永咲哉",
        birthday: "2007.11.18",
        birthplace: "日本埼玉",
        position: "忙内",
        emoji: "🥐",
        image: "images/sakuya.jpg"
    }
];

// ========================================
// 团体美照数据
// ========================================
const groupPhotosData = {
    blue: [
        { id: 1, title: "BLUE", image: "images/blue.jpg", caption: "深海之约" },
        { id: 2, title: "STEADY", image: "images/steady.jpg", caption: "璀璨星河" },
        { id: 3, title: "BLACK", image: "images/black.jpg", caption: "梦想起航" },
        { id: 4, title: "DREAM", image: "images/dream.jpg", caption: "蓝色梦幻" },
    ],
    green: [
        { id: 5, title: "STEADY", image: "images/steady.jpg", caption: "森林密语" },
        { id: 6, title: "BLUE", image: "images/blue.jpg", caption: "青葱时光" },
        { id: 7, title: "BLACK", image: "images/black.jpg", caption: "绿色生机" },
        { id: 8, title: "DREAM", image: "images/dream.jpg", caption: "春意盎然" },
    ],
    pink: [
        { id: 9, title: "WHITE", image: "images/white.jpg", caption: "樱花树下" },
        { id: 10, title: "BLACK", image: "images/black.jpg", caption: "蜜桃气泡" },
        { id: 11, title: "BLACK", image: "images/black.jpg", caption: "粉色浪漫" },
        { id: 12, title: "DREAM", image: "images/dream.jpg", caption: "甜梦时刻" },
    ],
    white: [
        { id: 13, title: "WHITE", image: "images/white.jpg", caption: "云朵之上" },
        { id: 14, title: "BLACK", image: "images/black.jpg", caption: "月光倾泻" },
        { id: 15, title: "STEADY", image: "images/steady.jpg", caption: "纯白如雪" },
        { id: 16, title: "BLUE", image: "images/blue.jpg", caption: "素白时光" },
    ]
};

let currentGroupTheme = 'blue';
let currentGroupSlide = 0;

// ========================================
// 官方娃娃周边数据
// ⚠️ 注意：请将 link 字段替换为你的实际购买链接
// ========================================
const merchandiseData = [
    {
        id: 1,
        memberName: "SION",
        name: "SIONING",
        description: "SION专属棉花娃娃",
        emoji: "🌷",
        image: "images/sioning.jpg",
        link: "https://v.douyin.com/rTvJSnXLooo/"
    },
    {
        id: 2,
        memberName: "RIKU",
        name: "KURI",
        description: "RIKU专属棉花娃娃",
        emoji: "🐿️",
        image: "images/kuri.jpg",
        link: "https://v.douyin.com/qFJSQt1xjKM/"
    },
    {
        id: 3,
        memberName: "YUSHI",
        name: "奶茶猫",
        description: "YUSHI专属棉花娃娃",
        emoji: "⭐",
        image: "images/milktea.jpg",
        link: "https://v.douyin.com/2A48uvLv2Ks/"
    },
    {
        id: 4,
        memberName: "JAEHEE",
        name: "叮特里",
        description: "JAEHEE专属棉花娃娃",
        emoji: "🌳",
        image: "images/dtl.jpg",
        link: "https://v.douyin.com/5rk42fabKoI/"
    },
    {
        id: 5,
        memberName: "RYO",
        name: "辽辽",
        description: "RYO专属棉花娃娃",
        emoji: "🦭",
        image: "images/ryon.jpg",
        link: "https://v.douyin.com/9kQAT1B9XEE/ "
    },
    {
        id: 6,
        memberName: "SAKUYA",
        name: "SAKUPANG",
        description: "SAKUYA专属棉花娃娃",
        emoji: "🥐",
        image: "images/sakupang.jpg",
        link: "https://v.douyin.com/DpIgCwoMUl0/ "
    }
];

// ========================================
// MV作品数据
// ⚠️ 注意：请将 link 字段替换为你的实际视频链接
// ========================================
const mvData = [
    {
        id: 1,
        title: "WISH - Official MV",
        date: "2024.02.27",
        image: "images/wish1.jpg",
        link: "https://www.bilibili.com/video/BV1K2421M7Va/?spm_id_from=333.337.search-card.all.click"
    },
    
    {
        id: 2,
        title: "Steady - Official MV",
        date: "2024.09.23",
        image: "images/steady.jpg",
        link: "https://www.bilibili.com/video/BV1cZsteKEfW?spm_id_from=333.788.videopod.sections&vd_source=fe981a10e0c3d977a588102e1ae67e4f"
    },
    
    {
        id: 3,
        title: "NCT WISH《poppop》MV",
        date: "2025.04.10",
        image: "images/poppop.jpg",
        link: "https://www.bilibili.com/video/BV1PktXzkE5M?spm_id_from=333.788.videopod.sections&vd_source=fe981a10e0c3d977a588102e1ae67e4f"
    },

    {
        id: 5,
        title: "NCT WISH《Surf》MV",
        date: "2025.08.11",
        image: "images/surf.jpg",
        link: "https://www.bilibili.com/video/BV1QgoNBgEJB/?spm_id_from=333.337.search-card.all.click&vd_source=fe981a10e0c3d977a588102e1ae67e4f"
    },


    {
        id: 6,
        title: "NCT WISH《COLOR》MV",
        date: "2025.09.01",
        image: "images/color1.jpg",
        link: "https://www.bilibili.com/video/BV1rvajzLEVQ?spm_id_from=333.788.videopod.sections&vd_source=fe981a10e0c3d977a588102e1ae67e4f"
    },

    {
        id: 7,
        title: "NCT WISH《Ode to Love》MV",
        date: "2026.04.02",
        image: "images/ode to love.jpg",
        link: "https://www.bilibili.com/video/BV1QgoNBgEJB?spm_id_from=333.788.videopod.sections&vd_source=fe981a10e0c3d977a588102e1ae67e4f"
    },

];

// ========================================
// 安利视频数据
// ⚠️ 注意：请将 link 字段替换为你的实际视频链接
// ========================================
const fanVideosData = [
    {
        id: 1,
        title: "NCT WISH 入坑指南",
        description: "WISH -花园宝宝",
        badge: "推荐",
        // ️ 在这里添加图片路径
        image: "images/安利1.jpg",
        link: "https://v.douyin.com/sGYPWwIdQO8/"
    },
    {
        id: 2,
        title: "关于WISH的点点滴滴",
        description: "综艺下饭合集",
        badge: "热门",
        image: "images/安利2.jpg",
        link: "https://www.bilibili.com/video/example2"
    },
    {
        id: 3,
        title: "NCTWISH 概念先导",
        description: "NCT的最后",
        badge: "精选",
        image: "images/安利3.png",
        link: "https://www.bilibili.com/video/BV1MZ4y1n7Uf/?spm_id_from=333.337.search-card.all.click&vd_source=fe981a10e0c3d977a588102e1ae67e4f"
    },
    {
        id: 4,
        title: "爱你舞台",
        description: "六个小鬼",
        badge: "推荐",
        image: "images/安利4.png",
        link: "https://www.bilibili.com/video/BV1Py8vzNEmx/?share_source=copy_web&vd_source=d2512552f54bc0abc8b48fd1d1517e63"
    },
    {
        id: 5,
        title: "SAKUYA 舞台直拍",
        description: "SAKUYA的舞台直拍 showcase",
        badge: "热门",
        image: "images/安利5.png",
        link: "https://www.bilibili.com/video/BV1DA8azvE1k?spm_id_from=333.788.recommend_more_video.1&trackid=web_related_0.router-related-2589621-bzdpg.1781015929479.233&vd_source=fe981a10e0c3d977a588102e1ae67e4f"
    },
    {
        id: 6,
        title: "成员搞怪日常",
        description: "可爱的六名成员",
        badge: "精选",
        image: "images/安利6.png",
        link: "https://v.douyin.com/G9ZC0NiJaWs/"
    },
    {
        id: 7,
        title: "NCT WISH 综艺搞笑片段",
        description: "成员们的搞笑综艺表现",
        badge: "推荐",
        image: "images/安利7.png",
        link: "https://v.douyin.com/Y70yrUnZxlg/"
    },
    {
        id: 8,
        title: "wish的温馨瞬间",
        description: "背后的故事",
        badge: "热点",
        image: "images/安利8.png",
        link: "https://www.bilibili.com/video/BV1LV8bzAEGt/?spm_id_from=333.1387.upload.video_card.click&vd_source=fe981a10e0c3d977a588102e1ae67e4f"
    }
];

// ========================================
// 粉丝留言数据（从本地存储读取）
// ========================================
let messagesData = JSON.parse(localStorage.getItem('nct_wish_messages')) || [];

// ========================================
// 页面初始化
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    renderGroupPhotos();
    renderMembers();
    renderMerchandise();
    renderMVs();
    renderFanVideos();
    renderMessages();
    initMessageForm();
    initBackToTop();
    initScrollSpy();
    initGroupPhotoSlider();
});

// ========================================
// 导航栏功能
// ========================================
function initNavigation() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');

    // 移动端菜单切换
    mobileMenuBtn.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // 点击导航链接后关闭移动端菜单
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
}

// ========================================
// 渲染团体美照 - 单张居中轮播
// ========================================
function renderGroupPhotos() {
    const track = document.getElementById('carousel-track');
    if (!track) return;
    
    const photos = groupPhotosData[currentGroupTheme];
    
    track.innerHTML = photos.map((photo, index) => {
        let position = '';
        if (index === currentGroupSlide) {
            position = 'active';
        } else if (index === (currentGroupSlide - 1 + photos.length) % photos.length) {
            position = 'prev';
        } else if (index === (currentGroupSlide + 1) % photos.length) {
            position = 'next';
        } else {
            position = 'hidden';
        }
        
        return `
            <div class="carousel-slide ${position}" data-index="${index}">
                <img src="${photo.image}" alt="${photo.title}" 
                     onerror="this.parentElement.innerHTML='<div class=\'photo-placeholder\'>NCT WISH</div>';">
                <div class="slide-info">
                    <span class="slide-title">${photo.title}</span>
                    <span class="slide-caption">${photo.caption}</span>
                </div>
            </div>
        `;
    }).join('');
    
    renderCarouselIndicators();
}

// 渲染指示器
function renderCarouselIndicators() {
    const indicators = document.getElementById('carousel-indicators');
    if (!indicators) return;
    
    const photos = groupPhotosData[currentGroupTheme];
    
    indicators.innerHTML = photos.map((_, index) => `
        <span class="carousel-indicator ${index === currentGroupSlide ? 'active' : ''}" 
              data-index="${index}"></span>
    `).join('');
    
    indicators.querySelectorAll('.carousel-indicator').forEach(indicator => {
        indicator.addEventListener('click', function() {
            currentGroupSlide = parseInt(this.dataset.index);
            renderGroupPhotos();
        });
    });
}

// 更新轮播位置
function updateCarousel(direction) {
    const photos = groupPhotosData[currentGroupTheme];
    
    console.log('updateCarousel 被调用:', direction, '当前索引:', currentGroupSlide, '总数:', photos.length);
    
    if (direction === 'next') {
        currentGroupSlide = (currentGroupSlide + 1) % photos.length;
    } else {
        currentGroupSlide = (currentGroupSlide - 1 + photos.length) % photos.length;
    }
    
    console.log('新的索引:', currentGroupSlide);
    
    renderGroupPhotos();
}

// ========================================
// 渲染成员卡片
// ========================================
function renderMembers() {
    const container = document.getElementById('members-container');
    
    container.innerHTML = membersData.map(member => `
        <div class="member-card">
            <div class="member-avatar">
                <img src="${member.image}" alt="${member.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='<div class=\'member-emoji-display\'>${member.emoji}</div>';">
            </div>
            <div class="member-info">
                <h3 class="member-name">${member.name}</h3>
                <p class="member-name-en">${member.nameKr || member.nameJP} | ${member.nameCn}</p>
                <span class="member-position">${member.position}</span>
                <div class="member-details">
                    <div class="detail-row">
                        <span class="detail-icon">🎂</span>
                        <span>${member.birthday}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-icon"></span>
                        <span>${member.birthplace}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-icon">${member.emoji}</span>
                        <span>代表符号</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// ========================================
// 渲染周边商品
// ========================================
function renderMerchandise() {
    const container = document.getElementById('merchandise-container');
    
    container.innerHTML = merchandiseData.map(item => `
        <a href="${item.link}" target="_blank" class="merch-card">
            <div class="merch-image">
                <img src="${item.image}" alt="${item.name}" 
                     onerror="this.style.display='none'; this.parentElement.innerHTML='${item.emoji}';">
            </div>
            <div class="merch-info">
                <h3 class="merch-name">${item.name}</h3>
                <p class="merch-desc">${item.description}</p>
                <span class="merch-link-hint">点击查看 👉</span>
            </div>
        </a>
    `).join('');
}

// ========================================
// 渲染MV列表
// ========================================
function renderMVs() {
    const container = document.getElementById('mv-container');
    
    container.innerHTML = mvData.map(mv => `
        <a href="${mv.link}" target="_blank" class="mv-card">
            <div class="mv-thumbnail">
                <img src="${mv.image}" alt="${mv.title}" 
                     onerror="this.style.display='none'; this.parentElement.innerHTML='<span class=\'play-icon\'>▶️</span>';">
            </div>
            <div class="mv-info">
                <h3 class="mv-title">${mv.title}</h3>
                <p class="mv-date">📅 ${mv.date}</p>
            </div>
        </a>
    `).join('');
}

// ========================================
// 渲染安利视频列表
// ========================================
function renderFanVideos() {
    const container = document.getElementById('videos-container');
    
    container.innerHTML = fanVideosData.map(video => `
        <a href="${video.link}" target="_blank" class="video-card">
            <div class="video-thumbnail">
                <img src="${video.image}" alt="${video.title}" onerror="this.style.display='none'; this.parentElement.innerHTML='<span class=\'play-icon\'>🎥</span><span class=\'video-badge\'>${video.badge}</span>';">
                <span class="video-badge">${video.badge}</span>
            </div>
            <div class="video-info">
                <h3 class="video-title">${video.title}</h3>
                <p class="video-desc">${video.description}</p>
            </div>
        </a>
    `).join('');
}

// ========================================
// 渲染粉丝留言
// ========================================
function renderMessages() {
    const container = document.getElementById('messages-container');
    const countElement = document.getElementById('message-count');
    
    // 更新留言数量
    if (countElement) {
        countElement.textContent = messagesData.length;
    }
    
    if (messagesData.length === 0) {
        container.innerHTML = '<p class="empty-message">暂无留言，快来写下第一条吧！💌</p>';
        return;
    }
    
    // 按时间倒序排列，最新的在前面
    const sortedMessages = [...messagesData].reverse();
    
    container.innerHTML = sortedMessages.map(msg => `
        <div class="message-card">
            <div class="message-header">
                <div class="message-avatar">${msg.avatar}</div>
                <div class="message-user">
                    <div class="message-username">${msg.username}</div>
                    <div class="message-time">${msg.time}</div>
                </div>
            </div>
            <p class="message-content">${msg.content}</p>
        </div>
    `).join('');
}

// ========================================
// 初始化留言表单
// ========================================
function initMessageForm() {
    const form = document.getElementById('message-form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const username = document.getElementById('fan-name').value.trim();
        const content = document.getElementById('message-content').value.trim();
        
        // 验证输入
        if (!username || !content) {
            alert('请填写昵称和留言内容哦！');
            return;
        }
        
        if (username.length > 20) {
            alert('昵称不能超过20个字符！');
            return;
        }
        
        if (content.length > 500) {
            alert('留言内容不能超过500个字符！');
            return;
        }
        
        // 创建新留言
        const newMessage = {
            id: Date.now(),
            username: username,
            avatar: getAvatarEmoji(username),
            time: formatCurrentTime(),
            content: content
        };
        
        // 添加到数组
        messagesData.push(newMessage);
        
        // 保存到本地存储
        localStorage.setItem('nct_wish_messages', JSON.stringify(messagesData));
        
        // 重新渲染留言列表
        renderMessages();
        
        // 清空表单
        form.reset();
        
        // 显示成功提示
        showNotification('留言发布成功！感谢您的支持 💖');
        
        // 滚动到留言区顶部
        const messagesSection = document.getElementById('messages');
        if (messagesSection) {
            messagesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
}

// ========================================
// 根据用户名生成头像emoji
// ========================================
function getAvatarEmoji(username) {
    const emojis = ['⭐', '🌟', '💫', '✨', '🎵', '🎶', '💖', '💝', '🌈', '🦋', '🌸', '🎀'];
    let hash = 0;
    for (let i = 0; i < username.length; i++) {
        hash = username.charCodeAt(i) + ((hash << 5) - hash);
    }
    return emojis[Math.abs(hash) % emojis.length];
}

// ========================================
// 格式化当前时间
// ========================================
function formatCurrentTime() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
}

// ========================================
// 显示通知提示
// ========================================
function showNotification(message) {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // 添加到页面
    document.body.appendChild(notification);
    
    // 显示动画
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // 3秒后隐藏并移除
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ========================================
// 回到顶部功能
// ========================================
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========================================
// 滚动监听 - 导航栏高亮
// ========================================
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');

    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// ========================================
// 团体美照轮播初始化
// ========================================
function initGroupPhotoSlider() {
    console.log('initGroupPhotoSlider 初始化');
    
    // 左右箭头按钮
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    
    console.log('prevBtn:', prevBtn);
    console.log('nextBtn:', nextBtn);
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function(e) {
            console.log('左箭头被点击！');
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            updateCarousel('prev');
        });
        
        // 添加 mousedown 事件作为备用
        prevBtn.addEventListener('mousedown', function(e) {
            console.log('左箭头 mousedown');
            e.preventDefault();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function(e) {
            console.log('右箭头被点击！');
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            updateCarousel('next');
        });
        
        // 添加 mousedown 事件作为备用
        nextBtn.addEventListener('mousedown', function(e) {
            console.log('右箭头 mousedown');
            e.preventDefault();
        });
    }
    
    // 键盘左右键控制
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            console.log('键盘左键');
            updateCarousel('prev');
        } else if (e.key === 'ArrowRight') {
            console.log('键盘右键');
            updateCarousel('next');
        }
    });
}

// 初始化滚动触发
initScrollTrigger();
