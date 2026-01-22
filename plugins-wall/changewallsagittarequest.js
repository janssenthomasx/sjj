/**
 * Module: ChangeWallSagittaRequest
 * Original ID: 490541
 * Exports: ChangeWallSagittaRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeWallSagittaRequest = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

    var a = (0, s.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.ChangeWallSagittaRequest = function(e) {

    function t(e, n) {

        var i;
        (0, a.default)(this, t);
        var o = e.getUniqueParent();
        return (i = u(this, t, [o])).entity = e,
        i.sagitta = n,
        i.contentInfoMap = new Map,
        i.wall = e,
        i._preLayerSlabInfo = HSCore.Util.Slab.getLayerSlabAutoRegions(o),
        i
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "doRequest",
        value: function() {

            if (this.wall.curve instanceof HSCore.Model.Geom.ArcCurve) {

                this._storeOpeningPosition();
                var e = GeLib.VectorUtils.toTHREEVector3(this.wall.from),
                n = GeLib.VectorUtils.toTHREEVector3(this.wall.to),
                i = GeLib.ArcUtils.getCenterRadiusBySagitta(e, n, this.sagitta);
                this.wall.changeToArcWall(i.center, this.wall.curve.clockwise);
                var a = HSCore.Util.Wall.findConnectedWalls([this.wall], !0);
                a = a.filter((function(e) {

                    return !!e.getUniqueParent()
                })), HSCore.Util.Wall.cleanUpInvalidWalls(a);
            var o = HSApp.App.getApp().associationManager;
            HSCore.Util.Wall.getWallsPoints(a).forEach((function(e) {

                o.updateAssociation(e)
            })), a.forEach((function(e) {

            return e.dirtyGeometry()
        })), HSCore.Util.Wall.updateWallsFaces(a);
    var r = this.wall.getUniqueParent();
    HSCore.Util.Slab.updateLayersSlabAfterWallChanged(r, this._preLayerSlabInfo), this._restoreOpeningPosition(), p(t, "doRequest", this, 3)([])
}
}
}, {

key: "_storeOpeningPosition",
value: function() {

    var e = this,
    t = this.entity,
    n = Object.values(t.openings),
    i = HSCore.Util.Wall.toTHREECurve(t);
    n.forEach((function(e) {

        if (!e.instanceOf(HSConstants.ModelClass.NgParametricWindowHole)) {

            var t = GeLib.VectorUtils.toTHREEVector3(e);
            t.z = 0;
            var n = this._getCurveParameter(i, t),
            a = this._getCurvePointAxis(i, n);
            this.contentInfoMap.set(e, {

                param: n,
                pointAxis: a
            })
    }
}), this), Object.values(t.contents).forEach((function(t) {

var n = GeLib.VectorUtils.toTHREEVector3(t);
n.z = 0;
var a = e._getCurveParameter(i, n),
o = e._getCurvePointAxis(i, a);
e.contentInfoMap.set(t, {

    param: a,
    pointAxis: o
})
}))
}
}, {

key: "_restoreOpeningPosition",
value: function() {

    var e = this.entity;
    if (e) {

        e.refreshBoundInternal();
        var t = HSCore.Util.Wall.toTHREECurve(e);
        this.contentInfoMap.forEach((function(n, i) {

            var a = this._getCurvePointAxis(t, n.param),
            o = function(e, t) {

                function n(e) {

                    var t = e.uPoint,
                    n = e.uTangent,
                    i = new THREE.Vector2(-n.y, n.x),
                    a = new THREE.Matrix3;
                    return a.set(t.x, t.y, 1, n.x, n.y, 0, i.x, i.y, 0), a.transpose(), a
                }
            var i = n(e),
            a = n(t);
            return (new THREE.Matrix3).multiplyMatrices(a, (new THREE.Matrix3).getInverse(i))
        }(n.pointAxis, a),
    r = new THREE.Vector2(i.x, i.y).applyMatrix3(o);
    i.x = r.x, i.y = r.y, HSCore.Util.Content.autoFitToWall(e, i), i.assignTo(e), (i instanceof HSCore.Model.POrdinaryWindow  ||  i instanceof HSCore.Model.BayWindow)  &&  i.buildPartsInfo()
}), this)
}
}
}, {

key: "_getCurveParameter",
value: function(e, t) {

    return e instanceof THREE.ArcCurve ? GeLib.ArcUtils.getParameter(e, t) : e.closestPointToPointParameter(t)
}
}, {

key: "_getCurvePointAxis",
value: function(e, t) {

    var n, i;
    return e instanceof THREE.ArcCurve ? (n = e.getPoint(t), i = e.getTangent(t)) : (n = new THREE.Vector3, e.at(t, n), i = (new THREE.Vector3).subVectors(e.end, e.start).normalize()), {

        uPoint: n,
        uTangent: i
    }
}
}, {

key: "onUndo",
value: function() {

    p(t, "onUndo", this, 3)([]), this._dirtyModifiedWalls()
}
}, {

key: "onRedo",
value: function() {

    p(t, "onRedo", this, 3)([]), this._dirtyModifiedWalls()
}
}, {

key: "_dirtyModifiedWalls",
value: function() {

    var e = HSCore.Util.Wall.findConnectedWalls([this.entity], !0);
    (e = e.filter((function(e) {

        return !!e.getUniqueParent()
    }))).forEach((function(e) {

    e.dirtyGeometry()
}))
}
}])
}(HSApp.Request.LayerStructureEditRequest)
}
