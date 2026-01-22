/**
 * Module: CleanupLayerRequest
 * Original ID: 283908
 * Exports: CleanupLayerRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CleanupLayerRequest = void 0;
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
t.CleanupLayerRequest = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = c(this, t))._layer = e,
        n._beforeData = {
        },
    n
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "doRequest",
        value: function() {

            var e = this,
            t = this._layer,
            n = !1;
            this._layer.traverse((function(t) {

                if (HSCore.Util.DEntityUtils.isDModel(t)  &&  t.parent   == =  e._layer) {

                    n  ||  (e.tryCreateEntityProxyUndoRedoObject(t), n = !0);
                    var i = t.getProxyObject();
                    i ? i.removeFromFloorplan(t) : HSCore.Util.Content.removeContent(t)
                }
        })), t.removeAllChildrenByTypes(["molding", "opening", "popening", "beam", "structure", "content", "group", "lightgroup", "wall"]), HSCore.Util.TgWall.updateLayer(t)
}
}, {

key: "onCommit",
value: function() {

    this.doRequest(), HSCore.Util.Layer.dirtyLayerInfo(this._layer), p(t, "onCommit", this, 3)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "onUndo",
value: function() {

    p(t, "onUndo", this, 3)([]), HSCore.Util.Layer.dirtyLayerInfo(this._layer)
}
}, {

key: "onRedo",
value: function() {

    p(t, "onRedo", this, 3)([]), HSCore.Util.Layer.dirtyLayerInfo(this._layer)
}
}, {

key: "getDescription",
value: function() {

    return "删除设计中所有墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSCore.Transaction.Common.StateRequest)
}
