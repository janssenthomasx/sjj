/**
 * Module: module_926744
 * Original ID: 926744
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n) {

    var r,
    l = (0, o.useRef)(!1),
    u = (0, o.useRef)(0),
    c = (0, o.useRef)(0),
    s = (0, o.useRef)(null),
    f = (0, o.useRef)(null),
    d = function(e) {

        if (l.current) {

            var t = Math.ceil(e.touches[0].pageX),
            r = Math.ceil(e.touches[0].pageY),
            a = u.current - t,
            o = c.current - r,
            s = Math.abs(a) > Math.abs(o);
            s ? u.current = t : c.current = r;
            var d = n(s, s ? a : o, !1, e);
            d  &&  e.preventDefault(),
            clearInterval(f.current),
            d  &&  (f.current = setInterval((function() {

                s ? a  *=  i : o  *=  i;
                var e = Math.floor(s ? a : o);
                (!n(s, e, !0)  ||  Math.abs(e)  <=  .1)  &&  clearInterval(f.current)
            }), 16))
    }
},
p = function() {

    l.current = !1,
    r()
},
v = function(e) {

    r(),
    1  ! ==   e.touches.length  ||  l.current  ||  (l.current = !0, u.current = Math.ceil(e.touches[0].pageX), c.current = Math.ceil(e.touches[0].pageY), s.current = e.target, s.current.addEventListener("touchmove", d, {

        passive: !1
    }), s.current.addEventListener("touchend", p, {

    passive: !0
}))
};
r = function() {

    s.current  &&  (s.current.removeEventListener("touchmove", d), s.current.removeEventListener("touchend", p))
},
(0, a.default)((function() {

    return e  &&  t.current.addEventListener("touchstart", v, {

        passive: !0
    }),
function() {

    var e;
    null   == =  (e = t.current)  ||  void 0   == =  e  ||  e.removeEventListener("touchstart", v), r(), clearInterval(f.current)
}
}), [e])
};
var a = r(n(851395)),
o = n(304883),
i = 14 / 15
}
