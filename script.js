<script>
    console.log("[ESTADO] Página carregada com sucesso. A aguardar ação do utilizador...");

    function iniciarProcesso() {
      console.log(" O utilizador iniciou o processo.");
      console.log(" A preparar dados para envio");

      let resposta = confirm("Deseja  avançar para a fase final do processo?");

      if (resposta === true) {
        console.log("O utilizador confirmou. A avançar para a fase final...");
        console.log("Processo concluído");
        alert("Processo concluído com sucesso!");
      } else {
        console.warn("O utilizador cancelou a operação. O processo foi interrompido.");
        alert("Operação cancelada.");
      }
  </script>
