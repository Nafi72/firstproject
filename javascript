document.addEventListener("DOMContentLoaded", function () {

    const heroContent = document.querySelector(".hero-content");
    const heroImage = document.querySelector(".hero-image");

    heroContent.style.opacity = "0";
    heroImage.style.opacity = "0";

    heroContent.style.transform = "translateY(30px)";
    heroImage.style.transform = "translateY(30px)";

    setTimeout(() => {
        heroContent.style.transition = "all 1s ease";
        heroImage.style.transition = "all 1s ease";

        heroContent.style.opacity = "1";
        heroImage.style.opacity = "1";

        heroContent.style.transform = "translateY(0)";
        heroImage.style.transform = "translateY(0)";
    }, 200);

});
console.log('hello nafi')
