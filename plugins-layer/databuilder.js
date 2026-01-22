/**
 * Module: DataBuilder
 * Original ID: 946213
 * Exports: DataBuilder
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DataBuilder = void 0;
var a = i(n(416996)),
r = i(n(684190)),
o = i(n(999944)),
s = n(821399),
l = t.DataBuilder = function() {

    function e() {

        (0, r.default)(this, e),
        this.strategies = void 0,
        this.hotkeyMap = new Map,
        this.strategies = s.strategies
    }
return (0, o.default)(e, [{

        key: "getLeftMenuItem",
        value: function(e, t) {

            var n, i = HSApp.App.getApp(),
            a = i.selectionManager.selected(!0);
            this.sortStrategy();
            var r = this.getItems();
            r.mousePos = t, e.dispatch(r);
            var o = r.defaultItems.concat(r.customizedItems),
            s = new Map;
            return o.forEach((function(e) {

                s.set(e.id, e), e.label = ResourceManager.getString(e.label)
            })), o = Array.from(s.values()), i.appSettings.layoutDesignMode  &&  (o = o.filter((function(e) {

            var t;
            return null   == =  (t = e.uiMode)  ||  void 0   == =  t ? void 0 : t.includes(HSFPConstants.UIMode.layoutDesignMode)
        }))), o = HSApp.LayoutMode.LayoutModeManager.getInstance().filterData({

        data: o,
        configKey: HSApp.LayoutMode.ConfigKey.leftMenu,
        dataKey: null   == =  (n = a[0])  ||  void 0   == =  n ? void 0 : n.Class
    }), this.updateItemBenefit(o), this.registerHotKey(o), o
}
}, {

key: "updateItemBenefit",
value: function(e) {

    var t = e.find((function(e) {

        return "walldecorationAdvanced"   == =  e.id
    }));
if (t) {

    var n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Ngmmixpaint),
    i = {

        getBenefitAmount: function() {

            var e;
            return null  ==  n  ||  null   == =  (e = n.getBenefitAmount)  ||  void 0   == =  e ? void 0 : e.call(n)
        },
    showMarketModal: function() {

        var e;
        return null  ==  n  ||  null   == =  (e = n.showMarketModal)  ||  void 0   == =  e ? void 0 : e.call(n)
    }
};
Object.entries(i).forEach((function(e) {

    var n = (0, a.default)(e, 2),
    i = n[0],
    r = n[1];
    t[i] = r
}))
}
}
}, {

key: "registerHotKey",
value: function(e) {

    var t = this;
    this.unRegisterHotKey();
    var n = HSApp.App.getApp().hotkey;
    e.forEach((function(e) {

        var i = e.id,
        a = e.disable,
        r = e.hotkey,
        o = e.registerHotkey,
        s = e.onClick;
        !a  &&  o  &&  r  &&  s  &&  s instanceof Function  &&  (n.registerShortcut(r), n.registerConditionalHotkey({

            hotkey: r,
            handler: s,
            condition: function() {

                return !0
            },
        description: i,
        pluginName: HSFPConstants.PluginType.LeftMenu
    }), t.hotkeyMap.set(r, e))
}))
}
}, {

key: "unRegisterHotKey",
value: function() {

    var e = this,
    t = HSApp.App.getApp().hotkey;
    this.hotkeyMap.forEach((function(n, i) {

        t.unRegisterShortcut(i), t.unRegisterConditionalHotkey({

            hotkey: i,
            handler: n.onClick,
            condition: function() {

                return !0
            },
        description: n.id,
        pluginName: HSFPConstants.PluginType.LeftMenu
    }), e.hotkeyMap.delete(i)
}))
}
}, {

key: "registerStrategy",
value: function(e) {

    var t = this.strategies.map((function(e) {

        return e.name
    }));
return e.name  &&  !t.includes(e.name)  &&  this.strategies.unshift(e), this.strategies
}
}, {

key: "unregisterStrategy",
value: function(e) {

    return this.strategies = this.strategies.filter((function(t) {

        return t  ! ==   e
    })), this.strategies
}
}, {

key: "sortStrategy",
value: function() {

    return this.strategies.sort((function(e, t) {

        return e.order - t.order
    }))
}
}, {

key: "getItems",
value: function() {

    var e = HSApp.App.getApp(),
    t = e.selectionManager.selected(!0),
    n = e.is3DView(e.activeView),
    i = this.applyStrategies({

        entities: t,
        app: e,
        is3D: n
    }),
a = ["newFaceGroupButton", "walldecorationAdvanced", "faceGroupButton", "faceunGroupButton", "groupButton", "customizedProductsEdit", "unGroupButton", "uploadGroupButton", "editFeatureWallButton", "saveCustomizedModelButton", "editMaterialButton"];
return {

    defaultItems: i.filter((function(e) {

        return !a.includes(e.id)
    })),
customizedItems: i.filter((function(e) {

    return a.includes(e.id)
}))
}
}
}, {

key: "applyStrategies",
value: function(e) {

    var t = e.entities,
    n = this.strategies.find((function(e) {

        return (0, e.isApplied)(t)
    }));
return n ? n.getItems(e) : []
}
}], [{

key: "getInstance",
value: function() {

    return this._instance  ||  (this._instance = new e), this._instance
}
}])
}();
l._instance = void 0
}
