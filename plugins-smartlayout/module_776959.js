/**
 * Module: module_776959
 * Original ID: 776959
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(420799)),
i = o(n(684190)),
r = o(n(999944)),
l = n(215781),
s = o(n(775466)),
c = l.RightMenuStatus;
t.default = function() {

    return (0, r.default)((function e() {

        (0, i.default)(this, e)
    }), null, [{

        key: "setRightMenuStatusMap",
        value: function(e) {

            c = e
        }
}, {

key: "getRightMenuItem",
value: function(e, t) {

    var n, o = HSApp.App.getApp(),
    i = {

        defaultItems: [],
        customizedItems: []
    },
r = o.selectionManager.selected(),
l = this.getEditCase(o, r, e);
return (n = i.defaultItems).push.apply(n, (0, a.default)(this.getDefaultItems(o, r, l))), this.initCustomItems(o, i.customizedItems), t.dispatch(i), [].concat((0, a.default)(i.customizedItems), (0, a.default)(i.defaultItems))
}
}, {

key: "filpSubmenuItems",
value: function(e) {

    var t = HSApp.App.getApp().cmdManager;
    return [{

            label: ResourceManager.getString("content_contextmenu_flip_fp"),
            src: s.default.flipy,
            onClick: function() {

                var n = t.createCommand(HSFPConstants.CommandType.FlipOpening, [e, !0]);
                t.execute(n)
            }
    }, {

    label: ResourceManager.getString("content_contextmenu_flip_lr"),
    src: s.default.flipx,
    onClick: function() {

        var n = t.createCommand(HSFPConstants.CommandType.FlipOpening, [e, !1]);
        t.execute(n)
    }
}]
}
}, {

key: "getDefaultItems",
value: function(e, t, n) {

    var o = HSApp.Util.EventTrack.instance(),
    a = [{

            label: ResourceManager.getString("group_contextmenu_replace_title"),
            id: "replace",
            src: s.default.replace,
            order: 100,
            disable: !(n & l.RightMenuItems.REPLACE_FLAG)  ||  void 0,
            onClick: function() {

                o.track(HSApp.Util.EventGroupEnum.Rightmenu, "group_contextmenu_replace_title_event");
                var t = e.selectionManager.selected()[0],
                n = e.cmdManager;
                n.current  &&  n.cancel();
                var a = n.createCommand(HSFPConstants.CommandType.SmartReplaceContent, [t]);
                n.execute(a)
            }
    }, {

    label: "",
    order: 110,
    type: PropertyBarControlTypeEnum.divider
}, {

label: ResourceManager.getString("toolBar_edit_duplicate"),
id: "duplacate",
disable: !(n & l.RightMenuItems.DUPLACATE_FLAG)  ||  void 0,
src: s.default.duplicate,
order: 140,
onClick: function() {

    o.track(HSApp.Util.EventGroupEnum.Rightmenu, "toolBar_edit_duplicate_event");
    var t = e.cmdManager,
    n = t.createCommand(HSFPConstants.CommandType.Duplicate, [{
        }]);
t.execute(n)
}
}, {

label: t[0]  &&  t[0].isFlagOn(HSCore.Model.EntityFlagEnum.freezed) ? ResourceManager.getString("content_contextmenu_display_title_unlock") : ResourceManager.getString("content_contextmenu_display_title_lock"),
disable: !(n & l.RightMenuItems.LOCK_FLAG),
id: "lock",
src: t[0]  &&  t[0].isFlagOn(HSCore.Model.EntityFlagEnum.freezed) ? s.default.unlock : s.default.lock,
order: 145,
onClick: function() {

    var n = e.transManager,
    o = t.map((function(e) {

        return n.createRequest(HSConstants.RequestType.ChangeFlag, [e, HSCore.Model.EntityFlagEnum.freezed, !e.isFlagOn(HSCore.Model.EntityFlagEnum.freezed)])
    }), []),
a = n.createRequest(HSConstants.RequestType.Composite, [o]);
n.commit(a), e.selectionManager.unselectAll()
}
}, {

label: ResourceManager.getString("content_contextmenu_display_title_hide"),
disable: !(n & l.RightMenuItems.HIDE_FLAG)  ||  void 0,
id: "hide",
src: s.default.hide,
order: 150,
onClick: function() {

    o.track(HSApp.Util.EventGroupEnum.Rightmenu, "content_contextmenu_display_title_hide_event");
    var t = e.selectionManager.selected(),
    n = [];
    t.forEach((function(e) {

        e instanceof HSCore.Model.Face  &&  (e = e.getUniqueParent()), n.push(e)
    }));
var a = e.transManager,
i = n.map((function(e) {

    return a.createRequest(HSFPConstants.RequestType.DisplayContent, [e, !1])
}), []),
r = a.createRequest(HSConstants.RequestType.Composite, [i]);
a.commit(r)
}
}, {

label: ResourceManager.getString("toolbar_toggleShowAll"),
disable: !HSApp.Util.Entity.hasHiddenEntities(HSApp.App.getApp().floorplan),
id: "showall",
src: s.default.showAll,
order: 160,
onClick: function() {

    o.track(HSApp.Util.EventGroupEnum.Rightmenu, "toolbar_toggleShowAll");
    var e = HSApp.App.getApp().cmdManager,
    t = e.createCommand(HSFPConstants.CommandType.DisplayAllContent);
    e.execute(t)
}
}, {

label: "",
order: 165,
type: PropertyBarControlTypeEnum.divider
}, {

label: ResourceManager.getString("content_contextmenu_dete_title"),
id: "delete",
src: s.default.del,
order: 166,
disable: !(n & l.RightMenuItems.DELETE_FLAG)  ||  void 0,
onClick: function() {

    e.pluginManager.getPlugin(HSFPConstants.PluginType.UserInput).actions.deleteSelectedItems()
}
}, {

label: "",
order: 170,
type: PropertyBarControlTypeEnum.divider
}];
if (1   == =  t.length  &&  t[0].metadata) {

    var i, r = t[0].metadata,
    c = r.seekId,
    u = r.productType,
    d = r.categories,
    p = r.name;
    (e.is2DViewActive()  ||  e.is3DViewActive()  &&  u  ! ==   HSCatalog.ProductTypeEnum.Material)  &&  d  &&  d.length > 0  &&  (i = d[0], a.push({

        label: "",
        order: 161,
        type: PropertyBarControlTypeEnum.divider
    }), a.push(this.getFavItem(c, i, n)), a.push({

    label: "",
    order: 199,
    type: PropertyBarControlTypeEnum.divider
}), a.push(this.getReportItem(c, u, n, p)))
} else if ((t[0].instanceOf(HSConstants.ModelClass.NgWall)  ||  t[0] instanceof HSCore.Model.Floor)  &&  e.is3DViewActive()) {

var g = e.selectionManager.selected(!1)[0];
g.entity.instanceOf(HSConstants.ModelClass.NgWall) ? g.extOption = "" : g.extOption  &&  "ceiling"  ! ==   !g.extOption.face  ||  (g.extOption = {

    face: HSCore.Model.RoomSurfaceTypeEnum.floor
});
var m = e.pluginManager.getPlugin(HSFPConstants.PluginType.MaterialBrush).suckMaterialFromMesh(g).materialData,
h = m.seekId,
f = m.categoryId,
v = HSCore.Material.Manager.instance().getMetaData(h);
v  &&  !v.isUserProduct  &&  (a.push({

    label: "",
    order: 161,
    type: PropertyBarControlTypeEnum.divider
}), a.push(this.getFavItem(h, f, n))), a.push({

label: "",
order: 164,
type: PropertyBarControlTypeEnum.divider
}), a.push({

label: ResourceManager.getString("mixpaint_clearshape_material"),
id: "clearmaterial",
src: s.default.clearmaterial,
order: 165,
onClick: function() {

    HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.WallDecoration).handler.clearMaterial()
}
})
}
if (1   == =  t.length  &&  (t[0] instanceof HSCore.Model.Door  ||  t[0] instanceof HSCore.Model.Window  ||  function(e) {

    if (e instanceof HSCore.Model.Pocket) {

        var t = e.getHost();
        if (t instanceof HSCore.Model.Door  ||  t instanceof HSCore.Model.Window) return !0
    }
return !1
}(t[0]))) {

var y = t[0];
if (y instanceof HSCore.Model.Pocket) {

    var b = y.getHost();
    y = b
}
a.push({

    label: ResourceManager.getString("content_contextmenu_flip"),
    id: "flip",
    src: s.default.flip,
    order: 120,
    disable: !1,
    onClick: function() {

        return !1
    },
children: this.filpSubmenuItems(y)
})
} else a.push({

label: ResourceManager.getString("content_contextmenu_flip"),
id: "flip",
src: s.default.flip,
order: 120,
disable: !(n & l.RightMenuItems.MIRROR_FLAG)  ||  void 0,
onClick: function() {

    o.track(HSApp.Util.EventGroupEnum.Rightmenu, "content_contextmenu_flip_event");
    var e = HSApp.App.getApp(),
    t = e.cmdManager;
    t.current  &&  t.cancel();
    var n = e.selectionManager.selected();
    if (1   == =  n.length) {

        var a = n[0],
        i = a.instanceOf(HSConstants.ModelClass.NgGroup) ? HSFPConstants.CommandType.FlipGroup : HSFPConstants.CommandType.FlipContent,
        r = t.createCommand(i, [a]);
        t.execute(r);
        var l = ResourceManager.getString("content_contextmenu_flipcontent_livehint");
        1   == =  a.flip  &&  LiveHint.show(l, 3e3, (function() {

            LiveHint.hide()
        }))
}
}
});
if (1   == =  t.length) {

    var _, S = t[0],
    w = !1;
    if (S instanceof HSCore.Model.Door) w = !0, _ = HSConstants.ModelClass.NgDoor;
    else if (S instanceof HSCore.Model.Window) w = !0, _ = HSConstants.ModelClass.NgWindow;
    else if (S instanceof HSCore.Model.Pocket) {

        var C = S.getHost();
        C  &&  (S = C, C instanceof HSCore.Model.Door ? (w = !0, _ = HSConstants.ModelClass.NgDoor) : C instanceof HSCore.Model.Window  &&  (w = !0, _ = HSConstants.ModelClass.NgWindow))
    }
if (w) {

    var k, x;
    switch (_) {

        case HSConstants.ModelClass.NgDoor:
        k = "plugin_contentstyler_apply_to_other_door", x = s.default.replaceDoor;
        break;
        case HSConstants.ModelClass.NgWindow:
        k = "plugin_contentstyler_apply_to_other_window", x = s.default.replaceWindow
    }
a.push({

    label: ResourceManager.getString(k),
    id: "applystyle",
    src: x,
    order: 105,
    disable: !1,
    onClick: function() {

        var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ContentStyler);
        e  &&  e.startStyler(S)
    }
})
}
}
return a
}
}, {

key: "getFavItem",
value: function(e, t, n) {

    var o = HSApp.App.getApp(),
    a = s.default.favRemove,
    i = !0,
    r = ResourceManager.getString("plugin_favoritelist_add"),
    c = o.pluginManager.getPlugin(HSFPConstants.PluginType.Favorite);
    o.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
    return adskUser.sid  &&  c.getFavoritesData().has(e)  &&  (a = s.default.favAdded, r = ResourceManager.getString("plugin_favoritelist_remove"), i = !1), {

        id: "favButton",
        type: PropertyBarControlTypeEnum.imageButton,
        src: a,
        order: 162,
        disable: !(n & l.RightMenuItems.FAVORITE_FLAG)  ||  void 0,
        label: r,
        onClick: function() {

            adskUser.sid ? i ? c.showPopupGroupPanel(e, t) : c.removeFavorite(e).then((function() {

                LiveHint.show(ResourceManager.getString("plugin_favoritelist_remove_success"), 2500, void 0, {

                    canclose: !0,
                    status: LiveHint.statusEnum.completed
                })
        })) : adskUser.openLoginWindow()
}
}
}
}, {

key: "getReportItem",
value: function(e, t, n, o) {

    var a = HSApp.App.getApp(),
    i = a.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
    return {

        id: "reportButton",
        type: PropertyBarControlTypeEnum.imageButton,
        src: s.default.report,
        order: 200,
        disable: !(n & l.RightMenuItems.REPORT_FLAG)  ||  void 0,
        label: ResourceManager.getString("report_panel_reportpanel_model_report"),
        onClick: function() {

            i.closeIndependent(), a.pluginManager.getPlugin("hsw.plugin.catalogpopup.Plugin").showReportPanel(e, t, o)
        }
}
}
}, {

key: "getEditCase",
value: function(e, t, n) {

    var o = this,
    a = e.is3DViewActive();
    if (t.length > 1) {

        var i = 16777215 & ~l.RightMenuItems.REPLACE_FLAG & ~l.RightMenuItems.MIRROR_FLAG;
        return t.reduce((function(t, a) {

            return t & o.getEditCase(e, [a], n)
        }), i)
}
if (0   == =  t.length) return c.FLAG_NONE_CONTENT_SELECT;
var r = t[0],
s = void 0;
a  &&  r instanceof HSCore.Model.Face  &&  (s = HSCore.Util.Face.getFaceType(r));
var u = 0;
if (n  &&  r instanceof HSCore.Model.PAssembly  &&  r.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Countertop)) u = c.FLAG_COUNTERTOP_SELECT;
else if (r.instanceOf(HSConstants.ModelClass.NgCornerWindow)) u = c.FLAG_CORNER_WINDOW;
else if (r.instanceOf(HSConstants.ModelClass.NgOpening)) u = c.FLAG_OPENING_CONTENT_TYPE;
else if (r.instanceOf(HSConstants.ModelClass.NgGroup)) u = r.metadata  &&  r.metadata.isUserProduct ? c.FLAG_GROUP_SELECT & ~l.RightMenuItems.FAVORITE_FLAG & ~l.RightMenuItems.REPORT_FLAG : c.FLAG_GROUP_SELECT;
else if (r instanceof HSCore.Model.CustomizedModel) u = c.FLAG_DIY_CONTENT_TYPE, u &= ~l.RightMenuItems.INFO_FLAG;
else if (r instanceof HSCore.Model.Floor) u = c.FLAG_FLOOR_SELECT, s  &&  (u = c.FLAG_ROOM_FACE_SELECT);
else if (r instanceof HSCore.Model.Edge) u = c.FLAG_EDGE_SELECT;
else if (r._host  &&  r._host instanceof HSCore.Model.PAssembly) u = c.FLAG_STATUS_FP_CABINET;
else if (r instanceof HSCore.Model.Face) {

    r.getUniqueParent().instanceOf(HSConstants.ModelClass.NgWall)  &&  (u = c.FLAG_WALL_FACE_SELECT)
} else u = c.FLAG_COMMON_CONTENT_SELECT;
return r  &&  r.metadata  &&  r.metadata.categories  &&  0  ! ==   r.metadata.categories.length  &&  !r.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Ceiling)  ||  (u &= ~l.RightMenuItems.REPLACE_FLAG), u
}
}, {

key: "initCustomItems",
value: function(e, t) {

    var n = e.is3DViewActive(),
    o = e.selectionManager.selected();
    HSCatalog.ContentTypeEnum.ext_CustomizedFurniture;
    if (o.length > 1) {

        var a = o.some((function(e) {

            return e.instanceOf(HSConstants.ModelClass.NgWall)  ||  e instanceof HSCore.Model.PAssembly  ||  e instanceof HSCore.Model.CustomizedModel
        }));
    if (a) return;
    this.getMultSelectItems(e, t)
} else if (0   == =  o.length) n  ||  this._get2dCanvasItems(e, t);
else {

    var i = o[0],
    r = void 0;
    n  &&  i instanceof HSCore.Model.Face  &&  (r = HSCore.Util.Face.getFaceType(i));
    if (i.instanceOf(HSConstants.ModelClass.NgCornerWindow)) c.FLAG_CORNER_WINDOW;
    else if (i.instanceOf(HSConstants.ModelClass.NgOpening)) c.FLAG_OPENING_CONTENT_TYPE;
    else if (i instanceof HSCore.Model.Obstacle  ||  i instanceof HSCore.Model.Beam);
    else if (i instanceof HSCore.Model.CustomizedModel  ||  i instanceof HSCore.Model.CustomizedModel) this.getDIYItems(e, t, i);
    else if (i instanceof HSCore.Model.Face) {

        var l = i.getUniqueParent();
        l.instanceOf(HSConstants.ModelClass.NgWall) ? c.FLAG_WALL_FACE_SELECT : l instanceof HSCore.Model.Slab  &&  r  &&  c.FLAG_ROOM_FACE_SELECT
    }
}
}
}, {

key: "_get2dCanvasItems",
value: function(e, t) {

    t.push({

        id: "envirSetButton",
        type: PropertyBarControlTypeEnum.imageButton,
        disable: !1,
        order: 10,
        src: s.default.setting,
        label: ResourceManager.getString("paras_setting_setting"),
        onClick: function() {

            HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.UserSetting).show(0)
        }
}, {

label: "",
order: 20,
type: PropertyBarControlTypeEnum.divider
}, {

id: "zoomOutButton",
type: PropertyBarControlTypeEnum.imageButton,
src: s.default.zoomout,
order: 30,
label: ResourceManager.getString("toolBar_zoomOut_title"),
onClick: function() {

    var t = $(e.getActive2DView().domElement);
    e.getActive2DView().zoom(-1, t.width() / 2, t.height() / 2)
}
}, {

id: "zoomInButton",
type: PropertyBarControlTypeEnum.imageButton,
label: ResourceManager.getString("toolBar_zoomIn_title"),
src: s.default.zoomin,
order: 40,
onClick: function() {

    var t = $(e.getActive2DView().domElement);
    e.getActive2DView().zoom(1, t.width() / 2, t.height() / 2)
}
}, {

id: "fitButton",
type: PropertyBarControlTypeEnum.imageButton,
label: ResourceManager.getString("toolBar_fit_screen_title"),
src: s.default.fitscreen,
order: 50,
onClick: function() {

    e.getActive2DView().fit()
}
})
}
}, {

key: "getDIYItems",
value: function(e, t, n) {

    n.getHost()  &&  t.push({

        id: "editFeatureWallButton",
        type: PropertyBarControlTypeEnum.imageButton,
        order: 20,
        src: s.default.editModeling,
        label: ResourceManager.getString("plugin_right_propertybar_edit_model"),
        onClick: function() {

            e.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedModeling).onUIEditBtnClk()
        }
}), t.push({

id: "editMaterialButton",
type: PropertyBarControlTypeEnum.imageButton,
order: 10,
src: s.default.editMaterial,
label: ResourceManager.getString("customizedtiles_edit_material"),
onClick: function() {

    e.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedModeling).onUIAddMaterialBtnClk()
}
}), n.contentType  &&  !n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  n.metadata.creator   == =  adskUser.uid  &&  t.push({

id: "saveCustomizedModelButton",
type: PropertyBarControlTypeEnum.imageButton,
src: s.default.saveCustomizedModel,
order: 30,
label: ResourceManager.getString("group_contextmenu_addmygroup_title"),
onClick: function() {

    var t = e.selectionManager.selected()[0],
    n = e.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedModeling);
    n  &&  n.uploadCustomizedContent(t)
}
}), t.push({

id: "groupSelectButton",
type: PropertyBarControlTypeEnum.imageButton,
order: 40,
src: s.default.groupSelect,
label: ResourceManager.getString("plugin_customizedmodeling_group_select"),
onClick: function() {

    var t = e.selectionManager.selected()[0];

    function n(n) {

        n  &&  n.getHost()   == =  t  &&  !e.selectionManager.hasSelected(n)  &&  HSApp.Util.Selection.canMultiSelect(n)  &&  e.selectionManager.select(n)
    }
var o = HSApp.App.getApp().floorplan;
o.forEachContent((function(e) {

    n(e)
}), this), o.forEachGroup((function(e) {

n(e)
}), this)
}
}, {

type: PropertyBarControlTypeEnum.divider,
order: 50
}, {

id: "changeTypeButton",
type: PropertyBarControlTypeEnum.imageButton,
order: 60,
src: s.default.editCustomizedType,
label: ResourceManager.getString("plugin_customizedmodeling_change_type"),
onClick: function() {

    e.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedModeling).modifyModelType()
}
}, {

type: PropertyBarControlTypeEnum.divider,
order: 70
})
}
}, {

key: "getMultSelectItems",
value: function(e, t) {

    t.push({

        id: "groupButton",
        type: PropertyBarControlTypeEnum.imageButton,
        order: 10,
        src: s.default.group,
        label: ResourceManager.getString("group_contextmenu_group_title"),
        onClick: function() {

            HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Rightmenu, "group_contextmenu_group_title_event");
            var t = e.cmdManager,
            n = e.selectionManager,
            o = n.selected();
            if (!(o.length  <=  1)) {

                var a = t.createCommand(HSFPConstants.CommandType.AddGroup, [o]);
                t.execute(a);
                var i = a.output;
                i  &&  n.select(i)
            }
    }
}), t.push({

label: "",
order: 20,
type: PropertyBarControlTypeEnum.divider
})
}
}])
}()
}
