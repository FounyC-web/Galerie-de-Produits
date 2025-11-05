// Gestion du thème clair/sombre
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeText = document.getElementById('themeText');

// Vérifier la préférence de thème sauvegardée
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    themeIcon.textContent = '☀️';
    themeText.textContent = 'Mode Clair';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    
    if (document.body.classList.contains('dark-theme')) {
        themeIcon.textContent = '☀️';
        themeText.textContent = 'Mode Clair';
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.textContent = '🌙';
        themeText.textContent = 'Mode Sombre';
        localStorage.setItem('theme', 'light');
    }
});

// Animation des cartes au chargement
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        card.style.animationPlayState = 'running';
    });
});

// Gestion des interactions des boutons
document.addEventListener('DOMContentLoaded', () => {
    // Boutons "Ajouter au panier"
    const addToCartButtons = document.querySelectorAll('.btn-primary');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productTitle = this.closest('.product-card').querySelector('.product-title').textContent;
            const originalText = this.textContent;
            
            // Animation de confirmation
            this.textContent = '✓ Ajouté !';
            this.style.backgroundColor = '#4CAF50';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = '';
            }, 2000);
            
            console.log(`Produit ajouté au panier : ${productTitle}`);
        });
    });
    
    // Boutons favoris
    const favoriteButtons = document.querySelectorAll('.btn-secondary');
    favoriteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productTitle = this.closest('.product-card').querySelector('.product-title').textContent;
            
            if (this.textContent === '♥') {
                this.textContent = '💖';
                this.style.color = '#ff6b6b';
                console.log(`Produit ajouté aux favoris : ${productTitle}`);
            } else {
                this.textContent = '♥';
                this.style.color = '';
                console.log(`Produit retiré des favoris : ${productTitle}`);
            }
        });
    });
});