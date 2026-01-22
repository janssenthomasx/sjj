/**
 * Module: module_538233
 * Original ID: 538233
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(713688)),
s = n(a(690294));

function u(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, d() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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
t.default = function(e) {

    function t(e, a) {

        var n;
        switch ((0, r.default)(this, t), (n = u(this, t)).camera = e, n.saved = {
        }, n.keyMoveOffset = [0, 0], n.pressedKey = [], a  &&  (n._modelToScreen = HSApp.View.SVG.Util.ModelToScreenFactor(a)), e.type) {

        case HSCore.Model.CameraTypeEnum.FirstPerson:
        n.strategy = new HSApp.Camera.FirstpersonCamera(n.camera);
        break;
        case HSCore.Model.CameraTypeEnum.OrbitView:
        n.strategy = new HSApp.Camera.OrbitCamera(n.camera)
    }
return n
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "moveTo",
        value: function(e, t) {

            var a = this.saved;
            this.move(e - a.x, t - a.y)
        }
}, {

key: "move",
value: function(e, t) {

    var a = this.camera,
    n = this.saved,
    r = n.x + e,
    o = n.y + t,
    i = HSApp.App.getApp().floorplan,
    l = new HSCore.Util.BrepBound;
    l.copy(i.scene.activeLayer.bound);
    var c = .5 * HSConstants.Constants.Max_Vertex_Value,
    s = (l = l.expandMargin(c, c)).left,
    u = s + l.width,
    d = l.top,
    p = d + l.height;
    if (!(r < s  ||  r > u  ||  o < d  ||  o > p)) {

        var f = n.target_x + e,
        m = n.target_y + t;
        if (a.x = r, a.y = o, !0  ! ==   this.withTarget  &&  this.camera.type  ! ==   HSCore.Model.CameraTypeEnum.FirstPerson  ||  (a.target_x = f, a.target_y = m), this.strategy.moveEyeCalc  &&  this.strategy.moveEyeCalc(), !0   == =  this.wallSnapEnable) {

            var g = !1;
            i.forEachWall((function(e) {

                e.bound.isValid()  &&  (g  ||  HSCore.Util.Collision.AABBIntersect(a.bound, e.bound)  &&  (g = HSCore.Util.Collision.outlineIntersect(a.outline, e.outline)))
            })), g  &&  (a.x = r - e, a.y = o - t, !0  ! ==   this.withTarget  &&  this.camera.type  ! ==   HSCore.Model.CameraTypeEnum.FirstPerson  ||  (a.target_x = f - e, a.target_y = m - t))
    }
}
}
}, {

key: "onExecute",
value: function(e) {

    this.wallSnapEnable = !!e  &&  !!e.wallSnapEnable, this.withTarget = !e  ||  !!e.withTarget;
    var t = this.saved;
    t.x = this.camera.x, t.y = this.camera.y, t.target_x = this.camera.target_x, t.target_y = this.camera.target_y
}
}, {

key: "onReceive",
value: function(e, a) {

    if ("dragmove"   == =  e  &&  a.offset  &&  a.offset.length > 1) {

        var n = a.offset;
        this.move(n[0], n[1])
    } else "dragend"   == =  e ? this.mgr.complete() : "keydown"   == =  e ? HSDevice.Key.isPureArrowKey(a.keyCode)  &&  !this.pressedKey.includes(a.keyCode)  &&  this.pressedKey.push(a.keyCode) : "keyup"   == =  e ? (this._frameMoved  ||  this._moveCameraEachFrame(30), this.pressedKey.xRemove(a.keyCode), this.mgr.complete()) : "moveto"   == =  e ? (this.moveTo(a.position.x, a.position.y), this.mgr.complete()) : "newframe"   == =  e ? (this._frameMoved = !0, this._moveCameraEachFrame(a)) : (r = t, o = "onReceive", i = this, s = 3, u = (0, c.default)((0, l.default)(1 & s ? r.prototype : r), o, i), 2 & s  &&  "function"  ==  typeof u ? function(e) {

    return u.apply(i, e)
} : u)([e, a]);
var r, o, i, s, u
}
}, {

key: "_moveCameraEachFrame",
value: function(e) {

    if (0  ! ==   this.pressedKey.length) {

        for (var t = 2 / this._modelToScreen, a = this.calculateOffset(t * e / 10), n = 0; n < this.pressedKey.length; n++) {

            var r = a[this.pressedKey[n]];
            this.keyMoveOffset[0]  +=  r[0], this.keyMoveOffset[1]  +=  r[1]
        }
    this.move(this.keyMoveOffset[0], this.keyMoveOffset[1])
}
}
}, {

key: "calculateOffset",
value: function(e) {

    var t = new HSCore.Util.Math.Vec2;
    return t.x = this.camera.target_x - this.camera.x, t.y = this.camera.target_y - this.camera.y, t.normalize(), {

        38: [t.x * e, t.y * e],
        40: [-t.x * e, -t.y * e],
        39: [t.y * e, -t.x * e],
        37: [-t.y * e, t.x * e]
    }
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "isTransient",
value: function() {

    return !0
}
}])
}(HSApp.Cmd.Command)
}
