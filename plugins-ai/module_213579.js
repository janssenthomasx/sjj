/**
 * Module: module_213579
 * Original ID: 213579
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

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = u(this, t))._content = e,
        a._autoBuild = n,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, a, o, i, r = HSFPConstants.RequestType,
            c = this._content,
            u = c.contentType,
            p = r.DeleteContent;
            return c instanceof HSCore.Model.CornerWindow ? p = r.DeleteCornerWindow : c instanceof HSCore.Model.Group ? p = r.DeleteAssembly : c instanceof HSCore.Model.PAssembly ? p = r.DeletePAssembly : c instanceof HSCore.Model.NCustomizedParametricRoof ? p = r.DeleteRoof : u.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  ||  u.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedCeiling)  ||  u.isTypeOf(HSCatalog.ContentTypeEnum.ExtrusionCustomizedCeilingModel)  ||  u.isTypeOf(HSCatalog.ContentTypeEnum.ExtrusionCustomizedBackgroundWall)  ||  u.isTypeOf(HSCatalog.ContentTypeEnum.ExtrusionCustomizedPlatform)  ||  u.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedContent) ? p = r.DeleteCustomizedModel : c instanceof HSCore.Model.Opening  ||  c instanceof HSCore.Model.ParametricOpening ? p = r.DeleteNgmOpening : (c instanceof HSCore.Model.DAssembly  ||  c instanceof HSCore.Model.DMolding  ||  c instanceof HSCore.Model.DContent)  &&  (p = r.DeleteDAssembly), this.append(this.mgr.createRequest(p, [c, this._autoBuild])), (e = t, n = "onCommit", a = this, o = 3, i = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), n, a), 2 & o  &&  "function"  ==  typeof i ? function(e) {

                return i.apply(a, e)
            } : i)([])
    }
}, {

key: "getDescription",
value: function() {

    return "删除物品"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSCore.Transaction.Common.CompositeRequest)
}
