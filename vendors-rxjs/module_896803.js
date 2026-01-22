/**
 * Module: module_896803
 * Original ID: 896803
 * Dependencies: observable
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t,
    n = e.Symbol;
    "function"  ==  typeof n ? n.observable ? t = n.observable : (t = n("observable"), n.observable = t) : t = "@@observable";
    return t
}
}
