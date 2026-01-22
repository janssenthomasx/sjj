/**
 * Module: DesignEditStateTask
 * Original ID: 701195
 * Exports: DesignEditStateTask
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DesignEditStateTask = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(684190)),
s = a(n(999944)),
l = n(518193);
t.DesignEditStateTask = function() {

    return (0, s.default)((function e() {

        (0, i.default)(this, e)
    }), [{

        key: "execute",
        value: (e = (0, o.default)(r.default.mark((function e(t, n) {

            return r.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    if (l.HSApp.EditStatus.EditStatusManager.getInstance().status  ! ==   l.HSApp.EditStatus.ENUM_EDIT_MODEL.EDIT) {

                        e.next = 1;
                        break
                    }
                return e.abrupt("return", {

                    status: "success"
                });
            case 1:
            return e.abrupt("return", {

                status: "cancel"
            });
        case 2:
        case "end":
        return e.stop()
    }
}), e)
}))), function(t, n) {

return e.apply(this, arguments)
})
}]);
var e
}()
}
