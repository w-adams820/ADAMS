document.addEventListener("DOMContentLoaded", () => {
    
    // Core Layout Element Targets
    const paymentModal = document.getElementById("payment-modal");
    const closeModalBtn = document.getElementById("close-modal");
    const purchaseButtons = document.querySelectorAll(".btn-purchase");
    
    const heroExploreBtn = document.getElementById("hero-explore-btn");
    const navExploreLink = document.getElementById("nav-explore");
    const extendedCarsGrid = document.getElementById("extended-cars");

    // 1. Payment Modal Logic (Triggered by clicking any Purchase button)
    purchaseButtons.forEach(button => {
        button.addEventListener("click", () => {
            paymentModal.classList.add("active");
            document.body.style.overflow = "hidden"; // Disable background scrolling
        });
    });

    // Close Modal via 'X' Button
    closeModalBtn.addEventListener("click", () => {
        paymentModal.classList.remove("active");
        document.body.style.overflow = "auto"; // Re-enable background scrolling
    });

    // Close Modal by clicking outside content wrapper
    paymentModal.addEventListener("click", (e) => {
        if (e.target === paymentModal) {
            paymentModal.classList.remove("active");
            document.body.style.overflow = "auto";
        }
    });

    // 2. Exploration / Loading More Vehicles logic
    function revealExtendedCatalog(e) {
        e.preventDefault();
        extendedCarsGrid.style.display = "grid"; // Show hidden grid row
        
        // Soft scrolling animation focus shift
        extendedCarsGrid.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    heroExploreBtn.addEventListener("click", revealExtendedCatalog);
    navExploreLink.addEventListener("click", revealExtendedCatalog);
});