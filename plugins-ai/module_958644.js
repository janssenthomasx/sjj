/**
 * Module: module_958644
 * Original ID: 958644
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
c = a(n(683099)),
u = a(n(457472));

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.default = function(e) {

    function t() {

        return (0, o.default)(this, t),
        p(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "init_",
        value: function(e, t, n) {

            this._app = e, this._cmdMgr = e.cmdManager, this._signalAPIObject = t, this._catalogPlugin = n[HSFPConstants.PluginType.Catalog], this._cmdMgr.register(HSFPConstants.CommandType.SmartReplaceContent, HSFPConstants.CommandType.OpenIndependentPanel, (0, c.default)(t)), (this._signalHook = new HSCore.Util.SignalHook(this)).listen(t.signalPopulateStatusBar, this._onPopulateStatusBar)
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
    n = t.menuItems;
    if (0  ! ==   t.selection.length  &&  HSApp.Util.Entity.isTypeOf(HSCore.Model.Content, t.selectedEntities)  &&  (this._entities = t.selectedEntities.slice(0), this._signalAPIObject.willShowStatusBarItemsForWeb())) {

        var a = this._initStatusBarItems(this._entities);
        n.xInsertCollection(0, a)
    }
}
}, {

key: "_initStatusBarItems",
value: function(e) {

    var t = this,
    n = "plugin/contextualtools/res/icons/seperatedIcons/",
    a = "".concat(n, "duplicate.svg"),
    o = "".concat(n, "hide.svg"),
    i = "".concat(n, "delete.svg"),
    r = "".concat(n, "group.svg"),
    l = "".concat(n, "ungroup.svg"),
    s = "".concat(n, "replace.svg"),
    c = "".concat(n, "reflect.svg"),
    u = e.length > 1,
    p = [];
    e[0];
    if (e.some((function(e) {

        return e.instanceOf(HSConstants.ModelClass.NgPAssembly)
    }))) return p;
if (u) this._entities.every((function(e) {

    return e.instanceOf(HSConstants.ModelClass.NgContent)
}))  &&  p.push({

id: "groupButton",
type: PropertyBarControlTypeEnum.imageButton,
order: 320,
data: {

    src: r,
    tooltip: ResourceManager.getString("group_contextmenu_group_title"),
    onclick: function() {

        t._onGroupBtnClk()
    }
}
});
else {

    var d = e[0],
    g = d.instanceOf(HSConstants.ModelClass.NgGroup);
    g  ||  d.instanceOf(HSConstants.ModelClass.NgCustomizedModel)  ||  d.instanceOf(HSConstants.ModelClass.NgOpening)  ||  p.push({

        id: "flipContentButton",
        type: PropertyBarControlTypeEnum.imageButton,
        order: 315,
        data: {

            src: c,
            tooltip: ResourceManager.getString("content_contextmenu_flipcontent_title"),
            onclick: function() {

                t._onFlipContentBtnClk()
            }
    }
}), g  &&  d.ungroupable  &&  p.push({

id: "ungroupButton",
type: PropertyBarControlTypeEnum.imageButton,
order: 320,
data: {

    src: l,
    tooltip: ResourceManager.getString("group_contextmenu_ungroup_title"),
    onclick: function() {

        t._onUngroupBtnClk()
    }
}
}), (d instanceof HSCore.Model.Obstacle  ||  !d.instanceOf(HSConstants.ModelClass.NgCustomizedModel))  &&  p.push({

id: "replaceButton",
type: PropertyBarControlTypeEnum.imageButton,
order: 330,
data: {

    src: s,
    tooltip: ResourceManager.getString("group_contextmenu_replease_title"),
    onclick: function() {

        t._onReplaceBtnClk()
    }
}
})
}
return p.push({

    id: "deleteButton",
    type: PropertyBarControlTypeEnum.imageButton,
    order: 340,
    data: {

        src: i,
        tooltip: ResourceManager.getString("content_contextmenu_dete_title"),
        onclick: function() {

            t._onDeleteBtnClk()
        }
}
}), p.push({

id: "duplicateButton",
type: PropertyBarControlTypeEnum.imageButton,
order: 310,
data: {

    src: a,
    tooltip: ResourceManager.getString("content_contextmenu_duplicate_title"),
    onclick: function() {

        t._onDuplicateBtnClk()
    }
}
}), e.some((function(e) {

return e.instanceOf(HSConstants.ModelClass.NgGroup)
}))  ||  p.push({

id: "hideButton",
type: PropertyBarControlTypeEnum.imageButton,
order: 350,
data: {

    src: o,
    tooltip: ResourceManager.getString("content_contextmenu_display_title_hide"),
    onclick: function() {

        t._onHideBtnClk()
    }
}
}), p.push({

type: PropertyBarControlTypeEnum.divider,
order: 360
}), p
}
}, {

key: "_onDuplicateBtnClk",
value: function() {

    var e = this._cmdMgr,
    t = e.createCommand(HSFPConstants.CommandType.Duplicate, [{
        }]);
e.execute(t)
}
}, {

key: "_onHideBtnClk",
value: function() {

    var e = this._cmdMgr,
    t = HSApp.App.getApp().cmdManager.createCommandsForEntities(this._entities, HSFPConstants.CommandType.DisplayContent),
    n = e.createCommand(HSFPConstants.CommandType.Composite, [t]);
    e.execute(n, !1), e.complete()
}
}, {

key: "_onUngroupBtnClk",
value: function() {

    var e = this._cmdMgr,
    t = this._entities[0];
    if (t  &&  t.instanceOf(HSConstants.ModelClass.NgGroup)) {

        var n = e.createCommand(HSFPConstants.CommandType.RemoveGroup, [t]);
        e.execute(n)
    }
}
}, {

key: "_onGroupBtnClk",
value: function() {

    var e = this._cmdMgr,
    t = this._app.selectionManager,
    n = this._entities;
    if (!(n.length  <=  1)) {

        var a = e.createCommand(HSFPConstants.CommandType.AddGroup, [n]);
        e.execute(a);
        var o = a.output;
        o  &&  t.select(o)
    }
}
}, {

key: "_onDeleteBtnClk",
value: function() {

    var e = this._cmdMgr,
    t = e.createCommand(HSFPConstants.CommandType.DeleteSelection);
    e.execute(t)
}
}, {

key: "_onReplaceBtnClk",
value: function() {

    var e = this._cmdMgr;
    e.current  &&  e.cancel();
    var t = this._entities[0],
    n = e.createCommand(HSFPConstants.CommandType.SmartReplaceContent, [t]);
    e.execute(n)
}
}, {

key: "_onFlipContentBtnClk",
value: function() {

    var e = this,
    t = this._cmdMgr;
    t.current  &&  t.cancel();
    var n = this._entities[0],
    a = t.createCommand(HSFPConstants.CommandType.FlipContent, [n]);
    t.execute(a);
    var o = ResourceManager.getString("content_contextmenu_flipcontent_livehint");
    void 0   == =  this.showFlipContentTip  &&  (this.showFlipContentTip = !0), this.showFlipContentTip  &&  1   == =  n.flip  &&  LiveHint.show(o, 3e3, (function() {

        LiveHint.hide(), e.showFlipContentTip = !1
    }))
}
}])
}(u.default)
}
