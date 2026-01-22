/**
 * Module: module_529079
 * Original ID: 529079
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getResizeImgUrl = t.getOriginImgUrl = t.getOriginImgSize = t.fitImg2Container = void 0;
var o = a(n(796219)),
i = a(n(751224));
t.getOriginImgUrl = function(e) {

    return "".concat(e, "?x-oss-process=image/info")
},
t.getResizeImgUrl = function(e, t, n) {

    return "".concat(e, "?x-oss-process=image/resize, limit_0, m_fill, w_").concat(t, ", h_").concat(n, "/quality, Q_100")
},
t.getOriginImgSize = function() {

    var e = (0, i.default)(o.default.mark((function e(t) {

        var n, a, i, r;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, fetch(t);
                case 1:
                return n = e.sent, e.next = 2, n.json();
                case 2:
                return a = e.sent, i = a.ImageWidth, r = a.ImageHeight, e.abrupt("return", [i.value, r.value].map((function(e) {

                    return parseInt(e)
                })));
            case 3:
            case "end":
            return e.stop()
        }
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}(),
t.fitImg2Container = function(e, t, n, a) {

    if (0   == =  n  ||  0   == =  a) throw new Error("图片尺寸错误");
    var o = a / n * e;
    return o  <=  t ? [e,
        o].map(Math.floor) : [n / a * t,
        t].map(Math.floor)
}
}
