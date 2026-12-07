// Portfolio sayt skriptlari
document.addEventListener("DOMContentLoaded", () => {
  // 2-bosqich: scroll qilinganda faol menyu havolasini belgilash
  const links = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("main section");

  const setActive = () => {
    let current = "";
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 100) {
        current = section.id;
      }
    });
    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  };

  window.addEventListener("scroll", setActive);
  setActive();

  // 5-bosqich: ko'nikmalar bo'limi ekranga chiqqanda chiziqlarni to'ldirish
  const skillFills = document.querySelectorAll(".skill-fill");

  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.level + "%";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  skillFills.forEach((fill) => skillObserver.observe(fill));

  // 6-bosqich: loyihalarni turkum bo'yicha filtrlash
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      button.classList.add("active");

      const filter = button.dataset.filter;
      projectCards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !show);
      });
    });
  });
});
