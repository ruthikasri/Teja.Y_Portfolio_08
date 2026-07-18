/* ==========================================
   counters.js
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const counters = document.querySelectorAll(".counter");

    const speed = 200;

    const animateCounter = (counter) => {

        const target = +counter.dataset.target;

        let count = 0;

        const increment = Math.ceil(target / speed);

        const update = () => {

            if (count < target) {

                count += increment;

                if (count > target) count = target;

                counter.innerText = count;

                requestAnimationFrame(update);

            } else {

                counter.innerText = target + "+";

            }

        };

        update();

    };

    const observer = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    animateCounter(entry.target);

                    observer.unobserve(entry.target);

                }

            });

        },

        {

            threshold: 0.5

        }

    );

    counters.forEach(counter => {

        observer.observe(counter);

    });

});