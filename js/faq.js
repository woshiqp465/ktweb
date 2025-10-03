// FAQ页面交互脚本

document.addEventListener('DOMContentLoaded', function() {
    // FAQ项目展开/收起功能
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const toggleIcon = item.querySelector('.toggle-icon');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // 关闭所有其他FAQ项
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                    otherItem.querySelector('.toggle-icon').textContent = '+';
                }
            });

            // 切换当前FAQ项
            if (isActive) {
                item.classList.remove('active');
                answer.style.maxHeight = null;
                toggleIcon.textContent = '+';
            } else {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
                toggleIcon.textContent = '−';
            }
        });
    });

    // 分类筛选功能
    const categoryButtons = document.querySelectorAll('.category-btn');
    const categoryGroups = document.querySelectorAll('.faq-category-group');

    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.getAttribute('data-category');

            // 更新按钮状态
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // 显示/隐藏分类组
            categoryGroups.forEach(group => {
                if (category === 'all' || group.getAttribute('data-category') === category) {
                    group.style.display = 'block';
                } else {
                    group.style.display = 'none';
                }
            });

            // 关闭所有展开的FAQ项
            faqItems.forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-answer').style.maxHeight = null;
                item.querySelector('.toggle-icon').textContent = '+';
            });
        });
    });

    // URL哈希支持（用于直接链接到特定FAQ）
    if (window.location.hash) {
        const targetId = window.location.hash.substring(1);
        const targetItem = document.getElementById(targetId);
        if (targetItem && targetItem.classList.contains('faq-item')) {
            targetItem.querySelector('.faq-question').click();
            targetItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    // 搜索功能（可选）
    const searchInput = document.getElementById('faq-search');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();

            faqItems.forEach(item => {
                const question = item.querySelector('.faq-question h3').textContent.toLowerCase();
                const answer = item.querySelector('.faq-answer').textContent.toLowerCase();

                if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }
});

console.log('FAQ交互功能已加载');
