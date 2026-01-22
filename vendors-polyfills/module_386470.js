/**
 * Module: module_386470
 * Original ID: 386470
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = function(e, n) {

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
}(t(913086)),
i = r(t(404097)),
l = r(t(723292)),
c = r(t(983282)),
s = t(650081),
u = r(t(420020));
var d = o.default;
d.Item = i.default,
d.List = c.default,
d.ErrorList = l.default,
d.useForm = o.useForm,
d.Provider = s.FormProvider,
d.create = function() {

    (0, u.default)(!1, "Form", "antd v4 removed `Form.create`. Please remove or use `@ant-design/compatible` instead.")
};
n.default = d
}
