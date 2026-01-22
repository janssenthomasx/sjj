/**
 * Module: ElementHandle
 * Original ID: 277463
 * Exports: ElementHandle
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.elementHandle = t.ElementHandle = void 0;
var r = n(a(796219)),
o = n(a(751224)),
i = n(a(684190)),
l = n(a(999944)),
c = t.ElementHandle = function() {

    return (0, l.default)((function e() {

        (0, i.default)(this, e), this.handleItemMap = void 0, this.handleItemMap = {
        }
}), [{

    key: "registerHandleItem",
    value: function(e, t) {

        this.handleItemMap[e] = t
    }
}, {

key: "before",
value: (t = (0, o.default)(r.default.mark((function e(t) {

    var a, n;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            a = Object.entries(this.handleItemMap), n = 0;
            case 1:
            if (!(n < a.length)) {

                e.next = 4;
                break
            }
        return e.next = 2, a[n][1].before(t);
        case 2:
        t = e.sent;
        case 3:
        n++, e.next = 1;
        break;
        case 4:
        return e.abrupt("return", t);
        case 5:
        case "end":
        return e.stop()
    }
}), e, this)
}))), function(e) {

return t.apply(this, arguments)
})
}, {

key: "after",
value: (e = (0, o.default)(r.default.mark((function e(t) {

    var a, n;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            a = Object.entries(this.handleItemMap), n = 0;
            case 1:
            if (!(n < a.length)) {

                e.next = 4;
                break
            }
        return e.next = 2, a[n][1].after(t);
        case 2:
        t = e.sent;
        case 3:
        n++, e.next = 1;
        break;
        case 4:
        return e.abrupt("return", t);
        case 5:
        case "end":
        return e.stop()
    }
}), e, this)
}))), function(t) {

return e.apply(this, arguments)
})
}]);
var e,
t
}(),
s = function() {

    return (0, l.default)((function e() {

        (0, i.default)(this, e), this.categories = ["tiles", "stone", "paint", "flooring", "matt_finish", "wallpape/wallfabric"]
    }), [{

        key: "before",
        value: (t = (0, o.default)(r.default.mark((function e(t) {

            var a = this;
            return r.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return e.abrupt("return", t.map((function(e) {

                        return e.categoryTypeId ? (a.categories.includes(e.categoryTypeId)  ||  delete e.locationName, e) : (delete e.locationName, e)
                    })));
                case 1:
                case "end":
                return e.stop()
            }
    }), e)
}))), function(e) {

return t.apply(this, arguments)
})
}, {

key: "after",
value: (e = (0, o.default)(r.default.mark((function e(t) {

    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.abrupt("return", t);
            case 1:
            case "end":
            return e.stop()
        }
}), e)
}))), function(t) {

return e.apply(this, arguments)
})
}]);
var e,
t
}();
(t.elementHandle = new c).registerHandleItem("location", new s)
}
