(function(expected, mediaCount) {
    var path = location.pathname;
    if (path.indexOf('/login') >= 0 || path.indexOf('/flow/') >= 0) return 'login';
    if (!/^\/(intent|compose)\/(post|tweet)/.test(path)) return 'other:' + path;
    var norm = function(s) { return (s || '').replace(/\s+/g, ' ').trim(); };
    var dlg = document.querySelector('[role="dialog"]');
    var ta = dlg && dlg.querySelector('textarea');
    var boxes, btn, text;
    if (ta) {
        var form = ta.closest('form') || dlg;
        var bs = Array.prototype.slice.call(form.querySelectorAll('button')).filter(function(b) {
            return !b.getAttribute('aria-label') && norm(b.innerText) && b.offsetParent !== null;
        });
        btn = bs[bs.length - 1];
        if (!btn) return 'waiting:nobtn';
        if (!ta.value && !expected && mediaCount > 0) { var m0 = checkMedia(form); return m0 === 'ready' ? (btn.disabled ? 'waiting:disabled' : 'ready:now') : m0; }
        if (!ta.value) return 'waiting:empty';
        if (norm(ta.value) !== norm(expected)) return 'mismatch:' + JSON.stringify(norm(ta.value)) + ' vs ' + JSON.stringify(norm(expected));
        if (mediaCount > 0) { var m = checkMedia(form); if (m !== 'ready') return m; }
        if (btn.disabled) return 'waiting:disabled';
        return 'ready:now';
    } else {
        boxes = Array.prototype.slice.call(document.querySelectorAll('[data-testid="tweetTextarea_0"]'));
        btn = document.querySelector('[data-testid="tweetButton"]');
        if (!boxes.length || !btn) return 'waiting:' + (boxes.length ? '' : 'nobox') + (btn ? '' : 'nobtn');
        var texts = boxes.map(function(b) { return norm(b.innerText || b.textContent); });
        if (texts.indexOf(norm(expected)) < 0) {
            return texts.join('') === '' ? 'waiting:empty' : 'mismatch:' + JSON.stringify(texts) + ' vs ' + JSON.stringify(norm(expected));
        }
        if (mediaCount > 0) { var m2 = checkMedia(document.querySelector('[role="dialog"]') || document); if (m2 !== 'ready') return m2; }
    }
    if (btn.getAttribute('aria-disabled') === 'true' || btn.disabled) return 'waiting:disabled';
    return 'ready';

    function checkMedia(scope) {
        var att = scope.querySelector('[data-testid="attachments"]');
        var imgs = att ? att.querySelectorAll('img').length : scope.querySelectorAll('img[src^="blob:"]').length;
        var busy = !!scope.querySelector('[role="progressbar"]');
        if (imgs === 0 && !busy) return 'needmedia';
        if (imgs < mediaCount || busy) return 'waiting:upload';
        return 'ready';
    }
})(EXPECTED, MEDIA_COUNT)
