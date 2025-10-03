const chk = document.getElementById('blueket');
const applyDark = dark => {
    document.body.classList[dark ? 'add' : 'remove']('darkmode');
    document.documentElement.classList[dark ? 'add' : 'remove']('darkmode');
    chk.checked = dark;
};

window.addEventListener('DOMContentLoaded', () => applyDark(localStorage.getItem('darkModeStatus') === 'true'));
chk.addEventListener('click', () => {
    const dark = chk.checked;
    applyDark(dark);
    localStorage.setItem('darkModeStatus', dark);
});
window.addEventListener('storage', e => {
    if(e.key === 'darkModeStatus') applyDark(e.newValue === 'true');
});