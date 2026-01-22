/**
 * Module: module_891483
 * Original ID: 891483
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944));
t.default = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e)
    }), [{

        key: "init",
        value: function(e, t) {

            this._signalHook = new HSCore.Util.SignalHook(this);
            this._openingSignalHook = new HSCore.Util.SignalHook(this), this.app = e.app, this.contextualToolsPlugin = t[HSFPConstants.PluginType.ContextualTools]
        }
}, {

key: "uninit",
value: function() {

    this._openingSignalHook.unlistenAll(), this._signalHook.unlistenAll()
}
}, {

key: "_getPropertyBarItems",
value: function() {

    var e = this,
    t = [],
    n = this.entity.isOpened,
    a = {

        label: ResourceManager.getString("plugin_opendoor_opendoor"),
        items: []
    };
return a.items.push({

    id: "openDoor",
    type: PropertyBarControlTypeEnum.toggleButton,
    order: 150,
    data: {

        value: n,
        onLabel: ResourceManager.getString("plugin_opendoor_open"),
        offLabel: ResourceManager.getString("plugin_opendoor_close"),
        onValueChange: function(t) {

            t ? e._onOpenDoor(e.entity) : e._onCloseDoor(e.entity)
        }
}
}, {

id: "applyToAllOpenings",
type: PropertyBarControlTypeEnum.imgbtn,
order: 160,
data: {

    className: "applyBtn",
    icon: "plugin/openingpocket/res/ImgOpeningPocket/applypocket.svg",
    rightlabel: ResourceManager.getString("plugin_opendoor_apply_door_opendoor"),
    onclick: function() {

        n ? e._onOpenAllDoors() : e._onCloseAllDoors()
    }
}
}), t.push(a), t
}
}, {

key: "_updatePropertyBar",
value: function() {

    var e = this._getPropertyBarItems();
    this.contextualToolsPlugin.update(e)
}
}, {

key: "onPopulateStatusBar",
value: function(e) {

    this._openingSignalHook.unlistenAll();
    var t = e.data;
    if (HSApp.App.getApp().is3DViewActive()  &&  1   == =  t.selection.length) {

        var n = t.selection.map((function(e) {

            return e.entity
        })),
    a = this.entity = n[0];
    if (a instanceof HSCore.Model.Opening)
    if (a.canAddPocket()  &&  this._hasAxis(a)) {

        if (this.contextualToolsPlugin.willShowPropertyBarItemsForWeb()) {

            var r = this._getPropertyBarItems();
            t.rightPropertyItems.xInsertCollection(3, r)
        }
    this._openingSignalHook.listen(a.signalFieldChanged, this._updatePropertyBar)
}
}
}
}, {

key: "_onOpenDoor",
value: function(e) {

    this._hasAxis(e)  &&  !e.isOpened  &&  this._execute(0, 90, e)
}
}, {

key: "_onCloseDoor",
value: function(e) {

    this._hasAxis(e)  &&  e.isOpened  &&  this._execute(90, 0, e)
}
}, {

key: "_onOpenAllDoors",
value: function() {

    var e = this;
    this._collectDoors().forEach((function(t) {

        e._onOpenDoor(t)
    })), LiveHint.show(ResourceManager.getString("plugin_opendoor_open_all_doors"), 8e3, void 0, {

    canclose: !0
})
}
}, {

key: "_onCloseAllDoors",
value: function() {

    var e = this;
    this._collectDoors().forEach((function(t) {

        e._onCloseDoor(t)
    })), LiveHint.show(ResourceManager.getString("plugin_opendoor_close_all_doors"), 8e3, void 0, {

    canclose: !0
})
}
}, {

key: "_collectDoors",
value: function() {

    var e = HSApp.App.getApp().floorplan,
    t = [];
    return Object.values(e.contents).forEach((function(e) {

        e instanceof HSCore.Model.Door  &&  !e.metadata.hasPocket  &&  t.push(e)
    })), t
}
}, {

key: "_execute",
value: function(e, t, n) {

    var a = n,
    r = {

        value: e
    };
new TWEEN.Tween(r).to({

    value: t
}, 1e3).easing(TWEEN.Easing.Linear.None).onUpdate((function() {

a.open(this.value), 0   == =  t  &&  this.value   == =  t  &&  a.close()
})).start()
}
}, {

key: "_hasAxis",
value: function(e) {

    try {

        if (e.metadata.extension.objInfo.axis) return !0
    } catch (e) {

    return !1
}
return !1
}
}])
}()
}
