const API_URL = "https://throbbing-night-0a02.albinaandreevna1972.workers.dev/";

const form = document.getElementById("requestForm");
if (form) {
  const msg = document.getElementById("formMessage");
  const btn = form.querySelector('button[type="submit"]');
  const field = (name) => form.elements.namedItem(name);
  const bouquet = new URLSearchParams(location.search).get("bouquet") || "";
  if (bouquet && field("bouquet")) field("bouquet").value = bouquet;
  if (bouquet && !field("comment").value) {
    field("comment").value = `Хочу заказать букет «${bouquet}»`;
  }
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (btn.disabled) return;
    const data = {
      name: field("name").value.trim(),
      phone: field("phone").value.trim(),
      comment: field("comment").value.trim(),
      bouquet: field("bouquet")?.value || "",
      website: field("website").value
    };
    if (data.name.length < 2 || data.phone.replace(/\D/g, "").length < 10) {
      msg.textContent = "Проверьте имя и номер телефона.";
      return;
    }
    btn.disabled = true;
    msg.textContent = "Отправляем…";
    try {
      const r = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!r.ok) throw new Error(`HTTP ${r.status}: ${await r.text()}`);
      msg.textContent = "Спасибо! Заявка отправлена, мы скоро свяжемся с вами.";
      form.reset();
      if (field("bouquet")) field("bouquet").value = "";
    } catch (err) {
      console.error("Flora: ошибка отправки заявки", err);
      msg.textContent = "Не удалось отправить. Позвоните нам: +7 (918) 888-90-88";
    } finally {
      btn.disabled = false;
    }
  });
  msg.textContent = "";
  btn.disabled = false;
}
