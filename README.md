# Koulik Khamaru — academic website

Static site (no build step). Upload all files to the root of the GitHub Pages repository.

| File | What it holds |
|---|---|
| `index.html` | Home: photo, bio, links, news, research interests |
| `publications.html` | Publications with type filter, search, sort by type/year/topic, abstracts |
| `group.html` | PhD students, alumni, master's and undergraduate students |
| `teaching.html` | Courses taught |
| `style.css` | All styling, including light (default) and dark themes |
| `site.js` | Menu, footer, theme toggle, and the content lists (news, publications, students, courses) |
| `abstracts.js` | Paper abstracts from arXiv, keyed by arXiv id |
| `image1.jpg` | Profile photo |
| `cv.pdf` | Curriculum vitae |

To update content, edit the arrays in `site.js` (for example the `news` or `pubs` lists).
To add an abstract, add an entry to `abstracts.js` under the paper's arXiv id.
