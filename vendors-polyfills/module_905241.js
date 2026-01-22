/**
 * Module: module_905241
 * Original ID: 905241
 */

(e, n, t) => {

    "use strict";
    var r = t(836596);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = n.SizeContextProvider = void 0;
var a = r(t(304883)),
o = a.createContext(void 0);
n.SizeContextProvider = function(e) {

    var n = e.children,
    t = e.size;
    return a.createElement(o.Consumer, null, (function(e) {

        return a.createElement(o.Provider, {

            value: t  ||  e
        }, n)
}))
};
var i = o;
n.default = i
}
