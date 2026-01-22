/**
 * Module: module_462388
 * Original ID: 462388
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.calculateNodeStyling = i,
t.default = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
    a = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : null,
    o = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : null;
    n  ||  ((n = document.createElement("textarea")).setAttribute("tab-index", "-1"), n.setAttribute("aria-hidden", "true"), document.body.appendChild(n));
    e.getAttribute("wrap") ? n.setAttribute("wrap", e.getAttribute("wrap")) : n.removeAttribute("wrap");
    var l = i(e, t),
    u = l.paddingSize,
    c = l.borderSize,
    s = l.boxSizing,
    f = l.sizingStyle;
    n.setAttribute("style", "".concat(f, ";
    ").concat(r)),
    n.value = e.value  ||  e.placeholder  ||  "";
    var d,
    p = Number.MIN_SAFE_INTEGER,
    v = Number.MAX_SAFE_INTEGER,
    h = n.scrollHeight;
    "border-box"   == =  s ? h  +=  c : "content-box"   == =  s  &&  (h  -=  u);
    if (null  ! ==   a  ||  null  ! ==   o) {

        n.value = " ";
        var y = n.scrollHeight - u;
        null  ! ==   a  &&  (p = y * a, "border-box"   == =  s  &&  (p = p + u + c), h = Math.max(p, h)),
        null  ! ==   o  &&  (v = y * o, "border-box"   == =  s  &&  (v = v + u + c), d = h > v ? "" : "hidden", h = Math.min(v, h))
    }
return {

    height: h,
    minHeight: p,
    maxHeight: v,
    overflowY: d,
    resize: "none"
}
};
var n,
r = "\n min-height:0 !important;
\n max-height:none !important;
\n height:0 !important;
\n visibility:hidden !important;
\n overflow:hidden !important;
\n position:absolute !important;
\n z-index:-1000 !important;
\n top:0 !important;
\n right:0 !important\n",
a = ["letter-spacing",
    "line-height",
    "padding-top",
    "padding-bottom",
    "font-family",
    "font-weight",
    "font-size",
    "font-variant",
    "text-rendering",
    "text-transform",
    "width",
    "text-indent",
    "padding-left",
    "padding-right",
    "border-width",
    "box-sizing",
    "word-break"],
o = {
};

function i(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
    n = e.getAttribute("id")  ||  e.getAttribute("data-reactid")  ||  e.getAttribute("name");
    if (t  &&  o[n]) return o[n];
    var r = window.getComputedStyle(e),
    i = r.getPropertyValue("box-sizing")  ||  r.getPropertyValue("-moz-box-sizing")  ||  r.getPropertyValue("-webkit-box-sizing"),
    l = parseFloat(r.getPropertyValue("padding-bottom")) + parseFloat(r.getPropertyValue("padding-top")),
    u = parseFloat(r.getPropertyValue("border-bottom-width")) + parseFloat(r.getPropertyValue("border-top-width")),
    c = {

        sizingStyle: a.map((function(e) {

            return "".concat(e, ":").concat(r.getPropertyValue(e))
        })).join(";
    "),
    paddingSize: l,
    borderSize: u,
    boxSizing: i
};
return t  &&  n  &&  (o[n] = c),
c
}
}
