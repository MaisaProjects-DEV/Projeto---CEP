// SISTEMA BUSCA CEP

// variavel para capturat os dados do formulário
const formCep = document.getElementById("form-cep");

const inputCep = document.getElementById("input-cep");

const resultado = document.getElementById("resultado")

// 2 - IDENTIFICAR O ENVIO DO FORMULARIO

// addEventLISTener() permite escutar acontecimentos dentro da página - chamados de eventos

formCep.addEventListener("submit", function(event){
    //event.preventDefault(); - impede que a página recarregue automaticamente
    // se eu carregar minha página, todos os dados somem
    event.preventDefault();

    // PASSO 3 - CAPTURANDO O CEP DO USUARIO

    //value acessa o conteúdo digitado dentro dentro do input
    //trim() remove espaços em branco que estejam no inicio ou final do texto
    const cep = inputCep.value.trim();

    // PASSO 4 - VALIDAR O CEP

    /* uma expressão regular é uma forma de definir um padrão que o texto precisa seguir
    ^ indica o inidio do texto
    [0-9] permite qualquer o número de 0 até 9
    {8} exige exatamente 8 números
    $ indica o final do texto
    esse padrão só aceita somente CEP's que tenha 8 números
    */
    const valicaoCep = /^[0-9]{8}$/;

    //PASSO 5 - VERIFICANDO SE O CEP É VALIDO
    //if é uma estrutura condicional
    // ela permite executar uma bloc o de código somente quando a condição for verdadeira
    
    // o ! significa NÂO. portanto, estamos verificando se o CEP NÂO corresponde ao padrão esperando
    if (!valicaoCep.test(cep)){
        resultado.innerHTML = '<p class="erro"> por favor, digite um CEP válido com 8 número</p> '

        // return encerra a execução da função naquele momento
        // Isso impede que o sistema tente consultar a API quando o CEP não passou pela validação
        return
    }

    // PASSO 6 - MOSTRAR MENSAGEM DE CARREGAMENTO
    resultado.innerHTML = "<p> Buscando localização... </p>"

    //PASSO 7 - CONSUMINDO A API VIA CEP

    //API É UMA FORMA DE UM SISTEMA CONVERSAR COM OUTRO
    // PARA SOLICITAR OU COMPATILHAR INFORMAÇÕES

    // fecht() é uma função utilizada para requisições extenas, nesse caso uma API

    fetch(https://viacep.com.br/ws/${cep}/json/)

    // PASSO 8 - TRANSFORMAR A RESPOSTA DA API EM JSON

    .then(Response => Response.json())

    // PASSO 9 - RECEBER OS DADOS DO ENDEREÇO

    .then(data => {

        //passo 10 - VERIFICA SE O CEP FOI ENCONTRADO
        if (data.erro){
            resultado.innerHTML = '<p class="erro"> CEP não encontrado. (verefique onde você mora)</p>'
        }
        // PASSO 11 - MOSTRAR OS DADOS NA TELA

        resultado.innerHTML =`
        <h2> Resultado: </h2>

        <p><strong>CEP:</strong> ${data.cep}</p>
        <p><strong>Logradouro:</strong> ${data.logradouro || "Não informado"}</p>
        <p><strong>Bairro:</strong> ${data.bairro || "Não informado"}</p>
        <p><strong>Cidade:</strong> ${data.localidade || "Não informado"}</p>
        <p><strong>Estado:</strong> ${data.uf || "Não informado"}</p>
        `
})
    .catch(() =>{
            resultado.innerHTML = '<p class="erro"> Erro ao buscar o CEP. tente novamente mais tarde</p>'

        });
});"