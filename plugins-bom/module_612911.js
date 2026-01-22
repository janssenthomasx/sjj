/**
 * Module: module_612911
 * Original ID: 612911
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(989885));
t.default = function() {

    return (0, o.default)((function e(t) {

        (0, r.default)(this, e), this._editingPanelDomNode = t.editingPanelDomNode, this._pickImagePanelDomNode = t.pickImagePanelDomNode, this._app = t.app, this._cmdMgr = t.cmdMgr, this._catalogPlugin = t.catalogPlugin, this._signalSendingStylerTemplate = t.signalSendingStylerTemplate, this._editingPanelCustomizedUIArr = t.editingPanelCustomizedUIArr, this._meta = []
    }), [{

        key: "_deleteConfirm",
        value: function(e, t) {

            var a = this,
            n = ResourceManager.getString("catalog_menu_delete_content"),
            r = ResourceManager.getString("catalog_menu_delete_cancel"),
            o = ResourceManager.getString("catalog_menu_delete_confirm"),
            i = ResourceManager.getString("catalog_menu_delete_checkbox"),
            l = !0,
            c = MessageBox.create("", [r, o], 1, {

                title: n,
                checkboxContent: e.isWholeHouse ? i : void 0,
                isChecked: l
            }, !1, !1);
        this._app.userTrackLogger.push("delete.TemplateDesign", {

            description: "删除样本间提示框",
            argInfo: {

                id: e.id
            },
        group: HSFPConstants.LogGroupTypes.TemplateDesign
    }), c.show((function(n, r, o) {

    (-1   == =  n  &&  (l = !!o), 0   == =  n)  &&  HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).BaseApiManager.dataManager.deleteMyStylerProduct({

        roomId: e.id,
        includeSingleRoom: l
    }).then((function() {

    setTimeout((function() {

        t()
    }), 1e3)
}));
a._app.userTrackLogger.push("delete.TemplateDesign", {

    description: "".concat(0   == =  n ? "删除样本间" : "未删除样本间"),
    argInfo: {

        id: e.id
    },
group: HSFPConstants.LogGroupTypes.TemplateDesign
})
}))
}
}, {

key: "buildSinglePanelInfo",
value: function(e, t) {

    var a = e.userFreeData,
    n = a.area,
    r = a.templateData;
    if (void 0  ! ==   n) {

        var o = HSApp.Util.UnitFormater.toAreaDisplayString(n, this._app.floorplan.displayAreaUnit, this._app.floorplan.displayAreaPrecisionDigits, !0);
        e.area = o
    } else e.area = void 0;
return r  &&  (e.templateData = r), t.attributes.forEach((function(t) {

    switch (t.id) {

        case HSApp.PartnerConfig.PRODUCTS_ROOM_TYPE:
        e.roomTypeName = t.values[0].value, e.roomType = t.values[0].id;
        break;
        case HSApp.PartnerConfig.PRODUCTS_ROOM_STYLE:
        e.roomStyleName = t.values[0].value, e.roomStyle = t.values[0].id
    }
})), e
}
}, {

key: "buildWholehousePanelInfo",
value: function(e, t) {

    var a = this;
    return t.attributes.forEach((function(t) {

        switch (t.id) {

            case HSApp.PartnerConfig.PRODUCTS_ROOM_STYLE:
            e.roomStyleName = t.values[0].value, e.roomStyle = t.values[0].id;
            break;
            case HSApp.PartnerConfig.PRODUCTS_WHOLEHOUSE_AREA:
            var n = t.free[0];
            if (void 0  ! ==   n) {

                var r = HSApp.Util.UnitFormater.toAreaDisplayString(n, a._app.floorplan.displayAreaUnit, a._app.floorplan.displayAreaPrecisionDigits, !0);
                e.area = r
            } else e.area = void 0;
        break;
        case HSApp.PartnerConfig.PRODUCTS_WHOLEHOUSE_BEDROOM_COUNT:
        var o = t.values[0].value;
        e.bedroom = o;
        break;
        case HSApp.PartnerConfig.PRODUCTS_WHOLEHOUSE_LIVEINGROOM_COUNT:
        var i = t.free[0];
        e.livingroom = i;
        break;
        case HSApp.PartnerConfig.PRODUCTS_WHOLEHOUSE_BATHROOM_COUNT:
        var l = t.free[0];
        e.bathroom = l
    }
})), e
}
}, {

key: "buildContextMenu",
value: function(e, t) {

    var a = this;
    if ((adskUser ? adskUser.uid : "")  &&  t.isUserUpload) {

        var n = ResourceManager.getString("catalog_menu_edit"),
        r = ResourceManager.getString("catalog_menu_modify"),
        o = ResourceManager.getString("catalog_menu_delete");
        e.contextmenu = {

            name: n,
            items: [{

                    id: "edit",
                    name: r,
                    icon: i.default.parseURL("modify.svg"),
                    onclick: function(e, t) {

                        var n = {
                        };
                    "fp"   == =  HSApp.Config.TENANT ? n.templateId = e.id : n.roomId = e.id, NWTK.mtop.Catalog.getMyStylerProductDetail({

                        data: n
                    }).then((function(e) {

                    var n = e.data,
                    r = {

                        designId: e.data.customizedRoom.designId,
                        roomType: e.data.customizedRoom.roomType
                    };
                n.free = JSON.stringify(r);
                var o = HSCatalog.Manager.instance().getProductBySeekIdSync(n.id, {

                    data: n
                }, HSCatalog.OriginalMetaCreatorType.Local, HSCatalog.MetaCreatorType.LocalParse),
            i = {

                app: a._app,
                cmdMgr: a._app.cmdManager,
                editingPanelDomNode: a._editingPanelDomNode,
                pickImagePanelDomNode: a._pickImagePanelDomNode,
                catalogPlugin: a._catalogPlugin,
                signalSendingStylerTemplate: a._signalSendingStylerTemplate,
                customizedUIArr: a._editingPanelCustomizedUIArr,
                productMeta: o,
                callback: t
            },
        l = a._app.cmdManager.createCommand(HSFPConstants.CommandType.EditStylerTemplate, [i]);
        a._app.cmdManager.execute(l)
    }))
}
}, {

id: "delete",
name: o,
icon: i.default.parseURL("delete.svg"),
onclick: function(e, t) {

    a._deleteConfirm(e, t)
}
}]
}
}
}
}, {

key: "miniProcess",
value: function(e, t) {

    t.productType  ! ==   HSCatalog.ProductTypeEnum.StylerTemplate  &&  t.productType  ! ==   HSCatalog.ProductTypeEnum.FullRoom  ||  (this.buildContextMenu(e, t), t.productType   == =  HSCatalog.ProductTypeEnum.StylerTemplate  &&  i.default.isAutomationTest()  &&  this._meta.push(e))
}
}, {

key: "process",
value: function(e, t) {

    return t.productType  ! ==   HSCatalog.ProductTypeEnum.StylerTemplate  &&  t.productType  ! ==   HSCatalog.ProductTypeEnum.FullRoom ? e : (this.buildContextMenu(e, t), t.productType   == =  HSCatalog.ProductTypeEnum.FullRoom ? this.buildWholehousePanelInfo(e, t) : this.buildSinglePanelInfo(e, t))
}
}, {

key: "meta",
value: function() {

    return this._meta
}
}, {

key: "clearMeta",
value: function() {

    this._meta = []
}
}])
}()
}
