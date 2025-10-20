         const burger = document.getElementById("burger");
        const navMenu = document.getElementById("navMenu");

        burger.addEventListener("click", () => {
            navMenu.classList.toggle("click");
            burger.classList.toggle("open");
            navMenu.classList.toggle("click");
        });
