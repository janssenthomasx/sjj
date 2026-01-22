/**
 * Module: module_829494
 * Original ID: 829494
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n, r, u, c, s) {

    var f = (0, o.useRef)(0),
    d = (0, o.useRef)(null),
    p = (0, o.useRef)(null),
    v = (0, o.useRef)(!1),
    h = (0, l.default)(t, n, r, u);
    var y = (0, o.useRef)(null),
    m = (0, o.useRef)(null);
    return [function(t) {

            if (e) {

                a.default.cancel(m.current),
                m.current = (0, a.default)((function() {

                    y.current = null
                }), 2);
            var n = t.deltaX,
            r = t.deltaY,
            o = t.shiftKey,
            l = n,
            u = r;
            ("sx"   == =  y.current  ||  !y.current  &&  o  &&  r  &&  !n)  &&  (l = r, u = 0, y.current = "sx");
            var g = Math.abs(l),
            b = Math.abs(u);
            null   == =  y.current  &&  (y.current = c  &&  g > b ? "x" : "y"),
            "y"   == =  y.current ? function(e, t) {

                if (a.default.cancel(d.current), !h(!1, t)) {

                    var n = e;
                    n._virtualHandled  ||  (n._virtualHandled = !0, f.current  +=  t, p.current = t, i.default  ||  n.preventDefault(), d.current = (0, a.default)((function() {

                        var e = v.current ? 10 : 1;
                        s(f.current * e, !1), f.current = 0
                    })))
            }
    }(t, u) : function(e, t) {

    s(t, !0),
    i.default  ||  e.preventDefault()
}(t, l)
}
},
function(t) {

    e  &&  (v.current = t.detail   == =  p.current)
}]
};
var a = r(n(967297)),
o = n(304883),
i = r(n(637413)),
l = r(n(230289))
}
