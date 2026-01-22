/**
 * Module: CmdRotateInHardDecoration
 * Original ID: 632048
 * Exports: CmdRotateInHardDecoration
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdRotateInHardDecoration = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
u = n(815362),
p = n(635589),
d = n(518193),
g = n(934901);

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
t.CmdRotateInHardDecoration = function(e) {

    function t(e, n) {

        var a,
        i = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2];
        return (0, o.default)(this, t),
        (a = f(this, t))._contents = void 0,
        a._saved = void 0,
        a._rotateRequest = void 0,
        a._lastTargetingAngle = void 0,
        a._axisDir = void 0,
        a._snapEnabled = void 0,
        a._miniImagePreviewCtrl = void 0,
        a._contents = Array.isArray(e) ? e : [e],
        a._lastTargetingAngle = 0,
        a._snapEnabled = i,
        a._axisDir = n,
        a._saved = [],
        a._saveOriginalData(),
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "_saveOriginalData",
        value: function() {

            var e = this;
            this._contents.forEach((function(t) {

                e._saved.push({

                    content: t,
                    position: new u.Vector3(t),
                    scale: new u.Vector3(t.XScale, t.YScale, t.ZScale),
                    rotation: new u.Vector3(t.XRotation, t.YRotation, t.ZRotation),
                    transform: p.HSCore.Util.Matrix3DHandler.getMatrix4(t)
                })
        }))
}
}, {

key: "onExecute",
value: function(e) {

    this._lastTargetingAngle = 0, this._createMoveRequest(), e  &&  this.onReceive("dragmove", e)
}
}, {

key: "onCleanup",
value: function() {

    this._destroyMiniImagePreview()
}
}, {

key: "_createMoveRequest",
value: function() {

    this._rotateRequest = this.context.transManager.createRequest(HSFPConstants.RequestType.TransformInHardDecoration, [this._saved])
}
}, {

key: "_checkParamValid",
value: function(e) {

    return !isNaN(e.delta)
}
}, {

key: "_rotateEnd",
value: function() {

    this._destroyMiniImagePreview()
}
}, {

key: "_rotate",
value: function(e) {

    var t = (this._lastTargetingAngle + e) % 360;
    if (this._lastTargetingAngle = t, this._snapEnabled) {

        var n = {

            angle: t,
            offset: 10
        };
    t = void 0  ! ==   d.HSApp.View.T3d.Util.snapToAngle(n) ? d.HSApp.View.T3d.Util.snapToAngle(n) : t
}
this._rotateByAxisAndAngle(t)
}
}, {

key: "_postRotate",
value: function(e) {

    if (this._isSupportImagePreview()) {

        e.title = ResourceManager.getString(""), this._renderMiniImagePreview(e)
    }
}
}, {

key: "onReceive",
value: function(e, n) {

    var a, o, i, r, c, u = !0;
    switch (e) {

        case "sliderdragend":
        case "hotkeyend":
        this._dealRotateRequest(), this._rotateEnd();
        break;
        case "dragmove":
        case "hotkey":
        if (!this._checkParamValid) break;
        this._rotate(n.delta), this._postRotate(n);
        break;
        case "sliderdragmove":
        if (!this._checkParamValid) break;
        this._rotateByAxisAndAngle(n.value);
        break;
        case "dragend":
        this._dealRotateRequest();
        break;
        case "reset":
        this._rotateByAxisAndAngle(0), this._dealRotateRequest();
        break;
        default:
        u = (a = t, o = "onReceive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

            return c.apply(i, e)
        } : c)([e, n])
}
return u
}
}, {

key: "_dealRotateRequest",
value: function() {

    var e = this.context.transManager;
    this._rotateRequest  &&  e.commit(this._rotateRequest), this.mgr.complete(this)
}
}, {

key: "_isSupportImagePreview",
value: function() {

    return !1
}
}, {

key: "_renderMiniImagePreview",
value: function(e) {

    if (this._miniImagePreviewCtrl  ||  (this._miniImagePreviewCtrl = new MiniImagePreviewCtrl(e), this._miniImagePreviewCtrl.init()), this._miniImagePreviewCtrl  &&  e  &&  e.event) {

        this._miniImagePreviewCtrl.title = e.title;
        var t = e.event,
        n = {

            x: t.clientX,
            y: t.clientY
        };
    return this._miniImagePreviewCtrl.render(n), !0
}
return !1
}
}, {

key: "_destroyMiniImagePreview",
value: function() {

    this._miniImagePreviewCtrl  &&  (this._miniImagePreviewCtrl.destroy(), this._miniImagePreviewCtrl = null)
}
}, {

key: "_rotateByAxisAndAngle",
value: function(e) {

    var t = this;
    this._lastTargetingAngle = e;
    var n = new THREE.Vector3(this._axisDir.x, this._axisDir.y, this._axisDir.z),
    a = this._contents.map((function(a) {

        return {

            content: a,
            rotation: t._rotateAroundWorldAxis(a, n, e)
        }
}));
this._rotateRequest  &&  this._rotateRequest.onReceive(g.OptionTypeEnum.TransformAlone, {

    trans: a
})
}
}, {

key: "_getRotateDelta",
value: function(e, t, n) {

    var a, o = this._saved.find((function(e) {

        return e.content   == =  t
    }));
switch (e) {

    case "yz":
    a = n - o.rotation.x + t.XRotation;
    break;
    case "xz":
    a = n - o.rotation.y + t.YRotation;
    break;
    default:
    a = n - o.rotation.z + t.ZRotation
}
return a
}
}, {

key: "_rotateAroundWorldAxis",
value: function(e, t, n) {

    var a = this._saved.find((function(t) {

        return t.content   == =  e
    })),
o = new THREE.Vector3,
i = new THREE.Quaternion,
r = new THREE.Vector3;
a.transform.decompose(o, i, r);
var l = (new THREE.Quaternion).setFromAxisAngle(t, THREE.Math.degToRad(n));
l.multiply(i);
var s = (new THREE.Euler).setFromQuaternion(l, "XYZ");
return new u.Vector3(THREE.Math.radToDeg(-s.x), THREE.Math.radToDeg(-s.y), THREE.Math.radToDeg(-s.z))
}
}, {

key: "getDescription",
value: function() {

    return "旋转硬装模型"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(d.HSApp.Cmd.Command)
}
