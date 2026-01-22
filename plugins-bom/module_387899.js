/**
 * Module: module_387899
 * Original ID: 387899
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.queryImportData = t.query = void 0;
var r = n(a(796219)),
o = n(a(751224)),
i = t.query = function() {

    var e = (0, o.default)(r.default.mark((function e(t) {

        var a, n;
        return r.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, fetch(t, {

                    cache: "no-cache"
                });
            case 1:
            return a = e.sent, e.next = 2, a.json();
            case 2:
            return n = e.sent, e.next = 3, n;
            case 3:
            return e.abrupt("return", e.sent);
            case 4:
            case "end":
            return e.stop()
        }
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}();
t.queryImportData = function() {

    var e = (0, o.default)(r.default.mark((function e(t) {

        var a, n, o;
        return r.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return a = t.url, n = t.replaceJsonName, o = a.substring(0, a.lastIndexOf("/")) + n, e.abrupt("return", i(o).catch((function() {

                    return {
                    }
            })));
        case 1:
        case "end":
        return e.stop()
    }
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}()
}
