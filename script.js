// 提示词示例数据
const promptExamples = [
    {
        bad: '"写篇文章"',
        good: '"请写一篇500字的文章，主题是\'环境保护的重要性\'，目标读者是中学生，语言要生动有趣"'
    },
    {
        bad: '"解释量子物理"',
        good: '"请用通俗易懂的语言向我解释量子物理的核心概念，假设我是一个14岁的中学生，请用生活中的例子来说明"'
    },
    {
        bad: '"帮我写代码"',
        good: '"请用Python编写一个计算器程序，支持加减乘除运算，并添加简单的用户界面和错误处理功能"'
    },
    {
        bad: '"翻译这段话"',
        good: '"请将以下中文翻译成英文，注意保持原文的语气和风格，使用正式但不过于生硬的表达方式：[你的中文内容]"'
    }
];

// 当前显示的示例索引
let currentPromptIndex = 0;

// 有趣的事实数据
const funFacts = [
    "大语言模型可以理解并生成多种语言，包括中文、英文、日文等超过100种语言！",
    "最早的AI可以追溯到1956年，那时科学家们第一次提出了'人工智能'这个概念。",
    "大语言模型训练时阅读的文字量，相当于数百万本书！",
    "AI不仅可以写文章，还可以创作音乐、绘画、编写代码！",
    "现代AI模型的参数数量可以达到数千亿，相当于人脑神经元的一小部分。",
    "AI可以帮助医生诊断疾病，预测天气，甚至辅助探索宇宙！",
    "学习AI编程可以从现在开始，Python是最受欢迎的AI编程语言。",
    "AI不是要取代人类，而是要帮助人类做事情更快、更好。",
    "未来的工作很多都会与AI相关，现在学习AI就是为未来做准备！",
    "AI可以理解幽默，讲笑话，甚至可以和你玩文字游戏！",
    "第一个战胜人类国际象棋冠军的AI程序叫做'深蓝'，它于1997年获胜。",
    "大语言模型的'注意力机制'就像人类阅读时会关注关键信息一样，帮助模型理解上下文。",
    "AI可以通过分析数百万张图片来学会识别物体，就像婴儿通过看世界来学习一样。",
    "ChatGPT这个名字中'GPT'代表'生成式预训练变换器'，它是一种Transformer架构。",
    "AI在医学影像诊断方面的准确率已经超过了许多专业医生。",
    "自然语言处理(NLP)是AI的一个重要分支，专注于让计算机理解人类语言。",
    "机器学习是AI的核心技术之一，它让计算机能够从数据中自动学习和改进。",
    "深度学习是机器学习的一个分支，使用多层神经网络来模拟人脑的工作方式。",
    "AI可以生成逼真的虚拟人像和语音，这在电影和游戏制作中已经广泛应用。",
    "AI在环境保护中也发挥着作用，比如优化能源使用、监测森林火灾和预测气候变化。"
];

// 记录上一次显示的事实索引
let lastFactIndex = -1;

// 初始化页面
document.addEventListener('DOMContentLoaded', function() {
    // 显示第一个提示词示例
    showPromptExample(0);
    // 显示第一个有趣事实
    showRandomFact();
    
    // 监听滚动事件，显示/隐藏返回顶部按钮
    window.addEventListener('scroll', handleScroll);
    
    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
    
    // 添加卡片动画
    addCardAnimations();
});

// 显示指定索引的提示词示例
function showPromptExample(index) {
    const badPromptEl = document.getElementById('bad-prompt');
    const goodPromptEl = document.getElementById('good-prompt');
    const currentExampleEl = document.getElementById('current-example');

    badPromptEl.textContent = promptExamples[index].bad;
    goodPromptEl.textContent = promptExamples[index].good;
    currentExampleEl.textContent = index + 1;
}

// 上一个示例
function prevExample() {
    currentPromptIndex = (currentPromptIndex - 1 + promptExamples.length) % promptExamples.length;
    showPromptExample(currentPromptIndex);
}

// 下一个示例
function nextExample() {
    currentPromptIndex = (currentPromptIndex + 1) % promptExamples.length;
    showPromptExample(currentPromptIndex);
}

// 显示随机有趣事实
function showRandomFact() {
    const factElement = document.getElementById('fun-fact');
    let randomIndex;

    // 确保不会连续显示相同的内容
    do {
        randomIndex = Math.floor(Math.random() * funFacts.length);
    } while (randomIndex === lastFactIndex && funFacts.length > 1);

    lastFactIndex = randomIndex;

    // 添加淡出动画
    factElement.style.opacity = '0';

    setTimeout(() => {
        factElement.textContent = funFacts[randomIndex];
        factElement.style.opacity = '1';
    }, 300);
}

// 处理滚动事件
function handleScroll() {
    const backToTopBtn = document.getElementById('backToTop');
    const navbar = document.querySelector('.navbar');
    
    // 控制返回顶部按钮显示/隐藏
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
    
    // 控制导航栏阴影效果
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
}

// 返回顶部
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}// 添加卡片动画效果
function addCardAnimations() {
    const cards = document.querySelectorAll('.content-card, .app-card, .resource-card');
    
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
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// 工作流程步骤动画
function animateWorkflowSteps() {
    const steps = document.querySelectorAll('.workflow-step');
    
    const stepObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 200);
            }
        });
    }, { threshold: 0.3 });
    
    steps.forEach((step, index) => {
        step.style.opacity = '0';
        step.style.transform = index % 2 === 0 ? 'translateX(-50px)' : 'translateX(50px)';
        step.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        stepObserver.observe(step);
    });
}

// 初始化工作流程动画
animateWorkflowSteps();

// 任务完成状态切换
function toggleTask(taskElement) {
    const taskNumber = taskElement.querySelector('.task-number');
    const isCompleted = taskElement.classList.contains('completed');
    
    if (isCompleted) {
        taskElement.classList.remove('completed');
        taskNumber.style.background = 'linear-gradient(135deg, #4a90e2, #764ba2)';
        taskNumber.innerHTML = taskNumber.dataset.number;
    } else {
        taskElement.classList.add('completed');
        taskNumber.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
        taskNumber.innerHTML = '<i class="bi bi-check"></i>';
    }
}

// 为任务项添加点击事件
document.querySelectorAll('.task-item').forEach(task => {
    const taskNumber = task.querySelector('.task-number');
    // 保存原始数字，以便取消完成状态时恢复
    if (taskNumber && !taskNumber.dataset.number) {
        taskNumber.dataset.number = taskNumber.textContent.trim();
    }
    task.style.cursor = 'pointer';
    task.addEventListener('click', function() {
        toggleTask(this);
    });
});

// 打字机效果
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// 页面加载完成后的欢迎动画
window.addEventListener('load', function() {
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    
    // 重新触发动画
    heroTitle.style.animation = 'none';
    heroSubtitle.style.animation = 'none';
    
    setTimeout(() => {
        heroTitle.style.animation = 'fadeInUp 1s ease';
        heroSubtitle.style.animation = 'fadeInUp 1s ease 0.2s';
        heroSubtitle.style.animationFillMode = 'both';
    }, 100);
});

// 控制台欢迎信息
console.log('%c🤖 欢迎来到大语言模型学习站！', 'font-size: 20px; font-weight: bold; color: #4a90e2;');
console.log('%c让我们一起探索AI的奥秘吧！', 'font-size: 14px; color: #666;');
console.log('%c提示：尝试点击任务项标记完成，或使用互动体验区的功能！', 'font-size: 12px; color: #888;');