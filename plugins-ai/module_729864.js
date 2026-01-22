/**
 * Module: module_729864
 * Original ID: 729864
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = n(822736),
i = a(n(760779)),
r = (0, o.createAction)(i.default.CHANGE_START_INDEX);
t.default = function(e) {

    return function(t) {

        t(r({

            startIndex: e
        }))
}
}
}
