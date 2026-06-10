$(document).ready(function () {

    $("#contador").text($(".card-item").length);

    $("#pesquisa").on("keyup", function () {

        let valor = $(this).val().toLowerCase();

        $(".card-item").filter(function () {

            $(this).toggle(
                $(this).text().toLowerCase().indexOf(valor) > -1
            );

        });

        $("#contador").text(
            $(".card-item:visible").length
        );

    });

    $("#toggleConteudo").click(function () {
        $(".conteudo").slideToggle();
    });

    $("#modoEscuro").click(function () {
        $("body").toggleClass("dark-mode");
    });

    $(window).scroll(function () {

        if ($(this).scrollTop() > 200) {
            $("#topo").fadeIn();
        } else {
            $("#topo").fadeOut();
        }

    });

    $("#topo").click(function () {

        $("html, body").animate({
            scrollTop: 0
        }, 600);

    });

    $("#formContato").submit(function (e) {

        e.preventDefault();

        alert("Mensagem enviada com sucesso!");

        this.reset();

    });

});