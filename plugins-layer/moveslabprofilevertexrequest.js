/**
 * Module: MoveSlabProfileVertexRequest
 * Original ID: 351819
 * Exports: MoveSlabProfileVertexRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MoveSlabProfileVertexRequest = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = n(635589),
d = n(81274);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}

function h(e, t, n, i) {

    var a = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.MoveSlabProfileVertexRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = p(this, t)).vertex = void 0,
        i.layer = void 0,
        i.moveBeginPosition = void 0,
        i.vertex = e,
        i.layer = n,
        i.moveBeginPosition = {

            x: i.vertex.x,
            y: i.vertex.y
        },
    i
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onReceive",
        value: function(e, n) {

            return "move"   == =  e ? (this._onMove(n.offset), !0) : h(t, "onReceive", this, 3)([e, n])
        }
}, {

key: "onCommit",
value: function() {

    this.removeDuplicatePoints(), c.HSCore.Util.TgSlab.updateLayerSlabFaces(this.layer), h(t, "onCommit", this, 3)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "移动楼板端点 "
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.SlabOperation
}
}, {

key: "removeDuplicatePoints",
value: function() {

    var e = this.vertex;
    c.HSCore.Util.Point.getConnectPoints(e).forEach((function(t) {

        c.HSCore.Util.Math.isSamePoint(t, e)  &&  d.Util.tryMergeVertexOnLoop(t)
    }))
}
}, {

key: "_onMove",
value: function(e) {

    if (e) {

        var t = this._applyMoveRule(e);
        t = this._adjustMovePosition(t), this.vertex.set(t.x, t.y), this.vertex.dirtyGeometry()
    }
}
}, {

key: "_adjustMovePosition",
value: function(e) {

    Math.PI, GeLib.VectorUtils.toTHREEVector3(e), new THREE.Vector3(0, 0, 1);
    return e
}
}, {

key: "_applyMoveRule",
value: function(e) {

    return {

        x: this.moveBeginPosition.x + e.x,
        y: this.moveBeginPosition.y + e.y
    }
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
