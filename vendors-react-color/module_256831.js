/**
 * Module: module_256831
 * Original ID: 256831
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = r(n(304883));
t.default = function(e, t) {

    var n = a.default.useRef(!1),
    r = a.default.useRef(null);

    function o() {

        window.clearTimeout(r.current)
    }
return [function a(i) {

        if (o(), n.current  &&  !0  ! ==   i) r.current = window.setTimeout((function() {

            n.current = !1, a()
        }), t);
    else {

        if (!1   == =  e(i)) return;
        n.current = !0,
        r.current = window.setTimeout((function() {

            n.current = !1
        }), t)
}
},
function() {

    n.current = !1,
    o()
}]
}
}
