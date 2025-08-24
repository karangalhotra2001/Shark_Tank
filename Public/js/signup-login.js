$(document).ready(function () {

    $("#signupemail").blur(function () {

        var exp = /^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/;
        var email = $("#signupemail").val();

        if (exp.test(email) == true) {
            $(this).removeClass("not-ok").addClass("ok");
            //$("#errEmail").html("Valid");
            //$("#errEmail").removeClass("not-ok-pic").addClass("ok-pic");
        }
        else {
            $(this).removeClass("ok").addClass("not-ok");
            // $("#errEmail").html("Invalid Format");
            //$("#errEmail").removeClass("ok-pic").addClass("not-ok-pic");
        }
    });

    //===================passward validation============
    $("#password").blur(function () {
        var pass = $("#password").val();
        var r = /(?=^.{8,}$)(?=.*\d)(?=.*[!@#$%^&*]+)(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/;
        if (r.test(pass) == true) {
            //alert("Ok");
            $(pass).removeClass("not-ok").addClass("ok");  //css("background-color","green");
        }
        else {
            //alert("Invalid")   ;
            $(pass).removeClass("ok").addClass("not-ok"); //css("background-color","red");
        }
    });
    //===============signup data save in db=============
    $("#btn-signup").click(function () {
        var Email = $("#signupemail").val();
        var pwd = $("#password").val();
        var Type = "";
        if ($("#option2").prop("checked") == true) {
            Type = "Shark";
        }
        else if ($("#option3").prop("checked") == true) {
            Type = "Pitcher";
        }

        var obj = {
            type: "get",
            url: "/signup-db",
            data: {
                kemail: Email,
                kpass: pwd,
                usert: Type,
            }
        }

        $.ajax(obj).done(function (kuchResponse) {
            //alert(kuchResponse)

            $("#result").html(kuchResponse);

        }).fail(function (kuchErr) {
            // alert(kuchErr.toString());
            $("#result").html(kucherr);
        });
    });



    $("#btnLogin").click(function () {
        alert();
        var Email = $("#txtEmail1").val();
        var Pwd = $("#txtPwd1").val();

        var obj = {
            type: "get",
            url: "/db-login",
            data: {
                email: Email,
                pwd: Pwd,
            }
        }

        $.ajax(obj).done(function (Number) {
            alert(Number);
            if (Number == "Shark logined") {
                location.href = 'dash-shark.html';
            }
            else if (Number == "Pitcher logined") {
                location.href = 'dash-pitcher.html';
            }
            else {
                $("#LoginPage").html("Invalid Details");
            }
        }).fail(function (msgerr) {
            $("#LoginPage").html(msgerr);
        })
    })
});