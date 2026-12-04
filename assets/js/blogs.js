(function () {
  'use strict';

  var script = document.currentScript;
  var root = script && script.src ? script.src.replace(/assets\/js\/blogs\.js(?:\?.*)?$/, '') : '';

  function resolve(path) {
    if (!path) return '';
    if (/^(?:https?:)?\/\//.test(path) || path.charAt(0) === '/') return path;
    return root + path;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function initMenu() {
    var nav = document.querySelector('.nav');
    var button = document.getElementById('menuToggle');
    if (!nav || !button) return;
    button.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('.nav-links a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        button.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function meta(category, post) {
    var wrapper = el('div', 'paper-meta');
    wrapper.appendChild(el('span', null, category));
    wrapper.appendChild(el('span', 'status', 'SAMPLE POST'));
    wrapper.appendChild(el('span', null, post.readingTime));
    return wrapper;
  }

  function renderFeatured(post) {
    var mount = document.querySelector('[data-featured]');
    if (!mount || !post) return;
    mount.textContent = '';
    var link = el('a', 'featured');
    link.href = resolve(post.url);

    var media = el('div', 'featured-media');
    var image = el('img');
    image.src = resolve(post.image);
    image.alt = post.imageAlt || '';
    image.loading = 'eager';
    image.decoding = 'async';
    media.appendChild(image);
    media.appendChild(el('span', 'label', 'FEATURED NOTE'));

    var body = el('div', 'featured-body');
    body.appendChild(meta(post.category, post));
    body.appendChild(el('h3', null, post.title));
    body.appendChild(el('p', null, post.dek));
    body.appendChild(el('span', 'text-link', 'READ THE SAMPLE POST →'));

    link.appendChild(media);
    link.appendChild(body);
    mount.appendChild(link);
  }

  function renderPosts(posts) {
    var mount = document.querySelector('[data-posts]');
    if (!mount) return;
    mount.textContent = '';
    posts.forEach(function (post) {
      var link = el('a', 'post-card');
      link.href = resolve(post.url);
      var image = el('img');
      image.src = resolve(post.image);
      image.alt = post.imageAlt || '';
      image.loading = 'lazy';
      image.decoding = 'async';
      link.appendChild(image);

      var body = el('div', 'post-card-body');
      body.appendChild(meta(post.category, post));
      body.appendChild(el('h3', null, post.title));
      body.appendChild(el('p', null, post.dek));
      body.appendChild(el('span', 'text-link', 'READ NOTE →'));
      link.appendChild(body);
      mount.appendChild(link);
    });
    var count = document.querySelector('[data-post-count]');
    if (count) count.textContent = String(posts.length).padStart(2, '0') + ' NOTES';
  }

  function renderTopics(topics) {
    var mount = document.querySelector('[data-topics]');
    if (!mount) return;
    mount.textContent = '';
    topics.forEach(function (topic, index) {
      var row = el('div', 'topic-row');
      row.appendChild(el('span', 'label', String(index + 1).padStart(2, '0') + ' / TOPIC'));
      row.appendChild(el('h3', null, topic.label));
      row.appendChild(el('p', null, topic.description));
      row.appendChild(el('span', 'arrow', '↗'));
      mount.appendChild(row);
    });
  }

  function initProgress() {
    var body = document.querySelector('.article-body');
    var bar = document.querySelector('.progress span');
    if (!body || !bar) return;
    var update = function () {
      var start = body.offsetTop;
      var end = start + body.offsetHeight - window.innerHeight;
      var ratio = end > start ? (window.scrollY - start) / (end - start) : 0;
      bar.style.width = Math.min(100, Math.max(0, ratio * 100)) + '%';
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  function initToc() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.article-nav a'));
    if (!links.length) return;
    var sections = links.map(function (link) {
      return document.querySelector(link.getAttribute('href'));
    });
    var update = function () {
      var current = sections[0];
      sections.forEach(function (section) {
        if (section && section.getBoundingClientRect().top <= 150) current = section;
      });
      links.forEach(function (link) {
        link.style.color = current && link.getAttribute('href') === '#' + current.id ? 'var(--accent)' : '';
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function initShare() {
    var button = document.querySelector('[data-share]');
    if (!button) return;
    button.addEventListener('click', function () {
      var data = {
        title: document.title,
        text: document.querySelector('meta[name="description"]') ? document.querySelector('meta[name="description"]').content : document.title,
        url: window.location.href
      };
      if (navigator.share) {
        navigator.share(data).catch(function () {});
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(window.location.href).then(function () {
          button.textContent = 'Link copied';
          setTimeout(function () { button.textContent = 'Share post'; }, 1800);
        }).catch(function () {
          button.textContent = 'Copy unavailable';
        });
        return;
      }
      button.textContent = 'Copy the address bar';
    });
  }

  function boot() {
    initMenu();
    initProgress();
    initToc();
    initShare();

    fetch(root + 'data/posts.json')
      .then(function (response) {
        if (!response.ok) throw new Error('Posts unavailable');
        return response.json();
      })
      .then(function (data) {
        var posts = data && Array.isArray(data.posts) ? data.posts : [];
        var featured = posts.filter(function (post) { return post.featured; })[0] || posts[0];
        var rest = posts.filter(function (post) { return post !== featured; });
        renderFeatured(featured);
        renderPosts(rest);
      })
      .catch(function () {
        var mount = document.querySelector('[data-posts]');
        if (mount) {
          var link = el('a', 'text-link', 'Posts could not be loaded. Open the sample posts.');
          link.href = 'posts/boring-embedded-systems.html';
          mount.appendChild(link);
        }
      });

    fetch(root + 'data/topics.json')
      .then(function (response) {
        if (!response.ok) throw new Error('Topics unavailable');
        return response.json();
      })
      .then(function (data) {
        renderTopics(data && Array.isArray(data.topics) ? data.topics : []);
      })
      .catch(function () {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
