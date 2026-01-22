/**
 * Module: module_788414
 * Original ID: 788414
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function() {

    var e = i.useRef(null),
    n = i.useCallback((function(n) {

        return function(t) {

            var r;
            u  +=  1;
            var a, o = i.createRef(),
            l = i.createElement(c.default, {

                key: "modal-".concat(u),
                config: n(t),
                ref: o,
                afterClose: function() {

                    a()
                }
        });
    return a = null   == =  (r = e.current)  ||  void 0   == =  r ? void 0 : r.patchElement(l), {

        destroy: function() {

            o.current  &&  o.current.destroy()
        },
    update: function(e) {

        o.current  &&  o.current.update(e)
    }
}
}
}), []);
return [i.useMemo((function() {

        return {

            info: n(s.withInfo),
            success: n(s.withSuccess),
            error: n(s.withError),
            warning: n(s.withWarn),
            confirm: n(s.withConfirm)
        }
}), []),
i.createElement(d, {

    ref: e
})]
};
var o = r(t(33557)),
i = function(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = n ? r : t) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, n)
}(t(304883)),
l = r(t(637087)),
c = r(t(504746)),
s = t(701001);
var u = 0,
d = i.memo(i.forwardRef((function(e, n) {

    var t = (0, l.default)(),
    r = (0, o.default)(t, 2),
    a = r[0],
    c = r[1];
    return i.useImperativeHandle(n, (function() {

        return {

            patchElement: c
        }
}), []), i.createElement(i.Fragment, null, a)
})))
}
