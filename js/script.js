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

  // 7-bosqich: aloqa formasini tekshirish (validatsiya)
  const form = document.getElementById("contact-form");
  const successMessage = form.querySelector(".form-success");

  const showError = (input, message) => {
    const group = input.parentElement;
    group.classList.toggle("invalid", Boolean(message));
    group.querySelector(".error").textContent = message;
  };

  const validate = () => {
    const name = form.name;
    const email = form.email;
    const message = form.message;
    let valid = true;

    if (name.value.trim().length < 2) {
      showError(name, "Ism kamida 2 ta harfdan iborat bo'lishi kerak");
      valid = false;
    } else {
      showError(name, "");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      showError(email, "To'g'ri email kiriting");
      valid = false;
    } else {
      showError(email, "");
    }

    if (message.value.trim().length < 10) {
      showError(message, "Xabar kamida 10 ta belgidan iborat bo'lishi kerak");
      valid = false;
    } else {
      showError(message, "");
    }

    return valid;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    successMessage.hidden = true;

    if (validate()) {
      // Haqiqiy yuborish uchun bu yerga server yoki xizmat (masalan Formspree) ulanadi
      successMessage.hidden = false;
      form.reset();
    }
  });

  // 8-bosqich: footerdagi yil va "yuqoriga qaytish" tugmasi
  document.getElementById("year").textContent = new Date().getFullYear();

  const backToTop = document.getElementById("back-to-top");

  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 500);
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // 9-bosqich: telefonda burger menyuni ochish/yopish
  const burger = document.getElementById("burger");
  const navLinks = document.querySelector(".nav-links");

  const toggleMenu = (open) => {
    navLinks.classList.toggle("open", open);
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  };

  burger.addEventListener("click", () => {
    toggleMenu(!navLinks.classList.contains("open"));
  });

  // Havola bosilganda menyu yopiladi
  links.forEach((link) => link.addEventListener("click", () => toggleMenu(false)));

  // 10-bosqich: qorong'i / yorug' rejim
  const themeToggle = document.getElementById("theme-toggle");
  const root = document.documentElement;

  const applyThemeIcon = () => {
    const dark = root.getAttribute("data-theme") === "dark";
    themeToggle.textContent = dark ? "☀️" : "🌙";
    themeToggle.setAttribute("aria-label", dark ? "Yorug' rejimni yoqish" : "Qorong'i rejimni yoqish");
  };

  themeToggle.addEventListener("click", () => {
    const dark = root.getAttribute("data-theme") === "dark";
    if (dark) {
      root.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
    } else {
      root.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    }
    applyThemeIcon();
  });

  applyThemeIcon();

  // 10-bosqich: scroll qilinganda elementlarni paydo qilish
  const revealItems = document.querySelectorAll(
    ".section-title, .section-subtitle, .about-photo, .about-info p, .stat, " +
      ".skill-card, .filter-buttons, .project-card, .contact-list, .contact-form"
  );

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const item = entry.target;
          item.classList.add("visible");
          observer.unobserve(item);
          // Animatsiya tugagach klasslarni olib tashlaymiz, hover effektlari ishlashi uchun
          setTimeout(() => item.classList.remove("reveal", "visible"), 800);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealItems.forEach((item) => {
    item.classList.add("reveal");
    revealObserver.observe(item);
  });
});
