/**
 * UI Event Mapping Framework Implementation
 * Automotive Dealership Layout Scripting Logic
 */
document.addEventListener("DOMContentLoaded", () => {
    
    // Core Reference Objects
    const navHeader = document.querySelector("header");
    const paymentSidebar = document.getElementById("payment-sidebar");
    const sidebarOverlay = document.getElementById("sidebar-overlay");
    const openCartBtn = document.getElementById("open-cart-btn");
    const closeCartBtn = document.getElementById("close-cart-btn");
    const checkoutTriggers = document.querySelectorAll(".checkout-trigger");

    /**
     * Interface Automation Methods
     */
    function openCheckoutPanel() {
        if (paymentSidebar && sidebarOverlay) {
            paymentSidebar.classList.remove("translate-x-full");
            sidebarOverlay.classList.remove("opacity-0", "pointer-events-none");
            document.body.classList.add("overflow-hidden"); // Freezes scrolling while active
        }
    }

    function closeCheckoutPanel() {
        if (paymentSidebar && sidebarOverlay) {
            paymentSidebar.classList.add("translate-x-full");
            sidebarOverlay.classList.add("opacity-0", "pointer-events-none");
            document.body.classList.remove("overflow-hidden"); // Restores browser canvas scrolling
        }
    }

    /**
     * Listener Bindings Assignment Loop
     */
    if (openCartBtn) openCartBtn.addEventListener("click", openCheckoutPanel);
    if (closeCartBtn) closeCartBtn.addEventListener("click", closeCheckoutPanel);
    if (sidebarOverlay) sidebarOverlay.addEventListener("click", closeCheckoutPanel);

    // Apply interactive checkout link listeners to all purchase triggers mapping
    checkoutTriggers.forEach(triggerElement => {
        triggerElement.addEventListener("click", (e) => {
            e.preventDefault();
            openCheckoutPanel();
        });
    });

    /**
     * Scroll Alpha Channel Navigation Modifier Execution Loop
     */
    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            navHeader.classList.add("nav-scrolled");
        } else {
            navHeader.classList.remove("nav-scrolled");
        }
    });
});