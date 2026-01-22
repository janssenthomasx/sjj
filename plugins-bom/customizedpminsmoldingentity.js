/**
 * Module: CustomizedPMInsMoldingEntity
 * Original ID: 401382
 * Exports: CustomizedPMInsMoldingEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedPMInsMoldingEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(306931),
u = a(321465),
d = a(286349),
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
t.CustomizedPMInsMoldingEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        f(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildChildren",
        value: function() {
        }
}, {

key: "buildEntityData",
value: function(e) {

    this.setInstanceData(this.getInstanceData(e));
    var t = d.ModelClassName.CustomizedModelMolding,
    a = "";
    "lightband"   == =  e.type ? (t = d.ModelClassName.CustomizedModelLightBand, a = "customized model light band") : "lightslot"   == =  e.type  &&  (t = d.ModelClassName.CustomizedModelLightSlot, a = "customized model light slot"), this.setType({

        classType: t,
        contentType: a
    })
}
}, {

key: "getInstanceData",
value: function(e) {

    var t, a = new u.InstanceData(e.path),
    n = e.decoratorInfo;
    return n  &&  !n.mixPave  &&  "local"  ! ==   n.seekId  &&  "generated"  ! ==   n.seekId  &&  (t = n), a.addParameter(new u.Parameter("path", e.pathPts, u.DataType.Object), new u.Parameter("size", p.Utils.formatNumberPoints(e.size), u.DataType.ArrayPoint3D), new u.Parameter("material", t ? {

        category: {

            seekId: t.seekId,
            aliModelId: t.aliModelId,
            categoryType: t.categoryType,
            displayName: t.name,
            textureUrl: t.textureURI
        }
} : {
}, u.DataType.Object), new u.Parameter("length", p.Utils.formatNumberPoints(e.length), u.DataType.Number), new u.Parameter("height", p.Utils.formatNumberPoints(e.height), u.DataType.Number), new u.Parameter("width", p.Utils.formatNumberPoints(e.width), u.DataType.Number)), a
}
}])
}(s.AcceptEntity)
}
