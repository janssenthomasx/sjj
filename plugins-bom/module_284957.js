/**
 * Module: module_284957
 * Original ID: 284957
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.bomDataToBom2 = c,
t.bomDataToBom2WithStatus = function(e) {

    return u.apply(this, arguments)
},
t.getBom2Data = function(e, t, a, n) {

    return d.apply(this, arguments)
},
t.toBom2 = function() {

    return p.apply(this, arguments)
};
var r = n(a(796219)),
o = n(a(751224)),
i = a(208816),
l = a(880393);

function c(e, t) {

    return s.apply(this, arguments)
}

function s() {

    return (s = (0, o.default)(r.default.mark((function e(t, a) {

        return r.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, new l.B2Data(t).genBom2Data(void 0, a);
                case 1:
                return e.abrupt("return", e.sent);
                case 2:
                case "end":
                return e.stop()
            }
    }), e)
})))).apply(this, arguments)
}

function u() {

    return (u = (0, o.default)(r.default.mark((function e(t) {

        return r.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, new l.B2Data(t).genBom2DataWithStus();
                case 1:
                return e.abrupt("return", e.sent);
                case 2:
                case "end":
                return e.stop()
            }
    }), e)
})))).apply(this, arguments)
}

function d() {

    return (d = (0, o.default)(r.default.mark((function e(t, a, n, o) {

        return r.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, new l.B2Data(t).getData(a, n, o);
                case 1:
                return e.abrupt("return", e.sent);
                case 2:
                case "end":
                return e.stop()
            }
    }), e)
})))).apply(this, arguments)
}

function p() {

    return (p = (0, o.default)(r.default.mark((function e() {

        var t;
        return r.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, (0, i.generateBomData)();
                case 1:
                return t = e.sent, e.next = 2, c(t);
                case 2:
                return e.abrupt("return", e.sent);
                case 3:
                case "end":
                return e.stop()
            }
    }), e)
})))).apply(this, arguments)
}
}
