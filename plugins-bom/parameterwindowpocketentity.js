/**
 * Module: ParameterWindowPocketEntity
 * Original ID: 896049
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
d = a(116057);

function p(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, f() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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
t.ParameterWindowPocketEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        p(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildChildren",
        value: function() {
        }
}, {

key: "buildEntityData",
value: function(e) {

    this.setInstanceData(this.getInstanceData(e)), this.setType((0, d.genEntityTypeFromContent)(e)), this.setCategory({

        seekId: e.parameters.profileData.seekId,
        aliModelId: void 0,
        categoryType: void 0,
        displayName: void 0,
        textureUrl: e.parameters.profileData.thumbnail,
        size: [e.parameters.profileData.profileSizeX, e.parameters.profileData.profileSizeY]
    })
}
}, {

key: "getInstanceData",
value: function(e) {

    var t = new u.InstanceData(e.id);
    return t.addParameter(new u.Parameter("parentId", e.parent.id, u.DataType.String), new u.Parameter("path", e.parameters.moldingPaths, u.DataType.Object), new u.Parameter("length", (0, d.getPathLength)(e.parameters.moldingPaths, !1), u.DataType.Number), new u.Parameter("width", e.parameters.profileData.profileSizeX, u.DataType.Number), new u.Parameter("thickness", e.parameters.profileData.profileSizeY, u.DataType.Number), new u.Parameter("material", (0, d.genMaterialInfoFromMeta)(e.parameters.materialData), u.DataType.Object), new u.Parameter("side", e.side, u.DataType.String)), t
}
}])
}(s.AcceptEntity)
}
