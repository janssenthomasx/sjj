/**
 * Module: module_61520
 * Original ID: 61520
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(684190)),
    o = i(n(999944)),
    r = i(n(126007)),
    l = i(n(474653)),
    s = i(n(690294));
    n(861699);
    var c = i(n(277017));
    n(655051);

    function u(e, t, n) {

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
var p = "hsw.plugin.wallcreationproperty",
g = HSApp.Util.Core.define(p),
h = n(681895),
f = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = u(this, t, [{

                name: "Wall Creation Property plugin",
                description: "edit wall properties",
                dependencies: [HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.LeftMenu, HSFPConstants.PluginType.RightMenu]
            }])).app = void 0,
    e
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this.app = e.app;
            var n = t[HSFPConstants.PluginType.LeftMenu];
            n  &&  n.signalPopulateCustomizedItems.listen(g.Handler.onPopulateRightmenuCustomized, g.Handler), g.Handler.init(e, this.type, this, n)
        }
}, {

key: "onDeactive",
value: function() {
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(p + ".Plugin", f),
g.Handler = {

    app: void 0,
    plugin: void 0,
    cmdMgr: void 0,
    type: void 0,
    WallWidthItem: [.1,
        .12,
        .2,
        .24,
        .3],
    isInCmdCreateFreeFormWall: function() {

        return !(!this.app.cmdManager  ||  !this.app.cmdManager.current  ||  this.app.cmdManager.current.type  ! ==   HSFPConstants.CommandType.CreateFreeformNGWall  &&  this.app.cmdManager.current.type  ! ==   HSFPConstants.CommandType.CreateTgWall)
    },
isInCmdFreeCutWall: function() {

    return this.app.cmdManager  &&  this.app.cmdManager.current  &&  this.app.cmdManager.current.type   == =  HSFPConstants.CommandType.FreeCutWall
},
getCurrentCmdGizmo: function() {

    var e = this.app.cmdManager.current,
    t = this.app.activeView.gizmoManager;
    if (e.type   == =  HSFPConstants.CommandType.CreateFreeformNGWall) return t._items.find((function(e) {

        return e.cmd  &&  e.cmd.type   == =  HSFPConstants.CommandType.CreateFreeformNGWall
    }))
},
onPopulateRightmenuCustomized: function(e) {

    var t = e.data;
    this.isInCmdCreateFreeFormWall() ? this._get2DCreationWallitems(t.customizedItems, t.defaultItems) : this.isInCmdFreeCutWall()  &&  this._get2DCutWallitems(t.customizedItems, t.defaultItems)
},
_get2DCutWallitems: function(e, t) {

    var n = this;
    e.length = 0;
    var i = [{

            id: "cancelButton",
            type: PropertyBarControlTypeEnum.imageButton,
            label: ResourceManager.getString("contextmenu_cancel"),
            showHotKey: !0,
            onClick: function() {

                var e = n.app.cmdManager.current;
                e.type   == =  HSFPConstants.CommandType.FreeCutWall  &&  e.onESC()
            }
    },
{

    id: "wallExitButton",
    type: PropertyBarControlTypeEnum.imageButton,
    label: ResourceManager.getString("wall_contextmenu_exitcut"),
    src: "",
    disable: !1,
    onClick: function() {

        HSApp.App.getApp().cmdManager.cancel()
    }
}];
e.push.apply(e, i),
t.length = 0
},
_get2DCreationWallitems: function(e, t) {

    var n = this,
    i = HSApp.App.getApp();
    e.length = 0;
    var a,
    o,
    r,
    l,
    s,
    c = [{

            id: "cancelButton",
            src: "cancel",
            disable: !0,
            type: PropertyBarControlTypeEnum.imageButton,
            label: ResourceManager.getString("contextmenu_cancel"),
            showHotKey: !0,
            onClick: function() {

                n.isInCmdCreateFreeFormWall()  &&  n.app.cmdManager.current.onESC()
            }
    },
{

    id: "wallExitButton",
    type: PropertyBarControlTypeEnum.imageButton,
    label: ResourceManager.getString("wall_contextmenu_exit"),
    src: "",
    disable: !0,
    onClick: function() {

        i.cmdManager.cancel()
    }
},
{

    id: "wallFlippingButton",
    type: PropertyBarControlTypeEnum.imageButton,
    label: ResourceManager.getString("wall_contextmenu_flipping"),
    src: "wallflip1",
    disable: !0,
    onClick: function() {

        var e = n.getCurrentCmdGizmo();
        e  &&  e.wallFlipping()
    }
}];
if (this.isInCmdCreateFreeFormWall()) {

    var u = this.getCurrentCmdGizmo();
    u  &&  !u.isPreview  &&  (o = "wallExitButton", r = "disable", l = !0, (s = (a = c).findIndex((function(e) {

        return e.id   == =  o
    })))  >=  0  &&  (a[s][r] = l))
}
e.push.apply(e, c),
t.length = 0
},
_initMinToolBarItems: function() {

    var e = this,
    t = this,
    n = t.app.floorplan.globalWallWidth,
    i = t.getCurrentCmdGizmo();
    i  ||  (i = this.app.activeView.gizmoManager._items.find((function(e) {

        return e.cmd  &&  e.cmd.type   == =  HSFPConstants.CommandType.CreateTgWall
    }))),
i  &&  (n = i.currentWallWidth);
t.app.floorplan.global_wall_height3d;
var a = [];
t.WallWidthItem.forEach((function(e) {

    a.push(HSApp.Util.UnitFormater.toLengthDisplayString(e, t.app.floorplan.displayLengthUnit, t.app.floorplan.displayLengthPrecisionDigits, !1))
}));
var o = {

    showTunningButtons: !1,
    rules: {

        range: {

            min: HSConstants.Constants.MIN_WALL_THICKNESS,
            max: HSConstants.Constants.MAX_WALL_THICKNESS
        },
    positiveOnly: !0,
    includeUnit: !0
},
readOnly: !1,
items: a
},
r = {

    className: "createwall",
    label: "",
    items: []
},
l = "orthoModePropertyBar";
appSettingsUtil.orthoModeOn  &&  (l  +=  " orthoModePropertyBarActive"),
r.items = [{

        id: "roomTypeDropdown",
        type: PropertyBarControlTypeEnum.dropDownEditList,
        order: 150,
        data: {

            title: ResourceManager.getString("plugin_wallproperty_width_title"),
            className: "wallWidthDropdown",
            options: o,
            value: n,
            onValueChange: function(e) {

                if (HSApp.App.getApp().cmdManager.receive("editWallWidth", e.value), t.app.is2DViewActive()  &&  t.isInCmdCreateFreeFormWall()) {

                    var n = t.getCurrentCmdGizmo();
                    if (n) {

                        n.currentWallWidth = e.value,
                        n.draw();
                        var i = t._initMinToolBarItems();
                        ReactDOM.render(React.createElement(c.default, {

                            menu: i
                        }), document.querySelector(".wallcontainer"))
                }
        }
},
onValueValidation: function(e) {

    var n = t.app.is2DViewActive(),
    i = t.getCurrentCmdGizmo();
    if (n  &&  t.isInCmdCreateFreeFormWall()  &&  i)
    if (GeLib.MathUtils.largerOrEqual(HSConstants.Constants.MIN_WALL_THICKNESS, e.value)) {

        i.currentWallWidth = HSConstants.Constants.MIN_WALL_THICKNESS,
        i.draw();
        var a = t._initMinToolBarItems();
        ReactDOM.render(React.createElement(c.default, {

            menu: a
        }), document.querySelector(".wallcontainer"))
} else if (GeLib.MathUtils.largerOrEqual(e.value, HSConstants.Constants.MAX_WALL_THICKNESS)) {

i.currentWallWidth = HSConstants.Constants.MAX_WALL_THICKNESS,
i.draw();
var o = t._initMinToolBarItems();
ReactDOM.render(React.createElement(c.default, {

    menu: o
}), document.querySelector(".wallcontainer"))
}
}
}
},
{

    type: PropertyBarControlTypeEnum.vdivider,
    order: 210,
    data: {

        className: "orthoMode_vdivider"
    }
},
{

    id: "orthoMode",
    type: PropertyBarControlTypeEnum.checkbox,
    order: 230,
    data: {

        className: l,
        tooltip: ResourceManager.getString("plugin_customizedModeling_ortho_view"),
        text: ResourceManager.getString("plugin_customizedModeling_ortho_view"),
        status: appSettingsUtil.orthoModeOn ? "checked" : "unchecked",
        disable: !1,
        onclick: function() {

            appSettingsUtil.orthoModeOn = !appSettingsUtil.orthoModeOn,
            appSettingsUtil.save();
            var e = t._initMinToolBarItems();
            ReactDOM.render(React.createElement(c.default, {

                menu: e
            }), document.querySelector(".wallcontainer"))
    }
}
}];
var s = t.app.floorplan.scene.activeLayer.underlay;
if (null  !=  s  &&  s.show  &&  s.cadPoints  &&  s.cadPoints.length > 0  &&  (t.app.is2DViewActive()  &&  t.isInCmdCreateFreeFormWall()  &&  (i = t.getCurrentCmdGizmo()))) {

    var u = i.autoWallwidth ? 0 : 1;
    ResourceManager.getString("plugin_wallproperty_autowallwidth");
    r.items = r.items.concat([{

            id: "",
            type: PropertyBarControlTypeEnum.vdivider,
            order: 310,
            data: {

                className: "wallcreate_thirdrowhdivider"
            }
    }, {

    id: "autoWallWidthRadioBtn",
    type: PropertyBarControlTypeEnum.radioButton,
    order: 320,
    data: {

        className: "autoWallWidth",
        label: ResourceManager.getString("plugin_right_propertybar_auto_identify_wall_thickness"),
        btns: [{

                label: ResourceManager.getString("button_toggle_on"),
                className: "wallcreationAutoWallWidthBtn"
            }, {

            label: ResourceManager.getString("button_toggle_off"),
            className: "wallcreationAutoWallWidthBtn"
        }],
selectedIndex: u,
onchange: function(e) {

    t.app.activeView.gizmoManager;
    var n = t.getCurrentCmdGizmo();
    if (n) {

        var i = 0  ==  e;
        n.autoWallwidth = i, n.draw()
    }
},
oncreate: function(t, n) {

    var i = ResourceManager.getString("button_toggle_on"),
    a = t.find(".wallcreationAutoWallWidthBtn");
    a  &&  e._createPopoverTooltip(a, i, "auto top"), i = ResourceManager.getString("button_toggle_off");
    var o = t.find(".wallcreationAutoWallWidthBtn");
    o  &&  e._createPopoverTooltip(o, i, "auto top")
},
ondestroy: function(t, n) {

    var i = t.find(".wallcreationAutoWallWidthBtn");
    i  &&  e._destroyPopoverTooltip(i);
    var a = t.find(".wallcreationAutoWallWidthBtn");
    a  &&  e._destroyPopoverTooltip(a)
},
helptips: ResourceManager.getString("plugin_wallproperty_autowallwidth_help")
}
}, {

id: "autoWallWidthTooltip",
type: PropertyBarControlTypeEnum.helptip,
order: 330,
data: {

    src: h,
    text: ResourceManager.getString("plugin_wallproperty_autowallwidth_help"),
    className: "autoWallWidthTooltip",
    placement: "bottom"
}
}])
}
return r
},
_createPopoverTooltip: function(e, t, n) {

    e.popover("destroy").popover({

        container: "body",
        trigger: "hover",
        placement: n,
        delay: {

            show: 1e3
        },
    content: t
})
},
_destroyPopoverTooltip: function(e) {

    e.popover("destroy")
},
_initWallTypeOptions: function() {

    var e = Object.keys(HSCore.Model.WallTypeEnum),
    t = e.map((function(e) {

        var t = "model_walltype_" + e,
        n = "plugin/wallproperty/res/ImgWallProperty/walltype_#type.svg".replace("#type", e);
        return {

            id: e,
            label: ResourceManager.getString(t),
            icon: n
        }
}));
this.wallTypes = e,
this.wallTypeOptions = t
},
_draggWallWidthBar: function() {

    var e = document.querySelector(".wallcontainer");
    e.onmousedown = function(t) {

        var n = t.clientX - e.offsetLeft,
        i = t.clientY - e.offsetTop;
        document.onmousemove = function(t) {

            var a = t.clientX - n,
            o = t.clientY - i;
            o  <=  50 ? o = 50 : o  >=  document.documentElement.clientHeight - 34 - e.offsetHeight  &&  (o = document.documentElement.clientHeight - 34 - e.offsetHeight);
            var r = $(".detail-page-container").hasClass("hide");
            r  &&  a  <=  60 ? a = 60 : !r  &&  a  <=  340 ? a = 340 : a  >=  document.documentElement.clientWidth - 240 - e.offsetWidth  &&  (a = document.documentElement.clientWidth - 240 - e.offsetWidth),
            e.style.left = "".concat(a, "px"),
            e.style.top = "".concat(o, "px")
        },
    document.onmouseup = function(e) {

        document.onmousemove = null,
        document.onmouseup = null
    }
}
},
_createWallCommandBegin: function(e) {
},
_createWallCommandEnd: function(e) {
},
init: function(e, t, n, i) {

    this.plugin = n,
    this.menuPlugin = i,
    this.app = e.app,
    this.cmdMgr = e.app.cmdManager,
    this.type = t,
    this._initWallTypeOptions(),
    this._draggWallWidthBar(),
    this.signalHook = new HSCore.Util.SignalHook(this),
    this.signalHook.listen(this.cmdMgr.signalCommandStarted, this._createWallCommandBegin).listen(this.cmdMgr.signalCommandTerminating, this._createWallCommandEnd).listen(this.app.signalDocumentClosing, this._createWallCommandEnd)
}
}
}
