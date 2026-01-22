/**
 * Module: module_230269
 * Original ID: 230269
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
Object.defineProperty(t, "ILeftMenuItem", {

    enumerable: !0,
    get: function() {

        return o.ILeftMenuItem
    }
}),
t.replace = t.lock = t.hide = t.getUploadGroupItem = t.getUnGroupItem = t.getSmartLayoutItem = t.getScaleItem = t.getReplaceItem = t.getLockItem = t.getHideItem = t.getGroupItem = t.getFlipItem = t.getFavoriteItem = t.getDuplicateItem = t.getDistributionItem = t.getDeleteItem = t.getArrayItem = t.getAlignItem = t.flip = t.favoriteRemove = t.favoriteAdd = t.duplicate = t.deleteItem = void 0;
var r = i(n(797560)),
o = n(82652),
s = n(635589),
l = n(903596),
u = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var r,
        o,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return s;
    if (r = t ? i : n) {

        if (r.has(e)) return r.get(e);
        r.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((o = (r = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (o.get  ||  o.set) ? r(s, l, o) : s[l] = e[l]);
return s
}(e, t)
}(n(460920)),
c = void 0;

function d(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function p(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? d(Object(n), !0).forEach((function(t) {

        (0, r.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : d(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var f = t.replace = {

    label: "group_contextmenu_replace_title",
    id: "replace",
    src: o.SvgMap.replace,
    order: 100,
    hotkey: {

        win: "x",
        mac: "x"
    },
registerHotkey: !0
},
h = t.flip = {

    label: "content_contextmenu_flip",
    id: "flip",
    src: o.SvgMap.flip,
    hideAfterClick: !1,
    order: 120,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode]
},
g = t.duplicate = {

    label: "toolBar_edit_duplicate",
    id: "duplicate",
    src: o.SvgMap.duplicate,
    order: 140,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode]
},
y = t.lock = {

    label: "content_contextmenu_display_title_lock",
    id: "lock",
    src: o.SvgMap.lock,
    order: 166,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    hideAfterClick: !1
},
v = {

    label: "content_contextmenu_display_title_unlock",
    id: "lock",
    src: o.SvgMap.unlock,
    order: 166,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    hideAfterClick: !1
},
m = t.hide = {

    label: "content_contextmenu_display_title_hide",
    id: "hide",
    src: o.SvgMap.hide,
    order: 150,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode]
},
S = t.deleteItem = {

    label: "content_contextmenu_dete_title",
    id: "delete",
    src: o.SvgMap.del,
    order: 145,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode]
},
C = t.favoriteAdd = {

    id: "favButton",
    type: PropertyBarControlTypeEnum.imageButton,
    src: o.SvgMap.favAdded,
    order: 162,
    label: "plugin_favoritelist_remove"
},
_ = t.favoriteRemove = {

    id: "favButton",
    type: PropertyBarControlTypeEnum.imageButton,
    src: o.SvgMap.favRemove,
    order: 162,
    label: "plugin_favoritelist_add"
};
t.getReplaceItem = function(e) {

    var t = e.entities;
    return p(p({
    }, f), {
}, {

disable: t.length > 1,
onClick: u.replaceEvent.bind(c, e)
})
},
t.getFlipItem = function(e) {

    return p(p({
    }, h), {
}, {

onClick: u.flipEvent.bind(c, e)
})
},
t.getDuplicateItem = function(e) {

    return p(p({
    }, g), {
}, {

onClick: u.duplicateEvent.bind(c, e)
})
},
t.getDeleteItem = function(e) {

    return p(p({
    }, S), {
}, {

onClick: u.deleteEvent.bind(c, e)
})
},
t.getLockItem = function(e) {

    var t = e.entities;
    return p(p({
    }, t[0]  &&  t[0].isFlagOn(s.HSCore.Model.EntityFlagEnum.freezed) ? v : y), {
}, {

stateReducer: function(e) {

    var n = t[0]  &&  t[0].isFlagOn(s.HSCore.Model.EntityFlagEnum.freezed) ? ResourceManager.getString("content_contextmenu_display_title_unlock") : ResourceManager.getString("content_contextmenu_display_title_lock"),
    i = t[0]  &&  t[0].isFlagOn(s.HSCore.Model.EntityFlagEnum.freezed) ? o.SvgMap.unlock : o.SvgMap.lock;
    return p(p({
    }, e), {
}, {

label: n,
src: i
})
},
onClick: u.lockEvent.bind(c, e)
})
},
t.getHideItem = function(e) {

    return p(p({
    }, m), {
}, {

onClick: u.hideEvent.bind(c, e)
})
},
t.getFavoriteItem = function(e) {

    var t = e.entities,
    n = e.seekId,
    i = void 0   == =  n ? t[0].seekId : n;
    return p(p({
    }, l.Utils.getFavoriteInfo(null  ==  t ? void 0 : t[0], i).favAddFlag ? C : _), {
}, {

disable: (null  ==  t ? void 0 : t.length) > 1,
onClick: u.favButtonEvent.bind(c, p(p({
}, e), {
}, {

seekId: i
}))
})
},
t.getUploadGroupItem = function(e) {

    var t = e.entities,
    n = e.app;
    return p(p({
    }, _), {
}, {

id: "uploadGroupButton",
onClick: function() {

    var e = ResourceManager.getString("group_size_too_large_livehint");
    t[0].XLength < 10  &&  t[0].YLength < 10  &&  t[0].ZLength < 10 ? n.pluginManager.getPlugin(HSFPConstants.PluginType.MyGroup).uploadGroup(t[0]) : LiveHint.show("".concat(e, " ").concat(10).concat(s.HSCore.Util.Unit.LengthUnitTypeEnum.meter), 1e3, void 0, {

        canclose: !0
    })
}
})
},
t.getArrayItem = function(e) {

    var t = e.entities,
    n = e.app,
    i = t[0],
    a = HSApp.Util.EventTrack.instance();
    return {

        label: ResourceManager.getString("toolBar_linear_array"),
        id: "array",
        src: o.SvgMap.array,
        order: 141,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode],
        children: [{

                label: ResourceManager.getString("toolBar_linear_array"),
                id: "linearArray",
                src: o.SvgMap.array,
                onClick: function(e) {

                    var r = s.HSCore.Util.Content.isCeilingLight(i) ? HSApp.View.ViewModeEnum.RCP : HSApp.View.ViewModeEnum.Plane;
                    n.primaryViewMode  ! ==   r  &&  (n.switchPrimaryViewMode(r, {
                    }), LiveHint.show(ResourceManager.getString("liveHint_linear_array_switchView"), 5e3));
                var o = n.cmdManager,
                l = {

                    position: {

                        x: e.clientX,
                        y: e.clientY
                    }
            },
        u = o.createCommand(HSFPConstants.CommandType.CmdContentArray, [t, l]);
        o.execute(u);
        var c = n.activeEnvironmentId;
        a.track(HSApp.Util.EventGroupEnum.Rightmenu, "2Dsketch_2D_array_event", {

            obj: ResourceManager.getString("mixpaint_paveBrickRegion"),
            env: c
        })
}
},
{

    label: ResourceManager.getString("plugin_leftmenu_arc_array"),
    id: "arcArray",
    src: "hs_toolbar_yuanhuzhenlie",
    onClick: function() {

        var e = s.HSCore.Util.Content.isCeilingLight(i) ? HSApp.View.ViewModeEnum.RCP : HSApp.View.ViewModeEnum.Plane;
        n.primaryViewMode  ! ==   e  &&  (n.switchPrimaryViewMode(e, {
        }), LiveHint.show(ResourceManager.getString("liveHint_arc_array_switchView"), 5e3));
    var r = n.cmdManager,
    o = r.createCommand(HSFPConstants.CommandType.CmdContentArcArray, t);
    r.execute(o),
    a.track(HSApp.Util.EventGroupEnum.Rightmenu, "arc_array_event", {
    })
}
}]
}
},
t.getDistributionItem = function(e) {

    var t,
    n = e.entities,
    i = e.app,
    a = e.is3D;
    return {

        id: "distribution",
        label: ResourceManager.getString("content_distance_distribution"),
        type: PropertyBarControlTypeEnum.imageButton,
        src: o.SvgMap.distributionContents,
        order: 145,
        disable: (null   == =  (t = n.filter((function(e) {

            return e instanceof s.HSCore.Model.Content
        })))  ||  void 0   == =  t ? void 0 : t.length)  <=  2  ||  a,
    children: [{

            id: "horizontalDistribution",
            label: ResourceManager.getString("content_horizontal_distance_distribution"),
            type: PropertyBarControlTypeEnum.imageButton,
            onClick: function() {

                var e = i.cmdManager,
                t = e.createCommand(HSFPConstants.CommandType.DistributionContents, [n, "x"]);
                e.execute(t),
                e.complete()
            }
    },
{

    id: "verticalDistribution",
    label: ResourceManager.getString("content_vertical_distance_distribution"),
    type: PropertyBarControlTypeEnum.imageButton,
    onClick: function() {

        var e = i.cmdManager,
        t = e.createCommand(HSFPConstants.CommandType.DistributionContents, [n, "y"]);
        e.execute(t),
        e.complete()
    }
}]
}
},
t.getGroupItem = function(e) {

    var t = e.entities;
    return {

        id: "groupButton",
        type: PropertyBarControlTypeEnum.imageButton,
        order: 10,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode],
        src: o.SvgMap.group,
        label: ResourceManager.getString("group_contextmenu_group_title"),
        disable: t.length < 2  ||  t.some((function(e) {

            return e instanceof s.HSCore.Model.NCustomizedParametricModel
        })),
    onClick: u.groupButtonEvent.bind(c, e)
}
},
t.getUnGroupItem = function(e) {

    var t = e.entities,
    n = e.app;
    return {

        id: "unGroupButton",
        type: PropertyBarControlTypeEnum.imageButton,
        src: o.SvgMap.ungroup,
        order: 113,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode],
        label: ResourceManager.getString("group_contextmenu_ungroup_title"),
        showHotKey: !0,
        onClick: function() {

            var e = n.cmdManager,
            i = e.createCommand(HSFPConstants.CommandType.RemoveGroup, [t[0]]);
            e.execute(i)
        }
}
},
t.getAlignItem = function(e) {

    var t,
    n,
    i,
    a = e.entities,
    r = e.app,
    l = HSFPConstants.Align,
    u = ResourceManager.getString("surface_align"),
    c = ResourceManager.getString("front_surface_align"),
    d = ResourceManager.getString("back_surface_align"),
    p = ResourceManager.getString("left_surface_align"),
    f = ResourceManager.getString("right_surface_align"),
    h = ResourceManager.getString("top_surface_align"),
    g = ResourceManager.getString("bottom_surface_align"),
    y = ResourceManager.getString("front_back_center_align"),
    v = ResourceManager.getString("front_back_surface_align"),
    m = ResourceManager.getString("left_right_center_align"),
    S = ResourceManager.getString("left_right_surface_align"),
    C = ResourceManager.getString("top_bottom_center_align"),
    _ = ResourceManager.getString("top_bottom_surface_align");
    if ((i = null   == =  (n = HSApp.App.getApp().getActive3DView())  ||  void 0   == =  n  ||  null   == =  (n = n.camera)  ||  void 0   == =  n ? void 0 : n.entity)  &&  i.type   == =  s.HSCore.Model.CameraTypeEnum.OrthView) t = [
        [
            [l.Left,
                p],
            [l.Top,
                h]
        ],
    [
        [l.Right,
            f],
        [l.Bottom,
            g]
    ],
[
    [l.CenterLeftRight,
        m],
    [l.CenterBottomTop,
        C]
],
[
    [l.AdaptLeftRight,
        S],
    [l.AdaptBottomTop,
        _]
]
];
else {

    var M = [
        [
            [l.Front,
                c],
            [l.Left,
                p],
            [l.Top,
                h]
        ],
    [
        [l.Back,
            d],
        [l.Right,
            f],
        [l.Bottom,
            g]
    ],
[
    [l.CenterFrontBack,
        y],
    [l.CenterLeftRight,
        m],
    [l.CenterBottomTop,
        C]
]
];
t = a.some((function(e) {

    return [HSConstants.ModelClass.DAssembly, HSConstants.ModelClass.DExtruding, HSConstants.ModelClass.DContent].includes(e.Class)
})) ? [].concat(M, [
[
    [l.AdaptFrontBack, v],
    [l.AdaptLeftRight, S],
    [l.AdaptBottomTop, _]
]
]) : M
}
var P = t.map((function(e) {

    return e.map((function(e) {

        return {

            label: e[1],
            onClick: function() {

                var t = e[0],
                n = r.cmdManager,
                i = n.createCommand(HSFPConstants.CommandType.CmdAlign, [a, t]);
                i  &&  n.execute(i)
            }
    }
}))
}));
return {

    label: u,
    src: o.SvgMap.align,
    order: 7,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    id: "align",
    children: P
}
},
t.getSmartLayoutItem = function(e) {

    var t = e.entities;
    return {

        label: ResourceManager.getString("customized_products_smart_accessories"),
        id: "customized_products_leftmenu_smartlayout",
        src: o.SvgMap.smartAccessoryLayoutLeftMenu,
        order: 144,
        disable: !l.Utils.smartAccessoryLayoutEnable(t),
        onClick: function() {

            l.Utils.isAllCustomIzedProducts(t)  ||  l.Utils.smartAccessoryLayout(t)
        },
    children: l.Utils.smartLayoutChildItems(t)
}
},
t.getScaleItem = function(e) {

    var t = e.entities,
    n = e.app;
    return {

        label: ResourceManager.getString("plugin_style_material_replace_card_scale"),
        order: 25,
        id: "content_scale",
        src: o.SvgMap.scale,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode],
        disable: t.length > 1  ||  !t[0].isScalable  ||  t[0].isFlagOn(s.HSCore.Model.EntityFlagEnum.freezed),
        onClick: function() {

            var e = HSApp.View.GizmoSelectionType.Scale;
            n.getActive3DView().gizmoManager.setSelectionType(e)
        }
}
}
}
