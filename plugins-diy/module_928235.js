/**
 * Module: module_928235
 * Original ID: 928235
 */

(e, t, n) => {

    "use strict";
    var a,
    o = n(283673),
    i = n(194243),
    r = n(837936),
    l = o(n(815421)),
    s = o(n(23535)),
    c = o(n(324022)),
    d = o(n(585281)),
    u = o(n(645682)),
    p = o(n(137843)),
    g = o(n(61934)),
    f = o(n(670547)),
    h = o(n(73691)),
    m = o(n(259823)),
    y = o(n(805886)),
    _ = o(n(635933)),
    v = o(n(931917)),
    C = o(n(649339)),
    b = o(n(296452)),
    S = o(n(304767)),
    w = o(n(183071)),
    I = o(n(927177)),
    M = o(n(345096)),
    A = o(n(827946)),
    T = o(n(790138)),
    x = (o(n(462857)), o(n(158616)), o(n(709355)), o(n(455033)), o(n(802279)), o(n(69231))),
    E = (o(n(523969)), o(n(327698)), o(n(180423)), o(n(557831)), o(n(87592)), o(n(729753)), o(n(187165)), o(n(811381)), o(n(480436)), o(n(208969)), o(n(683532)), o(n(902738)), o(n(81610)), o(n(987553)), o(n(291743)), o(n(612223)), o(n(995361)), o(n(411368))),
    k = o(n(445267)),
    P = o(n(188229)),
    H = n(678797),
    D = n(500992),
    R = function(e, t) {

        if ("function"  ==  typeof WeakMap) var n = new WeakMap,
        a = new WeakMap;
        return function(e, t) {

            if (!t  &&  e  &&  e.__esModule) return e;
            var o,
            r,
            l = {

                __proto__: null,
                default: e
            };
        if (null   == =  e  ||  "object"  !=  i(e)  &&  "function"  !=  typeof e) return l;
        if (o = t ? a : n) {

            if (o.has(e)) return o.get(e);
            o.set(e, l)
        }
    for (var s in e) "default"  ! ==   s  &&  {
    }.hasOwnProperty.call(e, s)  &&  ((r = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? o(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(815362));

function z(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return B(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? B(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function B(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}(a = HSApp.Util.Core.define("hsw.plugin.customizedmodeling")).UI = {

_onUndoHandler: null,
_onRedoHandler: null,
_onApplyHandler: null,
_onCancelHandler: null,
_onReceiveMsgHandler: null,
_onAddMaterialbtnClkHandler: null,
_onEditTypebtnClkHandler: null,
toolbarPlugin: null,
_modelingHost: null,
_floorFace: null,
_contentType: null,
_webcadEnv: !1,
_in2DMode: !1,
_inMirrorMode: !1,
_mirrorBtn: void 0,
ellipseWidthInput: !1,
lockSvg: void 0,
edgeInputReadOnly: !1,
propertybarList: {
},
matrix: null,
_ceilingTooltipShown: !1,
_$: function(e) {

    return $(".styleRoot .mixStyle").find(e)
},
init: function(e) {

    if (0   == =  $("body .customizedModelingPanel").length) {

        $("body").append('<div class="customizedModelingPanel"></div>'),
        this.containerRoot = $("body .customizedModelingPanel").get(0);
        var t = $(this.containerRoot),
        n = $("<div></div>", {

            class: "editPanel"
        }).appendTo(t);
    this.iFrame = $("<iframe id='webcadFrame' class='editFrame' src=''></iframe>").appendTo(n)
}
0   == =  $("body .customizedModelingLoading").length  &&  ($("body").append('<div class="customizedModelingLoading"></div>'), $("body .customizedModelingLoading").hide()),
this.contextualToolPlugin = e[HSFPConstants.PluginType.ContextualTools],
this.pageheaderPlugin = e[HSFPConstants.PluginType.PageHeader],
this.catalogPlugin = e[HSFPConstants.PluginType.Catalog],
this.userguidePlugin = e["hsw.plugin.userguide.Plugin"],
this.propertyBarPlugin = e[HSFPConstants.PluginType.PropertyBar],
this.menuPlugin = e[HSFPConstants.PluginType.RightMenu],
this.createWebcadToolbar(),
this.tutorial = new a.Tutorial,
this.initRightmenuItems(),
k.default.create({

    show: !1,
    command: "",
    onClose: function() {

        a.UI.postUIMessage("command.selection", "start")
    },
items: []
})
},
setRightmenuStatus: function(e) {

    this.menuPlugin.setRightMenuStatus(e)
},
initRightmenuItems: function() {

    var e = this;
    this.planeProjectionItem = {

        label: ResourceManager.getString("plugin_customizedModeling_plane_projection"),
        id: "planeProjection_command",
        src: f.default,
        order: 50,
        disable: !1,
        onClick: function() {

            a.UI.postUIMessage("command.planeProjection", "start", {
            }),
        e._in2DMode = !0
    }
},
this.returnTo3DItem = {

    label: ResourceManager.getString("plugin_customizedModeling_return_to_3d"),
    id: "returnto3d_command",
    disable: !1,
    onClick: function() {

        a.UI.postUIMessage("command.endPlaneProjection", "start", {
        }),
    e._in2DMode = !1
}
},
this.setSnappingItems = {

    label: ResourceManager.getString("plugin_customizedModeling_snapping_plane_property"),
    id: "setsnapping_command",
    order: 100,
    children: [{

            label: ResourceManager.getString("plugin_customizedModeling_snapping_plane_set"),
            name: "setsnapping_plane_command",
            onClick: function() {

                a.UI.postUIMessage(a.ModelingMsgHandler.activeCommand, "setSnappingPlane", !0)
            }
    }]
},
this.cancelSnappingItems = {

    label: ResourceManager.getString("plugin_customizedModeling_snapping_plane_property"),
    id: "cancelsnapping_command",
    order: 100,
    children: [{

            label: ResourceManager.getString("plugin_customizedModeling_snapping_plane_cancel"),
            name: "cancelsnapping_plane_command",
            onClick: function() {

                a.UI.postUIMessage(a.ModelingMsgHandler.activeCommand, "setSnappingPlane", !1)
            }
    },
{

    label: ResourceManager.getString("plugin_customizedModeling_snapping_plane_flip"),
    name: "snappingplane_flip_command",
    src: c.default,
    onClick: function() {

        a.UI.postUIMessage("command.invertNormal", "start"),
        a.UI.focusEditFrame()
    }
}]
},
this.duplicateItem = {

    label: ResourceManager.getString("toolBar_edit_duplicate"),
    id: "duplacate_command",
    order: 200,
    disable: !1,
    src: d.default,
    onClick: function() {

        a.UI.postUIMessage("command.duplicatecmd", "onduplicate", {
        })
}
},
this.hideItem = {

    label: ResourceManager.getString("content_contextmenu_display_title_hide"),
    order: 300,
    hotkey: {

        win: "ctrl+h",
        mac: "meta+h"
    },
registerHotkey: !1,
id: "hide_command",
disable: !1,
src: p.default,
onClick: function(e) {

    a.UI.postUIMessage("command.hide", "start")
}
},
this.deleteItem = {

    label: ResourceManager.getString("content_contextmenu_dete_title"),
    id: "delete_command",
    order: 400,
    disable: !1,
    src: u.default,
    onClick: function(e) {

        a.UI.postUIMessage("command.deletecmd", "ondelete", {
        })
}
},
this.mirrorItem = {

    label: ResourceManager.getString("content_contextmenu_flip_event"),
    id: "mirror_command",
    order: 406,
    disable: !1,
    src: T.default,
    children: [{

            label: ResourceManager.getString("plugin_customized_rightmenu_mirror_x"),
            id: "mirrorx_command",
            src: h.default,
            hideAfterClick: !1,
            registerHotkey: !1,
            onClick: function() {

                a.UI.postUIMessage("command.mirror", "start"),
                a.UI.postUIMessage("command.mirror", "xMirror"),
                a.UI.postUIMessage("command.mirror", "complete")
            }.bind(this)
    },
{

    label: ResourceManager.getString("plugin_customized_rightmenu_mirror_y"),
    id: "mirrory_command",
    src: m.default,
    hideAfterClick: !1,
    registerHotkey: !1,
    onClick: function() {

        a.UI.postUIMessage("command.mirror", "start"),
        a.UI.postUIMessage("command.mirror", "yMirror"),
        a.UI.postUIMessage("command.mirror", "complete")
    }
},
{

    label: ResourceManager.getString("plugin_customized_rightmenu_mirror_z"),
    id: "mirrorz_command",
    src: y.default,
    hideAfterClick: !1,
    registerHotkey: !1,
    onClick: function() {

        a.UI.postUIMessage("command.mirror", "start"),
        a.UI.postUIMessage("command.mirror", "zMirror"),
        a.UI.postUIMessage("command.mirror", "complete")
    }
}]
},
this.showItems = {

    label: ResourceManager.getString("content_contextmenu_display_title_show"),
    id: "show_command",
    order: 410,
    src: g.default,
    children: [{

            label: ResourceManager.getString("toolbar_toggleShowRecentHide_rightmenu"),
            name: "showrecentHide_command",
            hotkey: {

                win: "shift+h",
                mac: "shift+h"
            },
        src: v.default,
        registerHotkey: !1,
        onClick: function() {

            a.UI.postUIMessage("command.showRecentHide", "start")
        }
},
{

    label: ResourceManager.getString("toolbar_toggleShowAll_rightmenu"),
    name: "showall_command",
    hotkey: {

        win: "ctrl+shift+h",
        mac: "meta+shift+h"
    },
src: _.default,
registerHotkey: !1,
onClick: function() {

    a.UI.postUIMessage("command.showAll", "start")
}
}]
},
this.viewItems = {

    label: ResourceManager.getString("plugin_customizedmodeling_view"),
    id: "view_command",
    order: 600,
    children: [{

            label: ResourceManager.getString("plugin_customizedmodeling_view_fit"),
            name: "fit_command",
            registerHotkey: !1,
            onClick: function() {

                a.UI.postUIMessage("command.fit", "onfit")
            }
    },
{

    label: ResourceManager.getString("plugin_customizedmodeling_view_fitall"),
    name: "zoomall_command",
    registerHotkey: !1,
    onClick: function() {

        a.UI.postUIMessage("command.fitall", "onfitall")
    }
}]
}
},
initLeftmenuItems: function() {

    this.extrudeItem = {

        label: ResourceManager.getString("plugin_customized_toolbar_extrusion"),
        order: 110,
        id: "extrusion_command",
        disable: !1,
        src: "plugin/customizedmodeling/res/ImgCustomizedModeling/extrusion.svg",
        onClick: function(e) {

            a.UI.postUIMessage("command.extrusion", "start")
        }
},
this.offsetItem = {

    label: ResourceManager.getString("plugin_customized_toolbar_offset"),
    order: 120,
    id: "offset_command",
    disable: !1,
    src: "plugin/customizedmodeling/res/ImgCustomizedModeling/offset.svg",
    onClick: function(e) {

        a.UI.postUIMessage("command.offset", "start")
    }
},
this.lightbandFlipItem = {

    label: ResourceManager.getString("plugin_customizedModeling_lightband_flip"),
    order: 100,
    id: "lightband_flip_command",
    src: S.default,
    onClick: function(e) {

        a.UI.postUIMessage("hs.lightband", "flip"),
        a.UI.focusEditFrame()
    }
},
this.moldingFlip = {

    label: ResourceManager.getString("plugin_customizedModeling_molding_flip"),
    order: 200,
    id: "molding_flip",
    src: I.default,
    onClick: function(e) {

        a.UI.postUIMessage("hs.molding", "flip"),
        a.UI.focusEditFrame()
    }
},
this.moldingFlipNormal = {

    label: ResourceManager.getString("plugin_customizedModeling_molding_flipNormal"),
    order: 210,
    id: "molding_flipNormal",
    src: M.default,
    onClick: function(e) {

        a.UI.postUIMessage("hs.molding", "flipNormal"),
        a.UI.focusEditFrame()
    }
}
},
getCoWallsInLine: function(e) {

    var t = [],
    n = HSCore.Util.Geometry.findWallsInLine(e);
    if (!n  ||  n.length  <=  0) return t;
    for (var a = n[0].height3d, o = !0, i = 1; i < n.length; i++)
    if (!HSCore.Util.Math.nearlyEquals(a, n[i].height3d)) {

        o = !1;
        break
    }
return o ? t = n : t.push(e),
t
},
setModelingHost: function(e, t, n, o) {

    if (this._modelingHost = e, this._contentType = t, this._floorFace = o, n);
    else if (this._webcadEnv  &&  !a.Handler.isCreateNewDocId) {

        this.showLoadingIcon(),
        this.hideLiveHint();
        var i = {

            name: "hs.restart",
            action: "clear",
            data: {
            }
    };
this.postMessageToModeling(i)
} else {

this.showLoadingIcon(),
this.hideLiveHint(),
XD.receiveMessage(this._onReceiveMsgHandler, HSApp.Config.CUSTOMIZED_MODELING_HOST);
var r = encodeURIComponent(HSCore.Util.String.randomGUID()),
l = HSApp.App.getApp().appParams,
s = l.locale  ||  l.lang,
c = HSApp.Config.TENANT,
d = "".concat(HSApp.Config.CUSTOMIZED_MODELING_HOST, "/?id=").concat(r, "&ngmui=true&uid=").concat(adskUser.uid, "&tenant=").concat(c, "&locale=").concat(s, "&memberId=").concat(adskUser.memberId),
u = HSApp.Util.Url.getQueryStrings(),
p = u.env;
u.webClient  &&  (d  +=  "&webClient=".concat(u.webClient)),
"ea"   == =  HSApp.Config.VERSION  &&  (d  +=  "&env=".concat(p)),
d  +=  "#".concat(encodeURIComponent(window.location.href)),
$(".editPanel .editFrame").attr("src", d),
this._webcadEnv = !0
}
},
getModelingHost: function() {

    return this._modelingHost
},
showLoadingIcon: function() {

    HSApp.UI.FullScreenLoading.show(ResourceManager.getString("load_product_start"))
},
hideLoadingIcon: function() {

    HSApp.UI.FullScreenLoading.hide()
},
show: function() {

    var e = HSApp.App.getApp();
    this.fromEnvironmentId = e.activeEnvironmentId,
    e.activateEnvironment(HSFPConstants.Environment.CustomizedModeling),
    e.hotkey.disable(),
    $("body .customizedModelingPanel").show(),
    this.catalogPlugin.hideCatalog(),
    HSApp.Catalog.Manager.registerEnv(e.activeEnvironmentId),
    this.catalogPlugin.setIndependentPanelInitialPos({

        x: 8,
        y: 104
    }),
this.propertyBarPlugin.hide(),
e.layoutMgr.update("ThumbnailView", {

    display: "none"
}),
this.userguidePlugin.close(),
this.showCustomizedModelingToolbar(),
this.focusEditFrame(),
$(".feedbackentrybtn").hide(),
this.pageheaderPlugin.beforeEnterEnv(this._getPageHeaderCompleteBtn(), "left"),
this.pageheaderPlugin.removeLoginStatus();
var t = document.createElement("div");
t.setAttribute("class", "viewCubeBox"),
document.getElementsByTagName("body")[0].appendChild(t),
ReactDOM.render(React.createElement(P.default, null), t)
},
hide: function() {

    var e = HSApp.App.getApp(),
    t = document.getElementsByClassName("viewCubeBox")[0];
    t.parentNode.removeChild(t),
    e.hotkey.enable(),
    $("body .customizedModelingPanel").hide(),
    $(".feedbackentrybtn").show(),
    this.userguidePlugin.close(),
    this.pageheaderPlugin.addLoginStatus(),
    this.pageheaderPlugin.afterOuterEnv(),
    this.propertyBarPlugin.show(),
    e.layoutMgr.update("ThumbnailView", {

        display: "block"
    }),
e.activateEnvironment(this.fromEnvironmentId  ||  e.defaultEnvironmentId)
},
onCloseBtnClicked: function() {

    this._onApplyHandler  &&  this._onApplyHandler()
},
onUndo: function(e) {

    this._onUndoHandler = e
},
onRedo: function(e) {

    this._onRedoHandler = e
},
onApply: function(e) {

    this._onApplyHandler = e
},
onCancel: function(e) {

    this._onCancelHandler = e
},
onReceiveMsg: function(e) {

    this._onReceiveMsgHandler = e
},
onEditBtnClk: function(e) {

    this._onEditbtnClkHandler = e
},
onUISaveCustomizedModelClk: function(e) {

    this._onUISaveCustomizedModelClkHandler = e
},
onUIGroupSelectClk: function(e) {

    this._onUIGroupSelectClkHandler = e
},
onAddMaterialBtnClk: function(e) {

    this._onAddMaterialbtnClkHandler = e
},
onSetEditTypeBtnClkHandler: function(e) {

    this._onEditTypebtnClkHandler = e
},
initStatusBarItems: function() {

    return [{

            id: "editFeatureWallButton",
            type: PropertyBarControlTypeEnum.imageButton,
            order: 220,
            data: {

                src: "plugin/customizedmodeling/res/ImgCustomizedModeling/edit_modeling.svg",
                onclick: function() {

                    this._onEditbtnClkHandler()
                }.bind(this)
        }
},
{

    id: "editMaterialButton",
    type: PropertyBarControlTypeEnum.imageButton,
    order: 221,
    data: {

        src: "res/svgs/edit_material.svg",
        onclick: function() {

            this._onAddMaterialbtnClkHandler()
        }.bind(this)
}
},
{

    id: "saveCustomizedModelButton",
    type: PropertyBarControlTypeEnum.imageButton,
    order: 222,
    data: {

        src: "plugin/customizedmodeling/res/ImgCustomizedModeling/save_customized_model.svg",
        onclick: function() {

            this._onUISaveCustomizedModelClkHandler()
        }.bind(this)
}
},
{

    id: "groupSelectButton",
    type: PropertyBarControlTypeEnum.imageButton,
    order: 223,
    data: {

        src: "plugin/customizedmodeling/res/ImgCustomizedModeling/group_select.svg",
        onclick: function() {

            this._onUIGroupSelectClkHandler()
        }.bind(this)
}
},
{

    type: PropertyBarControlTypeEnum.divider,
    order: 224
}]
},
initEditTypeBarItems: function(e) {

    var t = [],
    n = new HSCatalog.ContentType(e.contentType._types),
    a = (0, r.ContentTypeToPlugin)(n);
    return t.push({

        id: "plugin_customizedmodeling_edit_type_label",
        type: PropertyBarControlTypeEnum.titlelabel,
        order: 98,
        data: {

            title: ResourceManager.getString("plugin_customizedmodeling_label_type"),
            hiddenColon: !0
        }
}),
t.push({

    order: 99,
    getRenderItem: function() {

        return React.createElement("div", {

            className: "customizedmodeling-type"
        }, ResourceManager.getString(a))
}
}),
t.push({

    id: "plugin_customizedmodeling_edit_type",
    type: PropertyBarControlTypeEnum.linkButton,
    order: 100,
    data: {

        text: ResourceManager.getString("plugin_customizedmodeling_edit_type"),
        className: "editChangeTypeButton",
        onclick: function() {

            this._onEditTypebtnClkHandler()
        }.bind(this)
}
}),
t
},
initEditTypeBarItemsV2: function(e, t) {

    var n = this,
    a = [],
    o = new HSCatalog.ContentType(e.contentType._types),
    i = (0, r.ContentTypeToPlugin)(o);
    return a.push({

        id: "plugin_customizedmodeling_type",
        parentId: t,
        order: 20,
        type: HSFPConstants.PropertyBarType.ThirdLevelNode,
        label: ResourceManager.getString("plugin_customizedmodeling_label_modeling_type"),
        items: [{

                id: "plugin_customizedmodeling_edit_type",
                parentId: "plugin_customizedmodeling_type",
                type: HSFPConstants.PropertyBarType.LabelButton,
                data: {

                    title: ResourceManager.getString(i),
                    text: ResourceManager.getString("plugin_customizedmodeling_edit_type"),
                    onClick: function() {

                        HSApp.App.getApp().userTrackLogger.push("editCustomizedModelType", {

                            description: "修改自由造型类型",
                            group: HSFPConstants.LogGroupTypes.ContentOperation,
                            type: "diy1.0"
                        }, {

                        triggerType: "start"
                    }), n._onEditTypebtnClkHandler()
            }
    }
}]
}),
a
},
initPropertyBarItems: function(e) {

    return [{

            type: PropertyBarControlTypeEnum.divider,
            order: 310,
            data: {

                className: "customModel_thirdRow"
            }
    }]
},
initPropertyBarSaveItem: function() {

    var e = this;
    return {

        id: "saveCustomizedModelButton",
        type: PropertyBarControlTypeEnum.linkButton,
        order: 500,
        data: {

            className: "applyBtn save-customized-model-button",
            text: ResourceManager.getString("plugin_right_propertybar_save_model"),
            onclick: function(t) {

                e._onUISaveCustomizedModelClkHandler()
            }
    }
}
},
initPropertyBarSaveItemV2: function(e) {

    var t = this;
    return {

        id: "saveCustomizedModelButton",
        parentId: e,
        type: HSFPConstants.PropertyBarType.Button,
        order: 500,
        data: {

            text: ResourceManager.getString("plugin_right_propertybar_save_model"),
            onClick: function(e) {

                t._onUISaveCustomizedModelClkHandler()
            }
    }
}
},
_getNewToolbarItems: function() {

    var e = [{

            type: "button",
            label: ResourceManager.getString("plugin_customized_toolbar_exit"),
            name: "plugin_customized_toolbar_exit",
            icon: "hs_toolbar_wancheng",
            onclick: function() {

                a.UI.showLoadingIcon(),
                a.UI.postUIMessage("command.exit", "start"),
                HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).closeIndependent()
            }
    },
{

    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_save"),
    name: "plugin_customized_toolbar_save",
    icon: "hs_toolbar_baocun",
    onclick: function() {

        a.UI.postUIMessage("command.save", "start")
    }
},
{

    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_undo"),
    name: "plugin_customized_toolbar_undo",
    icon: "hs_toolbar_chexiao",
    onclick: function() {

        a.UI.postUIMessage("command.undo", "start")
    }
},
{

    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_redo"),
    name: "plugin_customized_toolbar_redo",
    icon: "hs_toolbar_huifu",
    iconhover: "hs_toolbar_huifu",
    onclick: function() {

        a.UI.postUIMessage("command.redo", "start")
    }
},
{

    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_measure"),
    name: "plugin_customized_toolbar_measure",
    hotkey: {

        win: "U",
        mac: "U"
    },
icon: "hs_toolbar_biaochi",
onclick: function() {

    a.UI.postUIMessage("command.measure", "start")
}
}],
t = [{

        name: "plugin_customized_toolbar_toggleShowBackgroundContent",
        type: "checkbox",
        label: ResourceManager.getString("plugin_customized_toolbar_toggleShowBackgroundContent"),
        isChecked: !1,
        onchange: function(e) {

            a.UI.postUIMessage("command.toggleShowBackgroundContent", "start", {

                show: e
            })
    }
},
{

    name: "plugin_customized_toolbar_hideBackground",
    type: "checkbox",
    label: ResourceManager.getString("plugin_customized_toolbar_hideBackground"),
    hotkey: {

        win: "H",
        mac: "H"
    },
onchange: function(e) {

    a.UI.postUIMessage("command.hideBackground", "start", {

        hide: !e
    })
}
}],
n = [{

        type: "folder",
        name: "plugin_customized_toolbar_viewOptions",
        label: ResourceManager.getString("plugin_customized_toolbar_viewOptions"),
        icon: "hs_toolbar_xianshi",
        popover: {

            placement: "bottomL",
            trigger: "manual",
            imageUrl: E.default,
            text: ResourceManager.getString("plugin_customized_viewoptions_popup"),
            showBtn: !0,
            onBtnClick: function() {

                a.ModelingMsgHandler.setNotShowViewOptionsPopUp()
            },
        onBind: function(e) {

            e  &&  (isCeilingEnv ? a.UI.viewOptionsCeilingPopUp = e : a.UI.viewOptionsPopUp = e)
        }
},
submenu: t
},
{

    type: "folder",
    name: "plugin_customizedmodeling_view",
    label: ResourceManager.getString("plugin_customizedmodeling_view"),
    submenu: [{

            name: "fit_command",
            type: "button",
            label: ResourceManager.getString("plugin_customizedmodeling_view_fit"),
            registerHotkey: !1,
            onclick: function() {

                a.UI.postUIMessage("command.fit", "onfit")
            }
    },
{

    name: "zoomall_command",
    type: "button",
    label: ResourceManager.getString("plugin_customizedmodeling_view_fitall"),
    registerHotkey: !1,
    onclick: function() {

        a.UI.postUIMessage("command.fitall", "onfitall")
    }
}]
}];
return e = e.concat(n)
},
_getPageHeaderCompleteBtn: function() {

    var e = function() {

        a.UI.showLoadingIcon(),
        a.UI.postUIMessage("command.exit", "start"),
        NWTK.mtop.MemberGrade.setMemberGrade({

            data: {

                actionType: "applyCustomizedModel",
                count: 1
            }
    }).then((function(e) {

    "成功，结果：".concat(e)
})).catch((function(e) {

"失败，错误：".concat(e)
}))
};
return {

    getRenderItem: function() {

        return React.createElement("div", {

            className: "compelete-env-btn-customized"
        }, React.createElement("div", {

        className: "compelete-btn",
        onClick: e
    }, React.createElement("div", {

    className: "complete-arrow"
}, React.createElement(H.Icons, {

type: "hs_xian_fanhui",
style: {

    fontSize: "20px"
},
className: "arrow-icon"
})), React.createElement("div", {

className: "complete-name"
}, ResourceManager.getString("plugin_customizedmodel_complete"))))
}
}
},
_getToolbarItems: function(e) {

    return [{

            order: 0,
            type: "button",
            label: ResourceManager.getString("plugin_customized_toolbar_save"),
            name: "plugin_customized_toolbar_save",
            icon: "hs_toolbar_baocun",
            lineType: "first",
            onclick: function() {

                a.UI.postUIMessage("command.save", "start")
            }
    },
{

    order: 2,
    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_undo"),
    name: "plugin_customized_toolbar_undo",
    icon: "hs_toolbar_chexiao",
    lineType: "first",
    onclick: function() {

        a.UI.postUIMessage("command.undo", "start")
    }
},
{

    order: 4,
    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_redo"),
    name: "plugin_customized_toolbar_redo",
    icon: "hs_toolbar_huifu",
    lineType: "first",
    onclick: function() {

        a.UI.postUIMessage("command.redo", "start")
    }
},
{

    order: 8,
    type: "folder",
    label: ResourceManager.getString("toolBar_edit"),
    name: "plugin_customized_toolBar_edit",
    icon: "hs_toolbar_bianji",
    lineType: "first",
    submenu: [{

            type: "button",
            label: ResourceManager.getString("toolBar_edit_copy"),
            name: "plugin_customized_toolBar_edit_copy",
            hotkey: {

                win: "ctrl+c",
                mac: "meta+c"
            },
        registerHotkey: !1,
        onclick: function() {

            a.UI.postUIMessage("command.copy", "start")
        }.bind(this)
},
{

    type: "button",
    label: ResourceManager.getString("toolBar_edit_paste"),
    name: "plugin_customized_toolBar_edit_paste",
    hotkey: {

        win: "ctrl+v",
        mac: "meta+v"
    },
registerHotkey: !1,
onclick: function() {

    var e = ResourceManager.getString("copypaste_hotkey_popup_title"),
    t = ResourceManager.getString("copypaste_hotkey_popup_context"),
    n = ResourceManager.getString("copypaste_hotkey_popup_btntext");
    MessageBox.create(t, [n], 0, {

        title: e
    }, !1, !1).show()
}
},
{

    type: "button",
    label: ResourceManager.getString("toolBar_edit_delete"),
    name: "plugin_customized_toolBar_edit_delete",
    hotkey: {

        win: "Del",
        mac: "Del"
    },
registerHotkey: !1,
onclick: function() {

    a.UI.postUIMessage("command.deletecmd", "ondelete", {
    })
}
},
{

    type: "button",
    label: ResourceManager.getString("toolBar_edit_hide"),
    name: "plugin_customized_toolBar_edit_hide",
    hotkey: {

        win: "ctrl+h",
        mac: "meta+h"
    },
registerHotkey: !1,
onclick: function() {

    a.UI.showHideTip(),
    a.UI.postUIMessage("command.hide", "start")
}
},
{

    type: "button",
    label: ResourceManager.getString("plugin_customizedModeling_select_group"),
    name: "plugin_customized_toolBar_edit_group",
    hotkey: {

        win: "ctrl+g",
        mac: "meta+g"
    },
registerHotkey: !1,
onclick: function() {

    a.UI.postUIMessage("command.group", "group")
}
},
{

    type: "button",
    label: ResourceManager.getString("plugin_customizedModeling_select_ungroup"),
    name: "plugin_customized_toolBar_edit_ungroup",
    hotkey: {

        win: "ctrl+shift+g",
        mac: "meta+shift+g"
    },
registerHotkey: !1,
onclick: function() {

    a.UI.postUIMessage("command.group", "ungroup")
}
},
{

    type: "folder",
    name: "plugin_customizedmodeling_view",
    label: ResourceManager.getString("plugin_customizedmodeling_view"),
    textClassName: "customizedModel-text",
    submenu: [{

            name: "fit_command",
            type: "button",
            label: ResourceManager.getString("plugin_customizedmodeling_view_fit"),
            hotkey: {

                win: "ctrl+9",
                mac: "meta+9"
            },
        registerHotkey: !1,
        onclick: function() {

            a.UI.postUIMessage("command.fit", "onfit")
        }
},
{

    name: "zoomall_command",
    type: "button",
    label: ResourceManager.getString("plugin_customizedmodeling_view_fitall"),
    hotkey: {

        win: "ctrl+0",
        mac: "meta+0"
    },
registerHotkey: !1,
onclick: function() {

    a.UI.postUIMessage("command.fitall", "onfitall")
}
}]
}]
},
{

    order: 10,
    type: "divider",
    lineType: "first",
    name: "toolBar_root_divider1"
},
{

    order: 12,
    type: "folder",
    label: ResourceManager.getString("toolBar_assistant"),
    name: "plugin_customized_toolbar_assistant",
    icon: "hs_toolbar_gongju",
    lineType: "first",
    submenu: [{

            type: "button",
            label: ResourceManager.getString("plugin_customized_toolbar_measure"),
            name: "plugin_customized_toolbar_measure",
            hotkey: {

                win: "U",
                mac: "U"
            },
        onclick: function() {

            a.UI.postUIMessage("command.measure", "start")
        }
},
{

    type: "folder",
    label: ResourceManager.getString("plugin_customized_toolbar_flip"),
    name: "plugin_customized_toolbar_flip",
    textClassName: "customizedModel-text",
    submenu: [{

            type: "button",
            label: ResourceManager.getString("plugin_customizedModeling_mirror_x"),
            name: "plugin_customizedModeling_mirror_x",
            icon: "hs_toolbar_yanhongsezhou",
            isShowIcon: !0,
            onclick: function() {

                a.UI.postUIMessage("command.mirror", "start"),
                a.UI.postUIMessage("command.mirror", "xMirror"),
                a.UI.postUIMessage("command.mirror", "complete")
            }
    },
{

    type: "button",
    label: ResourceManager.getString("plugin_customizedModeling_mirror_y"),
    name: "plugin_customizedModeling_mirror_y",
    icon: "hs_toolbar_yanlvsezhou",
    isShowIcon: !0,
    onclick: function() {

        a.UI.postUIMessage("command.mirror", "start"),
        a.UI.postUIMessage("command.mirror", "yMirror"),
        a.UI.postUIMessage("command.mirror", "complete")
    }
},
{

    type: "button",
    label: ResourceManager.getString("plugin_customizedModeling_mirror_z"),
    name: "plugin_customizedModeling_mirror_z",
    icon: "hs_toolbar_yanlansezhou",
    isShowIcon: !0,
    onclick: function() {

        a.UI.postUIMessage("command.mirror", "start"),
        a.UI.postUIMessage("command.mirror", "zMirror"),
        a.UI.postUIMessage("command.mirror", "complete")
    }
}]
}]
},
{

    order: 14,
    type: "folder",
    label: ResourceManager.getString("plugin_customized_toolbar_assistantline"),
    name: "plugin_customized_toolbar_assistantline",
    icon: "hs_toolbar_fuzhuxian",
    lineType: "first",
    submenu: [{

            type: "button",
            label: ResourceManager.getString("plugin_customized_toolbar_guideline"),
            name: "plugin_customized_toolbar_guideline",
            hotkey: {

                win: "ctrl+u",
                mac: "meta+u"
            },
        onclick: function() {

            a.UI.postUIMessage("command.guideline", "start"),
            HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "customized_model_guideline_event")
        }
},
{

    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_rotateguideline"),
    name: "plugin_customized_toolbar_rotateguideline",
    hotkey: {

        win: "ctrl+shift+u",
        mac: "meta+shift+u"
    },
onclick: function() {

    a.UI.postUIMessage("command.rotateGuideline", "start"),
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "customized_model_rotate_guideline_event")
}
},
{

    type: "button",
    label: ResourceManager.getString("plugin_customizedmodeling_clearguideline"),
    name: "plugin_customizedmodeling_clearguideline",
    onclick: function() {

        a.UI.postUIMessage("command.selection", "deleteAllGuideLines"),
        a.UI.focusEditFrame(),
        HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "plugin_customizedmodeling_clearguideline")
    }
}]
},
{

    type: "folder",
    name: "plugin_customized_toolbar_viewOptions",
    label: ResourceManager.getString("plugin_customized_toolbar_viewOptions"),
    icon: "hs_toolbar_xianshi",
    lineType: "first",
    styleName: "customized_view_options",
    popover: {

        placement: "bottomL",
        trigger: "manual",
        imageUrl: E.default,
        text: ResourceManager.getString("plugin_customized_viewoptions_popup"),
        showBtn: !0,
        onBtnClick: function() {

            a.ModelingMsgHandler.setNotShowViewOptionsPopUp()
        },
    onBind: function(t) {

        t  &&  (e ? a.UI.viewOptionsCeilingPopUp = t : a.UI.viewOptionsPopUp = t)
    }
},
submenu: [{

        type: "button",
        icon: "hs_toolbar_xianshishangci",
        isShowIcon: !0,
        label: ResourceManager.getString("toolbar_toggleShowRecentHide"),
        name: "plugin_customized_toolbar_toggleShowRecentHide",
        hotkey: {

            win: "shift+h",
            mac: "shift+h"
        },
    registerHotkey: !1,
    onclick: function() {

        a.UI.postUIMessage("command.showRecentHide", "start")
    }
},
{

    type: "button",
    icon: "hs_toolbar_xianshisuoyou",
    isShowIcon: !0,
    label: ResourceManager.getString("toolbar_toggleShowAll"),
    name: "plugin_customized_toolbar_toggleShowAll",
    hotkey: {

        win: "ctrl+shift+h",
        mac: "meta+shift+h"
    },
registerHotkey: !1,
onclick: function() {

    a.UI.postUIMessage("command.showAll", "start")
}
},
{

    name: "plugin_customized_toolbar_toggleShowBackgroundContent",
    type: "checkbox",
    label: ResourceManager.getString("plugin_customized_toolbar_toggleShowBackgroundContent"),
    isChecked: !1,
    onchange: function(e) {

        a.UI.postUIMessage("command.toggleShowBackgroundContent", "start", {

            show: e
        })
}
},
{

    type: "checkbox",
    name: "plugin_customized_toolbar_hideBackground",
    label: ResourceManager.getString("plugin_customized_toolbar_hideBackground"),
    hotkey: {

        win: "H",
        mac: "H"
    },
onchange: function(e) {

    a.UI.postUIMessage("command.hideBackground", "start", {

        hide: !e
    })
}
}]
},
{

    order: 6,
    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_selection"),
    name: "plugin_customized_toolbar_selection",
    group: "group01",
    icon: "hs_toolbar_xuanze1",
    lineType: "second",
    hotkey: {

        win: "V",
        mac: "V"
    },
onclick: function() {

    a.UI.postUIMessage("command.selection", "start")
}
},
{

    order: 20,
    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_line"),
    name: "plugin_customized_toolbar_line",
    group: "left",
    lineType: "second",
    showIcon: !0,
    icon: "hs_toolbar_zhixian",
    hotkey: {

        win: "L",
        mac: "L"
    },
onclick: function() {

    a.UI.postUIMessage("command.line", "start"),
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "customized_line_event")
}
},
{

    order: 24,
    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_arch"),
    name: "plugin_customized_toolbar_arch",
    group: "left",
    lineType: "second",
    icon: "hs_toolbar_yuanhu",
    hotkey: {

        win: "K",
        mac: "K"
    },
onclick: function() {

    a.UI.postUIMessage("command.arch", "start"),
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "customized_arch_event")
}
},
{

    order: 28,
    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_fillet"),
    name: "plugin_customized_toolbar_fillet",
    group: "left",
    lineType: "second",
    icon: "hs_toolbar_daojiao",
    hotkey: {

        win: "F",
        mac: "F"
    },
onclick: function() {

    a.UI.postUIMessage("command.fillet", "start"),
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "customized_fillet_event")
}
},
{

    name: "toolBar_root_divider1",
    type: "divider",
    order: 32,
    group: "left",
    lineType: "second"
},
{

    order: 36,
    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_rect"),
    name: "plugin_customized_toolbar_rect",
    group: "left",
    lineType: "second",
    icon: "hs_toolbar_fangxing",
    hotkey: {

        win: "R",
        mac: "R"
    },
onclick: function() {

    a.UI.postUIMessage("command.rect", "start"),
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "customized_rect_event")
}
},
{

    order: 40,
    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_circle"),
    name: "plugin_customized_toolbar_circle",
    group: "left",
    lineType: "second",
    icon: "hs_toolbar_yuan",
    hotkey: {

        win: "C",
        mac: "C"
    },
onclick: function() {

    a.UI.postUIMessage("command.circle", "start"),
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "customized_circle_event")
}
},
{

    order: 44,
    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_ellipse"),
    name: "plugin_customized_toolbar_ellipse",
    group: "left",
    lineType: "second",
    icon: "hs_toolbar_tuoyuan",
    styleName: "add_add_width",
    hotkey: {

        win: "ctrl+E",
        mac: "meta+E"
    },
onclick: function() {

    a.UI.postUIMessage("command.ellipse", "start"),
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "customized_ellipse_event")
}
},
{

    order: 48,
    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_polygon"),
    name: "plugin_customized_toolbar_polygon",
    group: "left",
    lineType: "second",
    icon: "hs_toolbar_duobianxing",
    hotkey: {

        win: "Y",
        mac: "Y"
    },
onclick: function() {

    a.UI.postUIMessage("command.polygon", "start"),
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "customized_polygon_event")
}
},
{

    name: "toolBar_root_divider2",
    type: "divider",
    order: 52,
    group: "left",
    lineType: "second"
},
{

    order: 56,
    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_cadimport"),
    name: "plugin_customized_toolbar_cadimport",
    group: "left",
    lineType: "second",
    icon: "hs_toolbar_daoru",
    onclick: function() {

        a.ModelingMsgHandler.isCadImportClick = !0,
        a.ModelingMsgHandler.isShowCadImportLiveHint ? a.UI.showLiveHint(ResourceManager.getString("customized_cad_face_choose"), 1e5) : (this.showCadUploadPopup(), a.ModelingMsgHandler.isCadImportClick = !1),
        a.UI.postUIMessage("command.cad", "changeToSelectionTool")
    }.bind(this)
},
{

    order: 60,
    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_extrusion"),
    name: "plugin_customized_toolbar_extrusion",
    group: "medium",
    lineType: "second",
    icon: "hs_toolbar_lashen",
    hotkey: {

        win: "P",
        mac: "P"
    },
onclick: function() {

    a.UI.postUIMessage("command.extrusion", "start"),
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "customized_model_extrude_event")
}
},
{

    order: 64,
    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_offset"),
    name: "plugin_customized_toolbar_offset",
    group: "medium",
    lineType: "second",
    icon: "hs_toolbar_pianyi",
    hotkey: {

        win: "O",
        mac: "O"
    },
onclick: function() {

    a.UI.postUIMessage("command.offset", "start"),
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "customized_model_offset_event")
}
},
{

    order: 68,
    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_sweep"),
    name: "plugin_customized_toolbar_sweep",
    group: "medium",
    lineType: "second",
    hotkey: {

        win: "ctrl+S",
        mac: "meta+S"
    },
icon: "hs_toolbar_saolue1",
styleName: "add_add_width",
onclick: function() {

    a.UI.postUIMessage("command.sweep", "start"),
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "customized_model_sweep_event")
}
},
{

    order: 72,
    type: "folder",
    label: ResourceManager.getString("plugin_customized_toolbar_raid"),
    name: "plugin_customized_toolbar_raid",
    group: "medium",
    lineType: "second",
    icon: "hs_toolbar_xianxingzhenlie",
    submenu: [{

            type: "button",
            label: ResourceManager.getString("plugin_customized_toolbar_lineraid"),
            name: "plugin_customized_toolbar_lineraid",
            icon: "hs_toolbar_xianxingzhenlie",
            onclick: function() {

                a.UI.postUIMessage("command.lineraid", "start"),
                HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "customized_model_lineraid_event")
            }
    },
{

    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_radioraid"),
    name: "plugin_customized_toolbar_radioraid",
    icon: "hs_toolbar_yuanhuzhenlie",
    onclick: function() {

        a.UI.postUIMessage("command.radioraid", "start"),
        HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "customized_model_radioraid_event")
    }
}]
},
{

    order: 76,
    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_move"),
    name: "plugin_customized_toolbar_move",
    group: "medium",
    lineType: "second",
    icon: "hs_toolbar_yidong",
    hotkey: {

        win: "M",
        mac: "M"
    },
onclick: function() {

    a.UI.postUIMessage("command.move", "start", {
    })
}
},
{

    order: 80,
    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_rotate"),
    name: "plugin_customized_toolbar_rotate",
    group: "medium",
    lineType: "second",
    icon: "hs_toolbar_xuanzhuan",
    hotkey: {

        win: "ctrl+o",
        mac: "meta+o"
    },
customTip: new x.default,
onclick: function() {

    a.UI.postUIMessage("command.rotate", "start")
}
},
{

    order: 81,
    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_text"),
    name: "plugin_customized_toolbar_text",
    group: "medium",
    lineType: "second",
    icon: "hs_toolbar_wenzi",
    onclick: function() {

        HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "customized_add_text_event"),
        a.UI.postUIMessage("command.text", "start")
    }
},
{

    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_molding"),
    name: "plugin_customized_toolbar_molding",
    group: "right",
    lineType: "second",
    icon: "hs_toolbar_xiantiao",
    onclick: function() {

        var e = HSApp.App.getApp();
        Promise.all([e.catalogManager.getDefaultItem(HSCatalog.DefaultItemTypeEnum.Cornice), e.catalogManager.getDefaultItem(HSCatalog.DefaultItemTypeEnum.PaintMaterial)]).then((function(e) {

            var t = a.ModelingMsgHandler._createMoldingMsgData(e[0], [e[1]]);
            a.UI.postUIMessage("command.molding", "start", {

                data: t
            })
    }))
}
},
{

    order: 88,
    type: "folder",
    label: ResourceManager.getString("plugin_customized_toolbar_lightslot"),
    name: "plugin_customized_toolbar_lightslot",
    group: "right",
    lineType: "second",
    icon: "hs_toolbar_dengdai",
    submenu: [{

            type: "button",
            label: ResourceManager.getString("plugin_customized_toolbar_lightband"),
            name: "plugin_customized_toolbar_lightband",
            onclick: function() {

                a.UI.postUIMessage("command.lightband", "start"),
                HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "customized_model_lightband_event")
            }
    },
{

    order: 92,
    type: "button",
    label: ResourceManager.getString("plugin_customized_toolbar_lightslot_automatic"),
    name: "plugin_customized_toolbar_lightslot_automatic",
    onclick: function() {

        a.UI.postUIMessage("command.lightslot", "start", {

            data: a.ModelingMsgHandler._getLightSlotMsgData()
        }),
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "customized_model_lightslot_event")
}
}]
}]
},
createWebcadToolbar: function() {

    var e,
    t = this.toolbarPlugin = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar);
    e = this._getToolbarItems(!1);
    var n = this._getToolbarItems(!0);
    t.addToolbar("webcad", e),
    t.addToolbar("webcad-ceiling", n),
    this.customizedModelingToolbar = {

        getItem: function(e) {

            return t.getItem(e, "webcad")
        }
}
},
getActiveToolbarName: function() {

    return !this._contentType  ||  this._contentType  ! ==   HSCatalog.ContentTypeEnum.CustomizedCeiling  &&  this._contentType  ! ==   HSCatalog.ContentTypeEnum.SmartCustomizedCeiling ? "webcad" : "webcad-ceiling"
},
getViewOptionsPopUpInst: function() {

    return !this._contentType  ||  this._contentType  ! ==   HSCatalog.ContentTypeEnum.CustomizedCeiling  &&  this._contentType  ! ==   HSCatalog.ContentTypeEnum.SmartCustomizedCeiling ? a.UI.viewOptionsPopUp : a.UI.viewOptionsCeilingPopUp
},
hideCatalog: function() {

    this.catalogPlugin.closeIndependent(),
    this.catalogPlugin.hideCatalog()
},
closeIndependent: function() {

    this.catalogPlugin.closeIndependent()
},
disableToolbarItem: function(e) {

    this.customizedModelingToolbar.getItem(e)  &&  (this.customizedModelingToolbar.getItem(e).disable(), this.customizedModelingToolbar.getItem(e).enabled = !1)
},
enableToolbarItem: function(e) {

    this.customizedModelingToolbar.getItem(e)  &&  (this.customizedModelingToolbar.getItem(e).enable(), this.customizedModelingToolbar.getItem(e).enabled = !0)
},
enableLightSlotItems: function() {

    ["plugin_customized_toolbar_lightslot/plugin_customized_toolbar_lightslot_automatic"].forEach((function(e) {

        a.UI.enableToolbarItem(e)
    }))
},
markToolbarItemAsNew: function(e) {

    this.customizedModelingToolbar.getItem(e).addBadge({

        icon: "plugin/toolbar/res/ImgToolBar/new_diy.svg",
        showDotOnParents: !0
    })
},
showCustomizedModelingToolbar: function() {

    var e = !this._contentType  ||  this._contentType  ! ==   HSCatalog.ContentTypeEnum.CustomizedCeiling  &&  this._contentType  ! ==   HSCatalog.ContentTypeEnum.SmartCustomizedCeiling ? "webcad" : "webcad-ceiling";
    this.toolbarPlugin.activateToolbar(e);
    var t = this.toolbarPlugin;
    this.customizedModelingToolbar = {

        getItem: function(n) {

            return t.getItem(n, e)
        }
},
this.customizedModelingToolbar.getItem("plugin_customized_toolbar_viewOptions/plugin_customized_toolbar_hideBackground").setChecked(!0),
this.customizedModelingToolbar.getItem("plugin_customized_toolbar_viewOptions/plugin_customized_toolbar_hideBackground").isChecked = !0,
this.disableToolbarItem("plugin_customized_toolbar_assistant/plugin_customized_toolbar_flip"),
this.disableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_copy"),
this.disableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_duplicate"),
this.disableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_hide"),
this.disableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_delete"),
this.disableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_group"),
this.disableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_ungroup")
},
isModelingCeiling: function() {

    return !1
},
postMessageToModeling: function(e) {

    XD.postMessage(JSON.stringify(e), HSApp.Config.CUSTOMIZED_MODELING_HOST, document.getElementById("webcadFrame").contentWindow)
},
postModelingMessage: function() {

    return this._postNgModelingMessage()
},
setCameraFitItems: function(e, t) {

    var n = "plugin_customizedmodeling_view",
    o = "plugin_customizedmodeling_view/fit_command";
    t ? a.UI.disableToolbarItem(n) : a.UI.enableToolbarItem(n),
    e ? a.UI.disableToolbarItem(o) : a.UI.enableToolbarItem(o)
},
_getDIYMessageInfo: function() {

    var e = {

        tag: "none",
        floor: void 0,
        face: void 0,
        ceiling: void 0
    };
if (!this._modelingHost) return e;
var t = HSApp.App.getApp();
if (this._modelingHost instanceof HSCore.Model.Floor) e.tag = this._contentType   == =  HSCatalog.ContentTypeEnum.CustomizedCeiling  ||  this._contentType   == =  HSCatalog.ContentTypeEnum.SmartCustomizedCeiling ? "ceiling" : "floor",
e.face = this._modelingHost;
else if (this._modelingHost instanceof HSCore.Model.Ceiling) {

    e.tag = this._contentType   == =  HSCatalog.ContentTypeEnum.CustomizedCeiling  ||  this._contentType   == =  HSCatalog.ContentTypeEnum.SmartCustomizedCeiling ? "ceiling" : "floor";
    var n = this.getFloorsByFace(this._modelingHost);
    n.length > 0  &&  (e.face = n[0]),
    e.ceiling = this._modelingHost
} else if (this._modelingHost instanceof HSCore.Model.Face)
if (this._modelingHost.getFirstParent() instanceof HSCore.Model.Slab) {

    e.tag = this._contentType   == =  HSCatalog.ContentTypeEnum.CustomizedCeiling  ||  this._contentType   == =  HSCatalog.ContentTypeEnum.SmartCustomizedCeiling ? "ceiling" : "floor";
    var o = t.geometryManager.getFaceRoomInfo(this._modelingHost);
    if (o) e.face = o.floor;
    else {

        var i = this.getFloorsByFace(this._modelingHost);
        i.length > 0  &&  (e.face = i[0])
    }
} else e.face = this._modelingHost,
e.tag = "wall";
else if (this._modelingHost.instanceOf(HSConstants.ModelClass.NgWall)) {

    var r = a.Handler.entity;
    if (r) e.face = HSCore.Util.Face.findNearestWallFace(this._modelingHost, new THREE.Vector3(r.x, r.y, r.z));
    else if (this._floorFace) {

        var l = t.geometryManager.getFaceRoomInfo(this._floorFace);
        if (l  &&  l.wallFaces  &&  l.wallFaces.faces) {

            var s = l.wallFaces.faces.map((function(e) {

                return e.id  ||  e.ID
            }));
        Object.values(this._modelingHost.children).forEach((function(t) {

            var n = t.id  ||  t.ID; - 1  ! ==   s.indexOf(n)  &&  (e.face = t)
        }))
}
}
e.tag = "wall"
}
return e.floor = e.face,
e.floor  &&  e.floor instanceof HSCore.Model.Face  &&  (e.floor = HSCore.Util.Wall.getFloorWallFaceIn(e.face)),
e
},
_getNgContentsInfoInRoom: function() {

    var e = [],
    t = HSApp.App.getApp().geometryManager,
    n = a.Handler.entity,
    o = [],
    i = this._getDIYMessageInfo();
    if (!i) return e;
    var r = i.floor,
    l = i.ceiling;
    if (r  ||  l) {

        var s = HSCore.Util.Layer.getEntityLayer(r  ||  l);
        if (!s) return e;
        var c = HSCore.Util.Layer.getAltitude(s);
        ! function(e) {

            var t = HSCore.Util.Face.findWallsLoopWithFloor(e);
            t  &&  (o = o.concat(t.faces))
        }(r  ||  l);
    var d = {
    },
u = function(e, n) {

    var a = {

        objects: [],
        meshDefs: []
    },
o = e.getHost() ? e.getHost().id : "";
n  &&  (o = n);
var i = function(e) {

    var n = function(e, t) {

        e.forEach((function(e) {

            t instanceof HSCore.Model.CustomizedModel  ||  (e.XLength = t.XLength, e.YLength = t.YLength, e.ZLength = t.ZLength)
        }))
},
o = t.getGraphicsData(e.id);
return o ? (e instanceof HSCore.Model.PAssembly  ||  e instanceof HSCore.Model.PContent ? (n(o.objects, e), a.objects = a.objects.concat(o.objects), a.meshDefs = a.meshDefs.concat(o.meshDefs), Object.values(e.children).forEach((function(e) {

    var t = i(e)  ||  {

        objects: [],
        meshDefs: []
    };
n(t.objects, e), a.objects = a.objects.concat(t.objects), a.meshDefs = a.meshDefs.concat(t.meshDefs)
}))) : (n(o.objects, e), a.objects = a.objects.concat(o.objects), a.meshDefs = a.meshDefs.concat(o.meshDefs)), o) : {

objects: [],
meshDefs: []
}
};
i(e);
var r = {
},
l = a.objects.filter((function(e) {

    return !(!e.graphicsPath  ||  r[e.graphicsPath]  ||  (r[e.graphicsPath] = !0, 0))
})),
s = a.meshDefs.filter((function(e) {

    return !(!e.meshKey  ||  r[e.meshKey]  ||  (r[e.meshKey] = !0, 0))
}));
return l.forEach((function(e) {

    var t = (new THREE.Matrix4).makeTranslation(0, 0, -c);
    HSCore.Util.Transform.convertMatrixUnit(t), e.matrixWorld = (new THREE.Matrix4).multiplyMatrices(t, e.matrixWorld)
})),
{

    graphicsData: {

        objects: l,
        meshDefs: s
    },
parentID: o
}
};
return Object.values(s.contents).forEach((function(t) {

    n  &&  t.id   == =  n.id  ||  d[t.id]  ||  !HSCore.Util.Room.isContentInRoom(t, r  ||  l)  ||  (e.push(u(t)), d[t.id] = t)
})),
o.forEach((function(t) {

    var a = t.getFirstParent();
    a  &&  Object.values(a.openings).forEach((function(t) {

        n  &&  t.id   == =  n.id  ||  d[t.id]  ||  t instanceof HSCore.Model.Parametrization.WindowHole  ||  (e.push(u(t)), d[t.id] = t)
    }))
})),
e
}
},
getFloorsByFace: function(e) {

    var t = HSApp.App.getApp().geometryManager.getFaceWallLoopInfo(e);
    return t ? t.floors.slice() : []
},
getMixPaintInfo: function(e) {

    var t;
    if (e) {

        if (HSCore.Util.PaintMaterial.isMixPaintMaterial(e)) {

            var n = HSCore.Util.PaintMaterial.getMixPaintMaterialPaintData(e);
            if (!n) return;
            if (!(t = JSON.parse(JSON.stringify(n, (function(e, t) {

                return t instanceof HSCore.Material.MaterialData ? t.toJson() : t
            }))).data)) return;
        var a = HSApp.App.getApp(),
        o = a.materialManager,
        i = a.geometryManager,
        r = t.paints;
        if (r) {

            r.forEach((function(e) {

                e.path  &&  e.path.length ? (THREE.ShapeUtils.isClockWise(e.path)  ||  (e.path = e.path.reverse()), e.uvBasePoint = new THREE.Vector2(e.path[0].x, e.path[0].y), o.getIsRectangleFromMaterialData(e.material)  ||  (e = i.getPinhuaPaintsData(e), THREE.ShapeUtils.isClockWise(e.path)  ||  (e.path = e.path.reverse()))) : console.assert(!1, "invalid paint path.")
            }));
        var l = [];
        r.forEach((function(e, t) {

            0  ! ==   t  &&  e.grid  ||  l.push(e)
        })),
    t.paints = l
}
}
return t
}
},
_postNgModelingMessage: function() {

    var e = this,
    t = "none",
    o = a.Handler.entity,
    i = [],
    r = {
    },
l = Date.now();
try {

    var s,
    c;
    !(s = o ? HSCore.Util.Room.getRoomContentIn(o) : void 0)  &&  this._modelingHost  &&  (this._modelingHost instanceof HSCore.Model.Floor ? s = this._modelingHost : this._modelingHost instanceof HSCore.Model.Ceiling  &&  ((i = this.getFloorsByFace(this._modelingHost)).length > 0  &&  (s = i[0]), c = this._modelingHost)),
    !c  &&  s  &&  (c = HSCore.Util.Floor.getFloorCeiling(s)),
    a.ModelingMsgHandler.currectRoomHeight = 0;
    var d = HSApp.App.getApp();
    d.geometryManager,
    this._modelingHost instanceof HSCore.Model.Floor  ||  this._modelingHost instanceof HSCore.Model.Ceiling ? t = this._contentType   == =  HSCatalog.ContentTypeEnum.CustomizedCeiling  ||  this._contentType   == =  HSCatalog.ContentTypeEnum.SmartCustomizedCeiling ? "ceiling" : "floor" : s  &&  (t = "floor"),
    r.toolTips = {

        DEFAULT_POINT: "",
        MIDDLE_POINT: ResourceManager.getString("plugin_customizedModeling_tooltip_middle_point"),
        EDGE_POINT: ResourceManager.getString("plugin_customizedModeling_tooltip_edge_point"),
        LINE_POINT: ResourceManager.getString("plugin_customizedModeling_tooltip_line_point"),
        FACE_POINT: ResourceManager.getString("plugin_customizedModeling_tooltip_face_point"),
        JOIN_POINT: ResourceManager.getString("plugin_customizedModeling_tooltip_join_point"),
        INFERENCE_POINT: ResourceManager.getString("plugin_customizedModeling_tooltip_inference_point"),
        X_RAY: ResourceManager.getString("plugin_customizedModeling_tooltip_inference_XRay_point"),
        Y_RAY: ResourceManager.getString("plugin_customizedModeling_tooltip_inference_YRay_point"),
        Z_RAY: ResourceManager.getString("plugin_customizedModeling_tooltip_inference_ZRay_point"),
        EXTENSION_LINE: ResourceManager.getString("plugin_customizedModeling_tooltip_extension_line"),
        CIRCLE_CENTER: ResourceManager.getString("plugin_customizedModeling_tooltip_circle_center"),
        CONTENT_CENTER: ResourceManager.getString("plugin_customizedModeling_tooltip_content_locating_point"),
        FOOT_POINT: ResourceManager.getString("plugin_customizedModeling_tooltip_foot_point"),
        GUIDELINE_POINT: ResourceManager.getString("plugin_customizedModeling_tooltip_guideline_point"),
        GUIDELINE_INTERSECTION_POINT: ResourceManager.getString("plugin_customizedModeling_tooltip_guideline_intersection_point")
    },
r.tag = t;
var u = {

    temperature: 4e3,
    intensity: HSCore.Model.MeshLight.defaultIntensity
},
p = this._getNgContentsInfoInRoom();
if (r.roomContents = p, r.selectedWallIndex = 0, void 0  ! ==   o) {

    r.state = "edit",
    r.rotate = o.rotation,
    r.translate = new THREE.Vector3(o.x, o.y, o.z);
    var g = HSApp.Util.Light.getContentRelateLayerLight(o);
    g  &&  (u.temperature = g.temperature, u.intensity = g.intensity)
} else r.state = "create";
r.document = o  &&  o.webCADDocument ? o.webCADDocument : {
},
r.lightBandSettings = u;
var f = s  ||  c,
h = HSCore.Util.Layer.getEntityLayer(f);
if ("none"  ! ==   t  &&  f  &&  h) {

    r.walls = [],
    a.ModelingMsgHandler.currectRoomHeight = h.height;
    var m = [];
    i.length > 1 ? i.forEach((function(t) {

        m.push(e.collectFloorOrCeilInfo(t))
    }), this) : s  &&  m.push(this.collectFloorOrCeilInfo(s)),
m = m.filter((function(e) {

    return !!e
})),
r.floorInfos = m,
c  &&  (r.ceilingInfo = this.collectFloorOrCeilInfo(c));
var y = function(e, t) {

    var n,
    a = 1e10;
    return t.forEach((function(t) {

        if (t.surfaceObj.surface.isPlane()) {

            var o = t.realPath[0].outer.map((function(e) {

                return e.getMidPt()
            })),
        i = 0,
        r = 0;
        o.forEach((function(e) {

            i  +=  e.x, r  +=  e.y
        })), i  /=  o.length, r  /=  o.length;
    var l = e.getMidPt(),
    s = (l.x - i) * (l.x - i) + (l.y - r) * (l.y - r);
    s < a  &&  (a = s, n = t)
}
})),
n
};
r.walls = [];
var _,
v = z(h.layerInfo.roomInfos);
try {

    for (v.s(); !(_ = v.n()).done;) {

        var C = _.value;
        if (new Set(C.ceilings.concat(C.floors)).has(f)) {

            for (var b = C.path.outer, S = function() {

                var t = b[w];
                if (!t.isLine2d()) return 1;
                var n = y(t, C.faces),
                a = n.realPath[0].outer.map((function(e) {

                    return e.getStartPt().z
                }));
            a.sort();
            var o = {

                ID: w.toString(),
                edgeID: w.toString(),
                drawInner: !0,
                drawOuter: !1,
                drawSide: !1,
                drawTop: !1,
                fpMaterialData: HSCore.Material.Util.getDIYMaterialDataFromMaterialEntity(n.getMaterial()),
                from: t.getStartPt().toXY(),
                to: t.getEndPt().toXY(),
                outerFrom: t.getStartPt().toXY(),
                outerTo: t.getEndPt().toXY(),
                height: a[a.length - 1] - a[0]
            },
        i = [],
        l = [],
        s = Object.values(n.openings);
        s.length > 0  &&  s.forEach((function(t) {

            var n = HSCore.Util.ProfileParser.parse(t.profile),
            a = t.XScale,
            o = t.ZScale;
            n.forEach((function(e) {

                e.x  *=  a, e.y  *=  o
            }));
        var r = {
        };
    r.loop = n, r.position = {

        x: t.x,
        y: t.y,
        z: t.z
    }, l.push(r);
var s = e.collectOpeningPocketInfo(t, n);
s  &&  i.push(s)
})), r.walls.push({

wall: o,
openingPockets: i,
openings: l
})
}, w = 0; w < b.length; w++) S();
break
}
}
} catch (e) {

v.e(e)
} finally {

v.f()
}
} else r.tag = "none",
t = "none";
"ceiling"  !=  t  &&  d.floorplan.forEachContent((function(e) {

    var t = e.contentType  ||  e.metadata.contentType;
    if ((t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedCeiling)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling))  &&  e.getParentRoom  &&  e.getParentRoom()   == =  f) {

        var n = {
        };
    n.rotate = e.rotation, n.translate = new THREE.Vector3(e.x, e.y, e.z), n.document = e.webCADDocument  ||  {
    }, r.diyCeilings  ||  (r.diyCeilings = []), r.diyCeilings.push(n)
}
})),
r.displayUnit = d.floorplan.displayLengthUnit,
r.displayPrecisionDigits = d.floorplan.displayLengthPrecisionDigits
} catch (e) {

n.g.DEBUG  &&  console.error("exception occurred!"),
HSApp.Util.EventTrack.instance().api("/action/CollectInfoBeforeEnterDIY", {

    success: !1,
    time: Date.now() - l,
    code: "ERROR",
    message: e,
    unique: !0
}),
r.tag = "none";
var I = "post NgModeling Message failed before enter diy";
HSApp.App.getApp().errorLogger.push(I, {

    errorStack: new Error(I),
    description: I,
    errorInfo: {

        info: e,
        path: {

            file: "homestyler-tools-web/web/plugin/customizedmodeling/ui.js",
            functionName: "_postNgModelingMessage()"
        }
}
})
}
r.PartnerConfig = HSApp.PartnerConfig;
var M = {

    name: "hs.room",
    action: "import"
};
return M.data = r,
this.postMessageToModeling(M),
!0
},
collectFloorOrCeilInfo: function(e) {

    var t = e.surfaceObj.surface,
    n = e.surfaceObj.sameDirWithSurface;
    if (HSCore.Paint.MaterialUtil.isRCP(e)  &&  (n = !n), e.realPath.length  &&  t.isPlane()) {

        var a = e.realPath[0].outer,
        o = 0,
        i = HSCore.Util.Layer.getEntityLayer(e),
        r = HSCore.Util.Layer.getAltitude(i);
        i  &&  (o = r, e instanceof HSCore.Model.Ceiling  &&  (o = r + i.height));
        var l = [],
        s = R.Plane.XOY();
        return a.forEach((function(e) {

            var t = s.getCurve2d(e),
            n = [t.getStartPt(), t.getEndPt()];
            t.isLine2d()  ||  (n = t.discrete()), n.pop(), n.forEach((function(e) {

                return l.push(e.toXY())
            }))
    })),
n  ||  l.reverse(),
{

    height: o,
    path2d: l,
    paintData: void 0,
    arcPaths: [],
    fpMaterialData: HSCore.Material.Util.getDIYMaterialDataFromMaterialEntity(e.getMaterial())
}
}
},
postUIMessage: function(e, t, n, a) {

    var o = {
    };
o.name = e,
o.action = t,
null  ==  n  &&  (n = {
}),
o.data = n,
this.postMessageToModeling(o),
a  ||  this.focusEditFrame()
},
focusEditFrame: function() {

    $(".editFrame").focus()
},
mergeWallInfo: function(e, t) {

    var n = .01,
    a = !1;
    return HSCore.Util.Math.isPointInLineSegment(t.wall.from, e.wall.from, e.wall.to, n)  &&  HSCore.Util.Math.isPointInLineSegment(e.wall.to, t.wall.from, t.wall.to, n) ? (e.wall.to = t.wall.to, e.wall.outerFrom = t.wall.outerFrom, a = !0) : HSCore.Util.Math.isPointInLineSegment(t.wall.to, e.wall.from, e.wall.to, n)  &&  HSCore.Util.Math.isPointInLineSegment(e.wall.from, t.wall.from, t.wall.to, n)  &&  (e.wall.from = t.wall.from, e.wall.outerTo = t.wall.outerTo, a = !0),
    a  &&  t.openings  &&  e.openings  &&  t.openings.forEach((function(t) {

        var n = e.wall.from,
        a = e.wall.to,
        o = new HSCore.Util.Math.Line(n.x, n.y, a.x, a.y).getClosestPoint(t.position.x, t.position.y);
        t.position.x = o.x, t.position.y = o.y, e.openings.push(t)
    })),
a
},
collectWallsInfoFromFace: function(e, t, n) {

    var a = this;
    if (e  &&  !(e.length  <=  0))
    for (var o = function(e) {

        var t = HSApp.App.getApp().geometryManager.getGeometryObject(e.id).provider.getFacePath(e);
        if ((!t  ||  t.length < 4)  &&  (t = e.getOuterLoopPolygon()), t) return t.filter((function(e) {

            return HSCore.Util.Math.isZero(e.z - t[0].z, .001)
        }))
}, i = 0; i < e.length; ++i) {

var r = e[i],
l = r.getFirstParent();
if (!l  &&  i < t.length  &&  (l = t[i]), l.instanceOf(HSConstants.ModelClass.NgWall)) {

    var s = o(r);
    if (s  &&  !(s.length < 2)) {

        var c = {

            wall: {
            }
    };
c.wall.from = {

    x: s[0].x,
    y: s[0].y
},
c.wall.to = {

    x: s[1].x,
    y: s[1].y
},
c.wall.outerFrom = {

    x: s[0].x,
    y: s[0].y
},
c.wall.outerTo = {

    x: s[1].x,
    y: s[1].y
},
c.wall.height = r.getUniqueParent().height3d,
c.wall.drawInner = !0,
c.wall.drawOuter = !1,
c.wall.drawSide = !1,
c.wall.drawTop = !1,
c.wall.ID = l.id,
c.wall.edgeID = l.id;
var d = r.material,
u = this.getMixPaintInfo(d);
c.wall.paintData = u;
var p = HSCore.Material.Util.getDIYMaterialDataFromMaterialEntity(d);
c.wall.fpMaterialData = p;
var g = !0,
f = r.getUniqueParent();
f.isFlagOn(HSCore.Model.WallFlagEnum.heightEditable)  &&  (c.wall.drawOuter = !0, c.wall.drawSide = !0, c.wall.drawTop = !0, g = !1),
g  &&  (c.openings = [], c.openingPockets = [], f.forEachOpening((function(e) {

    var t = HSCore.Util.ProfileParser.parse(e.profile),
    n = e.XScale,
    o = e.ZScale;
    t.forEach((function(e) {

        e.x  *=  n, e.y  *=  o
    }));
var i = {
};
i.loop = t, i.position = {

    x: e.x,
    y: e.y,
    z: e.z
}, c.openings.push(i);
var r = a.collectOpeningPocketInfo(e, t);
r  &&  c.openingPockets.push(r)
}), this)),
n.walls.push(c)
}
}
}
},
collectWallsInfo: function(e, t) {

    if (e  &&  !(e.length  <=  0)) {

        var n = [];
        e.forEach((function(e) {

            for (var a = !1, o = 0; o < n.length; o++)
            if (e   == =  n[o]) {

                a = !0;
                break
            }
        if (!a)
        if (HSCore.Util.Wall.isArcWall(e)) {

            n.push(e);
            var i = this.collectWallInfo(e);
            t.walls.push(i)
        } else {

        var r = this.getCoWallsInLine(e);
        if (!r  ||  r.length  <=  0) return;
        r.forEach((function(e) {

            if (n.push(e), HSCore.Util.Wall.isValidWall(e)) {

                var a = this.collectWallInfo(e);
                t.walls.push(a)
            }
    }), this)
}
}), this)
}
},
collectWallInfo: function(e) {

    var t = {
    },
n = HSCore.Util.Geometry.getWallGeometryInfo(e),
a = HSCore.Util.Geometry.getWallDimension(e);
if (!n  ||  !a) return t;
var o = n.innerFrom,
i = n.innerTo,
r = n.outerTo,
l = n.outerFrom;
if (t.wall = {
}, t.wall.from = {

x: o.x,
y: o.y
}, t.wall.to = {

x: i.x,
y: i.y
}, t.wall.outerFrom = {

x: l.x,
y: l.y
}, t.wall.outerTo = {

x: r.x,
y: r.y
}, t.wall.height = e.height3d, t.wall.drawInner = !0, t.wall.drawOuter = !1, t.wall.drawSide = !1, t.wall.drawTop = !1, t.wall.ID = e.id, t.wall.edgeID = e.id, HSCore.Util.Wall.isArcWall(e)) return t;
var s = !0;
if (e.isFlagOn(HSCore.Model.WallFlagEnum.heightEditable)  &&  (t.wall.drawOuter = !0, t.wall.drawSide = !0, t.wall.drawTop = !0, s = !1), s) {

    t.openings = [],
    t.openingPockets = [];
    var c = e.openings;
    for (var d in c) {

        var u = c[d],
        p = HSCore.Util.ProfileParser.parse(u.profile),
        g = u.XScale,
        f = u.ZScale;
        p.forEach((function(e) {

            e.x  *=  g, e.y  *=  f
        }));
    var h = {
    };
h.loop = p,
h.position = {

    x: u.x,
    y: u.y,
    z: u.z
},
t.openings.push(h);
var m = this.collectOpeningPocketInfo(u, p);
m  &&  t.openingPockets.push(m)
}
}
return t
},
collectOpeningPocketInfo: function(e, t) {

    if (t  &&  !(t.legnth  <=  0)) {

        if (e instanceof HSCore.Model.Opening) {

            var n = e.getPocket(),
            a = n ? n.XSize : 0;
            if (!a) return;
            var o = HSCore.Util.Collision.OffsetPolygon([t], a);
            t = o.length > 0 ? o[0] : [],
            e instanceof HSCore.Model.Hole  &&  t  &&  t.forEach((function(e) {

                e.y < 0  &&  (e.y = 0)
            }))
    } else {

    if (!(e instanceof HSCore.Model.Parametrization.WindowHole)) return;
    for (var i = void 0, r = 0, l = Object.values(e.parents); r < l.length; r++) {

        var s = l[r];
        if (s instanceof HSCore.Model.POrdinaryWindow) {

            i = s;
            break
        }
}
if (!i  ||  !i.showPocket) return;
var c = i.getWindowPockets();
if (!(c  &&  c.length > 0)) return;
var d = c[0] ? c[0].parameters.profileData.profileSizeX : 0;
if (!d) return;
var u = HSCore.Util.Collision.OffsetPolygon([t], d);
t = u.length > 0 ? u[0] : [];
var p = i.getWindowSills();
i.showSill  &&  p  &&  p.length > 0  &&  t  &&  t.forEach((function(e) {

    e.y < 0  &&  (e.y = 0)
}))
}
var g = {
};
return g.loop = t,
g.position = {

    x: e.x,
    y: e.y,
    z: e.z
},
g
}
},
collectFloorInfo: function(e, t, n) {

    var a = {
    };
if (!e) return a;
var o = HSCore.Util.Geometry.getPoints(e.floor);
if (!o  ||  !o.length) return a;
var i = [];
o.forEach((function(e) {

    var t = {

        x: e.x,
        y: e.y
    };
i.push(t)
})),
a.path2d = i,
a.height = 0;
var r = [];
return o.arcPaths.forEach((function(e) {

    var t = [];
    e.forEach((function(e) {

        e = {

            x: e.x,
            y: e.y
        }, t.push(e)
})), r.push(t)
})),
a.arcPaths = o.arcPaths,
a.fpMaterialData = t,
a.paintData = n,
a
},
collectCeilingInfo: function(e, t, n) {

    var a = {
    };
if (!e) return a;
var o = HSCore.Util.Geometry.getPoints(e.ceiling);
if (!o  ||  !o.length) return a;
var i = [];
return o.forEach((function(e) {

    var t = {

        x: e.x,
        y: e.y
    };
i.push(t)
})),
a.path2d = i,
a.height = t,
a.arcPaths = o.arcPaths,
a.fpMaterialData = n,
a
},
getAbsoluteUrl: function(e) {

    var t = document.createElement("A");
    return t.href = e,
    t.href
},
start2DCamera: function() {

    a.UI.postUIMessage("command.use2Dcamera", "start"),
    this.disableToolbarItem("plugin_customized_toolbar_viewOptions/plugin_customized_toolbar_hideBackground")
},
start3DCamera: function() {

    a.UI.postUIMessage("command.use3Dcamera", "start"),
    this.enableToolbarItem("plugin_customized_toolbar_viewOptions/plugin_customized_toolbar_hideBackground")
},
start2DProjection: function() {

    a.UI.postUIMessage("command.planeProjection", "start")
},
startOrthoCamera: function() {

    a.UI.postUIMessage("command.useOrthoCamera", "start"),
    this.enableToolbarItem("plugin_customized_toolbar_viewOptions/plugin_customized_toolbar_hideBackground")
},
homeCamera: function() {

    a.UI.postUIMessage("command.homeCamera", "start")
},
showLiveHint: function(e, t, n) {

    t = t  ||  5e3,
    LiveHint.show(e, t, n, {

        canclose: !0
    })
},
hideLiveHint: function() {

    LiveHint.hide()
},
showRoomChangeMsg: !0,
showModificationDoneHint: function(e) {

    var t = this;
    if (e  &&  this.showRoomChangeMsg) {

        var n = ResourceManager.getString("plugin_customizedmodeling_tip_modify_type_done_with_roomchange");
        LiveHint.show(n, void 0, (function() {

            t.showRoomChangeMsg = !1, LiveHint.hide()
        }), {

        canclose: !0
    })
} else {

var a = ResourceManager.getString("plugin_customizedmodeling_tip_modify_type_done");
this.showLiveHint(a)
}
},
showCeilingTooltip: function() {

    var e = HSApp.App.getApp();
    this._ceilingTooltipShown  ||  e.is3DViewActive()  ||  e.activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedModeling  ||  (this.userguidePlugin.showCardViewer({

        key: "planeviewmodeguide"
    }), this._ceilingTooltipShown = !0)
},
showHideTip: function() {

    l.default.create()
},
showCadUploadPopup: function() {

    s.default.show(this.postMessageToModeling)
},
hideCadUploadPopup: function() {

    s.default.destroy()
},
showOfflinePopup: function(e) {

    var t = !1,
    n = function() {

        var e = ResourceManager.getString("plugin_customizedModeling_offline_mes");
        return React.createElement("div", null, React.createElement("p", null, e))
    };
D.Modal.basic({

    title: ResourceManager.getString("plugin_customizedModeling_offline_title"),
    content: React.createElement(n, null),
    okButtonContent: ResourceManager.getString("notice_ok"),
    hideCancelButton: !0,
    onOk: function() {

        t  &&  e()
    },
checkbox: {

    checkboxText: ResourceManager.getString("hot_key_duplicate_content_no_tip"),
    callback: function(e) {

        t = !!e
    }
}
})
},
_mirrorBtnChange: function(e) {

    var t = document.getElementsByClassName(e)[0],
    n = document.getElementsByClassName("plugin_customizedModeling_property_mirror_z")[0];
    this._mirrorBtn  ||  (this._mirrorBtn = n.getElementsByClassName("imagebutton")[0]);
    var a = t.getElementsByClassName("imagebutton")[0];
    a  !=  this._mirrorBtn  &&  (this._mirrorBtn.style.border = "0px", this._mirrorBtn.style.backgroundColor = "transparent", a.style.border = "1px solid #3085c4", a.style.backgroundColor = "rgba(77, 155, 214, 0.15)", this._mirrorBtn = a)
},
showMenu: function(e) {

    var t = this.buildMenuItems();
    this.menuPlugin.showRightMenuBar({

        x: e.pageX,
        y: e.pageY
    }, t)
},
buildNewLeftMenuItems: function() {

    return this.buildNewLeftSelectionItems()
},
buildNewLeftSelectionItems: function() {

    var e = [];
    if ("command.selection"  ! ==   a.ModelingMsgHandler.activeCommand) return e;
    switch (a.ModelingMsgHandler.selectionType) {

        case a.ModelingMsgHandler.SelectionType.Line:
        a.ModelingMsgHandler.selectionData  &&  !a.ModelingMsgHandler.selectionData.isBackground  &&  e.push(this.deleteItem);
        break;
        case a.ModelingMsgHandler.SelectionType.Rect:
        a.ModelingMsgHandler.selectionData  &&  !a.ModelingMsgHandler.selectionData.isBackground  &&  (e.push(this.extrudeItem, this.offsetItem, this.duplicateItem), e.push(this.deleteItem, this.hideItem));
        break;
        case a.ModelingMsgHandler.SelectionType.Lightband:
        e.push(this.lightbandFlipItem, this.deleteItem);
        break;
        case a.ModelingMsgHandler.SelectionType.Content:
        case a.ModelingMsgHandler.SelectionType.Group:
        e.push(this.duplicateItem, this.deleteItem, this.hideItem);
        break;
        case a.ModelingMsgHandler.SelectionType.Molding:
        e.push(this.moldingFlip, this.moldingFlipNormal, this.deleteItem);
        break;
        case a.ModelingMsgHandler.SelectionType.GuideLine:
        var t = {

            label: ResourceManager.getString("plugin_customizedmodeling_clearguideline"),
            order: 500,
            id: "clear_guideline",
            src: A.default,
            onClick: function(e) {

                a.UI.postUIMessage("command.selection", "deleteAllGuideLines"),
                a.UI.focusEditFrame()
            }
    };
e.push(this.duplicateItem, this.deleteItem, t, this.hideItem);
break;
case a.ModelingMsgHandler.SelectionType.Mult:
a.ModelingMsgHandler.selectionData  &&  !a.ModelingMsgHandler.selectionData.allBackground  &&  (a.ModelingMsgHandler.selectionData.canGroup ? a.ModelingMsgHandler.selectionData.allEdge ? e.push(this.deleteItem) : e.push(this.duplicateItem, this.deleteItem) : e.push(this.deleteItem))
}
return e
},
buildMenuItems: function() {

    var e = this,
    t = [];
    this._in2DMode  &&  (t.push(this.returnTo3DItem), t.push({

        label: "",
        type: PropertyBarControlTypeEnum.divider
    }));
var n = {

    label: ResourceManager.getString("contextmenu_cancel"),
    id: "cancel_command",
    disable: !1,
    showHotKey: !0,
    onClick: function(t) {

        a.UI.postUIMessage("command.onKeyPassed", "escape", {
        }),
    e._inMirrorMode = !1
}
};
if ("command.measure"   == =  a.ModelingMsgHandler.activeCommand) t.push(n),
t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitmeasure"),
    id: "exit_measure",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.line"   == =  a.ModelingMsgHandler.activeCommand) t.push(n),
t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitline"),
    id: "exit_line",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.rect"   == =  a.ModelingMsgHandler.activeCommand) t.push(n),
t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitrect"),
    id: "exit_rect",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.arch"   == =  a.ModelingMsgHandler.activeCommand) t.push(n),
t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitarch"),
    id: "exit_arch",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.fillet"   == =  a.ModelingMsgHandler.activeCommand) t.push(n),
t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitfillet"),
    id: "exit_fillet",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.circle"   == =  a.ModelingMsgHandler.activeCommand) t.push(n),
t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitcircle"),
    id: "exit_circle",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.ellipse"   == =  a.ModelingMsgHandler.activeCommand) t.push(n),
t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitellipse"),
    id: "exit_ellipe",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.polygon"   == =  a.ModelingMsgHandler.activeCommand) t.push(n),
t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitpolygon"),
    id: "exit_polygon",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.rotate"   == =  a.ModelingMsgHandler.activeCommand) t.push(n),
t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitrotate"),
    id: "exit_circle",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.extrusion"   == =  a.ModelingMsgHandler.activeCommand) t.push(n),
t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitextrusion"),
    id: "exit_extrusion",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.offset"   == =  a.ModelingMsgHandler.activeCommand) t.push(n),
t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitoffset"),
    id: "exit_offset",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.sweep"   == =  a.ModelingMsgHandler.activeCommand) t.push(n),
t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitsweep"),
    id: "exit_sweep",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.move"   == =  a.ModelingMsgHandler.activeCommand) t.push(n),
t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitmove"),
    id: "exit_move",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.lightslot"   == =  a.ModelingMsgHandler.activeCommand) t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitlightslot"),
    id: "exit_lightslot",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.lightband"   == =  a.ModelingMsgHandler.activeCommand) t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitlightband"),
    id: "exit_lightband",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.lineraid"   == =  a.ModelingMsgHandler.activeCommand) t.push(n),
t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitlineraid"),
    id: "exit_lineraid",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.radioraid"   == =  a.ModelingMsgHandler.activeCommand) t.push(n),
t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitlineraid"),
    id: "exit_radioraid",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.molding"   == =  a.ModelingMsgHandler.activeCommand) t.push(n),
t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitmolding"),
    id: "exit_guideline",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.text"   == =  a.ModelingMsgHandler.activeCommand) t.push(n),
t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exittext"),
    id: "exit_text",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.guideline"   == =  a.ModelingMsgHandler.activeCommand) t.push(n),
t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitguideline"),
    id: "exit_guideline",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.rotateGuideline"   == =  a.ModelingMsgHandler.activeCommand) t.push(n),
t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitguideline"),
    id: "exit_guideline",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else if ("command.mirror"   == =  a.ModelingMsgHandler.activeCommand);
else if ("command.generateCeiling"   == =  a.ModelingMsgHandler.activeCommand) t.push(n),
t.push({

    label: ResourceManager.getString("plugin_customizedmodeling_exitAutoCeiling"),
    id: "exit_guideline",
    disable: !1,
    onClick: function(e) {

        a.UI.postUIMessage("command.exitcmd", "onexit", {
        })
}
});
else {

    if (a.ModelingMsgHandler.selectionType  ! ==   a.ModelingMsgHandler.SelectionType.Null) return this.buildSelectionItems();
    this._in2DMode  ||  t.push(this.showItems)
}
return t
},
buildSelectionItems: function() {

    var e = [];
    if (this._in2DMode  &&  (e.push(this.returnTo3DItem), e.push({

        label: "",
        type: PropertyBarControlTypeEnum.divider
    })), a.ModelingMsgHandler.selectionType   == =  a.ModelingMsgHandler.SelectionType.Line) e.push(this.deleteItem),
e.push({

    label: "",
    order: 405,
    type: PropertyBarControlTypeEnum.divider
}),
this._in2DMode  ||  (e.push(this.showItems), e.push({

    label: "",
    order: 450,
    type: PropertyBarControlTypeEnum.divider
}), e.push(this.viewItems));
else if (a.ModelingMsgHandler.selectionType   == =  a.ModelingMsgHandler.SelectionType.Rect) {

    if (a.ModelingMsgHandler.selectionData.isBackground  &&  !this._in2DMode) return e.push(this.showItems),
    e.push({

        label: "",
        order: 40,
        type: PropertyBarControlTypeEnum.divider
    }),
this._in2DMode  ||  e.push(this.planeProjectionItem),
e;
this._in2DMode  ||  (e.push(this.planeProjectionItem), e.push({

    label: "",
    order: 80,
    type: PropertyBarControlTypeEnum.divider
})),
a.ModelingMsgHandler.selectionData.isSnappingPlane ? e.push(this.cancelSnappingItems) : e.push(this.setSnappingItems),
e.push({

    label: "",
    order: 150,
    type: PropertyBarControlTypeEnum.divider
}),
e.push(this.duplicateItem),
e.push(this.hideItem),
e.push(this.deleteItem),
e.push({

    label: "",
    order: 405,
    type: PropertyBarControlTypeEnum.divider
}),
a.ModelingMsgHandler.mirrorEnable  &&  (e.push(this.mirrorItem), e.push({

    label: "",
    order: 407,
    type: PropertyBarControlTypeEnum.divider
})),
this._in2DMode  ||  (e.push(this.showItems), e.push({

    label: "",
    order: 450,
    type: PropertyBarControlTypeEnum.divider
})),
e.push({

    label: ResourceManager.getString("plugin_customizedModeling_select_groupcmd"),
    id: "group_command",
    order: 500,
    children: [{

            label: ResourceManager.getString("group_contextmenu_group_title"),
            name: "showgroup_command",
            src: C.default,
            hotkey: {

                win: "ctrl+g",
                mac: "meta+g"
            },
        registerHotkey: !1,
        onClick: function() {

            a.UI.postUIMessage("command.group", "group")
        }
}]
}),
this._in2DMode  ||  (e.push({

    label: "",
    order: 550,
    type: PropertyBarControlTypeEnum.divider
}), e.push(this.viewItems))
} else a.ModelingMsgHandler.selectionType   == =  a.ModelingMsgHandler.SelectionType.Lightband ? (e.push({

label: ResourceManager.getString("plugin_customizedModeling_lightband_flip"),
order: 100,
id: "lightband_flip_command",
src: S.default,
onClick: function(e) {

    a.UI.postUIMessage("hs.lightband", "flip"), a.UI.focusEditFrame()
}
}), e.push({

label: "",
order: 150,
type: PropertyBarControlTypeEnum.divider
}), e.push(this.deleteItem), e.push(this.hideItem), e.push({

label: "",
order: 405,
type: PropertyBarControlTypeEnum.divider
}), this._in2DMode  ||  (e.push(this.showItems), e.push({

label: "",
order: 450,
type: PropertyBarControlTypeEnum.divider
}), e.push(this.viewItems))) : a.ModelingMsgHandler.selectionType   == =  a.ModelingMsgHandler.SelectionType.LightSlot ? (e.push(this.hideItem), e.push(this.deleteItem), e.push(this.showItems), e.push(this.viewItems)) : a.ModelingMsgHandler.selectionType   == =  a.ModelingMsgHandler.SelectionType.Content ? (e.push(this.deleteItem), a.ModelingMsgHandler.mirrorEnable  &&  (e.push(this.mirrorItem), e.push({

label: "",
order: 407,
type: PropertyBarControlTypeEnum.divider
})), e.push(this.hideItem), e.push({

label: "",
order: 405,
type: PropertyBarControlTypeEnum.divider
}), this._in2DMode  ||  (e.push(this.showItems), e.push({

label: "",
order: 450,
type: PropertyBarControlTypeEnum.divider
}), e.push(this.viewItems))) : a.ModelingMsgHandler.selectionType   == =  a.ModelingMsgHandler.SelectionType.Text ? (e.push(this.duplicateItem), e.push(this.hideItem), e.push(this.deleteItem), e.push({

label: "",
order: 405,
type: PropertyBarControlTypeEnum.divider
}), this._in2DMode  ||  (e.push(this.showItems), e.push({

label: "",
order: 407,
type: PropertyBarControlTypeEnum.divider
}), e.push(this.viewItems))) : a.ModelingMsgHandler.selectionType   == =  a.ModelingMsgHandler.SelectionType.Group ? (e.push(this.duplicateItem), e.push(this.hideItem), e.push(this.deleteItem), a.ModelingMsgHandler.mirrorEnable  &&  (e.push(this.mirrorItem), e.push({

label: "",
order: 407,
type: PropertyBarControlTypeEnum.divider
})), e.push({

label: "",
order: 405,
type: PropertyBarControlTypeEnum.divider
}), this._in2DMode  ||  (e.push(this.showItems), e.push({

label: "",
order: 450,
type: PropertyBarControlTypeEnum.divider
})), e.push({

label: ResourceManager.getString("plugin_customizedModeling_select_groupcmd"),
id: "group_command",
order: 500,
children: [{

        label: ResourceManager.getString("plugin_customizedModeling_select_group_edit"),
        id: "groupedit_command",
        src: w.default,
        onClick: function(e) {

            a.UI.postUIMessage("command.group", "editGroup"), a.ModelingMsgHandler._isGroupEditMode = !0, a.ModelingMsgHandler._groupEditLevel++, a.UI.disableToolbarItem("plugin_customized_toolbar_exit")
        }
}, {

label: ResourceManager.getString("group_contextmenu_ungroup_title"),
name: "ungroup_command",
src: b.default,
hotkey: {

    win: "ctrl+shift+g",
    mac: "meta+shift+g"
},
registerHotkey: !1,
onClick: function() {

    a.UI.postUIMessage("command.group", "ungroup")
}
}]
}), this._in2DMode  ||  (e.push({

label: "",
order: 550,
type: PropertyBarControlTypeEnum.divider
}), e.push(this.viewItems))) : a.ModelingMsgHandler.selectionType   == =  a.ModelingMsgHandler.SelectionType.Molding ? (e.push({

label: ResourceManager.getString("plugin_customizedModeling_molding_flip"),
order: 200,
id: "molding_flip",
src: I.default,
onClick: function(e) {

    a.UI.postUIMessage("hs.molding", "flip"), a.UI.focusEditFrame()
}
}), e.push({

label: ResourceManager.getString("plugin_customizedModeling_molding_flipNormal"),
order: 210,
id: "molding_flipNormal",
src: M.default,
onClick: function(e) {

    a.UI.postUIMessage("hs.molding", "flipNormal"), a.UI.focusEditFrame()
}
}), e.push({

label: "",
order: 250,
type: PropertyBarControlTypeEnum.divider
}), e.push(this.hideItem), e.push(this.deleteItem), e.push({

label: "",
order: 405,
type: PropertyBarControlTypeEnum.divider
}), this._in2DMode  ||  (e.push(this.showItems), e.push({

label: "",
order: 450,
type: PropertyBarControlTypeEnum.divider
}), e.push(this.viewItems))) : a.ModelingMsgHandler.selectionType   == =  a.ModelingMsgHandler.SelectionType.GuideLine ? (e.push(this.hideItem), e.push(this.deleteItem), e.push({

label: ResourceManager.getString("plugin_customizedmodeling_clearguideline"),
order: 500,
id: "clear_guideline",
src: A.default,
onClick: function(e) {

    a.UI.postUIMessage("command.selection", "deleteAllGuideLines"), a.UI.focusEditFrame()
}
})) : a.ModelingMsgHandler.selectionType   == =  a.ModelingMsgHandler.SelectionType.Mult  &&  (a.ModelingMsgHandler.selectionData.allEdge  ||  (a.ModelingMsgHandler.selectionData.allFace  &&  (a.ModelingMsgHandler.selectionData.haveSnappingPlane ? e.push(this.cancelSnappingItems) : e.push(this.setSnappingItems)), e.push({

label: "",
order: 150,
type: PropertyBarControlTypeEnum.divider
}), e.push(this.duplicateItem), e.push(this.hideItem)), e.push(this.deleteItem), e.push({

label: "",
order: 405,
type: PropertyBarControlTypeEnum.divider
}), a.ModelingMsgHandler.mirrorEnable  &&  (e.push(this.mirrorItem), e.push({

label: "",
order: 407,
type: PropertyBarControlTypeEnum.divider
})), this._in2DMode  ||  (e.push(this.showItems), e.push({

label: "",
order: 450,
type: PropertyBarControlTypeEnum.divider
})), a.ModelingMsgHandler.selectionData.allEdge  ||  e.push({

label: ResourceManager.getString("plugin_customizedModeling_select_groupcmd"),
id: "group_command",
order: 500,
children: [{

        label: ResourceManager.getString("group_contextmenu_group_title"),
        name: "showgroup_command",
        src: C.default,
        hotkey: {

            win: "ctrl+g",
            mac: "meta+g"
        },
    registerHotkey: !1,
    onClick: function() {

        a.UI.postUIMessage("command.group", "group")
    }
}]
}), this._in2DMode  ||  e.push(this.viewItems));
return e
}
}
}
