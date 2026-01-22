/**
 * Module: module_130766
 * Original ID: 130766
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
c = i(n(891819)),
u = n(449406),
d = i(n(901527)),
p = i(n(985505)),
h = n(289659);

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
var m = {

    moveAndRoate: 0,
    onlyMove: 1,
    onlyRotate: 2
};
Object.freeze(m);
t.default = function(e) {

    function t(e, n, i, a) {

        var r;
        (0, o.default)(this, t),
        r = f(this, t, [e, n, i]);
        var s = new h.ActiveContext,
        l = m.moveAndRoate;
        s.selectLightTarget = !1,
        i.targetEnabled  &&  (s.selectLightTarget = !!(a  &&  a instanceof HSApp.View.T3d.LightTarget), l = m.onlyMove);
        return r.supportRotation(i)  &&  (l  ! ==   m.moveAndRoate  &&  l  ! ==   m.onlyRotate  ||  [h.ActiveType.xy, h.ActiveType.xz, h.ActiveType.yz].forEach((function(t) {

            r.addChildGizmo(new u.ContentRotation(e, n, i, 1, void 0, t, s))
        })), r.addChildGizmo(new p.default(r.context, n, i, s))),
    l  ! ==   m.moveAndRoate  &&  l  ! ==   m.onlyMove  ||  (r.addChildGizmo(new c.default(e, n, i, i.ZLength, .5, void 0, h.ActiveType.top, s)), [0, Math.PI, .5 * Math.PI, -.5 * Math.PI].forEach((function(e) {

        0   == =  e ? this.addChildGizmo(new d.default(this.context, n, e, i, 1, void 0, h.ActiveType.near, s)) : e   == =  Math.PI ? this.addChildGizmo(new d.default(this.context, n, e, i, 1, void 0, h.ActiveType.left, s)) : e   == =  .5 * Math.PI ? this.addChildGizmo(new d.default(this.context, n, e, i, 1, void 0, h.ActiveType.far, s)) : e   == =  -.5 * Math.PI  &&  this.addChildGizmo(new d.default(this.context, n, e, i, 1, void 0, h.ActiveType.right, s))
    }), r)),
r
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "supportRotation",
        value: function(e) {

            return !(e.type   == =  HSCore.Model.LightTypeEnum.PointLight  ||  e instanceof HSCore.Model.LightSubGroup)
        }
}])
}(HSApp.View.Base.Gizmo)
}
