document.addEventListener('DOMContentLoaded', () => {
    // 1. Search Logic for gigs.html
    const searchInput = document.getElementById('searchInput');
    if(searchInput) {
        searchInput.addEventListener('keyup', (e) => {
            const term = e.target.value.toLowerCase();
            const cards = document.querySelectorAll('.card');
            cards.forEach(card => {
                const text = card.textContent.toLowerCase();
                card.style.display = text.includes(term) ? "block" : "none";
            });
        });
    }

    // 2. Form Validation for post.html
    const gigForm = document.getElementById('gigForm');
    if(gigForm) {
        gigForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Success! Your gig has been posted.");
            gigForm.reset();
        });
    }
});