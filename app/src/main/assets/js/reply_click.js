(function() {
    var btn = document.querySelector('[data-testid="tweetButton"]');
    var dlg = document.querySelector('[role="dialog"]');
    var ta = dlg && dlg.querySelector('textarea');
    if (!btn && ta) {
        var bs = Array.prototype.slice.call((ta.closest('form') || dlg).querySelectorAll('button')).filter(function(b) {
            return !b.getAttribute('aria-label') && (b.innerText || '').trim() && b.offsetParent !== null;
        });
        btn = bs[bs.length - 1];
    }
    if (!btn || btn.getAttribute('aria-disabled') === 'true' || btn.disabled) return 'no';
    btn.click();
    return 'clicked:' + (btn.innerText || '').trim().slice(0, 20);
})()
