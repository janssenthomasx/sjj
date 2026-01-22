/**
 * Module: module_776131
 * Original ID: 776131
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = n(948579),
i = a(n(507291)),
r = a(n(645412)),
l = a(n(60347));
t.default = (0, o.connect)((function(e) {

    return {

        isReadonly: e.isReadonly,
        isShown: e.isShown,
        isAnimation: e.isAnimation,
        callplugin: e.callplugin
    }
}), {

createCameraHandler: r.default,
closeDialog: l.default
})(i.default)
}
