/**
 * Module: module_352222
 * Original ID: 352222
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
u = i(n(85093));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = c(this, t))._dependencies = e,
        n.type = "CabinetMaterialStrategy",
        n
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "isVailableEnt",
        value: function(e) {

            return !!e  &&  (e instanceof HSCore.Model.DAssembly  ||  e instanceof HSCore.Model.DExtruding  ||  e instanceof HSCore.Model.DMolding  ||  e instanceof HSCore.Model.DSweep)
        }
}, {

key: "isSuckable",
value: function(e) {

    var t = e.entity,
    n = e.meshName;
    return !!HSApp.Util.Content.isCustomModel(t)  &&  (t.material  ||  t.getMaterial()  ||  t.getMaterialByMeshName(n))
}
}, {

key: "suck",
value: function(e) {

    var t = e.entity,
    n = e.meshName;
    if (t  &&  n) {

        var i = t.material  ||  t.getMaterial(n);
        return i  ||  (i = t.getMaterialByMeshName(n)), {

            materialData: i ? this._getMaterialData(i) : void 0
        }
}
}
}, {

key: "isAppliable",
value: function(e) {

    var t = e.entity;
    return this.isVailableEnt(t)
}
}, {

key: "apply",
value: function() {
}
}, {

key: "commitRequest",
value: function(e, t) {

    var n = HSCore.Doc.getDocManager().transManager,
    i = n.createRequest(HSFPConstants.RequestType.ProxyMaterialBrushRequest, [e, t]);
    n.commitAsync(i)
}
}])
}(u.default)
}
