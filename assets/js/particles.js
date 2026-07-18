/* ==========================================
   particles.js
   Tharun Teja Portfolio
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    if (typeof tsParticles === "undefined") {

        console.error("tsParticles library not loaded.");

        return;

    }

    tsParticles.load({

        id: "particles-js",

        options: {

            background: {
                color: {
                    value: "transparent"
                }
            },

            fpsLimit: 60,

            detectRetina: true,

            particles: {

                number: {
                    value: 70,
                    density: {
                        enable: true,
                        area: 900
                    }
                },

                color: {
                    value: [
                        "#38BDF8",
                        "#06B6D4",
                        "#60A5FA"
                    ]
                },

                shape: {
                    type: "circle"
                },

                opacity: {
                    value: 0.5
                },

                size: {
                    value: {
                        min: 2,
                        max: 5
                    }
                },

                move: {
                    enable: true,
                    speed: 1.2,
                    direction: "none",
                    random: false,
                    straight: false,
                    outModes: {
                        default: "bounce"
                    }
                },

                links: {

                    enable: true,

                    distance: 160,

                    color: "#38BDF8",

                    opacity: 0.25,

                    width: 1

                }

            },

            interactivity: {

                events: {

                    onHover: {

                        enable: true,

                        mode: "grab"

                    },

                    onClick: {

                        enable: true,

                        mode: "push"

                    },

                    resize: true

                },

                modes: {

                    grab: {

                        distance: 220,

                        links: {

                            opacity: 0.7

                        }

                    },

                    push: {

                        quantity: 4

                    }

                }

            }

        }

    });

});