/**
 * Module: module_828941
 * Original ID: 828941
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944));
t.default = function() {

    return (0, i.default)((function e(t) {

        (0, o.default)(this, e), this._app = t.app, this._handler = t.handler, this._toolbarPlugin = t.toolbarPlugin, this._displayList = t.displayList, this._selectionMgr = this._app.selectionManager, this._selectedEntities = new Set, this._toolbarId = "openingstyler", this.initToolbar(), this._signalHook = new HSCore.Util.SignalHook(this)
    }), [{

        key: "enterStyler",
        value: function() {

            this.activateToolbar(), this._selectedEntities.clear(), this._signalHook.listen(this._selectionMgr.signalSelectionChanged, this._onSelectionChanged), this.showLiveHint()
        }
}, {

key: "exitStyler",
value: function() {

    this._signalHook.unlistenAll(), this._selectionMgr.unselectAll()
}
}, {

key: "showLiveHint",
value: function() {

    var e;
    switch (this._handler.getTemplateEntity().Class) {

        case HSConstants.ModelClass.NgDoor:
        e = "plugin_contentstyler_select_door_to_replace";
        break;
        case HSConstants.ModelClass.NgWindow:
        e = "plugin_contentstyler_select_window_to_replace";
        break;
        case HSConstants.ModelClass.NgHole:
        e = "plugin_contentstyler_select_hole_to_replace"
    }
e  &&  LiveHint.show(ResourceManager.getString(e), void 0, void 0, {

    canclose: !0
})
}
}, {

key: "hideLiveHint",
value: function() {

    LiveHint.hide()
}
}, {

key: "initToolbar",
value: function() {

    var e = this,
    t = [{

            type: "divider",
            name: "toolbar_content_styler_divider",
            order: 200
        }, {

        type: "button",
        label: ResourceManager.getString("cancel"),
        name: "toolbar_content_styler_cancel",
        icon: "hs_xian_guanbi",
        tooltip: ResourceManager.getString("cancel"),
        order: 300,
        onclick: function(t) {

            e.hideLiveHint(), e._handler.exitStyler()
        }
}];
this._toolbarPlugin.addToolbar(this._toolbarId, t)
}
}, {

key: "activateToolbar",
value: function() {

    this._toolbarPlugin.activateToolbar(this._toolbarId)
}
}, {

key: "getTargetEntities",
value: function() {

    return Array.from(this._selectedEntities)
}
}, {

key: "isOpeningContent",
value: function(e) {

    return e.instanceOf(HSConstants.ModelClass.NgOpening)
}
}, {

key: "isOpeningStylerContent",
value: function(e) {

    var t = this._handler.getTemplateEntity();
    return e.Class   == =  t.Class  &&  e.ID  ! ==   t.ID
}
}, {

key: "_onSelectionChanged",
value: function() {

    var e = this._selectionMgr.selected();
    if (1   == =  e.length) {

        var t = e[0];
        this._selectedEntities.has(t) ? (t.setFlagOff(HSCore.Model.ContentFlagEnum.replace, !0), this._selectedEntities.delete(t)) : (t.setFlagOn(HSCore.Model.ContentFlagEnum.replace, !0), this._selectedEntities.add(t)), this._displayList.get(t.ID).draw()
    }
}
}])
}()
}
