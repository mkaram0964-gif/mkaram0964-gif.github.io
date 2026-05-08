
$(document).ready(function(){

    $(".progress").each(function(){
        let width = $(this).data("width");

        $(this).animate({
            width: width
        }, 1700);
    });

    $(".project-card").hover(
        function(){
            $(this).find("a").stop().animate({opacity:0.75},200);
        },
        function(){
            $(this).find("a").stop().animate({opacity:1},200);
        }
    );

    $("#contactForm").submit(function(e){
        e.preventDefault();

        let name = $("#name").val();
        let email = $("#email").val();
        let message = $("#message").val();

        let regex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        if(name === "" || email === "" || message === ""){
            $("#messageText").text("Veuillez remplir tous les champs.");
            return;
        }

        if(!email.match(regex)){
            $("#messageText").text("Veuillez entrer un email valide.");
            return;
        }

        $("#messageText").text("Message envoyé avec succès.");
        $("#contactForm")[0].reset();
    });
});
