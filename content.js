// content.js

if (typeof window.catifyInitialized === 'undefined') {
    window.catifyInitialized = true;
    window.catifyOriginalImages = new Map(); // Store original srcs
    window.catifyObserver = null;
    window.catifyCount = 0;

    // Inject styles for fade animation
    const style = document.createElement('style');
    style.textContent = `
        .catify-fade-in {
            animation: catifyFadeIn 0.5s ease-in;
        }
        @keyframes catifyFadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
    `;
    document.head.appendChild(style);

    async function fetchCatImage() {
        try {
            const response = await fetch('https://api.thecatapi.com/v1/images/search');
            if (!response.ok) throw new Error('Network error');
            const data = await response.json();
            return data[0].url;
        } catch (error) {
            console.error('Catify Error fetching cat:', error);
            // Fallback cat image on error
            return 'https://cdn2.thecatapi.com/images/MTc3NDQ3NQ.jpg';
        }
    }

    async function replaceImage(img) {
        if (img.dataset.catified === 'true') return;

        // Save original source
        if (!window.catifyOriginalImages.has(img)) {
            // Keep track of the original srcset and src
            window.catifyOriginalImages.set(img, {
                src: img.src,
                srcset: img.srcset
            });
        }

        img.dataset.catified = 'true';
        img.style.opacity = '0.5'; // Loading state visual

        const catUrl = await fetchCatImage();
        
        img.src = catUrl;
        if (img.srcset) {
            img.srcset = ''; // Remove srcset so it doesn't override src
        }

        img.classList.add('catify-fade-in');
        img.style.opacity = '1';
        window.catifyCount++;
        
        // Remove animation class after it completes to allow it to run again if needed
        setTimeout(() => {
            img.classList.remove('catify-fade-in');
        }, 500);
        
        img.onerror = async () => {
             // If the cat image fails to load, try again once
             console.log("Cat image failed to load, retrying...");
             img.onerror = null; // Prevent infinite loop
             img.src = await fetchCatImage();
        };
    }

    window.catifyReplaceImages = async () => {
        window.catifyCount = 0;
        const images = document.querySelectorAll('img');
        
        // Process existing images
        const promises = Array.from(images).map(img => replaceImage(img));
        await Promise.all(promises);
        
        console.log(`Catified ${window.catifyCount} images!`);

        // Setup MutationObserver for images loaded via infinite scroll
        if (!window.catifyObserver) {
            window.catifyObserver = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.addedNodes) {
                        mutation.addedNodes.forEach((node) => {
                            if (node.tagName === 'IMG') {
                                replaceImage(node);
                            } else if (node.querySelectorAll) {
                                const newImages = node.querySelectorAll('img');
                                newImages.forEach(img => replaceImage(img));
                            }
                        });
                    }
                });
            });
            
            window.catifyObserver.observe(document.body, {
                childList: true,
                subtree: true
            });
        }
    };

    window.catifyRestoreImages = () => {
        // Disconnect observer if it exists
        if (window.catifyObserver) {
            window.catifyObserver.disconnect();
            window.catifyObserver = null;
        }

        window.catifyOriginalImages.forEach((original, img) => {
            img.src = original.src;
            if (original.srcset) {
                img.srcset = original.srcset;
            }
            delete img.dataset.catified;
            img.classList.add('catify-fade-in');
            setTimeout(() => {
                img.classList.remove('catify-fade-in');
            }, 500);
        });
        
        window.catifyCount = 0;
        console.log('Restored original images.');
    };
}
