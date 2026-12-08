/*
  script.js
  Shared JavaScript for cart alerts, team interactions, and contact form alerts.
*/


function addCart() {
    let count = Number(localStorage.getItem('8couture-cart-count') || 0);
    count += 1;
    localStorage.setItem('8couture-cart-count', String(count));
    showToast('Added to cart');
}

function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(showToast.timeout);
    showToast.timeout = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

function showRole(id, role) {
    const el = document.getElementById(id);
    if (el) {
        el.textContent = role;
    }
}

function setTeamHandlers() {
    const mapping = [
        ['role1', 'The CEO and brand visionary.'],
        ['role2', 'Leads design direction and storytelling.'],
        ['role3', 'Manages operations and client relationships.'],
        ['role4', 'Creates premium fashion collections.'],
        ['role5', 'Handles sales and customer service.'],
        ['role6', 'Runs marketing campaigns and growth.'],
        ['role7', 'Coordinates operations and admin support.']
    ];

    mapping.forEach(([id, text]) => {
        const el = document.getElementById(id);
        if (el) {
            el.textContent = text;
        }
    });
}

function attachTeamCardClicks() {
    const cards = document.querySelectorAll('[data-role-target][data-role-text]');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const targetId = card.getAttribute('data-role-target');
            const roleText = card.getAttribute('data-role-text');
            showRole(targetId, roleText);
        });
    });
}

function toggleNav() {
    const navLinks = document.querySelector('.nav-links');
    const toggle = document.querySelector('.nav-toggle');
    if (!navLinks || !toggle) return;
    const isOpen = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
}

document.addEventListener('DOMContentLoaded', function() {
    setTeamHandlers();
    attachTeamCardClicks();

    document.querySelectorAll('[data-add-cart]').forEach(button => {
        button.addEventListener('click', addCart);
    });

    document.querySelectorAll('form[action="https://api.web3forms.com/submit"]').forEach(form => {
        form.addEventListener('submit', async event => {
            event.preventDefault();
            const submit = form.querySelector('[type="submit"]');
            if (!submit) return;
            submit.disabled = true;
            submit.value = 'Sending...';

            try {
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: new FormData(form),
                    headers: { Accept: 'application/json' }
                });
                const result = await response.json();
                if (!response.ok || !result.success) throw new Error(result.message || 'Unable to send message');
                showToast('Thank you. Your message has been sent.');
                form.reset();
            } catch (error) {
                showToast(error.message || 'Unable to send message. Please try again.');
            } finally {
                submit.disabled = false;
                submit.value = 'Send Message';
            }
        });
    });

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.setAttribute('aria-current', 'page');
        }
    });

    const toggle = document.querySelector('.nav-toggle');
    if (toggle) {
        toggle.addEventListener('click', toggleNav);
    }
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            const navLinks = document.querySelector('.nav-links');
            const toggle = document.querySelector('.nav-toggle');
            if (navLinks && navLinks.classList.contains('open')) {
                navLinks.classList.remove('open');
                if (toggle) toggle.setAttribute('aria-expanded', 'false');
            }
        });
    });
});
