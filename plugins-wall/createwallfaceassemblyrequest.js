/**
 * Module: CreateWallFaceAssemblyRequest
 * Original ID: 458316
 * Exports: CreateWallFaceAssemblyRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CreateWallFaceAssemblyRequest = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(635589);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.CreateWallFaceAssemblyRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, o.default)(this, t),
        (i = p(this, t))._hostFace = e,
        i._units = n,
        i
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = [],
            n = new d.HSCore.Model.WallFaceAssemblyApi;
            this._units.forEach((function(t) {

                t instanceof d.HSCore.Model.WallFaceAssembly ? (e.push.apply(e, (0, a.default)(t.associatedContents)), n.removeWallFaceAssembly(t)) : e.push(t)
            }));
        var i, o, r, l, u, p = {

            id: "none",
            name: ResourceManager.getString("plugin_wallface_assembly_leftmenu_group_all"),
            productType: d.HSCatalog.ProductTypeEnum.Assembly,
            contentType: d.HSCatalog.ContentTypeEnum.WallFaceAssembly
        },
    g = d.HSCatalog.SpaceAssembly.create(p),
    h = n.addWallFaceAssembly(g, this._hostFace, e);
    return (i = t, o = "onCommit", r = this, l = 3, u = (0, c.default)((0, s.default)(1 & l ? i.prototype : i), o, r), 2 & l  &&  "function"  ==  typeof u ? function(e) {

        return u.apply(r, e)
    } : u)([]), h
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
