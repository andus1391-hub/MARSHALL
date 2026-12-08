const $ = s => document.querySelector(s); const $$ = s => [...document.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const video = $('video'); if (reduced) video.pause();
function videoState() { if (!$('.video-toggle')) return; $('.video-toggle').textContent = video.paused ? '▶' : 'Ⅱ'; $('.video-toggle').setAttribute('aria-label', video.paused ? '메인 영상 재생' : '메인 영상 일시 정지') }
if ($('.video-toggle')) $('.video-toggle').onclick = () => { video.paused ? video.play().catch(() => { }) : video.pause(); videoState() }; video.addEventListener('play', videoState); video.addEventListener('pause', videoState); videoState();
const count = $('.collection-count');
const observer = new IntersectionObserver(es => es.forEach(e => { if (count && e.isIntersecting) count.textContent = `0${$$('.collection-items article').indexOf(e.target) + 1} / 04` }), { rootMargin: '-25% 0px -40% 0px' }); $$('.collection-items article').forEach(e => observer.observe(e));
const horizontal = $('.horizontal'); let ticking = false; function updateScroll() { const r = horizontal.getBoundingClientRect(); const progress = Math.max(0, Math.min(1, -r.top / (horizontal.offsetHeight - innerHeight))); if (!reduced) $('.horizontal-track').style.transform = `translate3d(${-progress * 50}%,0,0)`; $$('[data-slide]').forEach((b, i) => b.setAttribute('aria-pressed', String(i === (progress > .5 ? 1 : 0)))); ticking = false } addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(updateScroll); ticking = true } }, { passive: true }); addEventListener('resize', updateScroll); updateScroll(); $$('[data-slide]').forEach(b => b.onclick = () => scrollTo({ top: scrollY + horizontal.getBoundingClientRect().top + Number(b.dataset.slide) * (horizontal.offsetHeight - innerHeight), behavior: 'smooth' }));
// const focus = $('#focus-main'); function showFocus(src, alt) { if (focus.getAttribute('src') === src) return; focus.src = src; focus.alt = alt; focus.style.animation = 'none'; requestAnimationFrame(() => focus.style.animation = 'fade .25s ease') }
const focus = $('#focus-main');

function showFocus(src, alt) {
    if (focus.getAttribute('src') === src) return;
    focus.src = src;
    focus.alt = alt;
}

$$('.focus-grid button').forEach(b => { const img = b.querySelector('img'); b.onmouseenter = b.onfocus = b.onclick = () => showFocus(img.getAttribute('src'), img.alt); });
// $('.focus-grid').onmouseleave = () => showFocus('images/section4_left.png', 'Willen II 크림 스피커');
// $('.focus-grid').addEventListener('focusout', e => { if (!$('.focus-grid').contains(e.relatedTarget)) showFocus('images/section4_left.png', 'Willen II 크림 스피커'); });
$('.focus-grid').onmouseleave = () => {
    showFocus('images/main/section4_left.png', 'Willen II 크림 스피커');
};
let paused = reduced;
function heritageState() {
    $('.heritage-track').classList.toggle('paused', paused);
    const button = $('#heritage-toggle');
    if (!button) return;
    button.textContent = paused ? '▶' : 'Ⅱ';
    button.setAttribute('aria-label', paused ? '헤리티지 자동 슬라이드 재생' : '헤리티지 자동 슬라이드 일시 정지');
}
if ($('#heritage-toggle')) $('#heritage-toggle').onclick = () => { paused = !paused; heritageState(); };
heritageState();

const dialog = $('dialog'); function openDialog(title, text) { dialog.querySelector('h2').textContent = title; dialog.querySelector('p').textContent = text; dialog.showModal() } $('.dialog-close').onclick = () => dialog.close(); dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close() } }); $('#detail-open').onclick = () => openDialog('WILLEN II', '17시간 이상의 무선 재생 시간.\n한번 충전으로 아침부터 늦은 밤까지 음악과 함께하세요.\n이 페이지는 Marshall 브랜드 메인 시안의 인터랙션 프로토타입입니다.'); $$('.legal').forEach(b => b.onclick = () => openDialog(b.dataset.title, '본 페이지는 디자인 시안의 구현 결과입니다. 회원가입, 구매 및 이메일 수집 기능은 연결되어 있지 않습니다.')); $('form').onsubmit = e => { e.preventDefault(); $('.form-message').textContent = '시안 미리보기입니다. 이메일은 수집되거나 전송되지 않습니다.' };

// 모바일 햄버거 메뉴
const mobileHeader = document.querySelector('header');
const menuToggle = document.querySelector('.menu-toggle');

function setMobileMenu(isOpen) {
    mobileHeader.classList.toggle('menu-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute(
        'aria-label',
        isOpen ? '메뉴 닫기' : '메뉴 열기'
    );
}

menuToggle.addEventListener('click', () => {
    setMobileMenu(
        !mobileHeader.classList.contains('menu-open')
    );
});

// 메뉴 선택 시 자동 닫기
document.querySelectorAll('header nav a').forEach(link => {
    link.addEventListener('click', () => {
        setMobileMenu(false);
    });
});

// PC 화면으로 전환 시 메뉴 초기화
window.addEventListener('resize', () => {
    if (window.innerWidth > 740) {
        setMobileMenu(false);
    }
});



// TOP 버튼
{
    const topBtn = document.querySelector('.top-btn');
    const mainHero = document.querySelector('.hero');

    function updateTopButton() {
        const heroBottom = mainHero.getBoundingClientRect().bottom;

        topBtn.classList.toggle('show', heroBottom <= 0);
    }

    window.addEventListener('scroll', updateTopButton, {
        passive: true
    });

    window.addEventListener('resize', updateTopButton);

    topBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    updateTopButton();
}

// 헤더 아이콘 팝업
{
    const products = [
        { name: 'ACTON IV BLACK', price: 470000 },
        { name: 'ACTON IV CREAM', price: 470000 },
        { name: 'STANMORE IV BLACK', price: 640000 },
        { name: 'STANMORE IV CREAM', price: 640000 }
    ];

    const money = n => '₩ ' + n.toLocaleString('ko-KR');

    const modal = document.querySelector('#modal');
    const content = document.querySelector('#modal-content');
    const count = document.querySelector('#cart-count');

    let cart = [];

    try {
        const saved = JSON.parse(
            localStorage.getItem('marshall-cart') || '[]'
        );

        if (Array.isArray(saved)) {
            cart = saved.filter(n =>
                Number.isInteger(n) && products[n]
            );
        }
    } catch {}

    function updateCart() {
        count.textContent = cart.length;
        count.hidden = !cart.length;

        try {
            localStorage.setItem(
                'marshall-cart',
                JSON.stringify(cart)
            );
        } catch {}
    }

    updateCart();

    function openModal(html) {
        content.innerHTML = html;

        if (!modal.open) {
            modal.showModal();
        }
    }

    // 팝업 닫기
    modal.querySelector('.dialog-close').onclick = () => {
        modal.close();
    };

    modal.addEventListener('click', e => {
        if (e.target === modal) {
            const r = modal.getBoundingClientRect();

            if (
                e.clientX < r.left ||
                e.clientX > r.right ||
                e.clientY < r.top ||
                e.clientY > r.bottom
            ) {
                modal.close();
            }
        }
    });

    // 장바구니
    function showCart() {
        openModal(`
            <h2>YOUR SOUND BAG</h2>
            ${cart.length ? cart.map((id, n) => `
                <div class="modal-product">
                    <img src="./images/speaker/section3_img${id + 1}.png"
                         alt="${products[id].name}">
                    <div>
                        ${products[id].name}
                        <p>${money(products[id].price)}</p>
                    </div>
                    <button data-remove="${n}">삭제</button>
                </div>
            `).join('') + `
                <p>합계 ${money(cart.reduce(
                    (sum, id) => sum + products[id].price, 0
                ))}</p>
                <p>실제 주문은 공식 스토어에서 진행해 주세요.</p>
                <a class="modal-link"
                   href="https://www.marshall.com/kr/ko">
                    공식 스토어 방문
                </a>
            ` : '<p>장바구니가 비어 있습니다. 나만의 사운드를 찾아보세요.</p>'}
        `);
    }

    // 검색
    function showSearch() {
        openModal(`
            <h2>FIND YOUR SOUND</h2>
            <label for="search">제품 검색</label>
            <input id="search" type="search"
                   placeholder="ACTON, STANMORE, BLACK…">
            <div id="search-results"></div>
        `);

        const input = modal.querySelector('#search');

        input.addEventListener('input', () => {
            const matches = products
                .map((p, i) => ({ ...p, i }))
                .filter(p =>
                    p.name.includes(
                        input.value.trim().toUpperCase()
                    )
                );

            modal.querySelector('#search-results').innerHTML =
                matches.length ? matches.map(p => `
                    <button class="modal-product"
                            data-product="${p.i}">
                        <img src="./images/speaker/section3_img${p.i + 1}.png"
                             alt="">
                        <span>
                            ${p.name}<br>${money(p.price)}
                        </span>
                    </button>
                `).join('') : '<p>검색 결과가 없습니다.</p>';
        });

        input.dispatchEvent(new Event('input'));
        input.focus();
    }

    // 헤더 아이콘 클릭
    document.querySelectorAll('#icon a[data-panel]')
        .forEach(link => {
            link.addEventListener('click', e => {
                e.preventDefault();
                setMobileMenu(false);

                if (link.dataset.panel === 'account') {
                    openModal(`
                        <h2>MY MARSHALL</h2>
                        <p>주문 내역과 계정 관리는 Marshall 공식 스토어에서 이용하실 수 있습니다.</p>
                        <a class="modal-link"
                           href="https://www.marshall.com/kr/ko">
                            공식 스토어 방문
                        </a>
                    `);
                }

                if (link.dataset.panel === 'cart') {
                    showCart();
                }

                if (link.dataset.panel === 'search') {
                    showSearch();
                }
            });
        });

    // 팝업 내부 상품 클릭
    modal.addEventListener('click', e => {
        const b = e.target.closest('button');
        if (!b) return;

        if (b.dataset.remove !== undefined) {
            cart.splice(Number(b.dataset.remove), 1);
            updateCart();
            showCart();
        }

        if (b.dataset.product !== undefined) {
            const i = Number(b.dataset.product);
            const p = products[i];

            openModal(`
                <h2>${p.name}</h2>
                <img src="./images/speaker/section3_img${i + 1}.png"
                     alt="${p.name}">
                <p>${money(p.price)} · 블루투스, 홈 스피커</p>
                <p>실제 판매 여부 및 가격은 공식 스토어에서 확인해 주세요.</p>
                <button class="modal-link"
                        style="width:100%" data-add="${i}">
                    장바구니 담기
                </button>
                <a class="modal-link"
                   href="https://www.marshall.com/kr/ko">
                    공식 스토어에서 확인
                </a>
            `);
        }

        if (b.dataset.add !== undefined) {
            cart.push(Number(b.dataset.add));
            updateCart();
            showCart();
        }
    });
}