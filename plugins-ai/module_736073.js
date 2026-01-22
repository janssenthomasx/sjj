/**
 * Module: module_736073
 * Original ID: 736073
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
s = a(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n, a, i, r, l, s) {

        var u;
        return (0, o.default)(this, t),
        (u = c(this, t))._productMeta = e,
        u._position = n,
        u._rotation = a,
        u._scale = i,
        u._host = r,
        u._materialMap = l  ||  new Map,
        u._data = s,
        u
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            this.onCustomFunctionStart();
            var e = this.context.transManager,
            t = HSFPConstants.RequestType.AddProduct,
            n = [this._productMeta, this._position, this._rotation, this._scale, this._host, this._materialMap, this._data];
            this._productMeta  &&  this._productMeta.productType   == =  HSCatalog.ProductTypeEnum.DAssembly  &&  (t = HSFPConstants.RequestType.AddDAssembly, n = [this._productMeta, this._position, this._rotation, this._scale, this._host, null, this._materialMap, this._data]);
            var a = e.createRequest(t, n);
            return e.commit(a), this.output = a.result, this.mgr.complete(this), this.output
        }
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "onCustomFunctionStart",
value: function() {

    var e;
    if (null  ! ==   (e = this._productMeta)  &&  void 0  ! ==   e  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedPMCeiling)) {

        var t;
        null   == =  (t = HSApp.App.getApp().signalCustomFunctionStart)  ||  void 0   == =  t  ||  t.dispatch({

            key: "NCustomizedFeatureModel.NCustomizedCeilingModel.NCustomizedParametricCeiling"
        })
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
}(HSApp.Cmd.Command)
}
