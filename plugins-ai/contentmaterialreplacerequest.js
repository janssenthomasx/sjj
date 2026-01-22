/**
 * Module: ContentMaterialReplaceRequest
 * Original ID: 678926
 * Exports: ContentMaterialReplaceRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ContentMaterialReplaceRequest = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
u = n(635589),
p = n(601749);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.ContentMaterialReplaceRequest = function(e) {

    function t(e, n, a) {

        var i,
        r = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3];
        return (0, o.default)(this, t),
        (i = d(this, t)).entity = void 0,
        i.meshName = void 0,
        i.materialData = void 0,
        i._useMeshUV = void 0,
        i.entity = e,
        i.meshName = n,
        i.materialData = a,
        i._useMeshUV = r,
        i
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, a, o, i, r = p.MaterialUtils.getMaterialInitTileSize(this.entity, this.materialData, this.meshName, this._useMeshUV);
            this.materialData.initTileSize_x = r.initTileSize_x, this.materialData.initTileSize_y = r.initTileSize_y, this.entity.setMaterial(this.meshName, this.materialData), (e = t, n = "onCommit", a = this, o = 3, i = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), n, a), 2 & o  &&  "function"  ==  typeof i ? function(e) {

                return i.apply(a, e)
            } : i)([])
    }
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
