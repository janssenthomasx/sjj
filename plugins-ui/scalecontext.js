/**
 * Module: ScaleContext
 * Original ID: 962481
 * Exports: WallBoardScale, ScaleDirectionType, ScaleContext
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallBoardScale = t.ScaleDirectionType = t.ScaleContext = void 0;
var o = i(n(126007)),
a = i(n(474653)),
r = i(n(713688)),
s = i(n(690294)),
l = i(n(684190)),
c = i(n(999944)),
u = n(367441),
d = i(n(941587)),
p = n(527821);

function h(e, t, n) {

    return t = (0, a.default)(t),
    (0, o.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, a.default)(e).constructor) : t.apply(e, n))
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
var g = 1,
m = .05,
v = t.ScaleDirectionType = {

    top: "top",
    left: "left",
    right: "right",
    bottom: "bottom"
};
t.ScaleContext = function() {

    return (0, c.default)((function e() {

        (0, l.default)(this, e), this.activeScale = void 0, this.signalChange = new HSCore.Util.Signal(this)
    }), [{

        key: "setActiveScale",
        value: function(e) {

            this.activeScale = e, this.signalChange.dispatch()
        }
}])
}();
(t.WallBoardScale = function(e) {

    function t(e, n, i, o, a) {

        var r;
        return (0, l.default)(this, t), (r = h(this, t, [e, n, i, new y(i, e, o, a)])).content = i, r.scaleDirType = o, r.scaleContext = a, r.signalHook.listen(r.content.signalFieldChanged, r._onContentFieldChange), r.signalHook.listen(r.content.signalDirty, r._onContentFieldChange), r.signalHook.listen(r.scaleContext.signalChange, r._onActiveScaleChange), r._textureReady = !1, r._cleanedUp = !1, r._initMeshData().then((function() {

            r._textureReady = !0, r.show()
        })), r
}
return (0, s.default)(t, e), (0, c.default)(t, [{

        key: "_initMeshData",
        value: function() {

            var e = this,
            n = [],
            i = t._meshData;
            if (!i) {

                (i = {
                }).material = {
            }, i.material.normal = d.default.createGizmoMaterial(u.MeshBasicMaterial, {

            color: 16777215,
            opacity: g,
            cullMode: u.RasterizerCullMode.CM_None,
            transparent: !0
        }), i.material.highlight = d.default.createGizmoMaterial(u.MeshBasicMaterial, {

        color: 16777215,
        opacity: g,
        cullMode: u.RasterizerCullMode.CM_None,
        transparent: !0
    });
var o = HSConstants.Resources.images.resizePng,
a = HSConstants.Resources.images.resizeHoverPng;
n.push(ResourceManager.load(o, HSApp.Io.Load.LoadTypeEnum.T3dContentTexture, {

    skipWebp: !0
}).then((function(t) {

!e._cleanedUp  &&  i.material.normal ? (e._normalTexture = t, i.material.normal.setDiffuseTexture(t), e.context  &&  (e.context.needsRendering = !0)) : t.xRelease()
})).catch((function(e) {
}))), n.push(ResourceManager.load(a, HSApp.Io.Load.LoadTypeEnum.T3dContentTexture, {

skipWebp: !0
}).then((function(t) {

!e._cleanedUp  &&  i.material.highlight ? (e._highlightTexture = t, i.material.highlight.setDiffuseTexture(t), e.context  &&  (e.context.needsRendering = !0)) : t.xRelease()
})));
var r = new THREE.PlaneBufferGeometry(.1344, .12);
i.geometry = T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(r)
}
return this.meshData = i, Promise.all(n).then((function() {

    t._meshData = i
}))
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, o, s;
    this.hide(), this.signalHook.unlistenAll(), HSApp.View.T3d.Util.cleanupMeshGeometry(this.line), (e = t, n = "onCleanup", i = this, o = 3, s = (0, r.default)((0, a.default)(1 & o ? e.prototype : e), n, i), 2 & o  &&  "function"  ==  typeof s ? function(e) {

        return s.apply(i, e)
    } : s)([]), this._cleanedUp = !0
}
}, {

key: "show",
value: function() {

    this.updateMesh(), this.layer  &&  this.layer.addChild(this), this.context  &&  (this.context.needsRendering = !0)
}
}, {

key: "hide",
value: function() {

    this.layer.removeChild(this), this.context  &&  (this.context.needsRendering = !0)
}
}, {

key: "_onActiveScaleChange",
value: function(e) {

    this.scaleContext.activeScale ? this.scaleContext.activeScale   == =  this.scaleDirType ? this.show() : this.hide() : this.show()
}
}, {

key: "updateMesh",
value: function() {

    this._textureReady  &&  (this.node  ||  (this.node = new u.Node, this.moveBtn = T3Dx.Three2T3d.createMeshNode(this.meshData.geometry, this.meshData.material.normal), this.node.addChild(this.moveBtn)), this.positionUpdateSuspended  ||  this.moveBtn.setTranslation(this._getPosition()), this.moveBtn.setRotation(this._getRotation()), this.context  &&  (this.context.needsRendering = !0))
}
}, {

key: "_getPosition",
value: function() {

    var e = this.content,
    t = (0, u.DegToRad)(-this.content.rotation),
    n = new u.Vector3(0, 0, 0),
    i = HSApp.Util.Content.getContentPosSize(e);
    if (this.scaleDirType   == =  v.top) {

        var o = i.ZSize + m;
        n.set(0, 0, 1).scaleInPlace(o), n.addInPlace(i)
    } else if (this.scaleDirType   == =  v.bottom) {

    var a = m;
    n.set(0, 0, -1).scaleInPlace(a), n.addInPlace(i)
} else if (this.scaleDirType   == =  v.left) {

var r = .5 * i.XSize + m;
n.set(1, 0, 0).scaleInPlace(r), u.Quaternion.EulerToQuaternion(new u.Vector3(0, 0, t)).transformVectorToRef(n, n), n.addInPlace(i), n.addInPlace({

    x: 0,
    y: 0,
    z: .5 * i.ZSize
})
} else if (this.scaleDirType   == =  v.right) {

var s = .5 * i.XSize + m;
n.set(-1, 0, 0).scaleInPlace(s), u.Quaternion.EulerToQuaternion(new u.Vector3(0, 0, t)).transformVectorToRef(n, n), n.addInPlace(i), n.addInPlace({

    x: 0,
    y: 0,
    z: .5 * i.ZSize
})
}
var l = this.content.getUniqueParent(),
c = 0;
return l instanceof HSCore.Model.Layer  &&  (c = HSCore.Util.Layer.getAltitude(l)), new u.Vector3(n.x, n.z + c, -n.y)
}
}, {

key: "_getRotation",
value: function() {

    var e = (0, u.DegToRad)(-this.content.rotation);
    return this.scaleDirType   == =  v.top ? u.Quaternion.EulerToQuaternion(new u.Vector3(0, e, 0)) : this.scaleDirType   == =  v.bottom ? u.Quaternion.EulerToQuaternion(new u.Vector3(0, e, Math.PI)) : this.scaleDirType   == =  v.left ? u.Quaternion.EulerToQuaternion(new u.Vector3(0, e, -.5 * Math.PI)) : this.scaleDirType   == =  v.right ? u.Quaternion.EulerToQuaternion(new u.Vector3(0, e, .5 * Math.PI)) : u.Quaternion.EulerToQuaternion(new u.Vector3(0, 0, 0))
}
}, {

key: "_onContentFieldChange",
value: function(e) {

    this.updateMesh()
}
}, {

key: "onMouseOver",
value: function() {

    this.moveBtn.getComponent(u.MeshComponent).setMaterial(this.meshData.material.highlight), this.context  &&  (this.context.needsRendering = !0)
}
}, {

key: "onMouseOut",
value: function() {

    this.moveBtn.getComponent(u.MeshComponent).setMaterial(this.meshData.material.normal), this.context  &&  (this.context.needsRendering = !0)
}
}])
}(HSApp.View.Base.Gizmo))._meshData = null;
var y = function(e) {

    function t(e, n, i, o) {

        var a;
        return (0, l.default)(this, t),
        (a = h(this, t, [e, n])).content = e,
        a.scaleContext = o,
        a.scaleDirType = i,
        a.signalHook = new HSCore.Util.SignalHook(a),
        a
    }
return (0, s.default)(t, e),
(0, c.default)(t, [{

        key: "_getGizmoType",
        value: function() {

            switch (this.scaleDirType) {

                case v.top:
                return {

                    x: 0,
                    y: 0,
                    z: 1
                };
            case v.bottom:
            return {

                x: 0,
                y: 0,
                z: -1
            };
        case v.left:
        return {

            x: 1,
            y: 0,
            z: 0
        };
    case v.right:
    return {

        x: -1,
        y: 0,
        z: 0
    }
}
return {

    x: 0,
    y: 0,
    z: 0
}
}
}, {

key: "ondragstart",
value: function(e) {

    var t = this._cmdMgr.current,
    n = this._cmdMgr;
    if (!t) {

        var i = this.content,
        o = this._getGizmoType();
        t = n.createCommand(HSFPConstants.CommandType.ResizeWallBoard, [i, (0, p.getResizeRequestType)(i), void 0, o]);
        return n.execute(t), this.signalHook.listen(n.signalCommandTerminated, this._onCommandTerminate), this._startPosition = e.position.slice(0), this.scaleContext.setActiveScale(this.scaleDirType), this._cmd = t, !0
    }
return !1
}
}, {

key: "onmousedown",
value: function() {
}
}, {

key: "_onCommandTerminate",
value: function(e) {

    e.data.cmd   == =  this._cmd  &&  (this._cmd = void 0, this.scaleContext.setActiveScale(void 0), this.signalHook.unlistenAll())
}
}, {

key: "composedragmoveparam",
value: function(e) {

    var t = e.position;
    return t  &&  this._startPosition  &&  (e.offset[0] = t[0] - this._startPosition[0], e.offset[1] = t[1] - this._startPosition[1], e.offset[2] = t[2] - this._startPosition[2]), e
}
}])
}(HSApp.View.Base.DisplayController)
}
