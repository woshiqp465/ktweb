// Preloader
loader();

function loader() {
  var blueket = document.querySelector('.preloader'),
      inner = document.querySelector('.preloader_inner');

  // 如果页面里没有 preloader 元素，直接退出
  if (!blueket || !inner) {
    return;
  }

  var w = 0,
      t = setInterval(function () {
        w = w + 1;
        inner.textContent = w + '%';

        if (w === 100) {
          blueket.classList.add('page-loaded');
          clearInterval(t);
          w = 0;
        }
      }, 20);
}
