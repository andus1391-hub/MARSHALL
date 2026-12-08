const products = [{ name: 'ACTON IV BLACK', price: 470000 }, { name: 'ACTON IV CREAM', price: 470000 }, { name: 'STANMORE IV BLACK', price: 640000 }, { name: 'STANMORE IV CREAM', price: 640000 }];
const money = n => '₩ ' + n.toLocaleString('ko-KR');
document.querySelector('#product-grid').innerHTML = products.map((p, i) => `<article class="product"><button class="product-picture" data-product="${i}" aria-label="${p.name} 자세히 보기"><img src="./images/speaker/section3_img${i + 1}.png" alt="${p.name}" loading="lazy"><img class="hover" src="./images/speaker/section3_img${i + 1}_hover.png" alt="" loading="lazy"></button><div class="product-details"><h3>${p.name}</h3><p>${money(p.price)}</p><p class="type">블루투스, 홈 스피커</p><button class="buy" data-product="${i}">구매하기</button><button class="add" data-add="${i}">장바구니 담기</button></div></article>`).join('');
const hero = document.querySelector('.hero-track'), banner = document.querySelector('.hero-image'), left = document.querySelector('.rail-left'), right = document.querySelector('.rail-right'), hint = document.querySelector('.scroll-hint');


// const clamp = x => Math.min(1, Math.max(0, x)); const ease = x => x * x * (3 - 2 * x); let scheduled = false;
// function renderScroll() { scheduled = false; const p = clamp(-hero.getBoundingClientRect().top / (hero.offsetHeight - innerHeight)); const grow = ease(clamp(p / .56)), l = ease(clamp((p - .57) / .19)), r = ease(clamp((p - .79) / .19)); banner.style.transform = `scale(${.29 + .71 * grow})`; left.style.transform = `translateY(${(1 - l) * 110}%)`; left.style.opacity = l; right.style.transform = `translateY(${-(1 - r) * 110}%)`; right.style.opacity = r; hint.style.opacity = 1 - clamp(p / .18) }
// function queueScroll() { if (!scheduled) { scheduled = true; requestAnimationFrame(renderScroll) } } addEventListener('scroll', queueScroll, { passive: true }); addEventListener('resize', queueScroll); renderScroll();

const clamp = x => Math.min(1, Math.max(0, x));
const ease = x => x * x * (3 - 2 * x);

let current = 0;
let target = 0;
let scheduled = false;

function renderScroll() {
    current += (target - current) * 0.06;

    if (Math.abs(target - current) < 0.0001) {
        current = target;
    }

    const p = current;

    const grow = ease(clamp(p / 0.56));
    const l = ease(clamp((p - 0.50) / 0.32));
    const r = ease(clamp((p - 0.65) / 0.35));

    banner.style.transform =
        `scale(${0.29 + 0.71 * grow})`;

    left.style.transform =
        `translateY(${(1 - l) * 110}%)`;

    left.style.opacity = l;

    right.style.transform =
        `translateY(${-(1 - r) * 110}%)`;

    right.style.opacity = r;

    hint.style.opacity = 1 - clamp(p / 0.18);

    if (current !== target) {
        requestAnimationFrame(renderScroll);
    } else {
        scheduled = false;
    }
}

function queueScroll() {
    target = clamp(
        -hero.getBoundingClientRect().top /
        Math.max(1, hero.offsetHeight - innerHeight)
    );

    if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(renderScroll);
    }
}

addEventListener('scroll', queueScroll, { passive: true });
addEventListener('resize', queueScroll);

queueScroll();


let cart = []; try { const saved = JSON.parse(localStorage.getItem('marshall-cart') || '[]'); if (Array.isArray(saved)) cart = saved.filter(n => Number.isInteger(n) && products[n]) } catch { } const count = document.querySelector('#cart-count'); function updateCart() { count.textContent = cart.length; count.hidden = !cart.length; try { localStorage.setItem('marshall-cart', JSON.stringify(cart)) } catch { } } updateCart();
const modal = document.querySelector('#modal'), content = document.querySelector('#modal-content'); function open(html) { content.innerHTML = html; if (!modal.open) modal.showModal() } document.querySelector('.close').onclick = () => modal.close(); modal.addEventListener('click', e => { if (e.target === modal) { const r = modal.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close() } }); let toastTimer; function toast(message) { const t = document.querySelector('.toast'); t.textContent = message; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2800) }
function showCart() { open(`<h2>YOUR SOUND BAG</h2>${cart.length ? cart.map((id, n) => `<div class="modal-product"><img src="./images/speaker/section3_img${id + 1}.png" alt="${products[id].name}"><div>${products[id].name}<p>${money(products[id].price)}</p></div><button data-remove="${n}" aria-label="${products[id].name} 삭제">삭제</button></div>`).join('') + `<p>합계 ${money(cart.reduce((sum, id) => sum + products[id].price, 0))}</p><p>실제 주문은 공식 스토어에서 진행해 주세요.</p><a class="modal-link" href="https://www.marshall.com/kr/ko">공식 스토어 방문</a>` : '<p>장바구니가 비어 있습니다. 나만의 사운드를 찾아보세요.</p>'}`) }
document.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.add !== undefined) { cart.push(Number(b.dataset.add)); updateCart(); toast('장바구니에 담았습니다.') } if (b.dataset.remove !== undefined) { cart.splice(Number(b.dataset.remove), 1); updateCart(); showCart() } if (b.dataset.product !== undefined) { const i = Number(b.dataset.product), p = products[i]; open(`<h2>${p.name}</h2><img src="./images/speaker/section3_img${i + 1}.png" alt="${p.name}"><p>${money(p.price)} · 블루투스, 홈 스피커</p><p>실제 판매 여부 및 가격은 공식 스토어에서 확인해 주세요.</p><button class="modal-link" style="width:100%" data-add="${i}">장바구니 담기</button><a class="modal-link" href="https://www.marshall.com/kr/ko">공식 스토어에서 확인</a>`) } if (b.dataset.panel === 'cart') showCart(); if (b.dataset.panel === 'account') open('<h2>MY MARSHALL</h2><p>주문 내역과 계정 관리는 Marshall 공식 스토어에서 이용하실 수 있습니다.</p><a class="modal-link" href="https://www.marshall.com/kr/ko">공식 스토어 방문</a>'); if (b.dataset.panel === 'search') { open('<h2>FIND YOUR SOUND</h2><label for="search">제품 검색</label><input id="search" type="search" placeholder="ACTON, STANMORE, BLACK…"><div id="search-results"></div>'); const input = document.querySelector('#search'); input.addEventListener('input', () => { const matches = products.map((p, i) => ({ ...p, i })).filter(p => p.name.includes(input.value.trim().toUpperCase())); document.querySelector('#search-results').innerHTML = matches.length ? matches.map(p => `<button class="modal-product" data-product="${p.i}"><img src="./images/speaker/section3_img${p.i + 1}.png" alt=""><span>${p.name}<br>${money(p.price)}</span></button>`).join('') : '<p>검색 결과가 없습니다.</p>' }); input.dispatchEvent(new Event('input')); input.focus() } if (b.dataset.category) open(`<h2>${b.dataset.category}</h2><p>${b.dataset.category} 컬렉션은 Marshall 공식 웹사이트에서 만나보세요.</p><a class="modal-link" href="https://www.marshall.com/kr/ko">컬렉션 보기</a>`); if (b.dataset.info) open(`<h2>${b.dataset.info}</h2><p>이 페이지는 디자인 시안을 구현한 사이트입니다. 장바구니는 이 브라우저에만 저장되며, 광고 및 분석 쿠키를 사용하지 않습니다.</p><p>Marshall 공식 서비스의 정책은 공식 웹사이트에서 확인할 수 있습니다.</p><a class="modal-link" href="https://www.marshall.com/kr/ko">공식 웹사이트 방문</a>`) });
document.querySelector('#newsletter').addEventListener('submit', e => { e.preventDefault(); open('<h2>STAY LOUD</h2><p>뉴스레터 구독은 Marshall 공식 사이트에서 신청해 주세요. 입력한 이메일은 이 사이트에서 전송하거나 저장하지 않습니다.</p><a class="modal-link" href="https://www.marshall.com/kr/ko">공식 뉴스레터 방문</a>') });



// TOP 버튼
const topBtn = document.querySelector('.top-btn');

function updateTopButton() {
    const heroBottom = document
        .querySelector('.hero-track')
        .getBoundingClientRect().bottom;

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

// 모바일 햄버거 메뉴
{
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

    // 메뉴 및 아이콘 선택 시 자동 닫기
    document.querySelectorAll(
        'header nav a, header nav button, .header-tools button'
    ).forEach(item => {
        item.addEventListener('click', () => {
            setMobileMenu(false);
        });
    });

    // PC 화면 전환 시 초기화
    window.addEventListener('resize', () => {
        if (window.innerWidth > 740) {
            setMobileMenu(false);
        }
    });
}