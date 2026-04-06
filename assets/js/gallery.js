document.addEventListener('DOMContentLoaded', () => {
    const galleryContainer = document.getElementById('gallery-container');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // Make sure galleryImages is defined (from data.js)
    if (typeof galleryImages === 'undefined' || !galleryContainer) return;

    // Function to render images
    const renderImages = (filter) => {
        galleryContainer.innerHTML = ''; // clear current

        const filteredImages = filter === 'all' 
            ? galleryImages 
            : galleryImages.filter(img => img.category === filter);

        filteredImages.forEach(img => {
            const item = document.createElement('div');
            item.className = 'group relative overflow-hidden rounded-lg cursor-pointer h-80 fade-in-up';
            item.innerHTML = `
                <img src="${img.image}" alt="${img.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                    <h3 class="font-serif text-2xl text-white text-center px-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">${img.title}</h3>
                </div>
            `;
            galleryContainer.appendChild(item);
        });
    };

    // Initial render
    renderImages('all');

    // Filter logic
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            filterButtons.forEach(b => {
                b.classList.remove('bg-gold', 'text-dark', 'active');
                b.classList.add('text-gray-300', 'border-gray-600');
            });

            // Add active class to clicked
            btn.classList.add('bg-gold', 'text-dark', 'active');
            btn.classList.remove('text-gray-300', 'border-gray-600');

            const filter = btn.getAttribute('data-filter');
            renderImages(filter);
        });
    });
});
