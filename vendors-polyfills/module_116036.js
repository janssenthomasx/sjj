/**
 * Module: module_116036
 * Original ID: 116036
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(836596);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = a(t(304883)),
i = r(t(917588)),
l = t(131685),
c = function(e) {

    return o.createElement(l.ConfigConsumer, null, (function(n) {

        var t = (0, n.getPrefixCls)("empty");
        switch (e) {

            case "Table":
            case "List":
            return o.createElement(i.default, {

                image: i.default.PRESENTED_IMAGE_SIMPLE
            });
        case "Select":
        case "TreeSelect":
        case "Cascader":
        case "Transfer":
        case "Mentions":
        return o.createElement(i.default, {

            image: i.default.PRESENTED_IMAGE_SIMPLE,
            className: "".concat(t, "-small")
        });
    default:
    return o.createElement(i.default, null)
}
}))
};
n.default = c
}
