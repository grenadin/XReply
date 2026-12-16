(function(text) {
    var dlg = document.querySelector('[role="dialog"]');
    var box = document.querySelector('[data-testid="tweetTextarea_0"]') || (dlg && dlg.querySelector('textarea'));
    if (!box) return 'nobox';
    box.focus();
    return document.execCommand('insertText', false, text) ? 'filled' : 'failed';
})(TEXT)
