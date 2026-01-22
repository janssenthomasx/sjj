/**
 * Module: module_146614
 * Original ID: 146614
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(420799)),
l = a(n(684190)),
s = a(n(999944)),
c = n(635589),
u = a(n(188432));
n(326940);
t.default = function() {

    return (0, s.default)((function e() {

        (0, l.default)(this, e), this.app = void 0, this.singleRoom = void 0, this.selectedEntity = void 0, this.signalHook = void 0, this.fromEnvironmentId = void 0, this.menuPlugin = void 0, this.catalogPlugin = void 0, this.toolBarPlugin = void 0, this.singleRoomPlugin = void 0, this.initContentPartMaterialMap = new Map, this.selectedMeshName = void 0, this.currentMaterialList = void 0, this.folderTreeList = [], this.signalHook = new c.HSCore.Util.SignalHook(this)
    }), [{

        key: "init",
        value: function(e) {

            this.app = e.context.app, this.singleRoom = void 0, this.fromEnvironmentId = void 0;
            var t = e.dependencies;
            this.menuPlugin = t[HSFPConstants.PluginType.LeftMenu], this.singleRoomPlugin = t[HSFPConstants.PluginType.SingleRoom], this.catalogPlugin = t[HSFPConstants.PluginType.Catalog], this.toolBarPlugin = t[HSFPConstants.PluginType.Toolbar], this.registerEnvironments(e), this.listenSignalHook()
        }
}, {

key: "listenSignalHook",
value: function() {

    this.signalHook.listen(this.menuPlugin.signalPopulateCustomizedItems, this.onPopulateLeftMenu).listen(this.catalogPlugin.signalItemClicked, this.onCatalogItemClick).listen(this.catalogPlugin.signalIndependentHidden, this.onCatalogItemClick).listen(this.app.signalDocumentOpening, this.onDocumentOpening).listen(this.app.signalDocumentOpened, this.changeMirrorFloorplanStatus).listen(this.app.cmdManager.signalCommandTerminated, this.commandTerminated).listen(this.app.transManager.signalUndone, this.changeMirrorFloorplanStatus).listen(this.app.transManager.signalRedone, this.changeMirrorFloorplanStatus)
}
}, {

key: "registerEnvironments",
value: function(e) {

    var t = e.context,
    n = e.dependencies,
    a = n[HSFPConstants.PluginType.ContextualTools],
    o = n[HSFPConstants.PluginType.Toolbar],
    i = n[HSFPConstants.PluginType.ResizeWidget],
    r = n[HSFPConstants.PluginType.ViewSwitch],
    l = n[HSFPConstants.PluginType.PageHeader],
    s = n[HSFPConstants.PluginType.PropertyBar],
    c = new u.default({

        contextualToolsPlugin: a,
        toolbarPlugin: o,
        resizeWidgetPlugin: i,
        rightPropertyBarPlugin: s,
        viewSwitchPlugin: r,
        pageheaderPlugin: l,
        menuPlugin: this.menuPlugin,
        catalogPlugin: this.catalogPlugin,
        handler: this,
        app: this.app,
        context: t
    });
this.app.registerEnvironment(HSFPConstants.Environment.ContentPartMaterialReplace, c)
}
}, {

key: "onPopulateLeftMenu",
value: function(e) {

    var t = e.data,
    n = this.app.selectionManager.selected()[0];
    if (this.isCustomizedProduct(n)) {

        var a = this.initLeftMenuItems(n),
        o = t.defaultItems;
        this.menuPlugin.enable  &&  a  &&  o.push.apply(o, (0, r.default)(a))
    }
}
}, {

key: "onDocumentOpening",
value: function(e) {

    var t, n = (null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.productsMap)  ||  new Map,
    a = Array.from(n.values()),
    o = [];
    a.forEach((function(e) {

        HSApp.Util.Entity.getEntityCustomizeSize(e)  &&  o.push(e.seekId)
    })), o.length > 0  &&  this.getProductOrderList(o)
}
}, {

key: "onCatalogItemClick",
value: function(e) {

    var t, n, a = (null   == =  (t = this.app.cmdManager.current)  ||  void 0   == =  t ? void 0 : t.type)   == =  HSFPConstants.CommandType.SmartReplaceContent,
    o = a ? null  ==  e  ||  null   == =  (n = e.data)  ||  void 0   == =  n ? void 0 : n.meta : null  ==  e ? void 0 : e.data;
    HSApp.Util.Entity.getEntityCustomizeSize(o)  &&  this.getProductOrderList([o.seekId]), a  &&  this.changeMirrorFloorplanStatus()
}
}, {

key: "getProductMetaByIds",
value: (t = (0, i.default)(o.default.mark((function e(t) {

    var n, a, i, r;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = {

                items: [],
                total: 0
            }, e.prev = 1, a = this.catalogPlugin.BaseApiManager.dataManager, e.next = 2, a.getContentsInfoByIds({

            modelIdList: t
        });
    case 2:
    (n = e.sent).total > 0  &&  (i = HSApp.Catalog.BaseApiManager.getInstance().dataManager, r = [], n.items.forEach((function(e) {

        r.push(i.productBuilder(e))
    })), n.items = r, n.total = r.length), e.next = 4;
break;
case 3:
e.prev = 3, e.catch(1);
case 4:
return e.abrupt("return", n);
case 5:
case "end":
return e.stop()
}
}), e, this, [
[1, 3]
])
}))), function(e) {

return t.apply(this, arguments)
})
}, {

key: "getMaterialList",
value: (e = (0, i.default)(o.default.mark((function e(t) {

    var n, a, i, r, l, s, c, u, p, d, g, f = this;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return a = t.text, i = void 0   == =  a ? "" : a, r = t.offset, l = void 0   == =  r ? 0 : r, s = t.folderId, c = void 0   == =  s ? "" : s, u = t.isInFolder, p = void 0  ! ==   u  &&  u, d = null   == =  (n = this.selectedEntity)  ||  void 0   == =  n ? void 0 : n.seekId, g = {

                id: d,
                partId: this.selectedMeshName,
                keyword: i,
                folderId: c,
                isInFolder: !0   == =  p  ||  ""  ! ==   i  ||  ""   == =  c  &&  ""   == =  i,
                offset: l,
                limit: 30
            }, e.abrupt("return", NWTK.mtop.Catalog.productOrderSearch({

            data: g
        }).then((function(e) {

        var t, n = null  ==  e ? void 0 : e.data,
        a = [],
        o = 0;
        if (null  !=  e  &&  null  ! ==   (t = e.ret)  &&  void 0  ! ==   t  &&  null  ! ==   (t = t[0])  &&  void 0  ! ==   t  &&  t.includes("SUCCESS")  &&  null  !=  n  &&  n.result) {

            var i = null  ==  n ? void 0 : n.result,
            r = i.materialList,
            l = void 0   == =  r ? [] : r,
            s = i.folderTreeList,
            c = void 0   == =  s ? [] : s,
            u = i.total,
            p = void 0   == =  u ? 0 : u;
            if (0   == =  l.length) return;
            var g = f.catalogPlugin.BaseApiManager.dataManager;
            l.forEach((function(e) {

                var t = e.materialMetaInfo,
                n = void 0   == =  t ? {
                } : t;
            a.push(g.productBuilder(n))
        })), f.folderTreeList = c, o = p
}
var m = {

    items: a,
    total: o
};
f.currentMaterialList = m;
var h = f.initContentPartMaterialMap.get(d).find((function(e) {

    return e.modelPartId   == =  f.selectedMeshName
}));
return h  &&  (h.materialList = a), m
})));
case 1:
case "end":
return e.stop()
}
}), e, this)
}))), function(t) {

return e.apply(this, arguments)
})
}, {

key: "getProductOrderList",
value: function() {

    var e = this,
    t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : [this.selectedEntity.seekId];
    return NWTK.mtop.Catalog.getProductOrderList({

        data: {

            ids: t
        }
}).then((function(t) {

var n, a = null  ==  t ? void 0 : t.data;
return null  !=  t  &&  null  ! ==   (n = t.ret)  &&  void 0  ! ==   n  &&  null  ! ==   (n = n[0])  &&  void 0  ! ==   n  &&  n.includes("SUCCESS")  &&  null  !=  a  &&  a.result  &&  a.result.forEach((function(t) {

    e.initContentPartMaterialMap.set(t.modelId, t.modelPartMaterialList)
})), e.initContentPartMaterialMap
})).catch((function() {

return Promise.resolve()
}))
}
}, {

key: "initLeftMenuItems",
value: function(e) {

    var t = this;
    return [{

            label: ResourceManager.getString("content_contextmenu_material_replace"),
            id: "contentpartmaterialreplace",
            disable: !1,
            src: "edit_material",
            order: 105,
            onClick: function() {

                var n = t.initContentPartMaterialMap.get(e.seekId);
                (null  ==  n ? void 0 : n.length) > 0 ? t.startStyler(e) : LiveHint.show(ResourceManager.getString("plugin_customized_product_replace_material_tips"), 2500, void 0, {

                    canclose: !0
                })
        }
}]
}
}, {

key: "startStyler",
value: function(e) {

    this.selectedEntity = e, this.selectedMeshName = void 0, this.fromEnvironmentId = this.app.activeEnvironmentId, this.app.environmentManager.isWallCeilingPlatformEnv(this.fromEnvironmentId)  &&  this.app.suspendActiveEnvironment(), this.app.getActive3DView().gizmoManager.endShowSelectionGizmo(), this.singleRoomPlugin  &&  this.app.appSettings.isSingleRoomMode  &&  (this.singleRoom = this.singleRoomPlugin.getTargetRoom(), this.singleRoomPlugin.cancelSingleRoom()), this.app.activateEnvironment(HSFPConstants.Environment.ContentPartMaterialReplace), this.app.getAux3DView().unfreeze()
}
}, {

key: "exitStyler",
value: function() {

    this.app.getPendingSuspendedEnvironment() ? this.app.resumeSuspendedEnvironment() : this.app.activateEnvironment(this.fromEnvironmentId, {

        keepCamera: !0
    }), this.fromEnvironmentId = void 0, this.singleRoomPlugin  &&  this.singleRoom  &&  (this.singleRoomPlugin.cmdSetTargetRoom(this.singleRoom, !1, "contentpartmaterialreplace"), this.singleRoom = void 0, this.app.selectionManager.unselectAll(), this.app.selectionManager.select(this.selectedEntity))
}
}, {

key: "isCustomizedProduct",
value: function(e) {

    return !(!e  ||  !HSApp.Util.Entity.getEntityCustomizeSize(e.metadata))
}
}, {

key: "getSelectedEntity",
value: function() {

    return this.selectedEntity
}
}, {

key: "getSelectMeshName",
value: function() {

    return this.selectedMeshName
}
}, {

key: "setSelectMeshName",
value: function(e) {

    this.selectedMeshName = e
}
}, {

key: "getCurrMaterialList",
value: function() {

    return this.currentMaterialList  ||  {

        items: [],
        total: 0
    }
}
}, {

key: "getFolderTreeList",
value: function() {

    return this.folderTreeList  ||  []
}
}, {

key: "getContentPartsData",
value: function(e) {

    var t = e  ||  this.selectedEntity;
    return this.initContentPartMaterialMap.get(t.seekId)  ||  []
}
}, {

key: "getPartMaterialList",
value: function(e, t) {

    var n = this.getContentPartsData(e).find((function(e) {

        return e.modelPartId   == =  t
    }));
return this.setSelectMeshName(null  ==  n ? void 0 : n.modelPartId), null  ==  n ? void 0 : n.materialList
}
}, {

key: "changeSelectPart",
value: function(e) {

    var t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1];
    this.app.selectionManager.unselectAll(), this.setSelectMeshName(e), HSApp.App.getApp().getActive3DView().displayList[this.selectedEntity.id].highlightMesh(e), t  &&  this.app.signalPropertyBarRefresh.dispatch(), this.getMaterialList({
    })
}
}, {

key: "designHasCustomizedProducts",
value: function() {

    var e = this,
    t = this.app.floorplan,
    n = [];
    return t.forEachContent((function(t) {

        e.isCustomizedProduct(t)  &&  n.push(t)
    })), n.length > 0
}
}, {

key: "commandTerminated",
value: function(e) {

    var t, n = e.data,
    a = null  ==  n  ||  null   == =  (t = n.cmd)  ||  void 0   == =  t ? void 0 : t.type;
    [HSFPConstants.CommandType.DuplicateSequence, HSFPConstants.CommandType.DeleteSelection, HSFPConstants.CommandType.PlaceProduct].includes(a)  &&  this.changeMirrorFloorplanStatus()
}
}, {

key: "changeMirrorFloorplanStatus",
value: function() {

    var e = this.designHasCustomizedProducts();
    this.setMirrorFloorplanStatus(e)
}
}, {

key: "setMirrorFloorplanStatus",
value: function(e) {

    [this.toolBarPlugin.getItem("toolBar_construction/toolBar_floorplan_mirrorHorizontal"), this.toolBarPlugin.getItem("toolBar_construction/toolBar_floorplan_mirrorVertical")].forEach((function(t) {

        return e ? null  ==  t ? void 0 : t.hide() : null  ==  t ? void 0 : t.show()
    }))
}
}, {

key: "getContentPartIds",
value: function() {

    var e = this.getContentPartsData(this.selectedEntity),
    t = [];
    return e.forEach((function(e) {

        t.push(e.modelPartId)
    })), t
}
}]);
var e,
t
}()
}
