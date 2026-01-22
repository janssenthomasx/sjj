/**
 * Module: module_126249
 * Original ID: 126249
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isSamePoint = function(e, t) {

    if (e   == =  t) return !0;
    if (!e  ||  !t) return !1;
    if ("pageX" in t  &&  "pageY" in t) return e.pageX   == =  t.pageX  &&  e.pageY   == =  t.pageY;
    if ("clientX" in t  &&  "clientY" in t) return e.clientX   == =  t.clientX  &&  e.clientY   == =  t.clientY;
    return !1
},
t.monitorResize = function(e, t) {

    var n = null,
    r = null;
    var i = new o.default((function(e) {

        var o = (0, a.default)(e, 1)[0].target;
        if (document.documentElement.contains(o)) {

            var i = o.getBoundingClientRect(),
            l = i.width,
            u = i.height,
            c = Math.floor(l),
            s = Math.floor(u);
            n   == =  c  &&  r   == =  s  ||  Promise.resolve().then((function() {

                t({

                    width: c,
                    height: s
                })
        })), n = c, r = s
}
}));
e  &&  i.observe(e);
return function() {

    i.disconnect()
}
},
t.restoreFocus = function(e, t) {

    e  ! ==   document.activeElement  &&  (0, i.default)(t, e)  &&  "function"  ==  typeof e.focus  &&  e.focus()
};
var a = r(n(33557)),
o = r(n(132582)),
i = r(n(699278))
}
