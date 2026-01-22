/**
 * Module: module_359718
 * Original ID: 359718
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.executeSaveOriginExtend = function(e) {

    return r.apply(this, arguments)
},
t.registerOnSaveOriginExtend = function(e) {

    HSApp.Interface.ServiceExtend.registerService("save-design-extend", e)
};
var a = o(n(796219)),
i = o(n(751224));

function r() {

    return (r = (0, i.default)(a.default.mark((function e(t) {

        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.abrupt("return", HSApp.Interface.ServiceExtend.executeService("save-design-extend", t));
                case 1:
                case "end":
                return e.stop()
            }
    }), e)
})))).apply(this, arguments)
}
}
