/**
 * Module: module_223777
 * Original ID: 223777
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
s = a(n(690294)),
c = a(n(457472));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t() {

        return (0, o.default)(this, t),
        u(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "init_",
        value: function(e, t) {

            this._app = e, this._signalAPIObject = t, (this._signalHook = new HSCore.Util.SignalHook(this)).listen(t.signalPopulateStatusBar, this._onPopulateStatusBar)
        }
}, {

key: "uninit_",
value: function() {

    this._signalHook.unlistenAll()
}
}, {

key: "_onPopulateStatusBar",
value: function(e) {

    var t = e.data,
    n = t.view,
    a = t.menuItems,
    o = HSApp.Util.Entity.isTypeOf(HSCore.Model.Wall, t.selectedEntities)  ||  HSApp.Util.Entity.isTypeOf(HSCore.Model.Wall, t.selectedEntities);
    if (0  ! ==   t.selection.length  &&  o  &&  this._signalAPIObject.willShowStatusBarItemsForWeb()) {

        var i, r = t.selectedEntities.slice(0);
        i = 1   == =  r.length ? this._initStatusBarItems(r[0], n) : this._initStatusBarItemsForMultiple(r, n), a.xInsertCollection(0, i)
    }
}
}, {

key: "_initStatusBarItems",
value: function(e, t) {

    var n = "plugin/contextualtools/res/icons/seperatedIcons/",
    a = [];
    return HSApp.App.getApp().is2DView(t)  &&  (HSCore.Util.Wall.isArcWall(e)  ||  a.push(this._getSplitButtonObj(e, n)), a.push(this._getToArcWallButtonObj(e, n)), a.push(this._getDeleteButtonObj(e, n)), a.push(this._getHideButtonObj(e, n)), a.push({

        type: PropertyBarControlTypeEnum.divider
    })), a
}
}, {

key: "_initStatusBarItemsForMultiple",
value: function(e) {

    var t = "plugin/contextualtools/res/icons/seperatedIcons/",
    n = [];
    return n.push(this._getDeletesButtonObj(e, t)), n.push(this._getHidesButtonObj(e, t)), n.push({

        type: PropertyBarControlTypeEnum.divider
    }), n
}
}, {

key: "_getSplitButtonObj",
value: function(e, t) {

    var n = this,
    a = "".concat(t, "splitWall.svg");
    return {

        id: "splitButton",
        type: PropertyBarControlTypeEnum.imageButton,
        data: {

            src: a,
            tooltip: ResourceManager.getString("wall_contextmenu_split_wall_title"),
            onclick: function() {

                var t = n._app.cmdManager,
                a = HSFPConstants.CommandType.SplitNGWall,
                o = t.createCommand(a, [e]);
                t.execute(o)
            }
    }
}
}
}, {

key: "_getToArcWallButtonObj",
value: function(e, t) {

    var n, a, o = this;
    return HSCore.Util.Wall.isArcWall(e) ? (n = "".concat(t, "curvedToLinewall.svg"), a = ResourceManager.getString("wall_contextmenu_to_line_wall_title")) : (n = "".concat(t, "lineToCurvedwall.svg"), a = ResourceManager.getString("wall_contextmenu_to_arc_wall_title")), {

        id: "toArcWallButton",
        type: PropertyBarControlTypeEnum.imageButton,
        data: {

            src: n,
            tooltip: a,
            onclick: function() {

                var t = o._app.cmdManager,
                n = HSFPConstants.CommandType.ToArcWall,
                a = t.createCommand(n, [e]);
                t.execute(a)
            }
    }
}
}
}, {

key: "_getDeleteButtonObj",
value: function(e, t) {

    var n = this,
    a = "".concat(t, "delete.svg");
    return {

        id: "deleteButton",
        type: PropertyBarControlTypeEnum.imageButton,
        data: {

            src: a,
            tooltip: ResourceManager.getString("wall_contextmenu_delete_title"),
            onclick: function() {

                var t = n._app.cmdManager,
                a = HSFPConstants.CommandType.DeleteNGWall,
                o = t.createCommand(a, [e]);
                t.execute(o)
            }
    }
}
}
}, {

key: "_getDeletesButtonObj",
value: function(e, t) {

    var n = this,
    a = "".concat(t, "delete.svg");
    return {

        id: "deleteButton",
        type: PropertyBarControlTypeEnum.imageButton,
        data: {

            src: a,
            tooltip: ResourceManager.getString("wall_contextmenu_delete_title"),
            onclick: function() {

                var t = n._app.cmdManager,
                a = HSFPConstants.CommandType.DeleteNGWalls,
                o = t.createCommand(a, [e]);
                t.execute(o)
            }
    }
}
}
}, {

key: "_getHideButtonObj",
value: function(e, t) {

    var n = this,
    a = "".concat(t, "hide.svg");
    return {

        id: "hideButton",
        type: PropertyBarControlTypeEnum.imageButton,
        data: {

            src: a,
            tooltip: ResourceManager.getString("wall_contextmenu_display_title_hide"),
            onclick: function() {

                var t = n._app.cmdManager,
                a = HSFPConstants.CommandType.HideWall,
                o = t.createCommand(a, [e]);
                t.execute(o)
            }
    }
}
}
}, {

key: "_getHidesButtonObj",
value: function(e, t) {

    var n = this,
    a = "".concat(t, "hide.svg");
    return {

        id: "hideButton",
        type: PropertyBarControlTypeEnum.imageButton,
        data: {

            src: a,
            tooltip: ResourceManager.getString("wall_contextmenu_display_title_hide"),
            onclick: function() {

                var t = n._app.cmdManager,
                a = HSApp.App.getApp().cmdManager.createCommandsForEntities(e, HSFPConstants.CommandType.HideWall),
                o = t.createCommand(HSFPConstants.CommandType.Composite, [a]);
                t.execute(o), t.complete()
            }
    }
}
}
}])
}(c.default)
}
