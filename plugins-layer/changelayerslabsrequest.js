/**
 * Module: ChangeLayerSlabsRequest
 * Original ID: 992909
 * Exports: ChangeLayerSlabsRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeLayerSlabsRequest = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294));

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, c() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function c() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (c = function() {

    return !!e
})()
}
t.ChangeLayerSlabsRequest = function(e) {

    function t(e, n, i) {

        var r;
        return (0, a.default)(this, t),
        (r = u(this, t)).layer = e,
        r._beforeData = n,
        r._afterData = i,
        r
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "dirtyLayerInfo",
        value: function() {

            HSCore.Util.Layer.dirtyLayerInfo(this.layer), HSCore.Util.Layer.refreshFaceMixpaint(this.layer);
            var e = HSCore.Util.Layer.getUnderLayer(this.layer);
            e  &&  (HSCore.Util.Layer.dirtyLayerInfo(e), HSCore.Util.Layer.refreshFaceMixpaint(e))
        }
}, {

key: "doRequest",
value: function(e) {

    t.restoreFromData(this.layer, e), Object.values(this.layer.floorSlabs).forEach((function(e) {

        e.dirtyGeometry()
    })), this.dirtyLayerInfo()
}
}, {

key: "onCommit",
value: function() {

    this.doRequest(this._afterData)
}
}, {

key: "onUndo",
value: function() {

    this.doRequest(this._beforeData)
}
}, {

key: "onRedo",
value: function() {

    this.doRequest(this._afterData)
}
}], [{

key: "saveToData",
value: function(e, t) {

    var n = Object.values(e.floorSlabs);
    HSCore.Util.Transaction.saveEntitiesToData(n, t)
}
}, {

key: "restoreFromData",
value: function(e, t) {

    var n = Object.values(e.floorSlabs);
    HSCore.Util.Transaction.restoreEntitiesFromData(n, t)
}
}])
}(HSCore.Transaction.Request)
}
