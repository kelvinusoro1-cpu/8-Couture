/*
  script.js
  Shared JavaScript for cart alerts, team interactions, and contact form alerts.
*/


function addCart() {
    alert('Added to cart!');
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

function setSendMessageAlerts() {
    const forms = document.querySelectorAll('form[action="submit-form.php"]');
    forms.forEach(form => {
        form.addEventListener('submit', () => {
            alert('Your message is being sent. Thank you!');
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
    setSendMessageAlerts();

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
