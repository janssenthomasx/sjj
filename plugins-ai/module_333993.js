/**
 * Module: module_333993
 * Original ID: 333993
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n, a, i, r, l, s, c) {

        var p;
        return (0, o.default)(this, t),
        (p = u(this, t))._meta = e,
        p._position = n,
        p._rotation = a,
        p._scale = i,
        p._host = r,
        p._materialMap = l  ||  new Map,
        p._data = s,
        p._extraData = c,
        p
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            if (this._meta  &&  this._meta.productType) {

                var e, n, a, o, i, r = this._meta,
                c = [r, this._position, this._rotation, this._scale, this._host, null, this._materialMap, this._data, this._extraData],
                u = HSFPConstants.RequestType,
                p = u.AddContent;
                switch (r.productType) {

                    case HSCatalog.ProductTypeEnum.Assembly:
                    p = u.AddAssembly;
                    break;
                    case HSCatalog.ProductTypeEnum.PAssembly:
                    p = u.AddPAssembly;
                    break;
                    case HSCatalog.ProductTypeEnum.PAssemblyPackage:
                    p = u.AddPAssemblyPackage;
                    break;
                    case HSCatalog.ProductTypeEnum.DAssembly:
                    p = u.AddDAssembly;
                    break;
                    case HSCatalog.ProductTypeEnum.Model:
                    var d = r.contentType;
                    HSCore.Util.Content.isParametricOpening(r) ? p = u.AddParametricOpening : d.isTypeOf(HSCatalog.ContentTypeEnum.ext_opening) ? p = u.AddOpening : HSCore.Util.Content.isCornerWindow(r) ? d.isTypeOf(HSCatalog.ContentTypeEnum.CornerWindow) ? p = u.AddCornerWindow : d.isTypeOf(HSCatalog.ContentTypeEnum.BayWindow) ? p = u.AddBayWindow : d.isTypeOf(HSCatalog.ContentTypeEnum.CornerFlatWindow) ? p = u.AddCornerFlatWindow : d.isTypeOf(HSCatalog.ContentTypeEnum.POrdinaryWindow)  &&  (p = u.AddPOrdinaryWindow) : p = d.isTypeOf(HSCatalog.ContentTypeEnum.ext_Obstacle) ? u.AddStructure : d.isTypeOf(HSCatalog.ContentTypeEnum.Beam) ? u.AddBeam : d.isTypeOf(HSCatalog.ContentTypeEnum.MeshContent) ? u.AddMeshContent : u.AddContent;
                    break;
                    default:
                    console.assert(!1, "product type ".concat(r.productType, " unsupported!"))
                }
            return this.append(this.mgr.createRequest(p, c)), (e = t, n = "onCommit", a = this, o = 3, i = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), n, a), 2 & o  &&  "function"  ==  typeof i ? function(e) {

                return i.apply(a, e)
            } : i)([])
    }
}
}, {

key: "getDescription",
value: function() {

    return "添加物品至画布"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSCore.Transaction.Common.CompositeRequest)
}
