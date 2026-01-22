/**
 * Module: module_209886
 * Original ID: 209886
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
l = i(n(690294)),
c = n(289659),
u = n(449406),
d = i(n(497520)),
p = i(n(630807)),
h = i(n(488211)),
f = n(770439),
g = n(247160),
m = n(151452),
v = n(55766),
y = n(155747),
b = n(505268),
_ = n(635589);

function C(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, k() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function k() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (k = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n, i) {

        var a,
        s;
        if ((0, o.default)(this, t), (s = C(this, t, [e, n, i])).changeSelectionType = function() {

            if (s.app.selectionManager.selected()[0].isScalable) {

                var e = s.app.getMain3DView().gizmoManager.getSelectionType(),
                t = HSApp.View.GizmoSelectionType,
                n = t.Scale,
                i = t.RotateAndMove,
                o = t.Reset;
                0  !=  (e & n)  &&  s.app.getActive3DView().gizmoManager.setSelectionType(HSApp.View.GizmoSelectionType.RotateAndMove), 0  ==  (e & i)  &&  0  ==  (e & o)  ||  s.app.getActive3DView().gizmoManager.setSelectionType(HSApp.View.GizmoSelectionType.Scale)
            }
    }, s.onRotate45Deg = s.onRotate45Deg.bind(s), s.app = HSApp.App.getApp(), i instanceof _.HSCore.Model.Content  &&  i.isFlagOn(_.HSCore.Model.ContentFlagEnum.EditLight)  ||  (null   == =  (a = s.app.cmdManager.current)  ||  void 0   == =  a ? void 0 : a.type)   == =  HSFPConstants.CommandType.AddMultiProducts) return (0, r.default)(s);
s.app.hotkey.registerHotkey("alt+r", s.changeSelectionType),
s.activeEnvironmentId = s.app.activeEnvironmentId;
var l = e.hscanvas.gizmoManager.getSelectionType()  ||  0,
u = HSApp.View.GizmoSelectionType,
d = u.Scale,
p = u.Rotate,
h = u.Move,
f = u.Select,
g = u.Reset,
m = [_.HSConstants.ModelClass.DAssembly,
    _.HSConstants.ModelClass.DContent,
    _.HSConstants.ModelClass.DExtruding,
    _.HSConstants.ModelClass.DMolding,
    _.HSConstants.ModelClass.DHole],
v = function(e) {

    return 0  !=  (l & e)
},
y = new c.ActiveContext;
return v(d)  &&  !v(g)  &&  i  &&  !m.includes(i.Class)  &&  i.Class  ! ==   _.HSConstants.ModelClass.DOpening  &&  s._addScaleGizmo(e, n, i),
v(p | g)  &&  (s._addRotateGizmo(e, n, i, y), s._registerHotkey()),
v(h | g)  &&  s._addMoveGizmo(e, n, i, y),
(v(p | g)  ||  v(h | g))  &&  s._addCoordinateAxisGizmo(e, n, i, y),
HSApp.Util.Content.isDiyModel(i)  ||  !v(p | g | h)  &&  !v(f)  ||  m.includes(i.Class)  ||  s._addBoundingBox(e, n, i),
s._addDimension(e, n, i),
s
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onCleanup",
        value: function() {

            this._unregisterHotkey()
        }
}, {

key: "_addBoundingBox",
value: function(e, t, n) {

    this.addChildGizmo(new y.ContentBox(e, t, n))
}
}, {

key: "_addScaleGizmo",
value: function(e, t, n) {

    this.addChildGizmo(new m.ResizeContent(e, t, n))
}
}, {

key: "_addRotateGizmo",
value: function(e, t, n, i) {

    var o = this;
    i = i  ||  new c.ActiveContext;
    var a = Math.max(n.XSize, n.YSize, n.ZSize),
    r = Math.min(Math.max(1, a), 1);
    [c.ActiveType.xy, c.ActiveType.xz, c.ActiveType.yz].forEach((function(a) {

        o.addChildGizmo(new u.ContentRotation(e, t, n, r, void 0, a, i))
    }))
}
}, {

key: "_addMoveGizmo",
value: function(e, t, n, i) {

    var o = this;
    i = i  ||  new c.ActiveContext;
    var a = Math.max(n.XSize, n.YSize, n.ZSize),
    r = Math.min(Math.max(1, a), 1);
    this.addChildGizmo(new c.ContentLift(e, t, n, n.ZLength, r, void 0, c.ActiveType.top, i)), [0, .5 * Math.PI, Math.PI, -.5 * Math.PI].forEach((function(e) {

        0   == =  e ? o.addChildGizmo(new f.ContentMovement(o.context, t, e, n, r, void 0, c.ActiveType.near, i)) : e   == =  Math.PI ? o.addChildGizmo(new f.ContentMovement(o.context, t, e, n, r, void 0, c.ActiveType.left, i)) : e   == =  .5 * Math.PI ? o.addChildGizmo(new f.ContentMovement(o.context, t, e, n, r, void 0, c.ActiveType.far, i)) : e   == =  -.5 * Math.PI  &&  o.addChildGizmo(new f.ContentMovement(o.context, t, e, n, r, void 0, c.ActiveType.right, i))
    }))
}
}, {

key: "_addCoordinateAxisGizmo",
value: function(e, t, n, i) {

    i = i  ||  new c.ActiveContext, this.addChildGizmo(new g.CoordinateAxis(this.context, t, n, i))
}
}, {

key: "_addDimension",
value: function(e, t, n) {

    var i = n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_wardrobeMetals);
    if (_.HSCore.Util.Content.isCWUniqueContent(n)  &&  e.application.appSettings.getViewItem("contentPrecisionLocation3d")) this.addChildGizmo(new b.CWContentDimension(e, t, n));
    else if (i) this.addChildGizmo(new p.default(e, t, n));
    else if (n instanceof _.HSCore.Model.DAssembly  ||  n instanceof _.HSCore.Model.DContent) {

        if (!(0, v.isCustomDoor)(n)) {

            var o, a = null   == =  (o = n.getProxyObject())  ||  void 0   == =  o ? void 0 : o.getDoor(n);
            this.addChildGizmo(new h.default(e, t, n, void 0, a))
        }
} else if (n instanceof _.HSCore.Model.Group) {

var r = [_.HSConstants.ModelClass.DAssembly, _.HSConstants.ModelClass.DContent];
n.members  &&  n.members.find((function(e) {

    return r.includes(e.Class)
}))  &&  this.addChildGizmo(new h.default(e, t, n))
} else(!HSApp.Util.Content.isDiyModel(n)  &&  e.application.appSettings.getViewItem("contentPrecisionLocation3d")  ||  n instanceof _.HSCore.Model.NCustomizedParametricBackgroundWall  ||  n instanceof _.HSCore.Model.NCPBackgroundWallUnit  ||  n.instanceOf(_.HSConstants.ModelClass.MeshContent))  &&  this.addChildGizmo(new d.default(e, t, n))
}
}, {

key: "_registerHotkey",
value: function() {

    HSApp.App.getApp().hotkey.registerHotkey("space", this.onRotate45Deg, {

        description: "旋转模型",
        group: HSFPConstants.LogGroupTypes.ContentOperation
    })
}
}, {

key: "_unregisterHotkey",
value: function() {

    this.app.hotkey.unregisterHotkey("space", this.onRotate45Deg, void 0, this.activeEnvironmentId), this.app.hotkey.unregisterHotkey("alt+r", this.changeSelectionType, void 0, this.activeEnvironmentId)
}
}, {

key: "onRotate45Deg",
value: function() {

    var e = this.app.cmdManager,
    t = e.createCommand(HSFPConstants.CommandType.RotateContent, [this.content, "xy", !1]);
    e.execute(t), e.receive("hotkey", {

        delta: 45
    }), e.receive("hotkeyend"), e.complete()
}
}])
}(HSApp.View.Base.Gizmo)
}
