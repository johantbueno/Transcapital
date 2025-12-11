// Testimonials slider for Transcapital Grupo

let testimonials = [];
let splideInstance = null;

// Load testimonials from JSON
async function loadTestimonials() {
    try {
        const response = await fetch('data/testimonials.json');
        if (response.ok) {
            testimonials = await response.json();
        } else {
            // Fallback testimonials
            testimonials = [
                {
                    id: 1,
                    name: "Carlos Rodríguez",
                    service: "Préstamo Vehicular",
                    rating: 5,
                    comment: "Excelente servicio, aprobación inmediata y las tasas de interés son muy competitivas. El proceso fue rápido y sin complicaciones.",
                    image: "resources/testimonial-1.jpg",
                    date: "2024-11-15"
                },
                {
                    id: 2,
                    name: "María González",
                    service: "Gestión de Activos",
                    rating: 5,
                    comment: "Transcapital me ayudó a organizar mis finanzas y crecer mis inversiones. El equipo es muy profesional y siempre disponible.",
                    image: "resources/testimonial-2.jpg",
                    date: "2024-10-28"
                },
                {
                    id: 3,
                    name: "José Martínez",
                    service: "Préstamo Personal",
                    rating: 4,
                    comment: "Muy buena atención al cliente. Resolvieron todas mis dudas y me dieron las mejores opciones según mi situación.",
                    image: "resources/testimonial-3.jpg",
                    date: "2024-11-02"
                }
            ];
        }
        
        renderTestimonials();
        initializeSlider();
    } catch (error) {
        console.error('Error loading testimonials:', error);
        // Use fallback testimonials
        testimonials = [
            {
                id: 1,
                name: "Carlos Rodríguez",
                service: "Préstamo Vehicular",
                rating: 5,
                comment: "Excelente servicio, aprobación inmediata y las tasas de interés son muy competitivas.",
                image: "resources/testimonial-1.jpg",
                date: "2024-11-15"
            }
        ];
        renderTestimonials();
        initializeSlider();
    }
}

// Render testimonials
function renderTestimonials() {
    const testimonialsList = document.getElementById('testimonialsList');
    if (!testimonialsList) return;
    
    testimonialsList.innerHTML = testimonials.map(testimonial => `
        <li class="splide__slide">
            <div class="testimonial-card mx-4">
                <div class="flex items-center mb-6">
                    <img src="${testimonial.image}" alt="${testimonial.name}" class="w-16 h-16 rounded-full object-cover mr-4">
                    <div>
                        <h4 class="font-bold text-gray-900">${testimonial.name}</h4>
                        <p class="text-gray-600">${testimonial.service}</p>
                        <div class="flex items-center mt-1">
                            ${generateStars(testimonial.rating)}
                            <span class="ml-2 text-sm text-gray-500">${formatDate(testimonial.date)}</span>
                        </div>
                    </div>
                </div>
                <blockquote class="text-gray-700 text-lg leading-relaxed italic">
                    "${testimonial.comment}"
                </blockquote>
            </div>
        </li>
    `).join('');
}

// Generate star rating
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    // Full stars
    for (let i = 0; i < fullStars; i++) {
        stars += '<span class="star-rating text-yellow-400">★</span>';
    }
    
    // Half star
    if (hasHalfStar) {
        stars += '<span class="star-rating text-yellow-400">☆</span>';
    }
    
    // Empty stars
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<span class="text-gray-300">☆</span>';
    }
    
    return stars;
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-DO', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Initialize Splide slider
function initializeSlider() {
    if (typeof Splide !== 'undefined') {
        splideInstance = new Splide('#testimonials-slider', {
            type: 'loop',
            perPage: 3,
            perMove: 1,
            gap: '2rem',
            autoplay: true,
            interval: 5000,
            pauseOnHover: true,
            breakpoints: {
                1024: {
                    perPage: 2,
                },
                768: {
                    perPage: 1,
                }
            }
        });
        
        splideInstance.mount();
        
        // Add custom controls
        addCustomControls();
    }
}

// Add custom controls
function addCustomControls() {
    const sliderContainer = document.querySelector('#testimonials-slider');
    if (!sliderContainer) return;
    
    const controls = document.createElement('div');
    controls.className = 'flex justify-center mt-8 space-x-4';
    controls.innerHTML = `
        <button id="prevBtn" class="bg-blue-900 text-white p-3 rounded-full hover:bg-blue-800 transition-colors">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
        </button>
        <button id="playPauseBtn" class="bg-blue-900 text-white p-3 rounded-full hover:bg-blue-800 transition-colors">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 9v6m4-6v6" />
            </svg>
        </button>
        <button id="nextBtn" class="bg-blue-900 text-white p-3 rounded-full hover:bg-blue-800 transition-colors">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
        </button>
    `;
    
    sliderContainer.appendChild(controls);
    
    // Add event listeners
    document.getElementById('prevBtn').addEventListener('click', () => {
        if (splideInstance) {
            splideInstance.go('<');
        }
    });
    
    document.getElementById('nextBtn').addEventListener('click', () => {
        if (splideInstance) {
            splideInstance.go('>');
        }
    });
    
    document.getElementById('playPauseBtn').addEventListener('click', toggleAutoplay);
}

// Toggle autoplay
function toggleAutoplay() {
    if (!splideInstance) return;
    
    const playPauseBtn = document.getElementById('playPauseBtn');
    const icon = playPauseBtn.querySelector('svg');
    
    if (splideInstance.options.autoplay) {
        splideInstance.Components.Autoplay.pause();
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M15 14h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />';
    } else {
        splideInstance.Components.Autoplay.play();
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 9v6m4-6v6" />';
    }
}

// Filter testimonials by service
function filterTestimonials(service) {
    const filteredTestimonials = service === 'all' 
        ? testimonials 
        : testimonials.filter(t => t.service === service);
    
    testimonials = filteredTestimonials;
    renderTestimonials();
    
    if (splideInstance) {
        splideInstance.destroy();
        initializeSlider();
    }
}

// Add testimonial form
function showAddTestimonialForm() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl max-w-md w-full">
            <div class="p-6 border-b border-gray-200">
                <div class="flex justify-between items-center">
                    <h3 class="text-xl font-bold text-gray-900">Agregar Testimonio</h3>
                    <button onclick="closeModal()" class="text-gray-400 hover:text-gray-600">
                        <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>
            <form class="p-6 space-y-4" onsubmit="submitTestimonial(event)">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
                    <input type="text" name="name" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Servicio</label>
                    <select name="service" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="">Selecciona un servicio</option>
                        <option value="Préstamo Vehicular">Préstamo Vehicular</option>
                        <option value="Gestión de Activos">Gestión de Activos</option>
                        <option value="Inversiones">Inversiones</option>
                        <option value="Préstamo Personal">Préstamo Personal</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Calificación</label>
                    <div class="flex space-x-2">
                        ${[1,2,3,4,5].map(star => `
                            <button type="button" class="star-btn text-2xl text-gray-300 hover:text-yellow-400 transition-colors" data-rating="${star}">
                                ★
                            </button>
                        `).join('')}
                    </div>
                    <input type="hidden" name="rating" id="ratingValue" required>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Comentario</label>
                    <textarea name="comment" required rows="4" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Cuéntanos tu experiencia..."></textarea>
                </div>
                <button type="submit" class="w-full bg-blue-900 text-white py-3 rounded-lg hover:bg-blue-800 transition-colors">
                    Enviar Testimonio
                </button>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add star rating functionality
    const starButtons = modal.querySelectorAll('.star-btn');
    const ratingInput = modal.querySelector('#ratingValue');
    
    starButtons.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            const rating = index + 1;
            ratingInput.value = rating;
            
            starButtons.forEach((star, starIndex) => {
                if (starIndex < rating) {
                    star.classList.add('text-yellow-400');
                    star.classList.remove('text-gray-300');
                } else {
                    star.classList.add('text-gray-300');
                    star.classList.remove('text-yellow-400');
                }
            });
        });
    });
}

// Submit testimonial
function submitTestimonial(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const testimonial = {
        id: Date.now(),
        name: formData.get('name'),
        service: formData.get('service'),
        rating: parseInt(formData.get('rating')),
        comment: formData.get('comment'),
        image: 'resources/testimonial-1.jpg', // Default image
        date: new Date().toISOString().split('T')[0]
    };
    
    // Add to testimonials array
    testimonials.unshift(testimonial);
    
    // Re-render testimonials
    renderTestimonials();
    if (splideInstance) {
        splideInstance.destroy();
        initializeSlider();
    }
    
    // Close modal
    closeModal();
    
    // Show success message
    showNotification('¡Gracias por tu testimonio! Lo revisaremos pronto.', 'success');
}

// Close modal
function closeModal() {
    const modal = document.querySelector('.fixed.inset-0.bg-black.bg-opacity-50');
    if (modal) {
        anime({
            targets: modal,
            opacity: [1, 0],
            duration: 300,
            easing: 'easeInQuad',
            complete: () => {
                document.body.removeChild(modal);
            }
        });
    }
}

// Animate testimonials on scroll
function animateTestimonials() {
    const testimonialsSection = document.querySelector('#testimonios');
    if (!testimonialsSection) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const cards = entry.target.querySelectorAll('.testimonial-card');
                anime({
                    targets: cards,
                    opacity: [0, 1],
                    translateY: [50, 0],
                    duration: 800,
                    delay: anime.stagger(200),
                    easing: 'easeOutQuad'
                });
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    observer.observe(testimonialsSection);
}

// Initialize testimonials when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    loadTestimonials();
    animateTestimonials();
    
    // Add filter buttons
    const filterContainer = document.createElement('div');
    filterContainer.className = 'flex justify-center mb-8 space-x-4';
    filterContainer.innerHTML = `
        <button onclick="filterTestimonials('all')" class="filter-btn bg-blue-900 text-white px-6 py-2 rounded-full hover:bg-blue-800 transition-colors">
            Todos
        </button>
        <button onclick="filterTestimonials('Préstamo Vehicular')" class="filter-btn bg-gray-200 text-gray-700 px-6 py-2 rounded-full hover:bg-gray-300 transition-colors">
            Préstamos Vehiculares
        </button>
        <button onclick="filterTestimonials('Gestión de Activos')" class="filter-btn bg-gray-200 text-gray-700 px-6 py-2 rounded-full hover:bg-gray-300 transition-colors">
            Gestión de Activos
        </button>
        <button onclick="filterTestimonials('Inversiones')" class="filter-btn bg-gray-200 text-gray-700 px-6 py-2 rounded-full hover:bg-gray-300 transition-colors">
            Inversiones
        </button>
    `;
    
    const testimonialsSection = document.querySelector('#testimonios .max-w-7xl');
    if (testimonialsSection) {
        testimonialsSection.insertBefore(filterContainer, testimonialsSection.querySelector('.splide'));
    }
    
    // Add "Add Testimonial" button
    const addButton = document.createElement('button');
    addButton.className = 'fixed bottom-32 right-8 bg-yellow-500 hover:bg-yellow-600 text-gray-900 p-4 rounded-full shadow-lg transition-all duration-300 z-40';
    addButton.innerHTML = `
        <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
    `;
    addButton.onclick = showAddTestimonialForm;
    addButton.title = "Agregar Testimonio";
    
    document.body.appendChild(addButton);
});