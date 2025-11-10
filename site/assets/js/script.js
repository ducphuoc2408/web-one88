// Small JS for mobile nav toggle and simple interactions
document.addEventListener('DOMContentLoaded', function () {
	var toggle = document.getElementById('navToggle');
	var nav = document.getElementById('mainNav');
	if (toggle && nav) {
		toggle.addEventListener('click', function () {
			if (nav.style.display === 'flex') {
				nav.style.display = 'none';
			} else {
				nav.style.display = 'flex';
				nav.style.flexDirection = 'column';
				nav.style.gap = '12px';
			}
		});
	}

	// update header UI based on session
	updateHeaderUI();
});

// --- helpers: hashing, storage, session ---
async function hashPassword(password) {
	var enc = new TextEncoder();
	var data = enc.encode(password);
	var hashBuffer = await crypto.subtle.digest('SHA-256', data);
	var hashArray = Array.from(new Uint8Array(hashBuffer));
	var hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
	return hashHex;
}

function getUsers() {
	try { return JSON.parse(localStorage.getItem('one88_users') || '[]'); }
	catch (e) { return []; }
}

function saveUsers(users) {
	localStorage.setItem('one88_users', JSON.stringify(users));
}

function findUserByIdentity(identity) {
	if (!identity) return null;
	identity = identity.toLowerCase();
	var users = getUsers();
	return users.find(u => (u.identity || '').toLowerCase() === identity) || null;
}

function createSession(identity) {
	localStorage.setItem('one88_session', JSON.stringify({ identity: identity, at: Date.now() }));
}

function clearSession() {
	localStorage.removeItem('one88_session');
}

function getSession() {
	try { return JSON.parse(localStorage.getItem('one88_session') || 'null'); }
	catch (e) { return null; }
}

function updateHeaderUI() {
	var session = getSession();
	var headerActions = document.querySelector('.header-actions');
	if (!headerActions) return;
	if (session && session.identity) {
		var user = findUserByIdentity(session.identity);
		var name = user ? (user.fullname || user.identity) : session.identity;
		headerActions.innerHTML = '';
		// icons (SVG)
		var searchSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 21l-4.35-4.35" stroke="#eaf4ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="11" cy="11" r="6" stroke="#eaf4ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
		headerActions.insertAdjacentHTML('beforeend', '<button class="icon-btn" aria-label="search">'+searchSvg+'</button>');
		var bellSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15 17H9a3 3 0 0 1-3-3V11a6 6 0 1 1 12 0v3a3 3 0 0 1-3 3z" stroke="#eaf4ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="#eaf4ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
		headerActions.insertAdjacentHTML('beforeend', '<button class="icon-btn" aria-label="notify">'+bellSvg+'</button>');
		// user menu
		var userMenu = document.createElement('div');
		userMenu.className = 'user-menu';
		
		// avatar with first letter
		var avatar = document.createElement('div');
		avatar.className = 'user-avatar';
		avatar.textContent = name.charAt(0).toUpperCase();
		userMenu.appendChild(avatar);

		// dropdown menu
		var dropdown = document.createElement('div');
		dropdown.className = 'user-dropdown';
		
		// user info section
		var userInfo = document.createElement('div');
		userInfo.className = 'user-info';
		var userName = document.createElement('div');
		userName.className = 'user-name';
		userName.textContent = name;
		userInfo.appendChild(userName);
		dropdown.appendChild(userInfo);

		// menu items
		var menuItems = [
			{ text: 'Thông tin cá nhân', href: '#profile' },
			{ text: 'Lịch sử giao dịch', href: '#history' },
			{ text: 'Đổi mật khẩu', href: '#change-password' },
			{ text: 'Đăng xuất', href: '#', onClick: function() { 
				clearSession(); 
				updateHeaderUI(); 
				location.href = 'index.html'; 
			}}
		];

		menuItems.forEach(function(item) {
			var link = document.createElement('a');
			link.href = item.href;
			link.textContent = item.text;
			if (item.onClick) {
				link.onclick = function(e) {
					e.preventDefault();
					item.onClick();
				};
			}
			dropdown.appendChild(link);
		});

		userMenu.appendChild(dropdown);
		headerActions.appendChild(userMenu);
	} else {
			headerActions.innerHTML = `
			<button class="icon-btn" aria-label="search">`+ '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 21l-4.35-4.35" stroke="#eaf4ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="11" cy="11" r="6" stroke="#eaf4ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' + `</button>
			<button class="icon-btn" aria-label="notify">`+ '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15 17H9a3 3 0 0 1-3-3V11a6 6 0 1 1 12 0v3a3 3 0 0 1-3 3z" stroke="#eaf4ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="#eaf4ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' + `</button>
			<a class="btn-login" href="login.html">Đăng Nhập</a>
			<a class="btn-register" href="register.html">Đăng Ký</a>
			<button id="navToggle" class="nav-toggle" aria-label="Mở menu">☰</button>
		`;
		// re-bind nav toggle after replacing header content
		var toggle = document.getElementById('navToggle');
		var nav = document.getElementById('mainNav');
		if (toggle && nav) {
			toggle.addEventListener('click', function () {
				if (nav.style.display === 'flex') { nav.style.display = 'none'; }
				else { nav.style.display = 'flex'; nav.style.flexDirection = 'column'; nav.style.gap = '12px'; }
			});
		}
	}
}

// --- UI helpers for forms ---
function showFormError(el, message) {
	var container = el.closest('.field') || el.parentNode;
	var prev = container.querySelector('.error-msg');
	if (prev) prev.remove();
	var div = document.createElement('div');
	div.className = 'error-msg';
	div.style.color = '#ffb4b4';
	div.style.fontSize = '13px';
	div.style.marginTop = '6px';
	div.textContent = message;
	container.appendChild(div);
}

function clearFormErrors(form) {
	var errors = form.querySelectorAll('.error-msg');
	errors.forEach(function (e) { e.remove(); });
}

// --- form handling: register & login with localStorage ---
document.addEventListener('submit', async function (e) {
	var form = e.target;
	if (form.id === 'loginForm') {
		e.preventDefault();
		clearFormErrors(form);
		var id = form.elements['identity'].value.trim();
		var pw = form.elements['password'].value;
		if (!id) { showFormError(form.elements['identity'], 'Vui lòng nhập số điện thoại hoặc email'); return; }
		if (!pw || pw.length < 6) { showFormError(form.elements['password'], 'Mật khẩu phải có ít nhất 6 ký tự'); return; }
		var user = findUserByIdentity(id);
		if (!user) { showFormError(form.elements['identity'], 'Tài khoản không tồn tại. Vui lòng đăng ký.'); return; }
		var h = await hashPassword(pw);
		if (h !== user.passwordHash) { showFormError(form.elements['password'], 'Mật khẩu không đúng'); return; }
		// success
		createSession(user.identity);
		updateHeaderUI();
		alert('Đăng nhập thành công');
		location.href = 'index.html';
	}
	if (form.id === 'registerForm') {
		e.preventDefault();
		clearFormErrors(form);
		var name = form.elements['fullname'].value.trim();
		var iden = form.elements['identity'].value.trim();
		var pw = form.elements['password'].value;
		var cpw = form.elements['confirm_password'].value;
		var agree = form.elements['agree'].checked;
		if (!name) { showFormError(form.elements['fullname'], 'Nhập họ và tên'); return; }
		if (!iden) { showFormError(form.elements['identity'], 'Nhập số điện thoại hoặc email'); return; }
		if (!pw || pw.length < 6) { showFormError(form.elements['password'], 'Mật khẩu phải có ít nhất 6 ký tự'); return; }
		if (pw !== cpw) { showFormError(form.elements['confirm_password'], 'Mật khẩu không khớp'); return; }
		if (!agree) { showFormError(form.elements['agree'], 'Bạn phải đồng ý với điều khoản'); return; }
		if (findUserByIdentity(iden)) { showFormError(form.elements['identity'], 'Tài khoản đã tồn tại. Vui lòng đăng nhập.'); return; }
		var h = await hashPassword(pw);
		var users = getUsers();
		users.push({ fullname: name, identity: iden, passwordHash: h });
		saveUsers(users);
		// auto-login after register
		createSession(iden);
		updateHeaderUI();
		alert('Đăng ký thành công');
		location.href = 'index.html';
	}
});