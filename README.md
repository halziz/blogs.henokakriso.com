# blogs.henokakriso.com

Independent static technical blog for Henok Arega Akriso / SERGIO.

Plain HTML, CSS, vanilla JavaScript and JSON. No build step. Deployable as its own GitHub Pages repository.

## Structure

```text
blogs.henokakriso.com/
├── index.html
├── CNAME
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── css/blogs.css
│   ├── js/blogs.js
│   ├── icons/
│   └── images/
├── data/
│   ├── posts.json
│   └── topics.json
└── posts/
    ├── boring-embedded-systems.html
    ├── physical-debugging.html
    ├── read-network-first.html
    ├── local-ai-boundaries.html
    └── documentation-is-product.html
```

## Content status

All five posts are sample content for layout evaluation. They are marked `SAMPLE POST | DEMONSTRATION CONTENT`, set to `noindex, nofollow`, and do not claim completed projects, measured results or personal field experience.

Do not publish personal experiences, project outcomes or technical measurements unless they are verified and can be supported.

## Add a real post

1. Create a post page under `posts/` using the existing layout.
2. Add a record to `data/posts.json` with a verified title, description, category and reading time.
3. Assign a real date only when it is known.
4. Remove the sample banner and `noindex` only after the post is real, reviewed and supported by evidence.
5. Add the post to `sitemap.xml`.
6. Add the post image under `assets/images/` with a useful `alt` description.

## Local preview

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000/`.

## Deployment

1. Create or use a GitHub repository for this subdomain.
2. Push this folder as the repository root.
3. Enable GitHub Pages for the deployment branch.
4. Set the custom domain to `blogs.henokakriso.com`.
5. Confirm `CNAME` contains exactly `blogs.henokakriso.com`.
6. Add a DNS `CNAME` record for `blogs` pointing to the GitHub Pages host, for example `<username>.github.io`.
7. Wait for DNS verification and enable HTTPS after certificate provisioning.
8. Verify the homepage, all five post pages, JSON loading and `Back to Portfolio`.

Do not claim the subdomain is live until DNS and GitHub Pages certificate provisioning are verified.
