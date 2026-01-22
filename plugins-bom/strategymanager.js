/**
 * Module: StrategyManager
 * Original ID: 986453
 * Exports: StrategyManager
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.StrategyManager = void 0;
var r = n(a(796219)),
o = n(a(420799)),
i = n(a(797560)),
l = n(a(751224)),
c = n(a(684190)),
s = n(a(999944)),
u = a(322517),
d = a(71192),
p = a(172906),
f = a(276290),
m = a(626419),
g = a(759055),
h = a(387899);
t.StrategyManager = function() {

    return (0, s.default)((function e() {

        (0, c.default)(this, e), this._arr = void 0, this._dataByVersion = void 0, this._tempCache = void 0, this._getFlatEntityIdsAndCategoryByStrategies = function(e) {

            var t = e.templateData,
            a = e.strategies,
            n = e.instanceId,
            r = {

                flatEntityIds: [],
                reason: void 0,
                category: void 0
            };
        return a.some((function(e) {

            for (var o = t.room, i = 0; i < o.length; i++) {

                var l = o[i];
                if ((r = e.getFlatEntityIdsAndCategory({

                    instanceId: n,
                    strategies: a,
                    room: l
                })).flatEntityIds.length > 0  ||  r.reason) return !0
        }
    return !1
})), r
}, this._getIdsFromCache = function(e) {

var t = e.tempCache,
a = e.instanceId;
if (t[a]) return t[a].flatEntityIds;
for (var n = Object.keys(t), r = 0; r < n.length; r++) {

    var o = t[n[r]].flatEntityIds;
    if (o.includes(a)) return o
}
return []
}, this._arr = [], this._dataByVersion = {
}, this._init(), this._tempCache = {
}
}), [{

    key: "_init",
    value: function() {

        var e = new u.SoftContentStrategy,
        t = new d.CustomizeContentStrategy,
        a = new p.DiyStrategy,
        n = new f.MixPaintStrategy,
        r = new m.CeilingStrategy;
        this._arr.push(e, t, a, n, r)
    }
}, {

key: "initData",
value: (e = (0, l.default)(r.default.mark((function e(t, a) {

    var n, o;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (!this._dataByVersion[a]) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        return n = t.replace(/v(\d+)\/templateData.json$/, "v".concat(a, "/templateData.json")), e.next = 2, (0, h.query)(n);
        case 2:
        o = e.sent, this._dataByVersion[a] = {

            templateDataUrl: n,
            templateData: o
        };
    case 3:
    case "end":
    return e.stop()
}
}), e, this)
}))), function(t, a) {

return e.apply(this, arguments)
})
}, {

key: "deleteData",
value: function() {

    this._dataByVersion = {
    }, this._tempCache = {
}
}
}, {

key: "getData",
value: function(e) {

    return this._dataByVersion[e]
}
}, {

key: "addData",
value: function(e) {

    var t = e.type,
    a = e.importData,
    n = e.version;
    this._dataByVersion[n]  &&  Object.assign(this._dataByVersion[n], (0, i.default)({
    }, t, a))
}
}, {

key: "getFlatEntityIds",
value: function(e, t) {

    var a = [],
    n = this._dataByVersion[t];
    if (!n) return {

        ids: a
    };
if (a.push.apply(a, (0, o.default)(this._getIdsFromCache({

    tempCache: this._tempCache,
    instanceId: e
}))), a.length > 0) return {

ids: a
};
var r = this._getFlatEntityIdsAndCategoryByStrategies({

    templateData: n.templateData,
    strategies: this._arr,
    instanceId: e
});
return a.push.apply(a, (0, o.default)(r.flatEntityIds)), this._tempCache[e] = r, {

    ids: r.flatEntityIds,
    reason: r.reason
}
}
}, {

key: "isOnlyCanSelectOne",
value: function(e) {

    var t = this;
    return Object.keys(this._tempCache).some((function(a) {

        var n = t._tempCache[a],
        r = n.flatEntityIds;
        return !(!e.some((function(e) {

            return r.includes(e)
        }))  ||  n.category  ! ==   g.ENUM_SINGLE_SELECT_CATEGORY.Face  &&  n.category  ! ==   g.ENUM_SINGLE_SELECT_CATEGORY.Ceiling)
}))
}
}]);
var e
}()
}
