/**
 * Module: module_460849
 * Original ID: 460849
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    if ("undefined"  ==  typeof document) return 0;
    (e  ||  void 0   == =  r)  &&  (r = o());
    return r.width
},
t.getTargetScrollBarSize = function(e) {

    if (!("undefined"  !=  typeof document  &&  e  &&  e instanceof Element)) return {

        width: 0,
        height: 0
    };
return o(e)
};
var r,
a = n(278615);

function o(e) {

    var t = "rc-scrollbar-measure-".concat(Math.random().toString(36).substring(7)),
    n = document.createElement("div");
    n.id = t;
    var r,
    o,
    i = n.style;
    if (i.position = "absolute", i.left = "0", i.top = "0", i.width = "100px", i.height = "100px", i.overflow = "scroll", e) {

        var l = getComputedStyle(e);
        i.scrollbarColor = l.scrollbarColor,
        i.scrollbarWidth = l.scrollbarWidth;
        var u = getComputedStyle(e, "::-webkit-scrollbar"),
        c = parseInt(u.width, 10),
        s = parseInt(u.height, 10);
        try {

            var f = c ? "width: ".concat(u.width, ";
            ") : "",
            d = s ? "height: ".concat(u.height, ";
            ") : "";
            (0, a.updateCSS)("\n#".concat(t, "::-webkit-scrollbar {
                \n").concat(f, "\n").concat(d, "\n
            }"), t)
    } catch (e) {

    console.error(e),
    r = c,
    o = s
}
}
document.body.appendChild(n);
var p = e  &&  r  &&  !isNaN(r) ? r : n.offsetWidth - n.clientWidth,
v = e  &&  o  &&  !isNaN(o) ? o : n.offsetHeight - n.clientHeight;
return document.body.removeChild(n),
(0, a.removeCSS)(t),
{

    width: p,
    height: v
}
}
}
