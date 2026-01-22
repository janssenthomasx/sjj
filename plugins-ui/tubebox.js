/**
 * Module: TubeBox
 * Original ID: 792480
 * Exports: TubeBox
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TubeBox = void 0;
var o = i(n(420799)),
a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(690294)),
u = n(635589),
d = n(367441),
p = n(815362),
h = n(155747),
f = n(151452);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.TubeBox = function(e) {

    function t() {

        return (0, a.default)(this, t),
        g(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "buildContentData",
        value: function() {

            var e = this.contents;
            if (!(e.length  <=  0)) {

                var t = new THREE.Vector3,
                n = new THREE.Quaternion,
                i = new THREE.Vector3(1, 1, 1),
                o = this.getEntityTransform(e);
                null  ==  o  ||  o.decompose(t, n, i), this.boxGizmo.position = new d.Vector3(t.x, t.z, -t.y), this.boxGizmo.scale = new d.Vector3(i.x, i.z, i.y), this.boxGizmo.rotation = new d.Quaternion(n.x, n.z, -n.y, n.w)
            }
    }
}, {

key: "getEntityTransform",
value: function(e) {

    var t = this;
    if (0  ! ==   e.length) {

        if (1   == =  e.length  &&  e[0] instanceof u.HSCore.Model.ConcealedWorkTube) {

            var n = e[0];
            return function(e) {

                var i = t.context.document.geometryManager.getGeometryObject(e.id);
                if (i) {

                    if (2  ! ==   n.nodeIds.length  ||  i.hasArcTube) {

                        var o = new p.Box3;
                        i.geometry.objects.forEach((function(e) {

                            var t = u.HSCore.Util.Unit.LengthUnitTypeEnum.centimeter,
                            n = e.bounding.map((function(e) {

                                return u.HSCore.Util.Unit.ConvertToMeter(t, e)
                            })),
                        i = new p.Box3([new d.Vector3(n[0], n[1], n[2]), new d.Vector3(n[3], n[4], n[5])]);
                        o.union(i)
                    }));
                var a = o.getCenter(),
                r = o.getSize(),
                s = (new THREE.Matrix4).makeTranslation(a.x, a.y, a.z);
                return s.scale(new THREE.Vector3(r.x, r.y, r.z)), s
            }
        return u.HSCore.Util.Transform.revertMatrixUnit(i.matrix.clone())
    }
assert(!1, "vm is undefined")
}(e[0])
}
for (var i = function(e) {

    var n = t.context.document.geometryManager.getGeometryObject(e.id);
    if (!n) return [];
    for (var i = [], o = n.geometry.objects, a = 0; a < o.length; a++) {

        var r = o[a].bounding.map((function(e) {

            return u.HSCore.Util.Unit.ConvertToMeter(u.HSCore.Util.Unit.LengthUnitTypeEnum.centimeter, e)
        }));
    i.push({

        x: r[0],
        y: r[1],
        z: r[2]
    }), i.push({

    x: r[3],
    y: r[4],
    z: r[5]
})
}
return i
}, a = [], r = 0; r < e.length; r++) {

var s = i(e[r]);
a.push.apply(a, (0, o.default)(s))
}
var l = u.HSCore.Util.DEntityUtils.BoundUtil.getBoundBox(a),
c = l.XSize,
h = l.YSize,
g = l.ZSize,
m = l.center,
v = l.bottom,
y = new THREE.Vector3(m.x, m.y, v);
return (0, f.getMatrix4FromTransform)({

    x: y.x,
    y: y.y,
    z: y.z,
    XScale: c,
    YScale: h,
    ZScale: g,
    XRotation: 0,
    YRotation: 0,
    ZRotation: 0
})
}
}
}])
}(h.ContentBox)
}
