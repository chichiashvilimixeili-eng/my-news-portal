// ვიპოვოთ ღილაკი ჩვენს HTML-ში
const themeButton = document.getElementById('theme-toggle');

// დაველოდოთ ღილაკზე დაჭერას
themeButton.addEventListener('click', () => {
    // "body"-ს დავამატოთ ან მოვაკლოთ dark-theme კლასი
    document.body.classList.toggle('dark-theme');
    
    // შევცვალოთ ღილაკის ტექსტი
    if (document.body.classList.contains('dark-theme')) {
        themeButton.textContent = "დღის რეჟიმი";
    } else {
        themeButton.textContent = "ღამის რეჟიმი";
    }
});
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', (event) => {
    event.preventDefault(); // ხელს უშლის გვერდის გადატვირთვას
    
    const name = document.getElementById('name').value;
    
    formStatus.textContent = `გმადლობთ ${name}, თქვენი შეტყობინება მიღებულია!`;
    formStatus.style.color = "green";
    
    contactForm.reset(); // ასუფთავებს ფორმას
});
