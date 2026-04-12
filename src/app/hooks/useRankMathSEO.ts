import { useEffect } from 'react';
import { fetchRankMathHead } from '../lib/wordpress';

/**
 * Hook Client-side (Vite / React Router) để fetch và chèn Rank Math SEO head tags
 */
export function useRankMathSEO(wpUrl: string | null) {
  useEffect(() => {
    if (!wpUrl) return;

    let isMounted = true;

    async function loadSEO() {
      // 1. Lấy dữ liệu head từ Rank Math Headless 
      const headHtml = await fetchRankMathHead(wpUrl as string);
      if (headHtml && isMounted) {
        // 2. Parse HTML text thành DOM elements
        const parser = new DOMParser();
        const doc = parser.parseFromString(headHtml, 'text/html');

        // 3. Xoá các tag Rank Math cũ (dọn dẹp khi chuyển trang)
        document.querySelectorAll('[data-rm="true"]').forEach(el => el.remove());

        // 4. Chèn các meta tags mới vào document head
        Array.from(doc.head.children).forEach(node => {
          if (node.tagName === 'TITLE') {
            document.title = node.textContent || '';
          } else {
            // Loại bỏ một số thẻ không cần thiết hoặc gây lỗi
            if (node.tagName === 'SCRIPT' && node.innerHTML.includes('application/ld+json')) {
              // Có thể giữ hoặc bỏ Schema (tùy thích, ở đây ta giữ để tốt cho SEO)
              const clone = document.createElement('script');
              clone.type = 'application/ld+json';
              clone.className = 'yoast-schema-graph';
              clone.innerHTML = node.innerHTML;
              clone.setAttribute('data-rm', 'true');
              document.head.appendChild(clone);
            } else if (node.tagName === 'META' || node.tagName === 'LINK') {
              const clone = node.cloneNode(true) as HTMLElement;
              
              // Tìm xem đã có tag tương tự chưa (để tránh lặp từ SSR)
              const name = clone.getAttribute('name');
              const property = clone.getAttribute('property');
              const rel = clone.getAttribute('rel');
              
              let selector = '';
              if (name) selector = `meta[name="${name}"]`;
              else if (property) selector = `meta[property="${property}"]`;
              else if (rel) selector = `link[rel="${rel}"]`;
              
              if (selector) {
                const existing = document.head.querySelector(selector);
                if (existing && !existing.hasAttribute('data-rm')) {
                  // Ghi đè lên tag SSR hoặc xoá đi để chèn tag động
                  existing.remove();
                }
              }

              clone.setAttribute('data-rm', 'true');
              document.head.appendChild(clone);
            }
          }
        });
      }
    }

    loadSEO();

    return () => {
      isMounted = false;
      document.querySelectorAll('[data-rm="true"]').forEach(el => el.remove());
    };
  }, [wpUrl]);
}
