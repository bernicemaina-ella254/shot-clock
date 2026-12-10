document.addEventListener("DOMContentLoaded", () => {
    const toggleButton = document.getElementById("toggle-button");
    const eventDetails = document.getElementById("details");

    if (toggleButton && eventDetails) {
        toggleButton.addEventListener("click", () => {
            eventDetails.hidden = !eventDetails.hidden;
            toggleButton.textContent = eventDetails.hidden
                ? "Show week's events"
                : "Hide week's events";
        });
    }

    const searchInput = document.getElementById("searchInput");
    const menuList = document.getElementById("menuList");

    if (searchInput && menuList) {
        const menuItems = menuList.querySelectorAll("li");

        searchInput.addEventListener("input", () => {
            const query = searchInput.value.trim().toLowerCase();

            menuItems.forEach((item) => {
                const matches = item.textContent.toLowerCase().includes(query);
                item.hidden = !matches;
            });
        });
    }
});