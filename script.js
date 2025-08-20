// ==UserScript==
// @name         Anti-Popup para Sites
// @namespace    http://tampermonkey.net/
// @version      0.2.0
// @description  Bloqueia popups, redirects e anúncios intrusivos
// @author       User
// @match        *://*/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';
    
    window.open = function(url) {
        console.log('Popup bloqueado:', url);
        return null;
    };
    
    document.addEventListener('click', function(e) {
        const target = e.target.closest('a, button, div[onclick], span[onclick]');
        if (target) {
    
            if (target.target === '_blank' && target.href && 
                (target.href.includes('ad') || target.href.includes('popup') || 
                 target.href.includes('promo') || target.href.length < 10)) {
                e.preventDefault();
                e.stopPropagation();
                console.log('Link suspeito bloqueado:', target.href);
                return false;
            }
            
            const onclick = target.getAttribute('onclick');
            if (onclick && (onclick.includes('window.open') || onclick.includes('popup'))) {
                e.preventDefault();
                e.stopPropagation();
                target.removeAttribute('onclick');
                console.log('Onclick bloqueado:', onclick);
                return false;
            }
        }
    }, true);
    
    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;
    
    history.pushState = function(state, title, url) {
        if (url && (url.includes('ad') || url.includes('popup') || url.includes('redirect'))) {
            console.log('Redirect bloqueado:', url);
            return;
        }
        return originalPushState.apply(this, arguments);
    };
    
    history.replaceState = function(state, title, url) {
        if (url && (url.includes('ad') || url.includes('popup') || url.includes('redirect'))) {
            console.log('Replace state bloqueado:', url);
            return;
        }
        return originalReplaceState.apply(this, arguments);
    };
    
    window.addEventListener('beforeunload', function(e) {
        e.preventDefault();
        return undefined;
    }, true);
    
    function removeIntrusiveElements() {
        const selectors = [
            '[class*="popup"]',
            '[class*="modal"]',
            '[class*="overlay"]',
            '[id*="popup"]',
            '[id*="modal"]',
            '[id*="overlay"]',
            '.ad-container',
            '.advertisement',
            '[class*="ad-"]',
            '[id*="ad-"]',
            'div[style*="position: fixed"][style*="z-index"]',
            'div[style*="position: absolute"][style*="z-index: 999"]'
        ];
        
        selectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => {
                const rect = el.getBoundingClientRect();
                if ((rect.width > window.innerWidth * 0.8 || rect.height > window.innerHeight * 0.8) ||
                    (el.style.position === 'fixed' && el.style.zIndex > 1000)) {
                    el.remove();
                    console.log('Elemento intrusivo removido:', selector);
                }
            });
        });
    }
    
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.addedNodes.length > 0) {
                setTimeout(removeIntrusiveElements, 100);
            }
        });
    });
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            removeIntrusiveElements();
            observer.observe(document.body, { childList: true, subtree: true });
        });
    } else {
        removeIntrusiveElements();
        observer.observe(document.body, { childList: true, subtree: true });
    }
    
    setInterval(removeIntrusiveElements, 2000);
    
    document.addEventListener('focus', function(e) {
        if (e.target && (e.target.offsetWidth === 0 || e.target.offsetHeight === 0)) {
            e.target.blur();
        }
    }, true);
    
    console.log('Script anti-popup ativado!');
})();