/**
 * Module: module_509274
 * Original ID: 509274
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
r = n(635589);
t.default = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e);
        var t = HSApp.App.getApp();
        this._selectionMgr = t.selectionManager, this._operationTip = "", this._oldOperationTip = ""
    }), [{

        key: "getHelpTipsItem",
        value: function(e) {

            var t = e  ||  this._operationTip;
            return {

                id: "propertyBarHint",
                type: PropertyBarControlTypeEnum.label,
                order: 600,
                data: {

                    text: t
                }
        }
}
}, {

key: "setTip",
value: function(e, t) {

    this._operationTip = e  ||  "", t  &&  (this._oldOperationTip = e)
}
}, {

key: "getTip",
value: function() {

    return this._operationTip
}
}, {

key: "clearTip",
value: function(e) {

    e ? this.setTip(this._oldOperationTip, e) : this.setTip("", !0)
}
}, {

key: "handleSelection",
value: function(e) {

    var t = this._selectionMgr.getCurrentFilter();
    if (e  &&  e.data  &&  "CabinetComponentFilter"  ! ==   t.constructor.name) {

        var n = e.data.oldEntities ? e.data.oldEntities : e.data.newEntities,
        a = n  &&  n.length  >=  1 ? n[0] : null,
        o = this._selectionMgr.selected();
        if (o  &&  0  ! ==   o.length) {

            if (1   == =  o.length) {

                var i = this._getSelectionTip(o[0]);
                this.setTip(i.tip, i.preserved)
            }
    } else {

    var r = this._getSelectionRecoverable(a);
    this.clearTip(r)
}
}
}
}, {

key: "handleHighlight",
value: function(e) {

    if (e  &&  e.data) {

        var t = e.data.oldEntity ? e.data.oldEntity : e.data.newEntity;
        if (t  &&  t instanceof r.HSCore.Model.Vertex  &&  r.HSCore.Util.Point.canMergeWall(t)) {

            var n = HSApp.Selection.Manager.highlighted();
            n ? this.setTip(this._getSelectionTip(n).tip, !1) : this.clearTip(!0)
        }
}
}
}, {

key: "handleCmdTerminate",
value: function(e) {

    if (e  &&  e.data  &&  e.data.cmd ? e.data.cmd : null) {

        !1
    }
}
}, {

key: "_getSelectionRecoverable",
value: function(e) {

    var t = !0;
    return e ? e instanceof r.HSCore.Model.FlatLight  ||  e instanceof r.HSCore.Model.SpotLight ? t = !0 : (e instanceof r.HSCore.Model.Vertex  &&  r.HSCore.Util.Point.canMergeWall(e)  ||  e instanceof r.HSCore.Model.Group)  &&  (t = !1) : t = !0, t
}
}, {

key: "_getSelectionTip",
value: function(e) {

    var t = {

        tip: "",
        preserved: !1
    };
if (e instanceof r.HSCore.Model.FlatLight  ||  e instanceof r.HSCore.Model.SpotLight) t = {

    tip: ResourceManager.getString("operation_tip_manuallighting_adjust_light_angle"),
    preserved: !1
};
else if (e instanceof r.HSCore.Model.Vertex  &&  r.HSCore.Util.Point.canMergeWall(e)) t = {

    tip: ResourceManager.getString("operation_tip_contextmenu_mergewalljoint_prompt"),
    preserved: !0
};
else if (e instanceof r.HSCore.Model.Wall) {

    HSApp.App.getApp().is3DViewActive()  ||  (t = {

        tip: ResourceManager.getString("operation_tip_livehint_movewall"),
        preserved: !0
    })
} else e instanceof r.HSCore.Model.Group  &&  (t = {

tip: ResourceManager.getString("operation_tip_ungroup"),
preserved: !0
});
return e instanceof r.HSCore.Model.Content  &&  (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.RangeCooktop)  &&  (t = {

    tip: ResourceManager.getString("operation_tip_gas_stove"),
    preserved: !1
}), e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Sink)  &&  (t = {

tip: ResourceManager.getString("operation_tip_water_tank"),
preserved: !1
}), e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.WaterHeaterElectrical)  &&  (t = {

tip: ResourceManager.getString("operation_tip_water_heater"),
preserved: !1
}), e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.VentilationCeilingAttached)  &&  (t = {

tip: ResourceManager.getString("operation_tip_lampblack_machine"),
preserved: !1
})), t
}
}])
}()
}
