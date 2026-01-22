/**
 * Module: SillStoneEntity
 * Original ID: 65040
 * Exports: SillStoneEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SillStoneEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(306931),
u = a(635589),
d = a(321465),
p = a(116057),
f = a(919367);

function m(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, g() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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
t.SillStoneEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        m(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildEntityData",
        value: function(e) {

            this.setInstanceData(this.getInstanceData(e)), this.setType((0, p.genEntityTypeFromContent)(e)), this.setCategory({

                seekId: "124f4569-24f1-4588-890f-2fb63cf44364",
                aliModelId: "59504111",
                categoryType: "5336c147-c5ba-4013-bd91-0a8dcb02ca66",
                displayName: "窗台石",
                textureUrl: ""
            })
    }
}, {

key: "buildChildren",
value: function() {
}
}, {

key: "getInstanceData",
value: function(e) {

    var t, a = new d.InstanceData(e.id),
    n = (0, p.getArea)(e.parameters.points),
    r = u.HSCore.Util.Math.getDistance(e.parameters.points[0], e.parameters.points[1]),
    o = f.Utils.formatNumberPoints(n / r),
    i = "double"   == =  e.side ? "both" : e.side;
    return a.addParameter(new d.Parameter("material", (0, p.genMaterialInfoFromMeta)(null  ==  e  ||  null   == =  (t = e.parameters)  ||  void 0   == =  t  ||  null   == =  (t = t.materialData)  ||  void 0   == =  t ? void 0 : t.metadata), d.DataType.Object), new d.Parameter("area", n, d.DataType.Number), new d.Parameter("length", f.Utils.formatNumberPoints(r), d.DataType.Number), new d.Parameter("width", o, d.DataType.Number), new d.Parameter("side", i, d.DataType.String)), a
}
}])
}(s.AcceptEntity)
}
