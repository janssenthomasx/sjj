/**
 * Module: CmdElevationSelect
 * Original ID: 983459
 * Exports: CmdElevationSelect
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdElevationSelect = void 0;
var a = o(n(797560)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(690294)),
u = n(815362),
d = n(635589),
p = n(518193),
g = n(193301);

function m(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var o = Object.getOwnPropertySymbols(e);
        t  &&  (o = o.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, o)
}
return n
}

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.CmdElevationSelect = function(e) {

    function t(e) {

        var n;
        return (0, i.default)(this, t),
        (n = h(this, t))._selectFaceConfirmCb = e,
        n._wallFaceInfo = new Map,
        n._detectedInfo = void 0,
        n._app = p.HSApp.App.getApp(),
        n._thresholdNum = n._app.getActive2DView().screenLengthToModel(20),
        n._gizmo = void 0,
        n._app.getActive2DView().context  &&  n._app.getActive2DView().context.onResized(),
        n
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this,
            t = this._app.getActive3DView(),
            n = t.context  &&  t.context.auxOptions  &&  t.context.auxOptions.canCreateEntity;
            this._app.floorplan.forEachActiveWall((function(t) {

                if (!(t.isFlagOn(d.HSCore.Model.EntityFlagEnum.freezed)  ||  n  &&  !n(t))) {

                    var o, a = Object.values(t.leftFaces)[0],
                    i = Object.values(t.rightFaces)[0];
                    if (!t.isArcWall()) {

                        if (o = new u.Line2d(t.from, t.to), a) {

                            var r = d.HSCore.Util.TgWall.makeByOffseted(o, -t.width / 2);
                            e._wallFaceInfo.set(a, {

                                wall: t,
                                seg: r,
                                isLeft: !0
                            })
                    }
                if (i) {

                    var l = d.HSCore.Util.TgWall.makeByOffseted(o, t.width / 2);
                    e._wallFaceInfo.set(i, {

                        wall: t,
                        seg: l,
                        isLeft: !1
                    })
            }
    }
}
})), this._app.userTrackLogger  &&  this._app.userTrackLogger.push("switchView", {

argInfo: {

    param: "切换立面"
},
clicksRatio: {

    id: "switchView",
    name: "视图切换"
},
description: "切换立面"
})
}
}, {

key: "onReceive",
value: function(e, t) {

    switch (e) {

        case HSDevice.MouseEvents.Move:
        return this._detectClosetFace(t);
        case HSDevice.MouseEvents.Click:
        if (this._detectedInfo) {

            this._selectFaceConfirmCb  &&  this._selectFaceConfirmCb(this._detectedInfo.face);
            var n = this._app.getActive3DView();
            this._app.selectionManager.unselectAll(), this._app.selectionManager.select(this._detectedInfo.face), n.switchCameraByType(p.HSApp.Environment.CommonEnvironment.viewMode2CameraType(p.HSApp.View.ViewModeEnum.Elevation))
        }
    return !0;
    case HSDevice.MouseEvents.Out:
    var o = t.event.toElement;
    return !!(o  &&  this._app.getActive2DView().domElement.contains(o)  ||  this._app.viewMode3D  ! ==   p.HSApp.View.ViewModeEnum.Elevation  ||  this._app.is2DViewActive())  ||  (this.mgr.complete(), !1);
    default:
    return !1
}
}
}, {

key: "onCleanup",
value: function() {

    this._destroyGizmo(), this._detectedInfo  &&  this._detectedInfo.wall.setFlagOff(d.HSCore.Model.WallFlagEnum.hoverOn, !0), this._wallFaceInfo.clear()
}
}, {

key: "_detectClosetFace",
value: function(e) {

    var t = new u.Vector2(e.position),
    n = [];
    if (this._wallFaceInfo.forEach((function(e, o) {

        var i = e.seg.getParamAt(t),
        r = e.seg.getRange();
        if (!(i < r.min  ||  i > r.max)) {

            var l = e.seg.getProjectedPtBy(t).distanceTo(t);
            n.push(function(e) {

                for (var t = 1; t < arguments.length; t++) {

                    var n = null  !=  arguments[t] ? arguments[t] : {
                    };
                t % 2 ? m(Object(n), !0).forEach((function(t) {

                    (0, a.default)(e, t, n[t])
                })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : m(Object(n)).forEach((function(t) {

                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
            }))
    }
return e
}({

distance: l,
face: o
}, e))
}
})), n.sort((function(e, t) {

return e.distance - t.distance
})), n[0]  &&  n[0].distance < this._thresholdNum) {

if (this._detectedInfo  &&  this._detectedInfo.face   == =  n[0].face) return !0;
this._detectedInfo  &&  (this._detectedInfo.wall.setFlagOff(d.HSCore.Model.WallFlagEnum.hoverOn, !0), this._destroyGizmo()), n[0].wall.setFlagOn(d.HSCore.Model.WallFlagEnum.hoverOn, !0), this._detectedInfo = n[0];
var o = this._detectedInfo.seg.getMidPt(),
i = this._detectedInfo.seg.getTangentAt(this._detectedInfo.seg.getParamAt(o)),
r = new u.Line2d({

    x: 0,
    y: 0
}, i, [0, 1]).getLeftNormal(),
l = r.multiplied(this._app.getActive2DView().screenLengthToModel(10));
return this._detectedInfo.isLeft ? r.reverse() : l.reverse(), this._createGizmo(o.add(l), Math.atan2(r.y, r.x)), !0
}
return this._detectedInfo  &&  this._detectedInfo.wall.setFlagOff(d.HSCore.Model.WallFlagEnum.hoverOn, !0), this._destroyGizmo(), this._detectedInfo = void 0, !1
}
}, {

key: "_createGizmo",
value: function(e, t) {

    var n = this._app.getActive2DView(),
    o = n.gizmoManager;
    this._gizmo = new g.Triangle(n.context, n.displayLayers.temp, {

        width: n.screenLengthToModel(12),
        height: n.screenLengthToModel(22),
        position: e,
        rotation: t
    }), o.addGizmo(this._gizmo)
}
}, {

key: "_destroyGizmo",
value: function() {

    this._gizmo  &&  (this._app.getActive2DView().gizmoManager.removeGizmo(this._gizmo), this._gizmo.cleanup(), this._gizmo = void 0)
}
}, {

key: "getDescription",
value: function() {

    return "立面图操作"
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ViewOperation
}
}])
}(p.HSApp.Cmd.Command)
}
