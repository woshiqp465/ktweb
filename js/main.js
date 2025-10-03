// KT智能拓客翻译 - 主JavaScript文件

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 导航栏滚动效果
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }

    lastScroll = currentScroll;
});

// 卡片动画效果
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 为所有卡片添加动画
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.feature-card, .pricing-card, .testimonial-card, .contact-card, .platform-item');

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
});

// 移动端导航菜单切换
function createMobileMenu() {
    const navbar = document.querySelector('.navbar .container');
    const navMenu = document.querySelector('.nav-menu');

    if (window.innerWidth <= 768 && !document.querySelector('.mobile-menu-toggle')) {
        const menuToggle = document.createElement('button');
        menuToggle.className = 'mobile-menu-toggle';
        menuToggle.innerHTML = '☰';
        menuToggle.style.cssText = `
            display: block;
            font-size: 1.5rem;
            background: none;
            border: none;
            cursor: pointer;
            color: var(--dark-color);
        `;

        navbar.appendChild(menuToggle);

        menuToggle.addEventListener('click', () => {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
            navMenu.style.flexDirection = 'column';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '100%';
            navMenu.style.left = '0';
            navMenu.style.right = '0';
            navMenu.style.background = 'white';
            navMenu.style.padding = '1rem';
            navMenu.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
        });
    }
}

window.addEventListener('resize', createMobileMenu);
createMobileMenu();

// 表单验证（如果有联系表单）
function validateForm(form) {
    const email = form.querySelector('input[type="email"]');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email && !emailRegex.test(email.value)) {
        alert('请输入有效的邮箱地址');
        return false;
    }

    return true;
}

// 价格计算器（可选功能）
function calculatePrice(ports, plan) {
    const prices = {
        basic: 7,
        professional: 70,
        character: 60
    };

    if (plan === 'basic') {
        return ports * prices.basic;
    } else if (plan === 'professional') {
        return prices.professional;
    } else {
        return prices.character;
    }
}

// 复制邀请码功能
function copyInviteCode() {
    const inviteCode = 'WNCEQ8PH';
    navigator.clipboard.writeText(inviteCode).then(() => {
        alert('邀请码已复制: ' + inviteCode);
    }).catch(err => {
        console.error('复制失败:', err);
    });
}

// 添加复制按钮到试用信息
document.addEventListener('DOMContentLoaded', () => {
    const trialInfo = document.querySelector('.trial-info');
    if (trialInfo) {
        const codeSpan = trialInfo.querySelector('span:last-child');
        if (codeSpan) {
            codeSpan.style.cursor = 'pointer';
            codeSpan.title = '点击复制邀请码';
            codeSpan.addEventListener('click', copyInviteCode);
        }
    }
});

// 统计功能（可选）
function trackEvent(category, action, label) {
    // 这里可以集成Google Analytics或其他统计工具
    console.log(`Event tracked: ${category} - ${action} - ${label}`);
}

// 跟踪按钮点击
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const buttonText = this.textContent.trim();
        trackEvent('Button', 'Click', buttonText);
    });
});

console.log('KT智能拓客翻译系统已加载');
