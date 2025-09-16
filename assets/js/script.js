const select = document.getElementById("service");

function updateSelectColor() {
    if (select.value === "") {
        select.style.color = "#888"
;
    } else {
        select.style.color = "#111";
    }
}

select.addEventListener("change", updateSelectColor);

updateSelectColor();

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;
    let fields = this.querySelectorAll("input, textarea, select");

    fields.forEach(field => {
        if (field.tagName.toLowerCase() === "select") {
            if (field.value === "") {
                field.style.border = "1px solid red";
                isValid = false;
            } else {
                field.style.border = "1px solid #ccc";
            }
        } else {
            if (!field.value.trim()) {
                field.style.border = "1px solid red";
                isValid = false;
            } else {
                field.style.border = "1px solid #ccc";
            }
        }
    });

    if (!isValid) {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    alert("Formulário enviado com sucesso!");
    this.reset();
    updateSelectColor();

});


