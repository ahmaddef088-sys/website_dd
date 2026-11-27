/* ==========================================
   Luxury Real Estate JavaScript System
   Features: Dynamic Filtering, Custom Slider, Counters,
             Video Player, and WhatsApp Chat Widget
   ========================================== */

// --- 1. بيانات المشاريع العقارية (سهلة التعديل والإضافة) ---
const PROJECTS_DATA = [
    {
        id: 1,
        title: "فيلا الغروب المعاصرة",
        type: "villa",
        location: "الرياض، حي الملقا",
        price: "4,500,000",
        area: "480م²",
        rooms: "5 غرف نوم",
        baths: "6 دورات مياه",
        status: "جاهز للتسليم",
        statusClass: "ready",
        badge: "فيلا فاخرة",
        description: "تتميز فيلا الغروب بتصميمها المعماري المودرن المفتوح الذي يسمح بدخول الإضاءة الطبيعية طوال اليوم. تحتوي الفيلا على مسبح خاص مصمم بشكل فاخر، مجلس خارجي (ملحق)، صالة استقبال واسعة، تكييف مركزي بالكامل، ومطبخ مجهز بأحدث الأجهزة الذكية. تقع الفيلا في قلب حي الملقا الهادئ والراقي بالقرب من كافة الخدمات والمدارس العالمية.",
        // مسارات الصور المخصصة للمشروع
        images: [
            "images/projects/villa_sunset_1.jpg",
            "images/projects/villa_sunset_2.jpg",
            "images/projects/villa_sunset_3.jpg"
        ],
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-luxury-resort-with-swimming-pool-41484-large.mp4"
    },
    {
        id: 2,
        title: "شقق أوبال السكنية",
        type: "apartment",
        location: "جدة، حي الشاطئ",
        price: "1,850,000",
        area: "210م²",
        rooms: "3 غرف نوم",
        baths: "3 دورات مياه",
        status: "تحت الإنشاء",
        statusClass: "under-construction",
        badge: "شقة ذكية",
        description: "شقق أوبال السكنية توفر لك إطلالة بحرية ساحرة بفضل موقعها المتميز في حي الشاطئ بجدة. تم تجهيز الشقة بالكامل بأنظمة المنزل الذكي (Smart Home) للتحكم بالإضاءة والتكييف والأمان عن بُعد. يتميز المشروع بوجود مواقف خاصة تحت الأرض، ونادٍ صحي مشترك وصالة ألعاب رياضية مخصصة للسكان فقط.",
        images: [
            "images/projects/opal_apt_1.jpg",
            "images/projects/opal_apt_2.jpg",
            "images/projects/opal_apt_3.jpg"
        ],
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-kitchen-of-a-modern-apartment-40087-large.mp4"
    },
    {
        id: 3,
        title: "برج النخبة الإداري والفرص التجارية",
        type: "commercial",
        location: "الرياض، طريق الملك فهد",
        price: "14,000,000",
        area: "1,250م²",
        rooms: "مساحات مفتوحة",
        baths: "مجموعات متعددة",
        status: "متاح للاستثمار",
        statusClass: "invest",
        badge: "مكتب إداري",
        description: "مكاتب ومساحات تجارية فاخرة في برج النخبة الواقع على طريق الملك فهد مباشرة. يمثل هذا العقار فرصة استثمارية استثنائية للشركات الكبرى بفضل تصميمه المبتكر وخدماته المتكاملة، بما في ذلك خدمة الاستقبال الفندقي، غرف اجتماعات مشتركة مجهزة، مواقف سيارات واسعة، ونظام أمان متطور على مدار الساعة.",
        images: [
            "images/projects/nokhba_tower_1.jpg",
            "images/projects/nokhba_tower_2.jpg",
            "images/projects/nokhba_tower_3.jpg"
        ],
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-modern-office-interior-with-people-working-41908-large.mp4"
    },
    {
        id: 4,
        title: "فيلا هيفن الريفية الفخمة",
        type: "villa",
        location: "الخبر، حي الهدا",
        price: "5,200,000",
        area: "600م²",
        rooms: "6 غرف نوم",
        baths: "7 دورات مياه",
        status: "جاهز للتسليم",
        statusClass: "ready",
        badge: "قصر مصغر",
        description: "فيلا هيفن تجسد الرقي والهدوء بتصميمها المستوحى من الطراز الأندلسي العريق ممزوجاً باللمسات المودرن. تحتوي على حدائق شاسعة منسقة بعناية، شلال مائي صناعي، ديوانية تراثية خارجية، غرف مستقلة للخدم والسائقين، بالإضافة إلى جناح رئيسي (Master Suite) يحتوي على جاكوزي خاص وغرفة ملابس متسعة.",
        images: [
            "images/projects/villa_heaven_1.jpg",
            "images/projects/villa_heaven_2.jpg",
            "images/projects/villa_heaven_3.jpg"
        ],
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-swimming-pool-of-a-luxury-mansion-at-sunset-41481-large.mp4"
    },
    {
        id: 5,
        title: "شقة البنتاهاوس البانورامية",
        type: "apartment",
        location: "الرياض، حي الياسمين",
        price: "2,900,000",
        area: "350م²",
        rooms: "4 غرف نوم",
        baths: "4 دورات مياه",
        status: "جاهز للتسليم",
        statusClass: "ready",
        badge: "شقة بنتهاوس",
        description: "شقة بنتهاوس فاخرة في الطابق الأخير مع تراس خارجي واسع يطل على أفق مدينة الرياض. تحتوي الشقة على مطبخ مفتوح بتصميم أمريكي حديث، صالة سينما منزلية مجهزة، مصعد خاص يصل مباشرة للشقة، وموقفين مخصصين للسيارات تحت الأرض. تصميم داخلي راقٍ يعتمد على الرخام الطبيعي والأخشاب الثمينة.",
        images: [
            "images/projects/penthouse_1.jpg",
            "images/projects/penthouse_2.jpg",
            "images/projects/penthouse_3.jpg"
        ],
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-interior-with-minimalist-furniture-40089-large.mp4"
    },
    {
        id: 6,
        title: "مجمع المعارض والريادة التجاري",
        type: "commercial",
        location: "الدمام، حي الحزام الذهبي",
        price: "9,800,000",
        area: "850م²",
        rooms: "معارض مفتوحة",
        baths: "مرافق مشتركة",
        status: "تحت الإنشاء",
        statusClass: "under-construction",
        badge: "معارض تجارية",
        description: "مجمع تجاري مخصص للمعارض الراقية والمطاعم الفاخرة في موقع استراتيجي حيوي بحي الحزام الذهبي بالدمام. واجهات زجاجية واسعة تمنح المشاريع وضوحاً تاماً وعرضاً جذاباً. مساحات خارجية واسعة للجلسات المفتوحة ومواقف سيارات مخصصة للزوار لتجربة تسوق فريدة ومريحة.",
        images: [
            "images/projects/commercial_dammam_1.jpg",
            "images/projects/commercial_dammam_2.jpg",
            "images/projects/commercial_dammam_3.jpg"
        ],
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-exterior-of-a-modern-office-building-41909-large.mp4"
    }
];

// --- 2. إدارة الثوابت وعناصر DOM ---
const projectsContainer = document.getElementById("projects-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("search-input");
const filterTypeSelect = document.getElementById("filter-type-select");
const searchBtn = document.getElementById("search-btn");

// عناصر النافذة المنبثقة (Modal)
const projectModal = document.getElementById("project-modal");
const modalOverlay = projectModal.querySelector(".modal-overlay");
const modalCloseBtn = projectModal.querySelector(".modal-close");
const modalSlider = document.getElementById("modal-slider");
const sliderPrev = document.getElementById("slider-prev");
const sliderNext = document.getElementById("slider-next");
const sliderDotsContainer = document.getElementById("slider-dots");
const modalVideoWrapper = document.getElementById("modal-video-wrapper");
const modalVideo = document.getElementById("modal-video");
const videoOverlay = document.getElementById("video-overlay");

const modalBadge = document.getElementById("modal-project-badge");
const modalTitle = document.getElementById("modal-project-title");
const modalLocation = document.getElementById("modal-project-location");
const modalArea = document.getElementById("modal-spec-area");
const modalRooms = document.getElementById("modal-spec-rooms");
const modalBaths = document.getElementById("modal-spec-baths");
const modalPrice = document.getElementById("modal-spec-price");
const modalDesc = document.getElementById("modal-project-description");
const modalWhatsappBtn = document.getElementById("modal-whatsapp-btn");
const modalInquireBtn = document.getElementById("modal-inquire-btn");

// أرقام وإحصائيات الهيرو
const statNumbers = document.querySelectorAll(".stat-number");

// عناصر الهيدر والقائمة المتنقلة
const mainHeader = document.querySelector(".main-header");
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

// عناصر واتساب العائمة
const whatsappWidget = document.getElementById("whatsapp-widget");
const whatsappBtn = document.getElementById("whatsapp-btn");
const whatsappChatBox = document.getElementById("whatsapp-chat-box");
const chatClose = document.getElementById("chat-close");
const quickOptBtns = document.querySelectorAll(".quick-opt-btn");
const chatInput = document.getElementById("chat-input");
const chatSendBtn = document.getElementById("chat-send-btn");
const chatBody = whatsappChatBox.querySelector(".chat-body");
const unreadBadge = whatsappBtn.querySelector(".unread-badge");

// رقم واتساب الرسمي للشركة (يرجى تعديل هذا الرقم بالرقم الفعلي للعميل)
const COMPANY_WHATSAPP_NUMBER = "966500000000";

// متغيرات التحكم بالمعرض الداخلي
let currentProjectImages = [];
let currentSlideIndex = 0;


// --- 3. تهيئة وتشغيل الموقع ---
document.addEventListener("DOMContentLoaded", () => {
    // 1. عرض جميع المشاريع عند التحميل
    renderProjects(PROJECTS_DATA);
    
    // 2. تفعيل تأثير تدرج الهيدر عند التمرير
    window.addEventListener("scroll", handleHeaderScroll);
    
    // 3. تشغيل عداد الإحصائيات التلقائي
    startStatsCounter();
    
    // 4. إعداد منبه رسائل واتساب بعد 3 ثوانٍ للفت الانتباه
    setTimeout(() => {
        unreadBadge.style.display = "flex";
        unreadBadge.classList.add("pulse-ring");
    }, 3000);
});


// --- 4. دالة عرض وتصميم بطاقات المشاريع العقارية ديناميكياً ---
function renderProjects(projects) {
    projectsContainer.innerHTML = "";
    
    if (projects.length === 0) {
        projectsContainer.innerHTML = `
            <div class="loader">
                <i class="fa-solid fa-face-frown" style="font-size: 32px; color: var(--accent-color); display:block; margin-bottom:10px;"></i>
                لم نجد أي عقار يطابق معايير البحث الحالية. يرجى تجربة كلمات أخرى.
            </div>`;
        return;
    }
    
    projects.forEach((proj, idx) => {
        const card = document.createElement("div");
        card.className = "project-card";
        card.style.animationDelay = `${idx * 0.1}s`;
        
        card.innerHTML = `
            <div class="project-img-box">
                <span class="project-card-badge">${proj.badge}</span>
                <span class="project-card-status">${proj.status}</span>
                <img src="${proj.images[0]}" alt="${proj.title}" onerror="this.src='https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'">
            </div>
            <div class="project-card-content">
                <h3 class="project-card-title">${proj.title}</h3>
                <p class="project-card-location"><i class="fa-solid fa-location-dot"></i> ${proj.location}</p>
                <div class="project-card-specs">
                    <span><i class="fa-solid fa-maximize"></i> ${proj.area}</span>
                    <span><i class="fa-solid fa-bed"></i> ${proj.rooms.split(' ')[0]} غرف</span>
                    <span><i class="fa-solid fa-bath"></i> ${proj.baths.split(' ')[0]} حمام</span>
                </div>
                <div class="project-card-footer">
                    <div class="project-card-price">
                        <span>يبدأ من</span>
                        <strong>${proj.price} ر.س</strong>
                    </div>
                    <button class="project-card-btn" onclick="openProjectModal(${proj.id})">التفاصيل <i class="fa-solid fa-arrow-left"></i></button>
                </div>
            </div>
        `;
        
        projectsContainer.appendChild(card);
    });
}


// --- 5. نظام الفلترة والبحث الذكي للمشاريع ---
// فلترة عبر التبويبات (الأزرار العليا)
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        // إزالة الكلاس النشط من جميع الأزرار
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        const filterVal = btn.getAttribute("data-filter");
        
        // مزامنة التحديد مع قائمة الهيرو المنسدلة
        filterTypeSelect.value = filterVal === "all" ? "all" : filterVal;
        
        executeSearch();
    });
});

// فلترة وبحث بالزر الرئيسي
searchBtn.addEventListener("click", executeSearch);
searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        executeSearch();
    }
});

function executeSearch() {
    const textQuery = searchInput.value.trim().toLowerCase();
    
    // الحصول على الفلتر النشط من الأزرار أو القائمة المنسدلة
    const activeFilterBtn = document.querySelector(".filter-btn.active");
    let typeQuery = activeFilterBtn ? activeFilterBtn.getAttribute("data-filter") : "all";
    
    // إذا تغير الفلتر بالمنسدلة، نعتمد المنسدلة
    if (filterTypeSelect.value !== typeQuery) {
        typeQuery = filterTypeSelect.value;
        // تحديث حالة الأزرار لتطابق التحديد
        filterButtons.forEach(b => {
            if (b.getAttribute("data-filter") === typeQuery) {
                b.classList.add("active");
            } else {
                b.classList.remove("active");
            }
        });
    }
    
    const filtered = PROJECTS_DATA.filter(proj => {
        const matchesType = typeQuery === "all" || proj.type === typeQuery;
        const matchesText = proj.title.toLowerCase().includes(textQuery) || 
                            proj.location.toLowerCase().includes(textQuery) ||
                            proj.badge.toLowerCase().includes(textQuery);
        return matchesType && matchesText;
    });
    
    renderProjects(filtered);
    
    // التمرير التلقائي لقسم المشاريع لرؤية النتيجة بوضوح
    document.getElementById("projects").scrollIntoView({ behavior: 'smooth' });
}


// --- 6. نظام النافذة المنبثقة التفاعلية (Modal Lightbox) لمعلومات المشروع ---
function openProjectModal(id) {
    const proj = PROJECTS_DATA.find(p => p.id === id);
    if (!proj) return;
    
    currentProjectImages = proj.images;
    currentSlideIndex = 0;
    
    // 1. ملء البيانات النصية
    modalBadge.textContent = proj.badge;
    modalTitle.textContent = proj.title;
    modalLocation.textContent = proj.location;
    modalArea.textContent = proj.area;
    modalRooms.textContent = proj.rooms;
    modalBaths.textContent = proj.baths;
    modalPrice.textContent = `${proj.price} ر.س`;
    modalDesc.textContent = proj.description;
    
    // 2. تحديث رابط زر الواتساب الخاص بالاستفسار عن هذا العقار بالتحديد
    const encodedMsg = encodeURIComponent(`مرحباً شركة النخبة العقارية، أود الاستفسار عن عقار: (${proj.title}) المعروض بموقعكم بسعر يبدأ من ${proj.price} ر.س. في موقع: ${proj.location}.`);
    modalWhatsappBtn.href = `https://api.whatsapp.com/send?phone=${COMPANY_WHATSAPP_NUMBER}&text=${encodedMsg}`;
    
    // 3. بناء معرض الصور
    buildModalSlider();
    
    // 4. بناء وتشغيل الفيديو (إذا كان متوفراً)
    if (proj.videoUrl) {
        modalVideo.src = proj.videoUrl;
        modalVideoWrapper.style.display = "block";
        // إظهار واجهة التشغيل والغطاء
        videoOverlay.style.display = "flex";
        modalVideo.controls = false; // لا نظهر الكنترول إلا بعد التشغيل
    } else {
        modalVideoWrapper.style.display = "none";
        modalVideo.src = "";
    }
    
    // 5. تفعيل عرض النافذة
    projectModal.classList.add("active");
    document.body.style.overflow = "hidden"; // منع سكرول الخلفية
}

function closeProjectModal() {
    projectModal.classList.remove("active");
    document.body.style.overflow = "auto";
    
    // إيقاف تشغيل الفيديو نهائياً وتفريغ المصدر عند الإغلاق لتجنب تشغيله بالخلفية
    modalVideo.pause();
    modalVideo.src = "";
}

// إغلاق النافذة عند الضغط على زر الإغلاق أو على الخلفية الشفافة
modalCloseBtn.addEventListener("click", closeProjectModal);
modalOverlay.addEventListener("click", closeProjectModal);

// التحكم بالفيديو عند الضغط على غطاء التشغيل
videoOverlay.addEventListener("click", () => {
    videoOverlay.style.display = "none";
    modalVideo.controls = true;
    modalVideo.play();
});


// --- 7. منطق عمل معرض الصور (Slider) داخل الـ Modal ---
function buildModalSlider() {
    modalSlider.innerHTML = "";
    sliderDotsContainer.innerHTML = "";
    
    currentProjectImages.forEach((imgSrc, idx) => {
        // إنشاء شريحة الصورة
        const img = document.createElement("img");
        img.src = imgSrc;
        img.alt = `صورة المعرض ${idx + 1}`;
        // معالجة الخطأ بصورة افتراضية جميلة في حال لم تولد الصور بعد
        img.onerror = function() {
            this.src = 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80';
        };
        modalSlider.appendChild(img);
        
        // إنشاء نقاط الانتقال
        const dot = document.createElement("span");
        dot.className = `slider-dot ${idx === 0 ? 'active' : ''}`;
        dot.addEventListener("click", () => {
            goToSlide(idx);
        });
        sliderDotsContainer.appendChild(dot);
    });
    
    updateSliderPosition();
}

function goToSlide(idx) {
    currentSlideIndex = idx;
    updateSliderPosition();
}

function updateSliderPosition() {
    // الاتجاه بالبكسل يعتمد على اتجاه الصفحة RTL (موجب لليمين)
    // لذا يتم التمرير بنسبة مئوية موجبة في الـ RTL
    modalSlider.style.transform = `translateX(${currentSlideIndex * 100}%)`;
    
    // تحديث النقاط النشطة
    const dots = sliderDotsContainer.querySelectorAll(".slider-dot");
    dots.forEach((dot, idx) => {
        if (idx === currentSlideIndex) {
            dot.classList.add("active");
        } else {
            dot.classList.remove("active");
        }
    });
}

// التنقل عبر الأسهم
sliderPrev.addEventListener("click", () => {
    if (currentSlideIndex > 0) {
        currentSlideIndex--;
    } else {
        currentSlideIndex = currentProjectImages.length - 1; // الرجوع للنهاية
    }
    updateSliderPosition();
});

sliderNext.addEventListener("click", () => {
    if (currentSlideIndex < currentProjectImages.length - 1) {
        currentSlideIndex++;
    } else {
        currentSlideIndex = 0; // البدء من البداية
    }
    updateSliderPosition();
});


// --- 8. عداد الإحصائيات التفاعلي عند التمرير (Stats Counter) ---
function startStatsCounter() {
    const observerOptions = {
        root: null,
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumbers();
                observer.unobserve(entry.target); // تشغيل الحركة لمرة واحدة فقط
            }
        });
    }, observerOptions);
    
    const targetSection = document.querySelector(".hero-stats");
    if (targetSection) {
        observer.observe(targetSection);
    }
}

function animateNumbers() {
    statNumbers.forEach(num => {
        const target = +num.getAttribute("data-target");
        const duration = 2000; // مدة الحركة بالملي ثانية
        const increment = target / (duration / 16); // 16 مللي ثانية لكل إطار (60fps)
        
        let current = 0;
        
        const updateNumber = () => {
            current += increment;
            if (current < target) {
                num.textContent = Math.ceil(current);
                setTimeout(updateNumber, 16);
            } else {
                num.textContent = target;
            }
        };
        
        updateNumber();
    });
}


// --- 9. سلوك الهيدر والقائمة المتنقلة (Header and Navigation) ---
function handleHeaderScroll() {
    if (window.scrollY > 50) {
        mainHeader.classList.add("scrolled");
    } else {
        mainHeader.classList.remove("scrolled");
    }
}

// قائمة الجوال المتنقلة
menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    const icon = menuToggle.querySelector("i");
    if (navMenu.classList.contains("active")) {
        icon.className = "fa-solid fa-xmark";
    } else {
        icon.className = "fa-solid fa-bars";
    }
});

// إغلاق قائمة الموبايل بمجرد النقر على رابط التنقل داخلياً
const navLinks = navMenu.querySelectorAll("a");
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.querySelector("i").className = "fa-solid fa-bars";
        
        // جعل الرابط نشطاً بشكل فوري
        navLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
    });
});


// --- 10. صندوق محادثة واتساب العائم والمتقدم (Floating WhatsApp Widget) ---
// فتح وإغلاق الصندوق
whatsappBtn.addEventListener("click", () => {
    whatsappChatBox.classList.toggle("active");
    // إخفاء تنبيه الرسائل غير المقروءة عند الفتح لأول مرة
    unreadBadge.style.display = "none";
});

chatClose.addEventListener("click", () => {
    whatsappChatBox.classList.remove("active");
});

// الضغط على الخيارات السريعة وتوليد رسالة تفاعلية
quickOptBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const msgText = btn.getAttribute("data-msg");
        sendWhatsAppMessage(msgText);
    });
});

// زر الإرسال اليدوي أو عبر الضغط على Enter
chatSendBtn.addEventListener("click", () => {
    const text = chatInput.value.trim();
    if (text) {
        sendWhatsAppMessage(text);
        chatInput.value = "";
    }
});

chatInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        const text = chatInput.value.trim();
        if (text) {
            sendWhatsAppMessage(text);
            chatInput.value = "";
        }
    }
});

function sendWhatsAppMessage(messageText) {
    // 1. إضافة الرسالة محلياً في شاشة الدردشة المصغرة كرسالة مرسلة لجمالية التفاعل
    const timeNow = new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
    const msgElement = document.createElement("div");
    msgElement.className = "message sent";
    // إضافة تسيق الرسالة المرسلة في نظام CSS
    msgElement.innerHTML = `
        ${messageText}
        <span class="message-time" style="text-align:right;">${timeNow}</span>
    `;
    
    // تصميم الرسالة المرسلة بالـ CSS المباشر لضمان مظهرها
    msgElement.style.backgroundColor = "#d9fdd3";
    msgElement.style.color = "#1a202c";
    msgElement.style.alignSelf = "flex-end";
    msgElement.style.padding = "10px 14px";
    msgElement.style.fontSize = "13.5px";
    msgElement.style.borderRadius = "8px";
    msgElement.style.borderTopLeftRadius = "0";
    msgElement.style.maxWidth = "85%";
    msgElement.style.position = "relative";
    msgElement.style.boxShadow = "0 1px 2px rgba(0, 0, 0, 0.08)";
    
    // سهم الفقاعة للرسالة المرسلة
    const bubbleTail = document.createElement("style");
    bubbleTail.innerHTML = `
        .message.sent::after {
            content: '';
            position: absolute;
            top: 0;
            left: -8px;
            width: 0;
            height: 0;
            border-top: 8px solid #d9fdd3;
            border-right: 8px solid transparent;
        }
    `;
    document.head.appendChild(bubbleTail);
    msgElement.classList.add("sent");

    chatBody.appendChild(msgElement);
    chatBody.scrollTop = chatBody.scrollHeight;

    // 2. توجيه العميل لواتساب الفعلي مع الرسالة المكتوبة
    const encoded = encodeURIComponent(messageText);
    setTimeout(() => {
        window.open(`https://api.whatsapp.com/send?phone=${COMPANY_WHATSAPP_NUMBER}&text=${encoded}`, "_blank");
    }, 800); // تأخير بسيط جداً لإتاحة تجربة بصرية للمستخدم برؤية رسالته ترسل أولاً
}


// --- 11. إدارة النماذج والاشتراك في النشرة البريدية (Forms Management) ---
// نموذج التواصل الرئيسي
const mainContactForm = document.getElementById("main-contact-form");
const formSuccessMsg = document.getElementById("form-success-msg");

if (mainContactForm) {
    mainContactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // استخلاص البيانات لمحاكاة الإرسال
        const name = document.getElementById("form-name").value;
        const phone = document.getElementById("form-phone").value;
        const interest = document.getElementById("form-interest").value;
        const message = document.getElementById("form-message").value;
        
        console.log("تم استلام طلب عميل جديد:", { name, phone, interest, message });
        
        // إخفاء الفورم وإظهار رسالة النجاح
        mainContactForm.style.display = "none";
        formSuccessMsg.style.display = "flex";
        formSuccessMsg.style.opacity = 0;
        // تأثير ظهور ناعم
        setTimeout(() => {
            formSuccessMsg.style.transition = "opacity 0.5s ease";
            formSuccessMsg.style.opacity = 1;
        }, 50);
    });
}

// نموذج النشرة البريدية
const newsletterForm = document.getElementById("newsletter-form");
const newsletterSuccess = document.getElementById("newsletter-success");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        newsletterForm.style.display = "none";
        newsletterSuccess.style.display = "block";
    });
}
