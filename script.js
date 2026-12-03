const themeButton = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const themeLabel = document.querySelector('.theme-label');
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') document.documentElement.dataset.theme = 'dark';

function updateThemeButton() {
  const isDark = document.documentElement.dataset.theme === 'dark';
  themeIcon.textContent = isDark ? '☀' : '☾';
  themeLabel.textContent = isDark ? 'Dark' : 'Light';
  themeButton.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} theme`);
}

updateThemeButton();
themeButton.addEventListener('click', () => {
  const isDark = document.documentElement.dataset.theme === 'dark';
  if (isDark) {
    delete document.documentElement.dataset.theme;
    localStorage.setItem('theme', 'light');
  } else {
    document.documentElement.dataset.theme = 'dark';
    localStorage.setItem('theme', 'dark');
  }
  updateThemeButton();
});

document.querySelector('#year').textContent = new Date().getFullYear();
