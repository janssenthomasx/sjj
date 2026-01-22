/**
 * Module: UI
 * Original ID: 804991
 * Exports: UI
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UI = void 0;
var r = n(a(796219)),
o = n(a(797560)),
i = n(a(751224)),
l = n(a(684190)),
c = n(a(999944)),
s = a(500992),
u = a(744266),
d = a(457316);
a(950699);
var p = new HSApp.Util.Storage(HSFPConstants.PluginType.BomControl),
f = "BOM_MODEL_FILTER_STORAGE_KEY",
m = "BOM_CATEGORY_FILTER_STORAGE_KEY";
t.UI = function() {

    return (0, c.default)((function e(t) {

        var a = this;
        (0, l.default)(this, e), this.props = void 0, this._container = void 0, this.defaultModelValues = void 0, this.defaultCategoryValues = void 0, this.poolId = void 0, this._tempValues = void 0, this._handleOpen = void 0, this.getStorageValues = function(e) {

            return p.get(e)
        }, this.setStorageValues = function(e, t) {

        p.set(e, t)
    }, this.onValuesChange = function(e) {

    e  &&  (a._tempValues = e)
}, this.onBomDialogNextState = (0, i.default)(r.default.mark((function e() {

var t;
return r.default.wrap((function(e) {

    for (;;) switch (e.prev = e.next) {

        case 0:
        if (null   == =  (t = adskUser.checkBenefit("bomExport"))  ||  void 0   == =  t ? void 0 : t.useful) {

            e.next = 1;
            break
        }
    return a.handleUpgrade(), e.abrupt("return", !1);
    case 1:
    return e.abrupt("return", !0);
    case 2:
    case "end":
    return e.stop()
}
}), e)
}))), this.handleOk = function() {

var e;
if (a.bomLogger("confirm", "确认按钮"), null   == =  (e = adskUser.checkBenefit("bomExport"))  ||  void 0   == =  e ? void 0 : e.useful) {

    var t = a._tempValues,
    n = (0, o.default)((0, o.default)((0, o.default)((0, o.default)({
    }, u.ModelKeysEnums.COMMON, t.modelValues[u.ModelKeysEnums.COMMON]), u.ModelKeysEnums.ENTERPRISE, t.modelValues[u.ModelKeysEnums.ENTERPRISE]), u.ModelKeysEnums.PRIVATE, t.modelValues[u.ModelKeysEnums.PRIVATE]), u.ModelKeysEnums.OTHERS, t.modelValues[u.ModelKeysEnums.OTHERS]);
a.setStorageValues(f, n);
var r = (0, o.default)((0, o.default)((0, o.default)((0, o.default)((0, o.default)((0, o.default)((0, o.default)((0, o.default)({
}, u.CategoryKeysEnums.HARD, t.categoryValues[u.CategoryKeysEnums.HARD]), u.CategoryKeysEnums.MATERIAL, t.categoryValues[u.CategoryKeysEnums.MATERIAL]), u.CategoryKeysEnums.BACKGROUNDWALL, t.categoryValues[u.CategoryKeysEnums.BACKGROUNDWALL]), u.CategoryKeysEnums.DOOR, t.categoryValues[u.CategoryKeysEnums.DOOR]), u.CategoryKeysEnums.OPENING, t.categoryValues[u.CategoryKeysEnums.OPENING]), u.CategoryKeysEnums.OTHERS, t.categoryValues[u.CategoryKeysEnums.OTHERS]), u.CategoryKeysEnums.FURNITURE, t.categoryValues[u.CategoryKeysEnums.FURNITURE]), u.CategoryKeysEnums.APPLIANCE, t.categoryValues[u.CategoryKeysEnums.APPLIANCE]);
a.setStorageValues(m, r), a.poolId  &&  (a._tempValues.poolId = a.poolId), adskUser.enterpriseId  &&  (a._tempValues.enterpriseId = adskUser.enterpriseId), a._handleOpen  &&  a._handleOpen(a._tempValues)
} else a.handleUpgrade()
}, this.handleUpgrade = function() {

var e, t, n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
n  &&  (null   == =  (e = (t = n).showMarketModal)  ||  void 0   == =  e  ||  e.call(t, "render", "bom_list_export"));
a.hide()
}, this.props = t, this._container = void 0, this._tempValues = null, this._handleOpen = null, this.defaultModelValues = (0, o.default)((0, o.default)((0, o.default)((0, o.default)({
}, u.ModelKeysEnums.COMMON, !0), u.ModelKeysEnums.ENTERPRISE, !0), u.ModelKeysEnums.PRIVATE, !0), u.ModelKeysEnums.OTHERS, !0), this.defaultCategoryValues = (0, o.default)((0, o.default)((0, o.default)((0, o.default)((0, o.default)((0, o.default)((0, o.default)((0, o.default)({
}, u.CategoryKeysEnums.HARD, !0), u.CategoryKeysEnums.MATERIAL, !0), u.CategoryKeysEnums.BACKGROUNDWALL, !0), u.CategoryKeysEnums.DOOR, !0), u.CategoryKeysEnums.OPENING, !0), u.CategoryKeysEnums.OTHERS, !0), u.CategoryKeysEnums.FURNITURE, !0), u.CategoryKeysEnums.APPLIANCE, !0)
}), [{

    key: "loadPoolId",
    value: function() {

        var e = this;
        this.poolId  ||  NWTK.mtop.Catalog.getModelEnterpriseList().then((function(t) {

            var a;
            e.poolId = null  ==  t  ||  null   == =  (a = t.data)  ||  void 0   == =  a  ||  null   == =  (a = a.result[0])  ||  void 0   == =  a ? void 0 : a.poolId
        }))
}
}, {

key: "show",
value: function(e) {

    var t = this;
    this.defaultModelValues = this.getStorageValues(f)  ||  this.defaultModelValues, this.defaultCategoryValues = this.getStorageValues(m)  ||  this.defaultCategoryValues, this._handleOpen = e, adskUser.isEnterprise  &&  !adskUser.enterpriseId  &&  this.loadPoolId();
    var a = "fp"  ! ==   HSApp.Config.TENANT  ||  adskUser.isEnterprise,
    n = function() {

        var e = (0, i.default)(r.default.mark((function e(a) {

            return r.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return t._tempValues = a, e.abrupt("return", t.handleOk());
                    case 1:
                    case "end":
                    return e.stop()
                }
        }), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}();
s.Modal.basic({

    title: React.createElement(d.BomDialogTitle, null),
    className: "bom-filter-box",
    enableCheckbox: !1,
    hideOkButton: !0,
    hideCancelButton: !0,
    content: React.createElement(d.BomDialog, {

        onValuesChange: this.onValuesChange,
        defaultModelValues: this.defaultModelValues,
        defaultCategoryValues: this.defaultCategoryValues,
        isEnterprise: a,
        onCancel: function() {

            t.hide(), t.bomLogger("cancel", "取消按钮")
        },
    onOk: n,
    handleUpgrade: this.handleUpgrade,
    isNeedTaskShop: "fp"   == =  HSApp.Config.TENANT,
    canNextState: this.onBomDialogNextState
})
})
}
}, {

key: "hide",
value: function() {

    s.Modal.close("basic")
}
}, {

key: "bomLogger",
value: function(e, t) {

    HSApp.App.getApp().userTrackLogger.push("bom.dialog.click", {

        description: "弹出bom清单弹框",
        clicksRatio: {

            id: e,
            name: t
        }
}, {
})
}
}])
}()
}
