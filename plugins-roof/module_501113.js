/**
 * Module: module_501113
 * Original ID: 501113
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = a(n(771248));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.default = function(e) {

    function t() {

        return (0, r.default)(this, t),
        c(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "ClassName",
        get: function() {

            return "CornicesStrategy"
        }
}, {

key: "isSuckable",
value: function(e) {

    return e.entity instanceof HSCore.Model.Cornice
}
}, {

key: "suck",
value: function(e) {

    var t = e.entity;
    if (t instanceof HSCore.Model.Cornice) return {

        profileData: _.cloneDeep(t.metadata),
        materialData: t.getMaterial().getMaterialData(),
        error: -1
    }
}
}, {

key: "isAppliable",
value: function(e, t) {

    return !!(e.entity instanceof HSCore.Model.Cornice  &&  t)
}
}, {

key: "apply",
value: function(e, t) {

    var n = e.entity;
    if (n instanceof HSCore.Model.Cornice) {

        var a = t.profileData,
        r = t.materialData,
        o = n.getHost(),
        i = n.type,
        s = HSCore.Material.Material.create(r),
        l = HSCore.Util.Molding.createFromType(i);
        return l.initByMeta(a), l.material = s, l.assignTo(o), o.addMolding(l), HSCore.Util.Molding.dirtyNeighborMoldingsByFacetype(o, i), l
    }
return null
}
}, {

key: "getUndoData",
value: function(e) {

    return this._getUndoRedoData(e)
}
}, {

key: "getRedoData",
value: function(e) {

    return this._getUndoRedoData(e)
}
}, {

key: "undo",
value: function(e, t) {

    var n = t.moldingParameters;
    this.apply(e, n)
}
}, {

key: "redo",
value: function(e, t) {

    var n = t.moldingParameters;
    this.apply(e, n)
}
}, {

key: "_getUndoRedoData",
value: function(e) {

    var t = e.entity;
    return {

        moldingParameters: {

            profileData: _.cloneDeep(t.metadata),
            materialData: t.getMaterial().getMaterialData(),
            error: -1
        }
}
}
}])
}(u.default)
}
