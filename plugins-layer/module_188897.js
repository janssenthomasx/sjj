/**
 * Module: module_188897
 * Original ID: 188897
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = n(81274),
s = i(n(608305));
n(621685);
var l = n(196357),
u = n(635589);
t.default = function() {

    return (0, r.default)((function e() {

        (0, a.default)(this, e), this._layerEditBarParams = void 0, this._showRightMenu = !0, this.autoCopyWall = !0, this.hasBasementLayer = !1, this.disabled = !1, this._rootElement = null, this._editMode = !0, this._darkMode = !1, this._readonlyMode = !1
    }), [{

        key: "init",
        value: function(e) {

            this.app = e, this.offsetLeft = 340, this.offsetBottom = 46;
            this._rootElement = $('<div class="multiLayerContainer" id="multiLayerContainer"></div>'), $("#plugin-container").append(this._rootElement), this.show()
        }
}, {

key: "disableLayerEdit",
value: function() {

    this.disabled = !0, this.hide()
}
}, {

key: "enableLayerEdit",
value: function() {

    this.disabled = !1, this.show()
}
}, {

key: "setlayerEditBarParams",
value: function(e) {

    this._layerEditBarParams = e
}
}, {

key: "show",
value: function() {

    var e, t = this;
    if (this.disabled) return !1;
    this._showRightMenu  ||  this.showRightMenu();
    var n = [],
    i = {
    };
return this.getSlabData(n, i), null  ! ==   (e = this._layerEditBarParams)  &&  void 0  ! ==   e  &&  e.includedLayers  &&  (n = n.filter((function(e) {

    return t._layerEditBarParams.includedLayers.includes(e.layer)
}))), this.showMultiLayer(n, i), !0
}
}, {

key: "showMultiLayer",
value: function(e, t) {

    var n, i, a, r, o = this;
    this.updateMultiLayerPos();
    var l = document.querySelector(".multiLayerContainer");
    ReactDOM.render(React.createElement(s.default, {

        handlers: this.handlers,
        slabData: e,
        activeData: t,
        editMode: this._editMode,
        darkMode: this._darkMode,
        readonlyMode: this._readonlyMode,
        showAllLayersVisibility: null   == =  (n = this._layerEditBarParams)  ||  void 0   == =  n ? void 0 : n.showAllLayersVisibility,
        switchLayerConfirm: null   == =  (i = this._layerEditBarParams)  ||  void 0   == =  i ? void 0 : i.switchLayerConfirm,
        switchLayerStart: null   == =  (a = this._layerEditBarParams)  ||  void 0   == =  a ? void 0 : a.switchLayerStart,
        switchLayerEnd: null   == =  (r = this._layerEditBarParams)  ||  void 0   == =  r ? void 0 : r.switchLayerEnd,
        hasBasementLayer: this.hasBasementLayer
    }), l, (function() {

    var e = HSApp.App.getApp().layoutMgr;
    e.register("multiLayerContainer", l), e.addConstrain("StatusBar", "multiLayerContainer", (function(e) {

        return o.changeMultiLayerPosition(e)
    }))
}))
}
}, {

key: "resetMultiLayerPosition",
value: function() {

    this.offsetBottom = 46, this.offsetLeft = 340, this.updateMultiLayerPos(!1)
}
}, {

key: "setEditMode",
value: function(e) {

    this._editMode = e
}
}, {

key: "setDarkMode",
value: function(e) {

    this._darkMode = e
}
}, {

key: "setReadonlyMode",
value: function(e) {

    this._readonlyMode = e, this.show()
}
}, {

key: "changeMultiLayerPosition",
value: function(e) {

    e.updateLeft  &&  (this.offsetLeft = e.left), e.updateBottom  &&  (this.offsetBottom = e.bottom), this.updateMultiLayerPos(!1)
}
}, {

key: "updateMultiLayerPos",
value: function() {

    var e = !(arguments.length > 0  &&  void 0  ! ==   arguments[0])  ||  arguments[0];
    this._rootElement  &&  ($(this._rootElement).css("bottom", "".concat(this.offsetBottom, "px")), $(this._rootElement).css("left", "".concat(this.offsetLeft, "px")), e  &&  this._rootElement.show())
}
}, {

key: "getSlabData",
value: function(e, t) {

    this.hasBasementLayer = HSApp.Util.Layer.getBasementLayerNumber() > 0;
    for (var n = HSApp.App.getApp().floorplan, i = n.scene.rootLayer, a = 0, r = (HSApp.Util.Layer.getActiveLayerIndex(), ResourceManager.getString("active_layer_basement_prefix")), o = ResourceManager.getString("active_layer_basement_suffix"), s = ResourceManager.getString("active_layer_floor_prefix"), l = ResourceManager.getString("active_layer_floor_suffix"); i;) {

        var u = {
        };
    u.text = s + (a + 1) + l, u.name = i.displayName, u.status = i   == =  n.scene.activeLayer, i   == =  n.scene.activeLayer  &&  (t.text = s + (a + 1) + l, t.name = i.displayName, t.height = i.height, t.thickness = i.slabThickness, t.area = 30, t.layer = i, a), u.index = a, u.layer = i, u.show2d = HSApp.View.Util.isLayerShowIn2D(i), u.show3d = HSApp.View.Util.isLayerShowIn3D(i), e.unshift(u), i = i.next, a++
}
for (i = n.scene.rootLayer.prev, a = 1; i;) {

    var c = {
    };
c.text = r + a + o, c.name = i.displayName, c.status = i   == =  n.scene.activeLayer, i   == =  n.scene.activeLayer  &&  (t.text = r + a + o, t.name = i.displayName, t.height = i.height, t.thickness = i.slabThickness, t.area = 30, t.layer = i), c.index = -a, c.layer = i, c.show2d = HSApp.View.Util.isLayerShowIn2D(i), c.show3d = HSApp.View.Util.isLayerShowIn3D(i), e.push(c), i = i.prev, a++
}
}
}, {

key: "_onInsertLayer",
value: function(e, t) {

    var n = this,
    i = new HSApp.Util.Storage(HSFPConstants.PluginType.LayerEdit),
    a = !!i.get("multiLayermessageboxnoticed");
    "up"   == =  e ? l.LayerEditLogger.insertLayerAboveClicked() : l.LayerEditLogger.insertLayerBelowClicked();
    var r = function() {

        LiveHint.show(ResourceManager.getString("liveHint_add_layer"), 3e3, void 0, {

            status: LiveHint.statusEnum.loading
        }), n.addGrowingIoEvent(e), setTimeout((function() {

        n.app.cmdManager.cancel();
        var i = n.app.cmdManager.createCommand(HSFPConstants.CommandType.InsertLayer, [e, n.autoCopyWall]);
        n.app.cmdManager.execute(i), n._slabSelectionChange(), o.Util.adjustCamera(), n.app.cmdManager.receive("fitSlab"), n.app.cmdManager.receive("complete"), n.app.cmdManager.complete(), t  &&  t(), n.show(), LiveHint.show(ResourceManager.getString("liveHint_added_layer"), 3e3, void 0, {

            status: LiveHint.statusEnum.completed
        })
}), 200)
};
if (a) r();
else {

    var s = function(e, t) {

        if (0   == =  e) a  &&  i.set("multiLayermessageboxnoticed", 1), l.LayerEditLogger.insertLayerDialogConfirmed(a), r();
        else {

            if (-1  ! ==   e) return void l.LayerEditLogger.insertLayerDialogCanceled(a);
            a = t
        }
};
MessageBox.create("<div>\n <img src=".concat("".concat(HSApp.Config.RES_BASEPATH, "v2/image/general/").concat(this.app.appParams.locale, "/add_floor.png"), ' />\n <div class="edit-floor-panel-text">', ResourceManager.getString("add_new_normal_layer_confirm_msg"), '</div>\n <div class="edit-floor-panel-resetnotice">').concat(ResourceManager.getString("plugin_multilayer_resetnotice"), "</div>\n </div>"), [ResourceManager.getString("cancel"), ResourceManager.getString("confirm")], 1, {

    title: ResourceManager.getString("add_normal_layer")
}).show((function(e) {

s(e)
}), {

enableCheckbox: !0,
checkbox: {

    checkboxText: ResourceManager.getString("plugin_multilayer_dont_show_again"),
    callback: function(e) {

        return s(-1, e)
    }
}
})
}
}
}, {

key: "_onAddNewLayer",
value: function(e, t) {

    var n = this,
    i = adskUser.uid,
    a = HSApp.App.getApp().designMetadata.get("designId"),
    r = HSApp.Util.EventTrack.instance(),
    s = "add_normal_layer",
    l = "add_floor_event";
    e   == =  u.HSCore.Model.LayerTypeEnum.LayerTypeBasement  &&  (s = "add_basement_layer", l = "add_basement_layer_event"), r.track(HSApp.Util.EventGroupEnum.MultiLayer, l, {

        sUID: i,
        sDesignID: a
    }), MessageBox.create("<div>\n <img src=".concat("".concat(HSApp.Config.RES_BASEPATH, "v2/image/general/").concat(this.app.appParams.locale, "/add_floor.png"), ' />\n <div class="edit-floor-panel-text">', ResourceManager.getString("add_new_normal_layer_confirm_msg"), "</div>\n </div>"), [ResourceManager.getString("cancel"), ResourceManager.getString("confirm")], 1, {

    title: ResourceManager.getString(s)
}).show((function(i) {

0   == =  i  &&  (NWTK.api.general.earnPointsByNoviceTask("first_use_multi_layer"), LiveHint.show(ResourceManager.getString("liveHint_add_layer"), 3e3, void 0, {

    status: LiveHint.statusEnum.loading
}), n.addGrowingIoEvent(e), setTimeout((function() {

n.app.cmdManager.cancel();
var i = n.app.cmdManager.createCommand(HSFPConstants.CommandType.AddNewLayer, [n.app, e, n.autoCopyWall]);
n.app.cmdManager.execute(i), n._slabSelectionChange(), o.Util.adjustCamera(), n.app.cmdManager.receive("fitSlab"), n.app.cmdManager.complete(), t  &&  t(), n._onToggleCeiling(!0), n.show()
}), 1e3))
}))
}
}, {

key: "addGrowingIoEvent",
value: function(e) {

    var t = HSApp.Util.EventTrack.instance(),
    n = {

        sUID: adskUser.uid,
        sDesignID: HSApp.App.getApp().designMetadata.get("designId")
    };
e   == =  u.HSCore.Model.LayerTypeEnum.LayerTypeNormal ? t.track(HSApp.Util.EventGroupEnum.Propertybar, "add_floor_event", n) : e   == =  u.HSCore.Model.LayerTypeEnum.LayerTypeBasement ? t.track(HSApp.Util.EventGroupEnum.Propertybar, "add_basement_floor_event", n) : "up"   == =  e ? t.track(HSApp.Util.EventGroupEnum.MultiLayer, "add_floor_event", n) : "down"   == =  e  &&  t.track(HSApp.Util.EventGroupEnum.MultiLayer, "add_basement_layer_event", n)
}
}, {

key: "_onDeleteLayer",
value: function(e, t) {

    var n = this;
    if (0  ! ==   t) {

        if (e.next  &&  e.prev) {

            var i = new HSApp.Util.Storage(HSFPConstants.PluginType.LayerEdit),
            a = "dont_show_delete_dialog_again";
            if (!i.get(a)) return void MessageBox.create(ResourceManager.getString("plugin_layer_edit_delete_layer_msgBox_tip"), [ResourceManager.getString("cancel"), ResourceManager.getString("confirm")], 1, {

                title: ResourceManager.getString("plugin_layer_edit_delete_layer_msgBox_title"),
                disablemask: !1,
                checkboxContent: ResourceManager.getString("plugin_multilayer_dont_show_again")
            }).show((function(r, o, s) {

            switch (r) {

                case 0:
                n._deleteLayer(e, t);
                break;
                case -1:
                i.set(a, s)
            }
    }))
}
this._deleteLayer(e, t)
}
}
}, {

key: "_deleteLayer",
value: function(e, t) {

    var n = this;
    0  ! ==   t  &&  (LiveHint.show(ResourceManager.getString("liveHint_delete_layer"), 3e3, void 0, {

        status: LiveHint.statusEnum.loading
    }), setTimeout((function() {

    n.app.cmdManager.cancel();
    var t = n.app.cmdManager.createCommand(HSFPConstants.CommandType.DeleteLayer, [e]);
    n.app.cmdManager.execute(t), n.app.cmdManager.complete(), n._slabSelectionChange(), LiveHint.show(ResourceManager.getString("liveHint_deleted_layer"), 3e3, void 0, {

        status: LiveHint.statusEnum.completed
    }), l.LayerEditLogger.deleteLayerClicked(!0)
}), 200))
}
}, {

key: "_onToggleCeiling",
value: function(e) {

    var t = this.app,
    n = t.floorplan.scene.ceilingLayer;
    t.cmdManager.cancel();
    var i = t.cmdManager.createCommand(HSFPConstants.CommandType.ToggleLayerVisibility, [n, e]);
    t.cmdManager.execute(i), t.cmdManager.complete()
}
}, {

key: "_onChangeLayerVisibility3d",
value: function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2];
    this.app.cmdManager.cancel();
    var i = this.app.cmdManager.createCommand(HSFPConstants.CommandType.ChangeLayerVisibility3d, [this.app, e, t, n]);
    this.app.cmdManager.execute(i), this.app.cmdManager.complete()
}
}, {

key: "onActivateLayer",
value: function(e) {

    this.app.cmdManager.cancel();
    var t = this.app.cmdManager.createCommand(HSFPConstants.CommandType.ActiveLayer, [this.app, e]);
    this.app.cmdManager.execute(t), this.app.cmdManager.complete(), this._slabSelectionChange(), o.Util.adjustCamera()
}
}, {

key: "_onLayerNameChange",
value: function(e, t) {

    if (e  &&  t) {

        this.app.cmdManager.cancel();
        var n = this.app.cmdManager.createCommand(HSFPConstants.CommandType.RenameLayer, [e, t]);
        this.app.cmdManager.execute(n), this.app.cmdManager.complete()
    }
}
}, {

key: "_onLayerIndexReset",
value: function(e, t, n) {

    var i = this;
    if (e) {

        var a = new HSApp.Util.Storage(HSFPConstants.PluginType.LayerEdit),
        r = "dont_show_reorder_layer_dialog_again";
        a.get(r) ? this._resetLayerIndex(e, t, n) : MessageBox.create(ResourceManager.getString("plugin_layer_edit_delete_layer_msgBox_tip"), [ResourceManager.getString("cancel"), ResourceManager.getString("confirm")], 1, {

            title: ResourceManager.getString("plugin_structure_align_layers_modal_title"),
            disablemask: !1,
            checkboxContent: ResourceManager.getString("plugin_multilayer_dont_show_again")
        }).show((function(o, s, u) {

        switch (o) {

            case 1:
            return void l.LayerEditLogger.reorderLayerDialogCanceled(u);
            case 0:
            l.LayerEditLogger.reorderLayerDialogConfirmed(u), i._resetLayerIndex(e, t, n);
            break;
            case -1:
            a.set(r, u)
        }
}))
}
}
}, {

key: "_resetLayerIndex",
value: function(e, t, n) {

    var i = this;
    e  &&  (HSApp.UI.FullScreenLoading.show(ResourceManager.getString("load_product_start")), setTimeout((function() {

        i.app.cmdManager.cancel();
        var a = i.app.cmdManager.createCommand(HSFPConstants.CommandType.ResetLayerIndex, [e, t, n]);
        i.app.cmdManager.execute(a), i.app.cmdManager.complete(), l.LayerEditLogger.reorderLayerCommitted(), HSApp.UI.FullScreenLoading.hide(), LiveHint.show(ResourceManager.getString("liveHint_reordered_layer"), 3e3, void 0, {

            status: LiveHint.statusEnum.completed
        })
}), 200))
}
}, {

key: "handlers",
get: function() {

    var e = {
    };
return e[HSFPConstants.CommandType.InsertLayer] = this._onInsertLayer.bind(this), e[HSFPConstants.CommandType.AddNewLayer] = this._onAddNewLayer.bind(this), e[HSFPConstants.CommandType.DeleteLayer] = this._onDeleteLayer.bind(this), e[HSFPConstants.CommandType.ChangeLayerVisibility3d] = this._onChangeLayerVisibility3d.bind(this), e[HSFPConstants.CommandType.ActiveLayer] = this.onActivateLayer.bind(this), e[HSFPConstants.CommandType.RenameLayer] = this._onLayerNameChange.bind(this), e[HSFPConstants.CommandType.ResetLayerIndex] = this._onLayerIndexReset.bind(this), e.ToggleCeiling = this._onToggleCeiling.bind(this), e
}
}, {

key: "_slabSelectionChange",
value: function() {

    this.app.selectionManager.unselectAll()
}
}, {

key: "hide",
value: function() {

    this.hideRightMenu(), this._rootElement  &&  this._rootElement.hide()
}
}, {

key: "showRightMenu",
value: function() {

    this._showRightMenu = !0, this._rootElement  &&  this._rootElement.show()
}
}, {

key: "hideRightMenu",
value: function() {

    this._showRightMenu = !1
}
}])
}()
}
