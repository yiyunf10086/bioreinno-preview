// 语言切换功能
const initLanguageSwitch = () => {
    const langButtons = document.querySelectorAll('.lang-btn');
    const currentLang = localStorage.getItem('preferred-lang') || 'en';
    
    // 设置初始语言
    setLanguage(currentLang);
    
    // 为语言切换按钮添加点击事件
    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            setLanguage(lang);
            localStorage.setItem('preferred-lang', lang);
        });
    });
};

// 设置语言
const setLanguage = (lang) => {
    // 更新按钮状态
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    
    // 更新所有双语元素
document.querySelectorAll('.bilingual').forEach(element => {
    element.querySelectorAll('.zh').forEach(zhEl => {
        zhEl.style.display = lang === 'zh'
            ? (zhEl.tagName === 'SPAN' ? 'inline' : 'block')
            : 'none';
    });

    element.querySelectorAll('.en').forEach(enEl => {
        enEl.style.display = lang === 'en'
            ? (enEl.tagName === 'SPAN' ? 'inline' : 'block')
            : 'none';
    });
});
    
    // 更新导航链接文本
    document.querySelectorAll('[data-zh][data-en]').forEach(element => {
        element.textContent = element.dataset[lang];
    });
    // 更新输入框和文本框的中英文提示
document.querySelectorAll(
    '[data-zh-placeholder][data-en-placeholder]'
).forEach(element => {
    element.placeholder = lang === 'zh'
        ? element.dataset.zhPlaceholder
        : element.dataset.enPlaceholder;
});
    
    // 更新输入框的中英文提示
document.querySelectorAll('[data-zh-placeholder]').forEach(el => {
    el.placeholder = lang === 'zh'
        ? el.dataset.zhPlaceholder
        : el.dataset.enPlaceholder;
});
    // 更新页面语言
    document.documentElement.lang = lang;

    // 更新联系页面的地图 (如果有)
    const zhMap = document.querySelector('.map-frame-zh');
    const enMap = document.querySelector('.map-frame-en');
    if(zhMap && enMap) {
        zhMap.style.display = lang === 'zh' ? '' : 'none';
        enMap.style.display = lang === 'en' ? '' : 'none';
    }
};

// 导航栏滚动效果
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');

    // 页面没有导航栏时直接退出，避免报错
    if (!navbar) return;

    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// 平滑滚动到锚点
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // 忽略空锚点，避免 querySelector('#') 报错
        if (!href || href === '#') {
            return;
        }

        const target = document.querySelector(href);

        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 移动端导航菜单 (带防抖)
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

const createMobileMenu = () => {
    const navbar = document.querySelector('.navbar');
    const navContainer = document.querySelector('.nav-container');
    const navLinks = document.querySelector('.nav-links');
    if (!navbar || !navContainer || !navLinks) return;

    let menuButton = document.querySelector('.mobile-menu-button');
    if (!menuButton) {
        menuButton = document.createElement('button');
        menuButton.className = 'mobile-menu-button';
        menuButton.innerHTML = '<i class="fas fa-bars"></i>';
        navContainer.appendChild(menuButton);
    }

    menuButton.onclick = () => {
        if (navLinks.style.display === 'none' || navLinks.style.display === '') {
            navLinks.style.display = 'flex';
            menuButton.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            navLinks.style.display = 'none';
            menuButton.innerHTML = '<i class="fas fa-bars"></i>';
        }
    };

    navLinks.querySelectorAll('a').forEach(link => {
        link.onclick = () => {
            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
                menuButton.innerHTML = '<i class="fas fa-bars"></i>';
            }
        };
    });

    if (window.innerWidth <= 768) {
        navLinks.style.display = 'none';
        menuButton.style.display = 'block';
        menuButton.innerHTML = '<i class="fas fa-bars"></i>';
    } else {
        navLinks.style.display = 'flex';
        menuButton.style.display = 'none';
        menuButton.innerHTML = '<i class="fas fa-bars"></i>';
    }
};

window.addEventListener('resize', debounce(createMobileMenu, 150));

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    initLanguageSwitch();
    createMobileMenu();
    
    // 添加新闻卡片的悬停效果
    const newsItems = document.querySelectorAll('.news-item');
    newsItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-5px)';
            item.style.transition = 'transform 0.3s ease';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0)';
        });
    });

    // 语言切换时同步 BackToTop 按钮显示 (来自原 index.html 内联逻辑)
    function setTopBtnLang(lang) {
        document.querySelectorAll('.back-to-top-btn.bilingual').forEach(function(el){
            var zh = el.querySelector('.zh');
            var en = el.querySelector('.en');
            if(zh && en) {
                zh.style.display = lang === 'zh' ? 'block' : 'none';
                en.style.display = lang === 'en' ? 'block' : 'none';
            }
        });
    }
    document.querySelectorAll('.lang-btn').forEach(function(btn){
        btn.addEventListener('click', function(){
            var lang = btn.dataset.lang;
            setTopBtnLang(lang);
        });
    });
    var initialLang = localStorage.getItem('preferred-lang') || 'en';
    setTopBtnLang(initialLang);

    // 人才招聘页职位筛选逻辑
    const filterBtns = document.querySelectorAll('.filter-btn');
    const jobCards = document.querySelectorAll('.job-card');
    if (filterBtns.length > 0 && jobCards.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                jobCards.forEach(card => {
                    if (filter === 'all' || card.getAttribute('data-category') === filter) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // 申请按钮提示逻辑
    const applyBtns = document.querySelectorAll('.apply-btn');
    if (applyBtns.length > 0) {
        applyBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                alert('感谢您的关注！请将简历发送至 hr@bioreainn.com，我们会尽快与您联系。');
            });
        });
    }

    // 合作伙伴分类筛选功能
    const categoryBtns = document.querySelectorAll('.category-btn');
    const partnerCards = document.querySelectorAll('.partner-card');
    if (categoryBtns.length > 0 && partnerCards.length > 0) {
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const category = this.dataset.category;
                
                // 更新按钮状态
                categoryBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                // 筛选合作伙伴卡片
                partnerCards.forEach(card => {
                    if (category === 'all' || card.dataset.category === category) {
                        card.style.display = 'block';
                        card.style.animation = 'fadeIn 0.5s ease-in';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
        
        // 动态添加淡入动画样式
        if (!document.getElementById('fadeInStyle')) {
            const style = document.createElement('style');
            style.id = 'fadeInStyle';
            style.textContent = `
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `;
            document.head.appendChild(style);
        }
    }
});

// 返回顶部按钮逻辑
window.addEventListener('scroll', function() {
    const btn = document.getElementById('backToTopBtn');
    if (!btn) return;
    if (window.scrollY > 300) {
        // 使用 block 对应 index.html 原逻辑
        btn.style.display = 'block';
    } else {
        btn.style.display = 'none';
    }
});
document.getElementById('backToTopBtn')?.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


// 图片点击放大功能
(function(){
  // 创建modal元素
  var modal = document.createElement('div');
  modal.id = 'image-modal';
  modal.style.display = 'none';
  modal.innerHTML = '<div class="image-modal-backdrop"></div><div class="image-modal-content"><img id="image-modal-img" src="" alt=""><span class="image-modal-close">&times;</span></div>';
  document.body.appendChild(modal);

  var modalImg = document.getElementById('image-modal-img');
  var closeBtn = modal.querySelector('.image-modal-close');
  var backdrop = modal.querySelector('.image-modal-backdrop');

  function openModal(src, alt) {
    modal.style.display = 'flex';
    modalImg.src = src;
    modalImg.alt = alt || '';
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.style.display = 'none';
    modalImg.src = '';
    document.body.style.overflow = '';
  }
  closeBtn.onclick = closeModal;
  backdrop.onclick = closeModal;
  modal.onclick = function(e){ if(e.target === modal) closeModal(); };
  document.addEventListener('keydown', function(e){
    if(modal.style.display === 'flex' && (e.key === 'Escape' || e.keyCode === 27)) closeModal();
  });

  // 委托所有zoomable-image图片
  document.addEventListener('click', function(e){
    var t = e.target;
    if(t.classList && t.classList.contains('zoomable-image')){
      openModal(t.src, t.alt);
    }
  });
})(); 



/* =========================================
   BIOREINNOVATION - EMAIL OPTIONS
   No third-party form service required
========================================= */

(function () {

    const RECIPIENT = "info@bioreainn.com";

    // 创建邮件选择窗口
    function showInquiryEmailOptions(subject, body) {

        // 避免重复打开
        document.getElementById("inquiryEmailModal")?.remove();

        // 添加样式
        if (!document.getElementById("inquiryEmailStyle")) {
            const style = document.createElement("style");
            style.id = "inquiryEmailStyle";

            style.textContent = `
                #inquiryEmailModal {
                    position: fixed;
                    inset: 0;
                    z-index: 99999;
                    background: rgba(12, 35, 57, .55);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    padding: 20px;
                }

                .inquiry-email-box {
                    background: white;
                    width: 100%;
                    max-width: 470px;
                    padding: 32px;
                    border-radius: 18px;
                    box-shadow: 0 15px 50px rgba(0,0,0,.18);
                    position: relative;
                    color: #203247;
                }

                .inquiry-email-box h2 {
                    margin: 0 0 10px;
                    font-size: 23px;
                }

                .inquiry-email-box p {
                    color: #718399;
                    font-size: 14px;
                    line-height: 1.6;
                }

                .inquiry-email-options {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 12px;
                    margin-top: 24px;
                }

                .inquiry-email-options button {
                    padding: 16px 10px;
                    border: 1px solid #d8e6f2;
                    border-radius: 12px;
                    background: #f7fbfe;
                    color: #287fbd;
                    font-size: 15px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: .2s;
                }

                .inquiry-email-options button:hover {
                    background: #eaf6fc;
                    border-color: #2697c7;
                    transform: translateY(-2px);
                }

                .inquiry-email-close {
                    position: absolute;
                    top: 15px;
                    right: 18px;
                    border: none;
                    background: none;
                    font-size: 25px;
                    cursor: pointer;
                    color: #8193a5;
                }

                .inquiry-email-status {
                    min-height: 22px;
                    text-align: center;
                    margin-top: 15px;
                    font-size: 13px;
                }

                @media(max-width: 480px) {
                    .inquiry-email-box {
                        padding: 25px 20px;
                    }
                }
            `;

            document.head.appendChild(style);
        }

        // 创建窗口
        const modal = document.createElement("div");
        modal.id = "inquiryEmailModal";

        
modal.innerHTML = `
    <div class="inquiry-email-box">

        <button class="inquiry-email-close"
                type="button"
                aria-label="Close">×</button>

        <h2>Send Your Inquiry</h2>

        <p>
            Please choose your preferred email application.
            Your inquiry will be prepared automatically.
        </p>

        <div class="inquiry-email-options">

            <button type="button" data-method="gmail">
    <svg width="26" height="26" viewBox="0 0 48 48"
         style="vertical-align:middle;margin-right:8px;">
        <path fill="#4285F4" d="M5 13 L5 36 Q5 40 9 40 H13 V20Z"/>
        <path fill="#EA4335" d="M5 13 L24 27 L43 13 Q43 8 38 9 L24 19 L10 9 Q5 8 5 13Z"/>
        <path fill="#34A853" d="M35 20 V40 H39 Q43 40 43 36 V13Z"/>
        <path fill="#FBBC04" d="M5 13 L13 20 V40 H9 Q5 40 5 36Z"/>
    </svg>
    Gmail
</button>

            <button type="button" data-method="outlook">
                <img src="https://img.icons8.com/color/48/microsoft-outlook-2019.png"
                     alt="Outlook" class="email-platform-logo">
                Outlook
            </button>

            <button type="button" data-method="163">
    <span class="email-platform-icon email-163-logo">
    <strong>163</strong>
    <span class="email-163-desc">
        <b>网易免费邮</b>
        <small>mail.163.com</small>
    </span>
</span>
    163 Mail
</button>

            <button type="button" data-method="copy">
                <span class="email-platform-icon">▣</span>
                Copy Inquiry
            </button>

        </div>

        <div class="inquiry-email-status"
             aria-live="polite"></div>

        <p style="text-align:center;font-size:12px;">
            Recipient: ${RECIPIENT}
        </p>

    </div>
`;


        document.body.appendChild(modal);

        const close = () => modal.remove();

        modal.querySelector(".inquiry-email-close")
             .addEventListener("click", close);

        modal.addEventListener("click", function (event) {
            if (event.target === modal) close();
        });

        const status = modal.querySelector(
            ".inquiry-email-status"
        );

        const fullEmail =
            "To: " + RECIPIENT +
            "\nSubject: " + subject +
            "\n\n" + body;

        const encodedSubject = encodeURIComponent(subject);
        const encodedBody = encodeURIComponent(body);
        const encodedRecipient = encodeURIComponent(RECIPIENT);

        modal.querySelectorAll("[data-method]").forEach(button => {

            button.addEventListener("click", async function () {

                const method = this.dataset.method;

                if (method === "gmail") {

                    const url =
                        "https://mail.google.com/mail/?view=cm&fs=1" +
                        "&to=" + encodedRecipient +
                        "&su=" + encodedSubject +
                        "&body=" + encodedBody;

                    window.open(url, "_blank");

                } else if (method === "outlook") {

                    const url =
                        "https://outlook.office.com/mail/deeplink/compose" +
                        "?to=" + encodedRecipient +
                        "&subject=" + encodedSubject +
                        "&body=" + encodedBody;

                    window.open(url, "_blank");

                } else if (method === "163") {

    window.open("https://mail.163.com/", "_blank");

} else if (method === "copy") {

                    try {

                        await navigator.clipboard.writeText(fullEmail);

                    } catch (error) {

                        const textarea =
                            document.createElement("textarea");

                        textarea.value = fullEmail;
                        document.body.appendChild(textarea);
                        textarea.select();

                        const copied =
                            document.execCommand("copy");

                        textarea.remove();

                        if (!copied) {
                            status.textContent =
                                "Copy failed. Please try again.";
                            return;
                        }
                    }

                    status.textContent =
                        "Inquiry copied! Paste it into your email.";

                    return;
                }

                status.textContent =
                    "Please review your email and click Send.";

            });

        });
    }


    // 初级表单提交
    function initBasicInquiry() {

        const form = document.getElementById(
            "basicInquiryForm"
        );

        if (!form || form.dataset.emailReady === "true") return;

        form.dataset.emailReady = "true";

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            const data = new FormData(form);

            const subject =
                "New Project Evaluation Inquiry - BioReinnovation";

            const body = `
NEW PROJECT EVALUATION INQUIRY

Contact Information
-------------------------
Work Email: ${data.get("email")}
First Name: ${data.get("firstName")}
Last Name: ${data.get("lastName")}
Company: ${data.get("company")}
Job Title: ${data.get("jobTitle") || "Not provided"}
Country / Region: ${data.get("country")}

Project Requirements
-------------------------
${data.get("description")}

Contact Consent: ${data.get("contact_consent")}

-------------------------
Submitted via BioReinnovation Website
            `;

            showInquiryEmailOptions(subject, body);

        });
    }


// =====================================
// ADVANCED TECHNICAL EVALUATION
// =====================================

function initAdvancedInquiry() {

    const form = document.getElementById("advancedInquiryForm");

    if (!form || form.dataset.emailReady === "true") return;

    form.dataset.emailReady = "true";

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const data = new FormData(form);

        const subject =
            "Advanced Technical Evaluation - BioReinnovation";

        const darRanges = data.getAll("darRange");

        const body = `
ADVANCED TECHNICAL EVALUATION

CONTACT INFORMATION
-------------------------
Work Email: ${data.get("email")}
First Name: ${data.get("firstName")}
Last Name: ${data.get("lastName")}
Company: ${data.get("company")}
Job Title: ${data.get("jobTitle") || "Not provided"}
Country / Region: ${data.get("country")}

SAMPLE INFORMATION
-------------------------
Sample Type: ${data.get("sampleType")}
Sample Quantity per Construct: ${data.get("sampleQuantity")}
Number of Constructs: ${data.get("constructNumber")}

TECHNICAL REQUIREMENTS
-------------------------
Preferred DAR Range: ${darRanges.join(", ") || "Not specified"}
Payload Type / Combination: ${data.get("payloadType") || "Not specified"}
Conjugation Requirements:
${data.get("conjugationRequirements") || "Not specified"}

PROJECT TIMELINE & READINESS
-------------------------
Timeline: ${data.get("timeline")}
NDA Readiness: ${data.get("ndaReadiness") || "Not specified"}
Material Transfer: ${data.get("materialTransfer") || "Not specified"}

ADDITIONAL INFORMATION
-------------------------
How did you hear about us?: ${data.get("source") || "Not specified"}

Anything Else:
${data.get("additionalInfo") || "Not specified"}

Contact Consent: ${data.get("contact_consent")}

-------------------------
Submitted via BioReinnovation Website
        `;

        showInquiryEmailOptions(subject, body);

    });
}


    if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", function() {
        initBasicInquiry();
        initAdvancedInquiry();
    });

} else {

    initBasicInquiry();
    initAdvancedInquiry();

}

})();

/* =====================================
   PROJECT EVALUATION FORM SWITCH
===================================== */

(function () {

    function initEvaluationFormSwitch() {

        const basicBtn = document.getElementById("basicFormBtn");
        const advancedBtn = document.getElementById("advancedFormBtn");

        const basicForm = document.getElementById("basicForm");
        const advancedForm = document.getElementById("advancedForm");

        const backBtn = document.getElementById("backToBasicBtn");

        if (!basicBtn || !advancedBtn || !basicForm || !advancedForm) {
            return;
        }

        // 显示初级表单
        function showBasicForm() {
            basicForm.hidden = false;
            advancedForm.hidden = true;

            basicBtn.classList.add("active");
            advancedBtn.classList.remove("active");
        }

        // 显示高级表单
        function showAdvancedForm() {
            basicForm.hidden = true;
            advancedForm.hidden = false;

            basicBtn.classList.remove("active");
            advancedBtn.classList.add("active");
        }

        basicBtn.addEventListener("click", showBasicForm);

        advancedBtn.addEventListener("click", showAdvancedForm);

        if (backBtn) {
            backBtn.addEventListener("click", showBasicForm);
        }

        // 默认显示初级表单
        showBasicForm();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initEvaluationFormSwitch);
    } else {
        initEvaluationFormSwitch();
    }

})();
/* =========================================================
   全站悬浮快捷咨询组件 (Quick Inquiry Widget)
   ========================================================= */

(function () {
    function initQuickInquiry() {

        if (document.getElementById('quickInquiry')) return;

        const widget = document.createElement('div');
        widget.id = 'quickInquiry';
        widget.hidden = true;

        widget.innerHTML = `
            <button type="button" class="quick-inquiry-btn"
                    aria-label="Quick Inquiry"
                    aria-expanded="false"
                    aria-controls="quickInquiryPanel">
                <i class="fas fa-comment-dots"></i>
            </button>

            <div class="quick-inquiry-panel" id="quickInquiryPanel">

                <div class="quick-inquiry-title bilingual">
                    <span class="zh">快捷咨询</span>
                    <span class="en">Quick Inquiry</span>
                </div>

                <form class="quick-inquiry-form">

                    <div>
                        <label class="bilingual">
                            <span class="zh">公司名称 *</span>
                            <span class="en">Company Name *</span>
                            <input type="text" name="company" required>
                        </label>
                    </div>

                    <div>
                        <label class="bilingual">
                            <span class="zh">联系人 *</span>
                            <span class="en">Contact Name *</span>
                            <input type="text" name="name" required>
                        </label>
                    </div>

                    <div>
                        <label class="bilingual">
                            <span class="zh">联系邮箱 *</span>
                            <span class="en">Work Email *</span>
                            <input type="email" name="email" required>
                        </label>
                    </div>

                    <div>
                        <label class="bilingual">
                            <span class="zh">服务需求 *</span>
                            <span class="en">Service of Interest *</span>
                            <select name="service" required>
                                <option value="">—</option>
                                <option value="MCLICK">MCLICK™</option>
                                <option value="UDAC">UDAC™</option>
                                <option value="HILT">HILT™</option>
                                <option value="DPAC">DPAC™</option>
                                <option value="Other">Other / 其他</option>
                            </select>
                        </label>
                    </div>

                    <div>
                        <label class="bilingual">
                            <span class="zh">项目需求描述</span>
                            <span class="en">Project Description</span>
                            <textarea name="message"></textarea>
                        </label>
                    </div>

                    <button type="submit"
                            class="quick-inquiry-submit bilingual">
                        <span class="zh">发送咨询</span>
                        <span class="en">Send Inquiry</span>
                    </button>

                    <div class="quick-inquiry-note bilingual">
                        <span class="zh">
                            点击后将打开您的邮件客户端，请确认后发送。
                        </span>
                        <span class="en">
                            Opens your email client for review and sending.
                        </span>
                    </div>

                </form>
            </div>
        `;

        document.body.appendChild(widget);

        const button = widget.querySelector('.quick-inquiry-btn');
        const form = widget.querySelector('.quick-inquiry-form');

        let closeTimer;

        function openPanel() {
            clearTimeout(closeTimer);
            widget.classList.add('is-open');
            button.setAttribute('aria-expanded', 'true');
        }

        function closePanel() {
            clearTimeout(closeTimer);
            widget.classList.remove('is-open');
            button.setAttribute('aria-expanded', 'false');
        }

        // 电脑端：鼠标悬停展开
        widget.addEventListener('mouseenter', function () {
            if (window.matchMedia('(hover: hover)').matches) {
                openPanel();
            }
        });

        widget.addEventListener('mouseleave', function () {
            closeTimer = setTimeout(function () {
                if (!widget.contains(document.activeElement)) {
                    closePanel();
                }
            }, 400);
        });

        // 点击按钮：兼容手机端
        button.addEventListener('click', function () {
            if (window.matchMedia('(hover: hover)').matches) {
                openPanel();
            } else if (widget.classList.contains('is-open')) {
                closePanel();
            } else {
                openPanel();
            }
        });

        // 点击弹窗外部关闭
        document.addEventListener('click', function (event) {
            if (!widget.contains(event.target)) {
                closePanel();
            }
        });

        // ESC 键关闭
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') {
                closePanel();
            }
        });

        // 首页首屏隐藏，其他页面始终显示
        const hero = document.querySelector('#home.hero-section');

        function updateVisibility() {
            widget.hidden = Boolean(
                hero && window.scrollY < 300
            );

            if (widget.hidden) {
                closePanel();
            }
        }

        window.addEventListener('scroll', updateVisibility, {
            passive: true
        });

        window.addEventListener('resize', updateVisibility);

        updateVisibility();

        // 邮件咨询
        form.addEventListener('submit', function (event) {
            event.preventDefault();

            const data = new FormData(form);

            const subject = 'New Project Inquiry - ' +
                data.get('company').replace(/[\r\n]/g, ' ');

            const body = [
                'Company: ' + data.get('company'),
                'Contact: ' + data.get('name'),
                'Email: ' + data.get('email'),
                'Service: ' + data.get('service'),
                '',
                'Project Description:',
                data.get('message')
            ].join('\r\n');

            window.location.href =
                'mailto:info@bioreainn.com' +
                '?subject=' + encodeURIComponent(subject) +
                '&body=' + encodeURIComponent(body);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initQuickInquiry);
    } else {
        initQuickInquiry();
    }
})();
/* =========================================
   新闻中心：新闻分类筛选功能
========================================= */

(function () {

    function initNewsFilter() {

        const newsGrid = document.querySelector(
            '.news-main .news-grid'
        );

        const filterButtons = document.querySelectorAll(
            '.news-main .news-filter-btn[data-filter]'
        );

        // 其他页面没有新闻筛选区域时直接退出
        if (!newsGrid || !filterButtons.length) return;

        const newsCards = newsGrid.querySelectorAll(
            '.news-card'
        );

        filterButtons.forEach(function (button) {

            button.addEventListener('click', function () {

                const filter = button.dataset.filter;

                // 更新按钮选中状态
                filterButtons.forEach(function (item) {
                    item.classList.remove('active');
                    item.setAttribute('aria-pressed', 'false');
                });

                button.classList.add('active');
                button.setAttribute('aria-pressed', 'true');

                let visibleCount = 0;

                // 根据分类显示对应新闻
                newsCards.forEach(function (card) {

                    const categories = (
                        card.dataset.category || ''
                    ).split(/\s+/);

                    const shouldShow =
                        filter === 'all' ||
                        categories.includes(filter);

                    card.hidden = !shouldShow;

                    if (shouldShow) {
                        visibleCount++;
                    }

                });

                // 全部新闻恢复原始布局
                if (filter === 'all') {

                    newsGrid.classList.remove('is-filtered');
                    newsGrid.removeAttribute('data-count');

                } else {

                    // 根据新闻数量自动调整布局
                    newsGrid.classList.add('is-filtered');
                    newsGrid.dataset.count = visibleCount;

                }

            });

        });

    }

    // 等待网页内容加载完成
    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            initNewsFilter
        );

    } else {

        initNewsFilter();

    }

})();
/* 首页抗体：随机方向漂动并在边界反弹 */
(function () {
    function initFloatingAntibody() {
        const antibody = document.getElementById('floating-antibody');

        // 其他页面没有抗体时，不执行
        if (!antibody) return;

        // 用户选择减少动态效果时，保持静止
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        // 允许移动的范围
        const limitX = 12;
        const limitY = 10;

        // 每秒移动速度
        const speed = 2;
        let angle = Math.random() * Math.PI * 2;
        let velocityX = Math.cos(angle) * speed;
        let velocityY = Math.sin(angle) * speed;

        let x = 0;
        let y = 0;
        let previousTime = null;
        let elapsed = 0;

        function animate(time) {
            if (previousTime === null) previousTime = time;

            // 避免切换标签页后位置突然跳动
            const delta = Math.min((time - previousTime) / 1000, 0.05);
            previousTime = time;
            elapsed += delta;

            x += velocityX * delta;
            y += velocityY * delta;

            // 碰到边界后反弹，并稍微改变方向
            if (x >= limitX || x <= -limitX) {
                x = Math.max(-limitX, Math.min(limitX, x));
                velocityX = x > 0 ? -Math.abs(velocityX) : Math.abs(velocityX);
                velocityY += (Math.random() - 0.5) * 1.5;
            }

            if (y >= limitY || y <= -limitY) {
                y = Math.max(-limitY, Math.min(limitY, y));
                velocityY = y > 0 ? -Math.abs(velocityY) : Math.abs(velocityY);
                velocityX += (Math.random() - 0.5) * 1.5;
            }

            // 保持移动速度稳定
            const currentSpeed = Math.hypot(velocityX, velocityY);
            if (currentSpeed > 0) {
                velocityX = velocityX / currentSpeed * speed;
                velocityY = velocityY / currentSpeed * speed;
            }

            // 左右轻轻摇摆，最大约 3 度
            const rotation = Math.sin(elapsed * Math.PI / 5) * 3;

            antibody.setAttribute(
                'transform',
                `translate(${x} ${y}) rotate(${rotation} 200 200)`
            );

            requestAnimationFrame(animate);
        }

        requestAnimationFrame(animate);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initFloatingAntibody);
    } else {
        initFloatingAntibody();
    }
})();