/**
 * Module: UIConfig
 * Original ID: 925178
 * Exports: UIConfig
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UIConfig = void 0;
var a = i(n(797560)),
r = n(518193);

function o(e, t) {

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

function s(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? o(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : o(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var l = (0, a.default)((0, a.default)((0, a.default)((0, a.default)((0, a.default)((0, a.default)((0, a.default)({
}, r.HSApp.LayoutMode.ConfigKey.plugin, {

exclude: [HSFPConstants.PluginType.NCustomizedFeatureModel, HSFPConstants.PluginType.ContentMaterialReplace, "hsw.brand.ezhome.feedback.Plugin", "hsw.plugin.CadEditor.Plugin", HSFPConstants.PluginType.Guide]
}), r.HSApp.LayoutMode.ConfigKey.toolbar, {

item: {

    exclude: ["toolBar_save", "toolBar_file", "toolbar_viewOptions/toolbar_viewOptionsModel", "toolbar_viewOptions/toolbar_toggleNoWallMode", "toolbar_viewOptions/toolBar_toggle2DPrecisionLocationMode", "toolbar_viewOptions/toolBar_toggle3DPrecisionLocationMode", "toolbar_viewOptions/toolbar_toggleBackground", "toolbar_viewOptions/toolbar_toggleGrid", "toolbar_viewOptions/toolbar_toggleFurniture", "toolbar_viewOptions/toolbar_toggleHardModelling", "toolbar_viewOptions/toolbar_toggleCustomizedFurniture_folder", "toolbar_viewOptions/toolbar_toggleWaterAndElec", "toolbar_viewOptions/toolbar_toggleDIY2", "toolbar_viewOptions/toolbar_molding", "toolbar_viewOptions/toolbar_assistant_divider1", "toolbar_viewOptions/toolbar_viewOptions_divider1", "toolBar_assistant/toolBar_material_brush", "toolBar_assistant/toolBar_auto_recommend", "toolBar_snapshot_render", "toolBar_view_render_results", "toolBar_export", "toolBar_ai_tools", "toolBar_root_divider2"]
}
}), r.HSApp.LayoutMode.ConfigKey.catalog, {

item: {

    include: ["draw"]
}
}), r.HSApp.LayoutMode.ConfigKey.leftMenu, {

exclude: [HSConstants.ModelClass.NgFace],
item: {

    exclude: ["replace", "hide", "replacematerial", "clearmaterial", "applystyle", "newFaceGroupButton", "faceGroupButton", "duplicateMaterial", "appliedToRoom", "walldecorationAdvanced", "favButton", "uploadGroupButton", "uploadProductButton", "recommend"]
}
}), r.HSApp.LayoutMode.ConfigKey.propertyBar, {

item: {

    include: ["参数设置"]
}
}), "pageheader", {

item: {

    exclude: ["TeachingAbilityButton", "loginStatus", "fullscreen", "privacy"]
}
}), "autoSave", {

time: 10
}),
u = s({
}, l),
c = s(s({
}, l), {
}, (0, a.default)((0, a.default)((0, a.default)((0, a.default)({
}, r.HSApp.LayoutMode.ConfigKey.toolbar, {

item: {

    exclude: ["toolBar_file", "toolBar_clear", "toolBar_root_divider1", "toolBar_construction", "toolbar_viewOptions", "toolBar_root_divider2", "toolBar_assistant", "toolBar_snapshot_render", "toolBar_view_render_results", "toolBar_export", "toolBar_spark_pic"]
}
}), "resizeWidget", {

isFold: !0
}), r.HSApp.LayoutMode.ConfigKey.propertyBar, {

item: {

    include: ["参数设置"]
}
}), "autoSave", {

time: 5
})),
d = s(s({
}, l), {
}, (0, a.default)((0, a.default)({
}, r.HSApp.LayoutMode.ConfigKey.toolbar, {

item: {

    exclude: ["toolBar_file", "toolbar_viewOptions/toolbar_viewOptionsModel", "toolbar_viewOptions/toolbar_toggleNoWallMode", "toolbar_viewOptions/toolBar_toggle2DPrecisionLocationMode", "toolbar_viewOptions/toolBar_toggle3DPrecisionLocationMode", "toolbar_viewOptions/toolbar_toggleBackground", "toolbar_viewOptions/toolbar_toggleGrid", "toolbar_viewOptions/toolbar_toggleFurniture", "toolbar_viewOptions/toolbar_toggleHardModelling", "toolbar_viewOptions/toolbar_toggleCustomizedFurniture_folder", "toolbar_viewOptions/toolbar_toggleWaterAndElec", "toolbar_viewOptions/toolbar_toggleDIY2", "toolbar_viewOptions/toolbar_molding", "toolbar_viewOptions/toolbar_assistant_divider1", "toolbar_viewOptions/toolbar_viewOptions_divider1", "toolBar_assistant/toolBar_material_brush", "toolBar_assistant/toolBar_auto_recommend", "toolBar_snapshot_render", "toolBar_view_render_results", "toolBar_export", "toolBar_ai_tools", "toolBar_root_divider2"]
}
}), r.HSApp.LayoutMode.ConfigKey.propertyBar, {

item: {
}
})),
p = (0, a.default)({
}, r.HSApp.LayoutMode.ConfigKey.catalog, {

item: {

    include: ["draw", "enterpriseModelLibrary", "myModelLibrary"]
}
});
t.UIConfig = (0, a.default)((0, a.default)((0, a.default)((0, a.default)((0, a.default)({
}, r.HSApp.LayoutMode.LayoutModeEnum.onlyFloorPlan, l), "kanfang", c), "tianmaohaofang", u), "houseme", d), "apple", p)
}
