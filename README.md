# Responsive Internship Board

A responsive, accessible internship listing interface built with **HTML, CSS, and vanilla JavaScript**. No front-end framework is required.

## Features

- Search listings by role, domain, work mode, location, or skill.
- Filter listings by domain.
- Live result count and a helpful empty state.
- Error state if the JSON data cannot be loaded or has an invalid structure.
- Semantic landmarks, explicit form labels, skip link, visible keyboard focus, and live status announcements.
- Responsive layouts for mobile, tablet, and desktop.
- Internship cards are generated from reusable JSON data rather than hard-coded HTML.

## Project structure

```text
responsive-internship-board/
├── index.html
├── style.css
├── script.js
├── data/
│   └── internships.json
└── README.md
```

## Run locally

Browsers generally block `fetch()` from local files opened with `file://`. Start a small local server from this folder instead.

With Python:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Responsive test checklist

Use browser developer tools and test these viewport widths:

| Viewport | Expected layout |
|---|---|
| 360px | One card per row; filters stack vertically; no horizontal page scrolling |
| 768px | Two cards per row; filters use a compact two-column layout |
| 1024px and wider | Three cards per row; full filter row |

Also test:
- Search for `frontend`, `SQL`, and a term that does not exist.
- Select each domain and then select **All domains**.
- Clear filters using the reset button.
- Use Tab and Shift+Tab to reach the search field, domain filter, and reset button.
- Temporarily rename `data/internships.json` to confirm the error state appears, then restore it.

## Accessibility notes

- The page uses `header`, `main`, `section`, and `footer` landmarks with a logical heading order.
- Search and domain controls have visible labels.
- A skip link lets keyboard users bypass the header.
- Focus indicators are visible.
- Result updates are announced through `aria-live` regions.
- Reduced-motion preferences are respected.

## Data note

The included records are fictional sample data supplied for this assignment. They are not real job offers.

## Submission

Upload the complete project folder to one public GitHub repository (or another view-only hosting location) and submit that single link. For a GitHub repository, use **Add file → Upload files** to upload the project contents, then make the repository public.
