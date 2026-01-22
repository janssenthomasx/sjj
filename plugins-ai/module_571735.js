/**
 * Module: module_571735
 * Original ID: 571735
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
l = (0, o.createAction)(i.default.RESIZE_PAGE_LENGTH);
t.default = function() {

    return function(e) {

        var t = (0, r.getPageSize)();
        e(l({

            pageSize: t
        }))
}
}
}
