/**
 * Module: module_879234
 * Original ID: 879234
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(420799)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(713688)),
c = a(n(690294)),
d = a(n(815362)),
p = n(635589),
f = n(518193),
g = n(969029);

function h(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = h(this, t))._curMousePosVec2 = new d.default.Vector2,
        a._originPosVec2 = void 0,
        a._gizmoDir = void 0,
        a._needMove = !1,
        a._openingStartPos = void 0,
        a._node = void 0,
        a._initVal = 0,
        a._parametricOpening = void 0,
        a._request = void 0,
        a._app = f.HSApp.App.getApp(),
        a._activeGrip = void 0,
        a._snapHelper = void 0,
        a._calcArcWallSDKParams = function(e) {

            var t,
            n,
            r = a._parametricOpening.getHost();
            if (r instanceof p.HSCore.Model.Wall  &&  r.isArcWall()) {

                var o = a._parametricOpening.get2DViewData();
                if (o) {

                    var i = "left"   == =  (null   == =  (t = r.wallInfo)  ||  void 0   == =  t ? void 0 : t.outerWallSide) ? "right" : "left",
                    s = Object.values(r.faces[i]),
                    l = a._parametricOpening.get2DMatrix(),
                    u = (new d.default.Matrix3).fromArray(l.toArray()),
                    c = null   == =  (n = o.gripInfos)  ||  void 0   == =  n ? void 0 : n.find((function(e) {

                        var t;
                        return e.eId  ! ==   a._activeGrip.eId  &&  e.refParam   == =  (null   == =  (t = a._activeGrip)  ||  void 0   == =  t ? void 0 : t.refParam)
                    }));
                if (s.length > 0  &&  c) {

                    var f,
                    g,
                    h = new d.default.Vector2((null  ==  c ? void 0 : c.point.x) / 1e3, (null  ==  c ? void 0 : c.point.y) / 1e3).transformed(u),
                    v = new d.default.Vector2(e[0], e[1]),
                    m = null   == =  (f = s[0].faceInfo)  ||  void 0   == =  f  ||  null   == =  (f = f.curve)  ||  void 0   == =  f ? void 0 : f.getProjectedPtBy(h),
                    y = null   == =  (g = s[0].faceInfo)  ||  void 0   == =  g  ||  null   == =  (g = g.curve)  ||  void 0   == =  g ? void 0 : g.getProjectedPtBy(v),
                    S = 0;
                    if (m  &&  y) {

                        S = 1e3 * new d.default.Line2d(m, y).getLength();
                        var b = m.added(y.subtracted(m).multiplied(.5));
                        return {

                            newValue: S,
                            newPos: r.curve.getProjectedPtBy(b)
                        }
                }
        }
}
}
},
a._parametricOpening = e,
a._snapHelper = new p.HSCore.Util.OpeningSnapHelper(e, void 0, !0),
n  &&  (a._needMove = n.gizmoType.gripInfo.needUpdatePosition, a._needMove ? a._originPosVec2 = new d.default.Vector2(e.x, e.y) : a._originPosVec2 = new d.default.Vector2(n.startPos[0], n.startPos[1]), a._gizmoDir = new d.default.Vector2(n.gizmoType.Dir).rotate(new d.default.Vector2(0, 0), -Math.PI * e.rotation / 180).normalize(), a._activeGrip = n.gizmoType.gripInfo, a._openingStartPos = new d.default.Vector2(e.x, e.y), a._node = e.getPropertiesNode(n.gizmoType.EditFlag), a._node  &&  (a._initVal = a._node.value)),
a._request = a._app.transManager.createRequest(HSFPConstants.RequestType.EditParametricOpening, [a._parametricOpening]),
a
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "_commitRequest",
        value: function() {

            this._app.transManager.commit(this._request), this._app.cmdManager.complete(this), this._parametricOpening instanceof p.HSCore.Model.ParametricDoor  &&  this._parametricOpening.getRefreshFloors().forEach((function(e) {

                return e.dirtyGeometry()
            }))
    }
}, {

key: "_validate",
value: function() {

    var e = this,
    t = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0],
    n = f.HSApp.Util.Layer.calcOverlapObject(this._parametricOpening),
    a = f.HSApp.Util.Layer.calcOverWallObject(this._parametricOpening),
    o = f.HSApp.Util.Layer.patchOverlapObejct(new Map([].concat((0, r.default)(n), (0, r.default)(a)))),
    i = o.update,
    s = o.recover;
    i.forEach((function(n) {

        if ((n instanceof p.HSCore.Model.Opening  ||  n instanceof p.HSCore.Model.ParametricOpening)  &&  (n.signalValidityChanged.dispatch(!0), t  &&  e._parametricOpening  ! ==   n)) {

            var a = ResourceManager.getString("plugin_parametricopening_opening_valid").replace("%name", n.metadata.name);
            LiveHint.show(a, 3e3, (function() {

                LiveHint.hide()
            }), {

            canclose: !0
        })
}
})), s.forEach((function(e) {

(e instanceof p.HSCore.Model.Opening  ||  e instanceof p.HSCore.Model.ParametricOpening)  &&  e.signalValidityChanged.dispatch(!1)
}))
}
}, {

key: "onExecute",
value: function() {
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "onBoolInputDataChange":
        this._request.receive(e, n), this._commitRequest();
        break;
        case "changebegin":
        break;
        case "changing":
        this._validate(), this._request.receive(e, n);
        break;
        case "changeend":
        case "Reset":
        case "rotationchangeend":
        case "ResetIncludeRotate":
        return this._request.receive(e, n), this._commitRequest(), this._validate(), !0;
        case "dragMove":
        case "dragEnd":
        var a = n.mousePos;
        if (1   == =  this._parametricOpening.relatedWalls.length  &&  !(a = this.fitMouseToFace(a))) return !0;
        this._originPosVec2  &&  this._curMousePosVec2  &&  this._curMousePosVec2.resetFromArray(a).subtract(this._originPosVec2);
        var r = 0;
        if (this._gizmoDir  &&  this._curMousePosVec2  &&  (r = this._gizmoDir.dot(this._curMousePosVec2)), 0   == =  r) return !0;
        var o, i = this._initVal + 1e3 * r;
        this._needMove  &&  (i = this._initVal / 2 + 1e3 * r);
        var s, c = this.context.app.designMetadata.get("sizeLimitUnlock");
        if (this._node.type   == =  g.EN_PROPERTY_PANEL_ITEM_TYPE.FLOAT  ||  this._node.type   == =  g.EN_PROPERTY_PANEL_ITEM_TYPE.INTEGER)
        if (!c  &&  Array.isArray(this._node.minMax)) this._node.minMax[0] > i ? (s = this._node.minMax[0] - i, i = this._node.minMax[0], r  -=  s / 1e3) : this._node.minMax[1]  &&  this._node.minMax[1] < i  &&  (s = i - this._node.minMax[1], i = this._node.minMax[1], r  -=  s / 1e3);
        var d = {

            node: this._node,
            newValue: i
        };
    if ("A"   == =  this._parametricOpening.getWallType()) {

        var p = this._calcArcWallSDKParams(a);
        p  &&  (d.newValue = p.newValue, o = p.newPos)
    }
if (this._request.receive(e, d), this._needMove  &&  this._openingStartPos  &&  this._gizmoDir)
if (o) this._parametricOpening.x = o.x, this._parametricOpening.y = o.y, this._snapHelper.snapToWall();
else {

    var f = this._gizmoDir.normalized().multiply((r - this._initVal / 2e3) / 2);
    this._parametricOpening.x = this._openingStartPos.x + f.x, this._parametricOpening.y = this._openingStartPos.y + f.y
}
return this._validate(), "dragEnd"   == =  e  &&  this._commitRequest(), !0
}
return !!(h = t, v = "onReceive", m = this, y = 3, S = (0, u.default)((0, l.default)(1 & y ? h.prototype : h), v, m), 2 & y  &&  "function"  ==  typeof S ? function(e) {

    return S.apply(m, e)
} : S)([e, n]);
var h, v, m, y, S
}
}, {

key: "onComplete",
value: function(e) {

    this._validate(!0)
}
}, {

key: "fitMouseToFace",
value: function(e) {

    if (!e) return null;
    var t = this._parametricOpening.getHost(),
    n = new d.default.Vector2(e[0], e[1]),
    a = new d.default.Vector2(this._parametricOpening.x, this._parametricOpening.y),
    r = Object.values(t.leftFaces).find((function(e) {

        return e.faceInfo.curve.containsProjectedPt(a)
    })),
o = Object.values(t.rightFaces).find((function(e) {

    return e.faceInfo.curve.containsProjectedPt(a)
}));
if (r  &&  o) {

    var i = t.jointCurve,
    s = r.faceInfo.curve,
    l = i.getTangentAt(i.getParamAt(s.getStartPt()));
    l.dot(s.getStartTangent()) < 0  &&  (s = s.reversed());
    var u = o.faceInfo.curve;
    (l = i.getTangentAt(i.getParamAt(u.getStartPt()))).dot(u.getStartTangent()) < 0  &&  (u = u.reversed());
    var c = i.getRange().clone().set(i.getParamAt(s.getStartPt()), i.getParamAt(s.getEndPt())),
    p = i.getRange().clone().set(i.getParamAt(u.getStartPt()), i.getParamAt(u.getEndPt())),
    f = c.intersected(p);
    if (f.length > 0) {

        var g = i.clone().setRange(f[0]);
        if (!g.containsPoint(g.getProjectedPtBy(n))) {

            var h = g.getParamAt(n),
            v = g.getPtAt(g.getRange().clamp(h));
            return [v.x, v.y]
        }
}
return e
}
}
}])
}(f.HSApp.Cmd.Command)
}
