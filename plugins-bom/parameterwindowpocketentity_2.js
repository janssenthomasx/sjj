/**
 * Module: ParameterWindowPocketEntity
 * Original ID: 684604
 * Exports: ParameterWindowPocketEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ParameterWindowPocketEntity = void 0;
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
t.ParameterWindowPocketEntity = function(e) {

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

    var t;
    this.setInstanceData(this.getInstanceData(e)), this.setType((0, d.genEntityTypeFromContent)(e));
    var a = e.metadata;
    this.setCategory({

        seekId: a.seekId,
        aliModelId: a.aliModelId,
        categoryType: null   == =  (t = a.categories)  ||  void 0   == =  t ? void 0 : t.join(", "),
        displayName: a.name,
        textureUrl: e.parameters.iconSmall,
        size: p.Utils.formatNumberPoints([e.parameters.profileWidth, e.parameters.profileHeight])
    })
}
}, {

key: "getInstanceData",
value: function(e) {

    var t, a = new u.InstanceData(e.id),
    n = e.parent.getMoldingBomData(),
    r = 0;
    n  &&  n.length > 0  &&  n.forEach((function(e) {

        r  +=  e.path.reduce((function(e, t) {

            return e + (null  ==  t ? void 0 : t.getLength())
        }), 0)
}));
return a.addParameter(new u.Parameter("parentId", e.parent.id, u.DataType.String), new u.Parameter("width", e.parameters.profileWidth, u.DataType.Number), new u.Parameter("thickness", e.parameters.profileHeight, u.DataType.Number), new u.Parameter("material", (0, d.genMaterialInfoFromMeta)(null  ==  e  ||  null   == =  (t = e.parameters)  ||  void 0   == =  t  ||  null   == =  (t = t.materialData)  ||  void 0   == =  t ? void 0 : t.metadata), u.DataType.Object), new u.Parameter("path", n, u.DataType.Object), new u.Parameter("length", p.Utils.formatNumberPoints(r), u.DataType.Number), new u.Parameter("side", "inner", u.DataType.String)), a
}
}])
}(s.AcceptEntity)
}
