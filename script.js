var buttonCadastrar = document.getElementById("btnCadastrar");
var buttonEntrar = document.getElementById("btnEntar");

buttonCadastrar.addEventListener("click", adicionar)
buttonEntrar.addEventListener("click", verificar)

function adicionar() {
    var namep = document.getElementById("inputName").value;
    var agep = document.getElementById("inputAge").value;

    if (namep == "" || agep == "") {
        alert("Erro 404: Você não preencheu a idade e os anos")
    }else {
        document.getElementById("nameTable").innerText = namep;
        document.getElementById("ageTable").innerText = agep + " anos";
        
        document.getElementById("inputName").value = "";
        document.getElementById("inputAge").value = "";
    }
}

function verificar() {
    var namep = document.getElementById("inputName").value;
    var agep = document.getElementById("inputAge").value + " anos";

    var nameTable = document.getElementById("nameTable").innerText;
    var ageTable = document.getElementById("ageTable").innerText;
    
    if (namep == nameTable && agep == ageTable) {
        alert("Código 200: Login efetuado com sucesso");
        document.getElementById("inputName").value = "";
        document.getElementById("inputAge").value = "";
    } else {
        alert("Erro 999 ao efetuar o login")
    }

    document.getElementById("inputName").value = "";
    document.getElementById("inputAge").value = "";
}