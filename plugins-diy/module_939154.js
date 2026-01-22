/**
 * Module: module_939154
 * Original ID: 939154
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.determineRoomType = function(e) {

    return l.apply(this, arguments)
};
var o = a(n(796219)),
i = a(n(751224)),
r = n(775602);

function l() {

    return (l = (0, i.default)(o.default.mark((function e(t) {

        var n, a, i;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return i = r.RoomTypeRules.map((function(e) {

                    return e.matchByCategoryOrContentType(t)
                })).filter((function(e) {

                return e.score > 3
            })).sort((function(e, t) {

            return t.score - e.score
        })), e.abrupt("return", null  ! ==   (n = null   == =  (a = i[0])  ||  void 0   == =  a ? void 0 : a.roomType)  &&  void 0  ! ==   n ? n : "");
    case 1:
    case "end":
    return e.stop()
}
}), e)
})))).apply(this, arguments)
}
}
