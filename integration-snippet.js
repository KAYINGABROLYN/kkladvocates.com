// Paste this into your existing HTML (e.g. a <script> tag) and adjust BACKEND_URL
const BACKEND_URL = 'https://your-backend-url.com';

// Load blogs dynamically into #blog-container
async function loadBlogs() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/blogs`);
    const posts = await res.json();
    const container = document.getElementById('blog-container');
    container.innerHTML = '';
    posts.forEach(post => {
      const el = document.createElement('div');
      el.className = 'blog-card';
      el.innerHTML = `
        <div class="blog-image"><img src="${post.image}" alt="${post.title}"></div>
        <div class="blog-content">
          <div class="blog-meta"><span>${new Date(post.createdAt).toLocaleDateString()}</span><span>${post.category||''}</span></div>
          <h3>${post.title}</h3>
          <p>${post.excerpt||''}</p>
          <a href="#" class="btn" data-id="${post.id}">Read More</a>
        </div>
      `;
      container.appendChild(el);
    });
  } catch (err) {
    console.error('Could not load blogs', err);
  }
}

// Contact form submit example (assumes your form has id 'contact-form')
async function submitContactForm(form) {
  const data = Object.fromEntries(new FormData(form));
  const res = await fetch(`${BACKEND_URL}/api/contact`, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(data)
  });
  return res.json();
}
