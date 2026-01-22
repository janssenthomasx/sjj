/**
 * Module: SaveGetDataStage
 * Original ID: 989252
 * Exports: SaveGetDataStage
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SaveGetDataStage = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(684190)),
s = a(n(999944)),
l = a(n(664072));
t.SaveGetDataStage = function() {

    return (0, s.default)((function e(t) {

        (0, i.default)(this, e), this.app = void 0, this.getData = void 0, this.getDumpServices = void 0;
        var n = t.saveService;
        this.getDumpServices = n.getDumpServices, this.getData = n.getData.bind(n), this.app = n.app
    }), [{

        key: "execute",
        value: (e = (0, o.default)(r.default.mark((function e(t, n) {

            var a, o, i = this;
            return r.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return a = function() {

                        return i.getData(t)
                    }, e.next = 1, l.default.getDataWithDumpData(a, this.getDumpServices());
                case 1:
                return o = e.sent, e.abrupt("return", {

                    status: "success",
                    data: o
                });
            case 2:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function(t, n) {

return e.apply(this, arguments)
})
}]);
var e
}()
}
