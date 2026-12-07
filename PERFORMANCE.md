# Assignment 1.6 – Web Performance Report

## 1. Overview

This assignment focuses on improving the performance of the Frontend Lab React SPA using Lighthouse measurements, loading optimisations, and caching headers.

Testing was performed on the production build using the local Express server at `http://localhost:4000/`.

## 2. Key Concepts

### Critical Rendering Path

The critical rendering path is the sequence of steps a browser follows to download, process, and display a webpage. Optimising CSS, JavaScript, fonts, and images can help the browser display content faster.

### Core Web Vitals

- **LCP (Largest Contentful Paint):** Measures how quickly the main content becomes visible.
- **INP (Interaction to Next Paint):** Measures responsiveness to user interactions.
- **CLS (Cumulative Layout Shift):** Measures unexpected movement of page elements.

### Caching Layers

Caching stores resources so they do not need to be downloaded repeatedly. Browser caching, server caching, and CDN caching can reduce loading time and network requests.

## 3. Lighthouse Baseline Results

The initial Lighthouse test was performed before optimisation.

| Metric | Before |
|---|---:|
| Performance | 31 |
| Accessibility | 100 |
| Best Practices | 96 |
| SEO | 83 |
| FCP | 7.0 s |
| LCP | 12.1 s |
| TBT | 1,250 ms |
| CLS | 0 |
| Speed Index | 30.7 s |

The baseline was captured in one run.

## 4. Optimisations Implemented

### Lazy Loading

The application uses React lazy loading and Suspense for route components. This allows page code to be loaded when required instead of loading every route immediately.

### Skeleton Loading

A skeleton loading state was added to the Users page. It provides a visual placeholder while user data is loading.

### Font Preconnect

Preconnect hints were added in `index.html` for Google Fonts domains to allow the browser to establish early connections.

### Caching Headers

An Express server (`serve.js`) was created to serve the production build with different caching policies.

- HTML files use `Cache-Control: no-cache` so the browser can revalidate them.
- Hashed assets use `Cache-Control: public, max-age=31536000, immutable` so they can be cached for one year.

### Production Testing

The application was tested using the production build rather than the Vite development server.

## 5. Lighthouse Results After Optimisation

Three Lighthouse runs were performed using Mobile, Navigation, Slow 4G, and Moto G Power emulation.

| Metric | Run 1 | Run 2 | Run 3 | Median |
|---|---:|---:|---:|---:|
| Performance | 55 | 91 | 90 | **90** |
| FCP | 6.6 s | 2.7 s | 2.7 s | **2.7 s** |
| LCP | 9.0 s | 2.9 s | 3.0 s | **3.0 s** |
| TBT | 10 ms | 0 ms | 10 ms | **10 ms** |
| CLS | 0 | 0 | 0 | **0** |
| Speed Index | 20.3 s | 2.7 s | 2.7 s | **2.7 s** |

Median category scores:

- Performance: **90**
- Accessibility: **100**
- Best Practices: **100**
- SEO: **82**

The median Performance score improved from 31 to 90.

The first after-optimisation run was slower than the following two runs. Lighthouse scores can vary due to network conditions and caching.

## 6. Remaining Opportunities

The final Lighthouse report identified these opportunities:

- Reduce unused JavaScript (estimated savings: 161 KiB).
- Avoid long main-thread tasks.
- Add a meta description.
- Fix the invalid `robots.txt` configuration.

These are potential future improvements.

## 7. Conclusion

The optimisations improved the application's Lighthouse Performance score from 31 to a median of 90.

The work included lazy loading, skeleton loading, font preconnect hints, and caching headers through an Express production server.

Testing the production build helped measure the application's real loading behaviour more accurately.
## 6. Network Transfer Sizes

Measured using Chrome DevTools Network tab on the production server.

- Total transferred: 331 kB
- Total resources: 328 kB
- JavaScript transferred: 312 kB
- JavaScript resources: 310 kB
- Images transferred: 0.0 kB
- Image resources: 0.0 kB

No image resources were loaded during this homepage test.