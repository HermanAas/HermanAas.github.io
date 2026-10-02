const animatedElements = document.querySelectorAll(
    ".section, .contact-section"
);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");

                observer.unobserve(entry.target);
            }

        });
    },
    {
        threshold: 0.15
    }
);

animatedElements.forEach((element) => {

    element.classList.add("animate-on-scroll");

    observer.observe(element);

});