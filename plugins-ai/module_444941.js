/**
 * Module: module_444941
 * Original ID: 444941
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
r = n(403381),
l = (a(n(724403)), (0, o.createAction)(i.default.COLLECT_PRODUCTS_SUCCEEDED));
t.default = function() {

    return function(e) {

        var t = (0, r.getCameraPositions)();
        return t  &&  0  ! ==   t.length ? (e(l(t)), Promise.resolve()) : (e(l([])), Promise.resolve())
    }
}
}
