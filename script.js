
/* =================================
   DAY SYSTEM
   JavaScript - Version 1.0
================================= */

document.addEventListener("DOMContentLoaded", () => {

  const main = document.querySelector("main");
  const navButtons = document.querySelectorAll("nav button");

  const pages = {
    "الرئيسية": `
      <section>
        <h2>مرحباً بك في DAY SYSTEM</h2>
        <p>ابدأ يومك بخطوة جديدة نحو مستقبلك.</p>
      </section>
      <section>
        <h2>ملخص اليوم</h2>
        <p>تابع مهامك اليومية وتقدمك الشخصي.</p>
      </section>
      <section>
        <h2>جلسة التعلم التالية</h2>
        <p>استعد لجلسة التعلم القادمة.</p>
      </section>
    `,

    "المحاضرات": `
      <section>
        <h2>المحاضرات التعليمية</h2>
        <p>قسم إدارة المواد والمحاضرات.</p>
        <p>الرياضيات - العلوم - الإنجليزية</p>
        <p>المعدات الثقيلة وفني الديزل</p>
      </section>
    `,

    "الجدول": `
      <section>
        <h2>الجدول اليومي</h2>
        <p>نظم وقتك بين الدراسة والراحة والتطوير.</p>
      </section>
    `,

    "التقدم": `
      <section>
        <h2>التقدم الشخصي</h2>
        <p>تابع إنجازاتك وخطواتك نحو أهدافك.</p>
      </section>
    `,

    "الإعدادات": `
      <section>
        <h2>الإعدادات</h2>
        <p>إعدادات DAY SYSTEM ستتوفر هنا.</p>
      </section>
    `
  };

  function openPage(pageName, button) {
    if (!pages[pageName]) return;

    main.innerHTML = pages[pageName];

    navButtons.forEach(btn => {
      btn.style.color = "#a5a5a5";
    });

    button.style.color = "#d6b85a";

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  navButtons.forEach(button => {
    button.addEventListener("click", () => {
      openPage(button.textContent.trim(), button);
    });
  });

  // Display current date

  const today = new Date();

  console.log(
    "DAY SYSTEM started successfully",
    today.toLocaleDateString()
  );

});
