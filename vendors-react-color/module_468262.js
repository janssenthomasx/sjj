/**
 * Module: module_468262
 * Original ID: 468262
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.addEventListener = function(e, t, n, r) {

    e.addEventListener ? e.addEventListener(t, n, r) : e.attachEvent  &&  e.attachEvent("on".concat(t), n)
},
t.dataToArray = function(e) {

    if (Array.isArray(e)) return e;
    return [e]
},
t.isNumeric = t.getTouchParentScroll = void 0,
t.removeEventListener = function(e, t, n, r) {

    e.removeEventListener ? e.removeEventListener(t, n, r) : e.attachEvent  &&  e.detachEvent("on".concat(t), n)
},
t.transformArguments = function(e, t) {

    var n = "function"  ==  typeof e ? e(t) : e;
    if (Array.isArray(n)) return 2   == =  n.length ? n : [n[0],
        n[1]];
    return [n]
},
t.windowIsUndefined = t.transitionStr = t.transitionEnd = void 0;
var n = {

    transition: "transitionend",
    WebkitTransition: "webkitTransitionEnd",
    MozTransition: "transitionend",
    OTransition: "oTransitionEnd otransitionend"
},
r = t.transitionStr = Object.keys(n).filter((function(e) {

    if ("undefined"  ==  typeof document) return !1;
    var t = document.getElementsByTagName("html")[0];
    return e in (t ? t.style : {
    })
}))[0];
t.transitionEnd = n[r];
t.isNumeric = function(e) {

    return !isNaN(parseFloat(e))  &&  isFinite(e)
},
t.windowIsUndefined = !("undefined"  !=  typeof window  &&  window.document  &&  window.document.createElement),
t.getTouchParentScroll = function e(t, n, r, a) {

    if (!n  ||  n   == =  document  ||  n instanceof Document) return !1;
    if (n   == =  t.parentNode) return !0;
    var o = Math.max(Math.abs(r), Math.abs(a))   == =  Math.abs(a),
    i = Math.max(Math.abs(r), Math.abs(a))   == =  Math.abs(r),
    l = n.scrollHeight - n.clientHeight,
    u = n.scrollWidth - n.clientWidth,
    c = document.defaultView.getComputedStyle(n),
    s = "auto"   == =  c.overflowY  ||  "scroll"   == =  c.overflowY,
    f = "auto"   == =  c.overflowX  ||  "scroll"   == =  c.overflowX,
    d = l  &&  s,
    p = u  &&  f;
    return !!(o  &&  (!d  ||  d  &&  (n.scrollTop  >=  l  &&  a < 0  ||  n.scrollTop  <=  0  &&  a > 0))  ||  i  &&  (!p  ||  p  &&  (n.scrollLeft  >=  u  &&  r < 0  ||  n.scrollLeft  <=  0  &&  r > 0)))  &&  e(t, n.parentNode, r, a)
}
}
