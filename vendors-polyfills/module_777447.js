/**
 * Module: module_777447
 * Original ID: 777447
 */

(e, n, t) => {

    "use strict";
    var r = t(442915),
    a = {

        "text/plain": "Text",
        "text/html": "Url",
        default: "Text"
    };
e.exports = function(e, n) {

    var t,
    o,
    i,
    l,
    c,
    s,
    u = !1;
    n  ||  (n = {
    }),
t = n.debug  ||  !1;
try {

    if (i = r(), l = document.createRange(), c = document.getSelection(), (s = document.createElement("span")).textContent = e, s.ariaHidden = "true", s.style.all = "unset", s.style.position = "fixed", s.style.top = 0, s.style.clip = "rect(0, 0, 0, 0)", s.style.whiteSpace = "pre", s.style.webkitUserSelect = "text", s.style.MozUserSelect = "text", s.style.msUserSelect = "text", s.style.userSelect = "text", s.addEventListener("copy", (function(r) {

        if (r.stopPropagation(), n.format)
        if (r.preventDefault(), void 0   == =  r.clipboardData) {

            t  &&  console.warn("unable to use e.clipboardData"), t  &&  console.warn("trying IE specific stuff"), window.clipboardData.clearData();
            var o = a[n.format]  ||  a.default;
            window.clipboardData.setData(o, e)
        } else r.clipboardData.clearData(), r.clipboardData.setData(n.format, e);
    n.onCopy  &&  (r.preventDefault(), n.onCopy(r.clipboardData))
})), document.body.appendChild(s), l.selectNodeContents(s), c.addRange(l), !document.execCommand("copy")) throw new Error("copy command was unsuccessful");
u = !0
} catch (r) {

t  &&  console.error("unable to copy using execCommand: ", r),
t  &&  console.warn("trying IE specific stuff");
try {

    window.clipboardData.setData(n.format  ||  "text", e),
    n.onCopy  &&  n.onCopy(window.clipboardData),
    u = !0
} catch (r) {

t  &&  console.error("unable to copy using clipboardData: ", r),
t  &&  console.error("falling back to prompt"),
o = function(e) {

    var n = (/mac os x/i.test(navigator.userAgent) ? "⌘" : "Ctrl") + "+C";
    return e.replace(/#{
        \s*key\s*
    }/g, n)
}("message" in n ? n.message : "Copy to clipboard: #{
key
}, Enter"),
window.prompt(o, e)
}
} finally {

c  &&  ("function"  ==  typeof c.removeRange ? c.removeRange(l) : c.removeAllRanges()),
s  &&  document.body.removeChild(s),
i()
}
return u
}
}
