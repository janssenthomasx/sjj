/**
 * Module: module_496
 * Original ID: 496
 */

(e, n, t) => {

    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
t(120),
n.default = function(e, n) {

    var t = document.querySelector(".loadingsvg"),
    o = document.createElement("div");
    o.className = "wrapper_check_browser_box ".concat(n  ||  "");
    var i = document.createElement("div");
    i.className = "message_content",
    o.appendChild(i);
    var r = document.createElement("div");
    r.className = "msg_icon_warning",
    i.appendChild(r);
    var a = document.createElement("div");
    a.className = "msg_content_tip",
    i.appendChild(a),
    a.innerText = e,
    t.appendChild(o)
}
}
