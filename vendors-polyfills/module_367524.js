/**
 * Module: module_367524
 * Original ID: 367524
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
Object.defineProperty(n, "ConfigConsumer", {

    enumerable: !0,
    get: function() {

        return u.ConfigConsumer
    }
}),
Object.defineProperty(n, "ConfigContext", {

    enumerable: !0,
    get: function() {

        return u.ConfigContext
    }
}),
n.default = n.configConsumerProps = void 0;
var o = r(t(564919)),
i = m(t(304883)),
l = t(426206),
c = m(t(961880)),
s = r(t(26069)),
u = t(961991),
d = t(552160),
f = r(t(628535)),
p = r(t(474175));

function m(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return (m = function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o, i, l = {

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
})(e, n)
}
n.configConsumerProps = ["getTargetContainer",
    "getPopupContainer",
    "rootPrefixCls",
    "getPrefixCls",
    "renderEmpty",
    "csp",
    "autoInsertSpaceInButton",
    "locale",
    "pageHeader"];
var h = function(e) {

    i.useEffect((function() {

        e.direction  &&  (f.default.config({

            rtl: "rtl"   == =  e.direction
        }), p.default.config({

        rtl: "rtl"   == =  e.direction
    }))
}), [e.direction]);
var n = function(n) {

    return function(t, r) {

        var a = e.prefixCls;
        if (r) return r;
        var o = a  ||  n.getPrefixCls("");
        return t ? "".concat(o, "-").concat(t) : o
    }
};
return i.createElement(s.default, null, (function(t, r, a) {

    return i.createElement(u.ConfigConsumer, null, (function(t) {

        return function(t, r) {

            var a = e.children,
            s = e.getTargetContainer,
            f = e.getPopupContainer,
            p = e.renderEmpty,
            m = e.csp,
            h = e.autoInsertSpaceInButton,
            b = e.form,
            g = e.input,
            v = e.locale,
            y = e.pageHeader,
            w = e.componentSize,
            x = e.direction,
            k = e.space,
            O = e.virtual,
            E = e.dropdownMatchSelectWidth,
            C = (0, o.default)((0, o.default)({
            }, t), {

            getPrefixCls: n(t),
            csp: m,
            autoInsertSpaceInButton: h,
            locale: v  ||  r,
            direction: x,
            space: k,
            virtual: O,
            dropdownMatchSelectWidth: E
        });
    s  &&  (C.getTargetContainer = s), f  &&  (C.getPopupContainer = f), p  &&  (C.renderEmpty = p), y  &&  (C.pageHeader = y), g  &&  (C.input = g), b  &&  (C.form = b);
    var P = a,
    _ = {
    };
v  &&  v.Form  &&  v.Form.defaultValidateMessages  &&  (_ = v.Form.defaultValidateMessages), b  &&  b.validateMessages  &&  (_ = (0, o.default)((0, o.default)({
}, _), b.validateMessages)), Object.keys(_).length > 0  &&  (P = i.createElement(l.FormProvider, {

validateMessages: _
}, a));
var M = void 0   == =  v ? P : i.createElement(c.default, {

    locale: v  ||  r,
    _ANT_MARK__: c.ANT_MARK
}, P);
return i.createElement(d.SizeContextProvider, {

    size: w
}, i.createElement(u.ConfigContext.Provider, {

value: C
}, M))
}(t, a)
}))
}))
};
h.ConfigContext = u.ConfigContext;
n.default = h
}
