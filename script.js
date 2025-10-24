document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initHero3D();
    initSmoothScroll();
    initBookingForm();
    initObserverAnimations();
});

function initNavbar() {
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function initHero3D() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    let angle = 0;

    function drawHero3D() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;

        ctx.save();
        ctx.translate(centerX, centerY);

        ctx.fillStyle = `rgba(139, 115, 85, 0.1)`;
        ctx.beginPath();
        ctx.arc(0, 0, 150, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(107, 142, 35, 0.3)`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 120, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 6; i++) {
            const x = Math.cos(angle + (i * Math.PI / 3)) * 150;
            const y = Math.sin(angle + (i * Math.PI / 3)) * 150;

            ctx.fillStyle = `rgba(212, 165, 116, ${0.3 + 0.3 * Math.sin(angle + i)})`;
            ctx.beginPath();
            ctx.arc(x, y, 15, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = `rgba(107, 142, 35, 0.5)`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(x, y, 15, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.strokeStyle = `rgba(212, 165, 116, ${0.4 + 0.2 * Math.sin(angle)})`;
        ctx.lineWidth = 2;
        for (let i = 0; i < 12; i++) {
            const startAngle = (i * Math.PI / 6) + angle;
            const endAngle = ((i + 1) * Math.PI / 6) + angle;
            const radius = 100;
            const x1 = Math.cos(startAngle) * radius;
            const y1 = Math.sin(startAngle) * radius;
            const x2 = Math.cos(endAngle) * radius;
            const y2 = Math.sin(endAngle) * radius;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        }

        ctx.fillStyle = `rgba(107, 142, 35, ${0.5 + 0.3 * Math.sin(angle * 2)})`;
        ctx.beginPath();
        ctx.arc(0, 0, 40, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🧘', 0, 0);

        ctx.restore();

        angle += 0.02;
        requestAnimationFrame(drawHero3D);
    }

    drawHero3D();

    window.addEventListener('resize', function() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    });
}

function initSmoothScroll() {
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
}

function openBooking() {
    document.getElementById('bookingModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeBooking() {
    document.getElementById('bookingModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

window.onclick = function(event) {
    const modal = document.getElementById('bookingModal');
    if (event.target === modal) {
        closeBooking();
    }
}

function initBookingForm() {
    const form = document.getElementById('bookingForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: form.children[0].value,
            email: form.children[1].value,
            phone: form.children[2].value,
            service: form.children[3].value,
            date: form.children[4].value,
            time: form.children[5].value
        };

        const whatsappMessage = `*طلب حجز جديد* 📅\n\n*الاسم:* ${formData.name}\n*البريد الإلكتروني:* ${formData.email}\n*الهاتف:* ${formData.phone}\n*الخدمة:* ${formData.service}\n*التاريخ:* ${formData.date}\n*الوقت:* ${formData.time}`;
        
        const encodedMessage = encodeURIComponent(whatsappMessage);
        const whatsappUrl = `https://api.whatsapp.com/send?phone=971505560933&text=${encodedMessage}&context=Afd5_FQw-zvnrHdllf1QiTFiOOAkk2cRokd4XvuQ_KdtNgJp0yuruGowTwlfTchc6LU-Razje4i_9SOXfBl2TEg3qEBqW5IOhOlTaAcRWvthMYX9FXEbHDLR5ZndDt4YDafo2Sug8SWJS9OPoyv0_nIcWg&source&app=facebook`;
        
        window.open(whatsappUrl, '_blank');
        
        form.reset();
        closeBooking();
    });
}

function initObserverAnimations() {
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

    document.querySelectorAll('.offer-card, .service-column, .contact-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

document.querySelectorAll('.book-offer-btn, .cta-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.width = '10px';
        ripple.style.height = '10px';
        ripple.style.background = 'rgba(255, 255, 255, 0.8)';
        ripple.style.borderRadius = '50%';
        ripple.style.pointerEvents = 'none';
        ripple.style.transform = 'scale(1)';
        ripple.style.animation = 'ripple 0.6s ease-out';

        this.parentElement.style.position = 'relative';
        this.parentElement.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);

        openBooking();
    });
});

const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(40);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

document.querySelectorAll('.service-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        const emoji = this.querySelector('::before');
        this.style.fontSize = '16px';
    });

    item.addEventListener('mouseleave', function() {
        this.style.fontSize = '15px';
    });
});
