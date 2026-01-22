/**
 * Module: DiffShareWallRegionInfo
 * Original ID: 786151
 * Exports: WallRegionDiffType, DiffShareWallRegionInfo
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallRegionDiffType = t.DiffShareWallRegionInfo = void 0;
var o = a(n(684190)),
i = a(n(999944));
t.WallRegionDiffType = function(e) {

    return e[e.none = 0] = "none",
    e[e.part = 1] = "part",
    e[e.all = 2] = "all",
    e
}({
}),
t.DiffShareWallRegionInfo = function() {

    return (0, i.default)((function e(t) {

        (0, o.default)(this, e), this._wallRegion = void 0, this._diffInfo = [], this._wallRegion = t
    }), [{

        key: "getDiffRegionId",
        value: function() {

            return this._wallRegion.id
        }
}, {

key: "addDiffInfo",
value: function(e, t) {

    this._diffInfo.push({

        wallId: e,
        diffType: t
    })
}
}, {

key: "sortDiffInfo",
value: function() {

    this._diffInfo.sort((function(e, t) {

        return e.diffType   == =  t.diffType ? parseInt(e.wallId) - parseInt(t.wallId) : e.diffType - t.diffType
    }))
}
}, {

key: "getFirstWallInfo",
value: function() {

    if (this._diffInfo.length > 0) return this._diffInfo[0]
}
}])
}()
}
