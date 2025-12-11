document.addEventListener('DOMContentLoaded', () => {
    
    // 1. 滾動淡入動畫
    const scrollElements = document.querySelectorAll(".scroll-element");

    const elementInView = (el, dividend = 1.15) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <=
            (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    };

    const displayScrollElement = (element) => {
        element.classList.add("scrolled");
    };

    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.15)) {
                displayScrollElement(el);
            }
        })
    }

    // 初始化與監聽
    handleScrollAnimation();
    window.addEventListener("scroll", () => {
        handleScrollAnimation();
    });

    // 2. 平滑捲動 (Smooth Scroll)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target){
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
// 監聽卷動事件
window.addEventListener('scroll', () => { 
    const progressBar = document.querySelector('.scroll-progress-bar'); 
    const scrollTop = window.scrollY; // 卷動高度
    const docHeight = document.documentElement.scrollHeight - window.innerHeight; // 全部高度 \
    const progress = (scrollTop / docHeight) * 100; progressBar.style.height = progress + '%';
 });
 // ==========================================
    // Hero 主視覺自動輪播
    // ==========================================
    const slides = document.querySelectorAll('.hero-slide');
    const slideInterval = 5000; // 切換時間：5000毫秒 = 5秒 (你可以自己改)
    let currentSlide = 0;

    function nextSlide() {
        // 1. 移除目前圖片的 active 狀態
        slides[currentSlide].classList.remove('active');
        
        // 2. 計算下一張圖片的編號 (如果到最後一張了，就回到第一張，用餘數 % 來計算)
        currentSlide = (currentSlide + 1) % slides.length;
        
        // 3. 幫下一張圖片加上 active 狀態
        slides[currentSlide].classList.add('active');
    }

    // 設定定時器，每隔 slideInterval 的時間就執行一次 nextSlide 函式
    // 只有當圖片超過 1 張時才啟動輪播
    if (slides.length > 1) {
        setInterval(nextSlide, slideInterval);
    }
    // ==========================================
    // 變色龍背景特效 (Chameleon Background)
    // ==========================================
    const sections = document.querySelectorAll('section, header, footer');
    
    window.addEventListener('scroll', () => {
        // 取得視窗中間的位置
        const scrollPosition = window.scrollY + window.innerHeight / 2;

        sections.forEach(section => {
            // 算出這個區塊的頂部和底部位置
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            // 如果目前的捲動位置剛好在這個區塊內
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                
                // 1. 抓取該區塊設定的顏色
                const newColor = section.getAttribute('data-bg');
                const theme = section.getAttribute('data-theme');

                // 2. 改變 Body 背景色
                if (newColor) {
                    document.body.style.backgroundColor = newColor;
                }

                // 3. 切換文字顏色 (深色/淺色模式)
                if (theme === 'dark') {
                    document.body.classList.add('dark-mode');
                } else {
                    document.body.classList.remove('dark-mode');
                }
            }
        });
    });