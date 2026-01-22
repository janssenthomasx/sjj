/**
 * Module: ChangePocketMaterialRequest
 * Original ID: 512471
 * Exports: ChangePocketMaterialRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.ChangePocketMaterialRequest = void 0;
var r = a(n(416996)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(713688)),
c = a(n(690294));

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.ChangePocketMaterialRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = d(this, t))._pocket = e,
        a._materialData = n,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, a, r, o, i = HSCore.Material.Material.create(this._materialData);
            this._changeMaterial(i), (e = t, n = "onCommit", a = this, r = 3, o = (0, u.default)((0, l.default)(1 & r ? e.prototype : e), n, a), 2 & r  &&  "function"  ==  typeof o ? function(e) {

                return o.apply(a, e)
            } : o)([])
    }
}, {

key: "_changeMaterial",
value: function(e) {

    var t = this._pocket;
    this._savedMaterial = t.getMaterial(), t.setMaterial(e);
    var n = t.getHost();
    n  &&  n.dirtyMaterial()
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(HSCore.Transaction.Common.StateRequest),
t.default = function(e, t, n) {

    return function(e) {

        var n = (0, r.default)(e, 1)[0].getPocket(),
        a = [{

                categoryType: HSCatalog.CategoryTypeEnum.Filter2D,
                filters: {
                },
            sceneType: HSApp.Catalog.DataConfig.SceneType.Material
        }],
o = {
};
HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID  &&  (a[0].filters[HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE, o.optionFilters = a, o.mydata = {
}, o.mydata.types = HSCatalog.CategoryTypeEnum.ext_diy_material);
var i = n.getMaterial(),
s = {

    seekId: i ? i.seekId : ""
};
return o.query ? Object.assign(o.query, s) : o.query = s,
o.notFilter = !0,
[o,
    {

        panelShownHandler: function() {

            var e = t.getStatusBarControlById("pocketMaterialButton");
            e  &&  e.update({

                isActive: !0
            })
    },
productSelectedHandler: function(e, t) {

    var a = n.getMaterial();
    if (!a  ||  !a.isSame(e)) {

        var r = t.transManager.createRequest(HSFPConstants.RequestType.ChangePocketMaterial, [n, e]);
        t.transManager.commit(r);
        var o = HSApp.App.getApp(),
        i = o  &&  o.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools);
        i  &&  i.refresh(void 0, {

            refreshStatusBar: !1
        });
    var s = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
    s  &&  s.update()
}
},
panelHiddenHandler: function() {

    var e = t.getStatusBarControlById("pocketMaterialButton");
    e  &&  e.update({

        isActive: !1
    })
}
},
"20a3b3c7-e75c-4b34-ba02-aa9c0446d2dd"]
}
}
}
