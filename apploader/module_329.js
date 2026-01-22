/**
 * Module: module_329
 * Original ID: 329
 */

(e, n, t) => {

    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
t(786),
n.default = function(e, n) {

    var t = document.querySelector("body"),
    o = document.querySelector(".wrapper_check_internal_network_box");
    o  &&  o.remove();
    var i = document.createElement("div");
    i.className = "wrapper_check_internal_network_box ".concat(n ? "" : "fix_tips"),
    i.style.left = "50%";
    var r = document.createElement("div");
    if (r.className = "message_content ".concat(n ? "animation" : ""), i.appendChild(r), !n) {

        var a = document.createElement("div");
        a.id = "msg_content_internalnet_left",
        a.innerText = "<",
        r.appendChild(a)
    }
var s = document.createElement("div");
if (s.className = "msg_content_tip", r.appendChild(s), s.innerText = e, !n) {

    var l = document.createElement("div");
    l.id = "msg_content_internalnet_right",
    l.innerText = ">",
    r.appendChild(l)
}
t.appendChild(i),
n  ||  (document.getElementById("msg_content_internalnet_left").onclick = function() {

    var e = document.getElementsByClassName("wrapper_check_internal_network_box");
    if (e) {

        var n = parseInt(e[0].style.left.split("%")[0]);
        n > 10  &&  (e[0].style.left = "".concat(n - 10, "%"))
    }
}, document.getElementById("msg_content_internalnet_right").onclick = function() {

var e = document.getElementsByClassName("wrapper_check_internal_network_box");
if (e) {

    var n = parseInt(e[0].style.left.split("%")[0]);
    n < 90  &&  (e[0].style.left = "".concat(n + 10, "%"))
}
})
}
}
