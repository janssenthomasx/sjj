/**
 * Module: SlabEntity
 * Original ID: 525475
 * Exports: SlabEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SlabEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(306931),
u = a(321465),
d = a(116057),
p = a(919367);

function f(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, m() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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
t.SlabEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        f(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildEntityData",
        value: function(e) {

            this.setInstanceData(this.getInstanceData(e)), this.setType({

                classType: e.Class
            })
    }
}, {

key: "buildChildren",
value: function() {
}
}, {

key: "getInstanceData",
value: function(e) {

    var t = e.bound,
    a = t.getTopLeft(),
    n = t.getBottomRight(),
    r = HSApp.App.getApp().floorplan,
    o = e.getBaseLayer(),
    i = r.scene.getLayerAltitude(o),
    l = {

        x: (a.x + n.x) / 2,
        y: (a.y + n.y) / 2,
        z: i
    },
c = [Math.abs(a.x - n.x), Math.abs(a.y - n.y), e.thickness],
s = new u.InstanceData(e.id),
f = (0, d.getParentId)(e);
return s.addParameter(new u.Parameter("center", p.Utils.formatNumberPoints([l.x, l.y, l.z]), u.DataType.ArrayPoint3D), new u.Parameter("size", p.Utils.formatNumberPoints(c), u.DataType.ArrayPoint3D), new u.Parameter("parentId", f, u.DataType.String)), s.addParameter(new u.Parameter("baselayerId", e.getBaseLayer() ? e.getBaseLayer().id : "", u.DataType.String), new u.Parameter("underlayerId", e.getUnderLayer() ? e.getUnderLayer().id : "", u.DataType.String), new u.Parameter("thickness", e.thickness, u.DataType.String)), s
}
}])
}(s.AcceptEntity)
}
