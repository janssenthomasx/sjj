/**
 * Module: module_230289
 * Original ID: 230289
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(304883);
t.default = function(e, t, n, a) {

    var o = (0, r.useRef)(!1),
    i = (0, r.useRef)(null);
    var l = (0, r.useRef)({

        top: e,
        bottom: t,
        left: n,
        right: a
    });
return l.current.top = e,
l.current.bottom = t,
l.current.left = n,
l.current.right = a,
function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
    r = e ? t < 0  &&  l.current.left  ||  t > 0  &&  l.current.right : t < 0  &&  l.current.top  ||  t > 0  &&  l.current.bottom;
    return n  &&  r ? (clearTimeout(i.current), o.current = !1) : r  &&  !o.current  ||  (clearTimeout(i.current), o.current = !0, i.current = setTimeout((function() {

        o.current = !1
    }), 50)),
!o.current  &&  r
}
}
}
