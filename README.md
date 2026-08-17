# KDM MASALA — Full Editable Website

## Architecture

```text
KDM_MASALA_FULL_SOURCE/
├── index.html                 # Home
├── products.html              # Full product catalogue
├── about.html                 # Brand / company story
├── quality.html               # Quality & credentials
├── contact.html               # Contact + enquiry form
├── assets/
│   ├── css/
│   │   └── main.css           # ALL website styling
│   ├── js/
│   │   └── main.js            # Header, footer, products, filters, form
│   ├── images/                # Add product / brand images here
│   └── icons/                 # Add icons / favicon here
└── README.md
```

## Page linking

```text
index.html
 ├── products.html
 ├── about.html
 ├── quality.html
 └── contact.html

products.html
 ├── index.html
 ├── about.html
 ├── quality.html
 └── contact.html

about.html
 ├── index.html
 ├── products.html
 ├── quality.html
 └── contact.html

quality.html
 ├── index.html
 ├── products.html
 ├── about.html
 └── contact.html

contact.html
 ├── index.html
 ├── products.html
 ├── about.html
 └── quality.html
```

## Fully editable

### Products
Edit the `products` array in:
`assets/js/main.js`

Each product supports:
- name
- type: `powder` or `blend`
- emoji / temporary visual
- tag
- description

### Branding
Edit CSS variables at the top of:
`assets/css/main.css`

### Contact
Edit:
- WhatsApp number
- email
- address
- company details

in:
`contact.html` and `assets/js/main.js`.

### Images
Put product images in:
`assets/images/`

Then replace the temporary `.pack` element in `main.js` with `<img src="assets/images/your-image.webp">`.

## GitHub Pages

1. Create a GitHub repository.
2. Upload the complete folder contents.
3. Keep `index.html` in repository root.
4. GitHub → Settings → Pages.
5. Source: Deploy from a branch.
6. Branch: `main`, folder: `/ (root)`.
7. Save.

No framework, npm, build system or server is required.

## Recommended production upgrades
- Real KDM pack images
- Official WhatsApp number
- Official email
- FSSAI number
- GST / Udyam details
- Product pack sizes and MRP
- Product detail pages
- Google Analytics
- Open Graph social preview image
- Favicon
- Privacy Policy / Terms pages
