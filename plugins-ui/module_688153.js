/**
 * Module: module_688153
 * Original ID: 688153
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294)),
u = n(367441),
d = i(n(941587));

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}(t.default = function(e) {

function t(e, n, i, a) {

    var r;
    (0, o.default)(this, t);
    var s = {

        x: 0,
        y: 1,
        z: 0
    },
l = u.Quaternion.EulerToQuaternion(new u.Vector3(-.5 * Math.PI, i, 0)).transformVector((new u.Vector3).copyFrom(s));
(r = p(this, t, [e, n, void 0, new f(e, l)])).rotation = i, r.frontDirectionVector = s, r.outline = void 0;
var c = t._meshData;
if (!c) {

    (c = {
    }).material = {
}, c.material.normal = d.default.createGizmoMaterial(u.MeshBasicMaterial, {

color: HSApp.View.T3d.Constants.CAMERA_MOVEMENT_INDICATOR_COLOR,
opacity: HSApp.View.T3d.Constants.CAMERA_MOVEMENT_INDICATOR_OPACITY,
transparent: !0
}), c.material.highlight = d.default.createGizmoMaterial(u.MeshBasicMaterial, {

color: HSApp.View.T3d.Constants.CAMERA_MOVEMENT_INDICATOR_HIGHLIGHT_COLOR,
opacity: HSApp.View.T3d.Constants.CAMERA_MOVEMENT_INDICATOR_HIGHLIGHT_OPACITY,
transparent: !0
});
var h = HSApp.View.T3d.Constants.CAMERA_MOVEMENT_INDICATOR_SIZE;
c.geometry = HSApp.View.T3d.Util.createConvexPolygonGeometry([{

        x: h,
        y: 0,
        z: 0
    }, {

    x: 0,
    y: h,
    z: 0
}, {

x: -h,
y: 0,
z: 0
}]), t._meshData = c
}
return r.meshData = c, r.node = new u.Node, r.pickLayerId = r.context.hscanvas.EPickLayer.cameraControl, r
}
return (0, c.default)(t, e), (0, a.default)(t, [{

        key: "onCleanup",
        value: function() {

            var e, n, i, o, a;
            this.hide(), (e = t, n = "onCleanup", i = this, o = 3, a = (0, l.default)((0, s.default)(1 & o ? e.prototype : e), n, i), 2 & o  &&  "function"  ==  typeof a ? function(e) {

                return a.apply(i, e)
            } : a)([])
    }
}, {

key: "show",
value: function() {

    this.updateMesh(), this.layer.addChild(this), this.context  &&  (this.context.needsRendering = !0)
}
}, {

key: "hide",
value: function() {

    this.layer.removeChild(this), this.context  &&  (this.context.needsRendering = !0)
}
}, {

key: "updateMesh",
value: function() {

    if (!this.outlineMesh) {

        var e = (new THREE.Geometry).vertices;
        this.meshData.geometry.vertices.forEach((function(t) {

            e.push(t)
        })), e.push(this.meshData.geometry.vertices[0]);
    for (var t = [], n = 0, i = e.length - 1; n < i; n++) t.push(e[n].x, e[n].y, e[n].z), t.push(e[n + 1].x, e[n + 1].y, e[n + 1].z);
    var o = T3Dx.Three2T3d.convertPositionsToStreamingLineMesh("cameraGizmoLine", t),
    a = d.default.createGizmoMaterial(u.LineBasicMaterial, {

        color: HSApp.View.T3d.Constants.CAMERA_MOVEMENT_INDICATOR_BORDER_COLOR
    });
this.outlineMesh = T3Dx.Three2T3d.createMeshNode(o, a)
}
if (!this._mesh) {

    var r = T3Dx.Three2T3d.createMeshNode(T3Dx.Three2T3d.convertGeometryToStreamingMesh(this.meshData.geometry), this.meshData.material.normal);
    r.setTranslation(this._getPosition()), r.setRotation(this._getRotation()), this.outlineMesh.setTranslation(r.getTranslation()), this.outlineMesh.setRotation(r.getRotation()), this.node.addChild(r), this.node.addChild(this.outlineMesh), this._mesh = r, this.context.needsRendering = !0
}
}
}, {

key: "getDirection",
value: function() {

    if (!this.direction) {

        var e = this._getRotation();
        this.direction = e.transformVector((new u.Vector3).copyFrom(this.frontDirectionVector))
    }
return this.direction
}
}, {

key: "_getPosition",
value: function() {

    var e = this.getDirection().scale(HSApp.View.T3d.Constants.CAMERA_MOVEMENT_INDICATOR_DIRECTIONAL_OFFSET);
    return new u.Vector3(e.x, e.y + HSApp.View.T3d.Constants.CAMERA_MOVEMENT_INDICATOR_HEIGHT, e.z + HSApp.View.T3d.Constants.CAMERA_MOVEMENT_INDICATOR_DISTANCE)
}
}, {

key: "_getRotation",
value: function() {

    return u.Quaternion.EulerToQuaternion(new u.Vector3(-.5 * Math.PI, this.rotation, 0))
}
}, {

key: "onMouseOver",
value: function() {

    if (this.context) {

        this.context.cursorStatus.setCurrentStatus(HSApp.View.CursorEnum.pointer);
        var e = this.node.getComponent(u.MeshComponent);
        e  &&  e.setMaterial(this.meshData.material.highlight), this.context.needsRendering = !0
    }
}
}, {

key: "onMouseOut",
value: function() {

    if (this.context) {

        this.context.cursorStatus.setCurrentStatus(HSApp.View.CursorEnum.default);
        var e = this.node.getComponent(u.MeshComponent);
        e  &&  e.setMaterial(this.meshData.material.normal), this.context.needsRendering = !0
    }
}
}])
}(HSApp.View.Base.Gizmo))._meshData = null;
var f = function(e) {

    function t(e, n) {

        var i;
        return (0, o.default)(this, t),
        (i = p(this, t, [null, e])).keyCode = i.keyCodeFromDirection(n),
        i
    }
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "keyCodeFromDirection",
        value: function(e) {

            return e.x = Math.round(e.x), e.y = Math.round(e.y), e.z = Math.round(e.z), e.z < 0 ? 40 : e.z > 0 ? 38 : e.x < 0 ? 39 : 37
        }
}, {

key: "onmousedown",
value: function(e) {

    return 1   == =  e.event.buttons  &&  this.context.viewControl.onkeydown({

        keyCode: this.keyCode
    })
}
}, {

key: "composedragendparam",
value: function(e) {

    this.context.viewControl.onkeyup({

        keyCode: this.keyCode
    })
}
}, {

key: "onmouseup",
value: function(e) {

    if (this.context.viewControl.onkeyup({

        keyCode: this.keyCode
    }), HSApp.App.getApp().environmentManager.activeEnvironmentId   == =  HSFPConstants.Environment.Render) {

    var t = HSApp.App.getApp().environmentManager.activeEnvironment;
    if (t.getRenderType) {

        var n = t.getRenderType();
        HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Render, "plugin_render_camera_move_ui_click", {

            sTabName: ["普通图", "全景图", "鸟瞰图", "俯视图", "视频"][n]
        })
}
}
}
}, {

key: "onclick",
value: function() {

    return !0
}
}])
}(HSApp.View.Base.DisplayController)
}
