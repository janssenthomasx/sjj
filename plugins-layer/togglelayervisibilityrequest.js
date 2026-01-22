/**
 * Module: ToggleLayerVisibilityRequest
 * Original ID: 766002
 * Exports: ToggleLayerVisibilityRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ToggleLayerVisibilityRequest = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}

function p(e, t, n, i) {

    var a = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.ToggleLayerVisibilityRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = c(this, t))._layer = e,
        i.visible = n,
        i
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            this.visible ? this._layer.setFlagOff(HSCore.Model.EntityFlagEnum.hidden, !1) : this._layer.setFlagOn(HSCore.Model.EntityFlagEnum.hidden, !1), p(t, "onCommit", this, 3)([]), this._dirtyEntities()
        }
}, {

key: "onUndo",
value: function() {

    p(t, "onUndo", this, 3)([]), this._dirtyEntities()
}
}, {

key: "onRedo",
value: function() {

    p(t, "onRedo", this, 3)([]), this._dirtyEntities()
}
}, {

key: "_dirtyEntities",
value: function() {

    this._layer.forEachSlab((function(e) {

        e.dirty()
    }));
var e = HSCore.Util.Layer.getUnderLayer(this._layer);
e  &&  e.forEachWall((function(e) {

    e.dirty()
}))
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "多层切换到楼层-显示楼层操作"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSCore.Transaction.Common.StateRequest)
}
