/**
 * Module: module_310183
 * Original ID: 310183
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.useLayoutState = function(e) {

    var t = (0, o.useRef)(e),
    n = (0, o.useState)({
    }),
r = (0, a.default)(n, 2)[1],
i = (0, o.useRef)(null),
l = (0, o.useRef)([]);
return (0, o.useEffect)((function() {

    return function() {

        i.current = null
    }
}), []),
[t.current,
    function(e) {

        l.current.push(e);
        var n = Promise.resolve();
        i.current = n,
        n.then((function() {

            if (i.current   == =  n) {

                var e = l.current,
                a = t.current;
                l.current = [], e.forEach((function(e) {

                    t.current = e(t.current)
                })), i.current = null, a  ! ==   t.current  &&  r({
            })
    }
}))
}]
},
t.useTimeoutLock = function(e) {

    var t = (0, o.useRef)(e  ||  null),
    n = (0, o.useRef)();

    function r() {

        window.clearTimeout(n.current)
    }
return (0, o.useEffect)((function() {

    return r
}), []),
[function(e) {

        t.current = e,
        r(),
        n.current = window.setTimeout((function() {

            t.current = null, n.current = void 0
        }), 100)
},
function() {

    return t.current
}]
};
var a = r(n(33557)),
o = n(304883)
}
