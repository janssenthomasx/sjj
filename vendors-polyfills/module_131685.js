/**
 * Module: module_131685
 * Original ID: 131685
 */

(e, n, t) => {

    "use strict";
    var r = t(836596),
    a = t(283673);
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
var o = a(t(332541)),
i = r(t(304883)),
l = t(426206),
c = r(t(139985)),
s = a(t(153450)),
u = t(272914),
d = t(905241),
f = a(t(107730)),
p = a(t(275848));
n.configConsumerProps = ["getTargetContainer",
    "getPopupContainer",
    "rootPrefixCls",
    "getPrefixCls",
    "renderEmpty",
    "csp",
    "autoInsertSpaceInButton",
    "locale",
    "pageHeader"];
var m = function(e) {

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
m.ConfigContext = u.ConfigContext;
var h = m;
n.default = h
}
