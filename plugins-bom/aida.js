/**
 * Module: AIDA
 * Original ID: 741157
 * Exports: AIDA
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = a(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AIDA = void 0;
var o = n(a(416996)),
i = function(e, t) {

    if ("function"  ==  typeof WeakMap) var a = new WeakMap,
    n = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? n : a) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, t)
}(a(304883)),
l = n(a(909772)),
c = n(a(200558));
a(58230);
t.AIDA = (0, i.forwardRef)((function(e, t) {

    var a, n = (0, i.useState)(null   == =  (a = e.visible)  ||  void 0   == =  a  ||  a),
    r = (0, o.default)(n, 2),
    s = r[0],
    u = r[1],
    d = "fp"   == =  HSApp.Config.TENANT ? c.default : l.default;
    (0, i.useImperativeHandle)(t, (function() {

        return {

            show: function() {

                return u(!0)
            },
        hide: function() {

            return u(!1)
        }
}
}));
return s ? i.default.createElement("img", {

    className: "aida-entry",
    src: d,
    onClick: function() {

        HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.AIDA).openAIDA("imagelist")
    }
}) : null
}))
}
