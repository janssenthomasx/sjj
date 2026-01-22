/**
 * Module: CmdMirror
 * Original ID: 557964
 * Exports: CmdMirror
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdMirror = void 0;
var a = i(n(420799)),
r = i(n(684190)),
s = i(n(999944)),
l = i(n(126007)),
c = i(n(474653)),
u = i(n(690294)),
d = n(635589),
p = n(518193),
h = n(857121),
f = i(n(304883)),
g = i(n(276033)),
m = i(n(915394)),
v = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? i : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(815362));

function y(e, t, n) {

    return t = (0, c.default)(t),
    (0, l.default)(e, b() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function b() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (b = function() {

    return !!e
})()
}
t.CmdMirror = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = y(this, t))._args = void 0,
        n._floorplan = void 0,
        n._direction = void 0,
        n.session = void 0,
        n.contentsForDelete = void 0,
        n._args = e,
        n._floorplan = e.floorplan,
        n._direction = e.direction,
        n.contentsForDelete = [],
        n
    }
return (0, u.default)(t, e),
(0, s.default)(t, [{

        key: "onReceive",
        value: function(e, t) {

            switch (e) {

                case "executeRequest":
                return this.executeRequest(t), !0;
                case "cancelRequest":
                return this.cancelRequest(), !0;
                default:
                return !1
            }
    }
}, {

key: "onExecute",
value: function() {

    if ([d.HSCore.Model.MirrorType.Horizontal, d.HSCore.Model.MirrorType.Vertical].includes(this._direction)) {

        var e = this._direction   == =  d.HSCore.Model.MirrorType.Horizontal,
        t = this._trans(e);
        if (this.session = this.context.transManager.startSession(), this.contentsForDelete = this.collectContentsForDelete(), this.contentsForDelete.length > 0) {

            var n = "mirror-modal-root";
            if (document.getElementById(n)) {

                var i = document.getElementsByTagName("body")[0],
                o = document.getElementById(n);
                i.removeChild(o)
            }
        if (!document.getElementById(n)) {

            var a = document.createElement("div");
            a.id = n, document.getElementsByTagName("body")[0].appendChild(a)
        }
    g.default.render(f.default.createElement(m.default, {

        executeRequest: this.executeRequest,
        cancelRequest: this.cancelRequest,
        mirrorInfo: t
    }), document.getElementById(n))
} else this.executeRequest(t)
}
}
}, {

key: "cancelRequest",
value: function() {

    this.session.abort(), this.mgr.cancel()
}
}, {

key: "executeRequest",
value: function(e) {

    var t = this.context.transManager;
    this.contentsForDelete.length > 0  &&  this.contentsForDelete.forEach((function(e) {

        var n = t.createRequest(HSFPConstants.RequestType.DeleteProduct, [e]);
        t.commit(n)
    }));
var n = this._getCollectedFacesInfo(),
i = t.createRequest(HSFPConstants.RequestType.FloorplanMirror, [this._args, e]);
t.commit(i);
var o = this._floorplan.scene.getCustomizedPms();
if (o.length) {

    var a = t.createRequest(HSFPConstants.RequestType.TransformCustomizedPMModel, [o[0], e.matrix4]);
    t.commit(a)
}
var r = t.createRequest(HSFPConstants.RequestType.MirrorMixpaint, [n, e]);
t.commit(r);
var s = t.createRequest(HSFPConstants.RequestType.MirrorCW, [e]);
t.commit(s), this.session.commit(), this.mgr.complete(this)
}
}, {

key: "_trans",
value: function(e) {

    var t = this._floorplan.scene;
    t.refreshBoundInternal();
    var n = t.bound,
    i = e ? d.HSCore.Model.MirrorType.Horizontal : d.HSCore.Model.MirrorType.Vertical,
    o = e ? 2 * n.left + n.width : 2 * n.top + n.height,
    a = {

        x: n.left + n.width / 2,
        y: n.top + n.height / 2
    };
return {

    matrix3: v.Matrix3.makeMirror(a, e ? {

        x: 0,
        y: 1
    } : {

    x: 1,
    y: 0
}),
matrix4: v.Matrix4.makeMirror({

    x: a.x,
    y: a.y,
    z: 0
}, e ? {

x: 1,
y: 0,
z: 0
} : {

x: 0,
y: 1,
z: 0
}),
type: i,
center: a,
transLen: o
}
}
}, {

key: "collectContentsForDelete",
value: function() {

    var e = this.collectDContents(),
    t = this.collectParameterOpenings();
    return [].concat((0, a.default)(e), (0, a.default)(t))
}
}, {

key: "collectDContents",
value: function() {

    var e = p.HSApp.App.getApp().floorplan,
    t = [];
    return e.forEachContent((function(e) {

        e.Class  ! ==   HSConstants.ModelClass.DAssembly  &&  e.Class  ! ==   HSConstants.ModelClass.DContent  &&  e.Class  ! ==   HSConstants.ModelClass.DExtruding  &&  e.Class  ! ==   HSConstants.ModelClass.DMolding  &&  e.Class  ! ==   HSConstants.ModelClass.DSweep  ||  t.push(e)
    })), t
}
}, {

key: "collectParameterOpenings",
value: function() {

    var e = p.HSApp.App.getApp().floorplan,
    t = [];
    return e.forEachParametricOpenings((function(e) {

        e instanceof d.HSCore.Model.ParametricOpening  &&  "L"  ! ==   e.getWallType()  &&  "A"  ! ==   e.getWallType()  &&  t.push(e)
    })), t
}
}, {

key: "_getCollectedFacesInfo",
value: function() {

    var e = new Set;
    this._floorplan.scene.forEachLayer((function(t) {

        Object.values(t.faces).forEach((function(t) {

            e.add(t)
        }))
}));
var t = Array.from(e),
n = new Map,
i = new Map,
o = new Map,
a = new Map;
return t.forEach((function(e) {

    var t, i = d.HSCore.Util.BackgroundPath.getCurvePath(e),
    r = new h.Path(i.outer, i.holes);
    if (d.HSCore.Util.FaceGroup.isFaceGroup(e)) {

        var s = d.HSCore.Util.FaceGroup.getFaceGroupTransform(e);
        s  &&  (r = r.transformed(s))
    }
n.set(e.id, r);
var l = null   == =  (t = e.material)  ||  void 0   == =  t ? void 0 : t.mixpaint;
if (l) {

    var c = a.get(l.id);
    c  ||  ((c = l.clone()).faceGroup.copyFrom(l.faceGroup), a.set(l.id, c)), o.set(e.id, c)
}
})), t.forEach((function(e) {

if (d.HSCore.Util.FaceGroup.isFaceGroup(e)  &&  !i.has(e.id)) {

    var t = d.HSCore.Util.FaceGroup.getGroupFaces(e).map((function(e) {

        return n.get(e.id)
    })).filter((function(e) {

    return e
}));
i.set(e.id, h.MathService.ins.getBoxFromPaths(t))
} else {

var o = n.get(e.id);
i.set(e.id, h.MathService.ins.getBoxFromPath(o))
}
})), {

faces: t,
faceMixpaints: o,
faceGroupBoxs: i
}
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "getDescription",
value: function() {

    return "户型".concat("horizontal"   == =  this._args.direction ? "左右" : "上下", "翻转")
}
}, {

key: "getCurrentParams",
value: function() {

    return {

        direction: this._args.direction
    }
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ViewOperation
}
}, {

key: "getMode",
value: function() {

    return this._args.direction
}
}])
}(p.HSApp.Cmd.Command)
}
