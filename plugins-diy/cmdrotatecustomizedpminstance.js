/**
 * Module: CmdRotateCustomizedPMInstance
 * Original ID: 762066
 * Exports: CmdRotateCustomizedPMInstance
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdRotateCustomizedPMInstance = void 0;
var i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(713688)),
d = a(n(690294)),
u = n(635589),
p = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(336612));

function g(e, t, n) {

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
t.CmdRotateCustomizedPMInstance = function(e) {

    function t(e, n) {

        var a;
        (0, i.default)(this, t),
        a = g(this, t);
        var o = HSApp.Selection.Manager.selected()[0];
        return a._instance = e  ||  o,
        a.lastTargetingAngle = 0,
        a.originalAngle = 0,
        a.plane = n,
        a._rotation = [],
        a._session = null,
        a
    }
return (0, d.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function(e) {

            this._session = this.context.transManager.startSession();
            var t = this._instance;
            t  ||  this.mgr.cancel(this), this.originalAngle = [t.XRotation, t.YRotation, t.ZRotation], "xy"   == =  this.plane ? this.lastTargetingAngle = t.ZRotation : "yz"   == =  this.plane ? this.lastTargetingAngle = t.YRotation : "xz"   == =  this.plane  &&  (this.lastTargetingAngle = t.XRotation), e  &&  this.onReceive("dragmove", e)
        }
}, {

key: "onComplete",
value: function() {

    this._session  &&  this._session.commit()
}
}, {

key: "onCancel",
value: function() {

    this._session  &&  this._session.abort()
}
}, {

key: "onReceive",
value: function(e, n) {

    var a, o, i, r, l, d = !0;
    switch (e) {

        case "mouseup":
        case "dragend":
        var u = this.context.transManager,
        g = u.createRequest(HSFPConstants.RequestType.RotateCustomizedPMInstanceModel, [this._instance, this.originalAngle, this._rotation]);
        u.commit(g), this.mgr.complete(this);
        break;
        case "dragmove":
        var f = n.delta;
        if (isNaN(f)) break;
        var h = (this.lastTargetingAngle + f) % 360;
        this.lastTargetingAngle = h;
        var m = {

            angle: h,
            offset: 10,
            mark: 45
        };
    h = void 0  ! ==   HSApp.View.T3d.Util.snapToAngle(m) ? HSApp.View.T3d.Util.snapToAngle(m) : h, this._instance.XRotation = this.originalAngle[0], this._instance.YRotation = this.originalAngle[1], this._instance.ZRotation = this.originalAngle[2], "xy"   == =  this.plane ? this.rotateAroundWorldAxis(new p.Vector3(0, 0, 1), h - this.originalAngle[2]) : "xz"   == =  this.plane ? this.rotateAroundWorldAxis(new p.Vector3(1, 0, 0), h - this.originalAngle[0]) : "yz"   == =  this.plane  &&  this.rotateAroundWorldAxis(new p.Vector3(0, 1, 0), h - this.originalAngle[1]), this._rotation = [this._instance.XRotation, this._instance.YRotation, this._instance.ZRotation];
    break;
    default:
    d = (a = t, o = "onReceive", i = this, r = 3, l = (0, c.default)((0, s.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof l ? function(e) {

        return l.apply(i, e)
    } : l)([e, n])
}
return d
}
}, {

key: "rotateAroundWorldAxis",
value: function(e, t) {

    u.HSCore.Util.Content.rotateAroundWorldAxis(this._instance, e, t)
}
}, {

key: "getDescription",
value: function() {

    return "旋转自由造型模型"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
