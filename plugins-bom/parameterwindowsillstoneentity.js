/**
 * Module: ParameterWindowSillStoneEntity
 * Original ID: 748251
 * Exports: ParameterWindowSillStoneEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ParameterWindowSillStoneEntity = void 0;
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
t.ParameterWindowSillStoneEntity = function(e) {

    function t(e, a) {

        var n;
        return (0, r.default)(this, t),
        (n = f(this, t)).parentSource = void 0,
        n.parentEntity = void 0,
        n.parentEntity = e,
        n.parentSource = a,
        n
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildEntityData",
        value: function() {

            this.setInstanceData(this.getInstanceData(this.parentSource)), this.setType((0, d.genEntityTypeFromContent)(this.source)), this.setCategory({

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

    var t = new u.InstanceData("".concat(e.id, "-stone")),
    a = "",
    n = 0,
    r = e.properties.get("aCts"),
    o = e.properties.get("bCts");
    r  &&  !o ? (a = "inner", n = e.properties.get("aw")) : !r  &&  o ? (a = "outer", n = e.properties.get("bw")) : (n = e.properties.get("aw"), a = "both");
    var i = e.properties.get("cstCZ"),
    l = HSApp.App.getApp().catalogManager.getBuildingProductMeta(i),
    c = this.parentEntity.instance.getParameter("size").value,
    s = c[0],
    f = c[2] + p.Utils.convertLengthToDatabaseUnit([n])[0],
    m = s * f;
    return t.addParameter(new u.Parameter("material", (0, d.genMaterialInfoFromMeta)(l), u.DataType.Object), new u.Parameter("area", p.Utils.formatNumberPoints(m)), new u.Parameter("length", s, u.DataType.Number), new u.Parameter("width", f, u.DataType.Number), new u.Parameter("side", a, u.DataType.String)), t
}
}])
}(s.AcceptEntity)
}
