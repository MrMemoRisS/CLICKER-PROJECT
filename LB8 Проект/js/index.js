"use strict";

$(".navlistpoint").mouseenter(function() {
    $(this).children("#navlistdrop").stop().slideToggle(150);
});

$(".navlistpoint").mouseleave(function() {
    $(this).children("#navlistdrop").stop().slideToggle(150);
});

$("#playbutton").click(function() {
    window.location.href = "clicker.html";
});