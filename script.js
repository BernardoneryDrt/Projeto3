
    console.log("Página carregada com sucesso. A aguardar ação do utilizador ");

     // o que vai acontecer quando alguém clicar no botão
    function iniciarProcesso() {
	 // Avisos na consola só para quem a abriu (F12)
      console.log(" O utilizador iniciou o processo.");
      console.log(" A preparar dados para envio");

      let resposta = confirm("Deseja  avançar para a fase final do processo?");
     // se carregou em OK (verdadeiro), avança e dá o aviso final
      if (resposta === true) {
        console.log("O utilizador confirmou. A avançar para a fase final...");
        console.log("Processo concluído");
        alert("Processo concluído com sucesso!");
      } else {
	  // senão (cancelou), manda um aviso amarelo na consola e cancela
        console.warn("O utilizador cancelou a operação. O processo foi interrompido.");
        alert("Operação cancelada.");
      }
    }    
