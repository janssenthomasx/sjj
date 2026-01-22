/**
 * Module: module_294543
 * Original ID: 294543
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getDesignStyles = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : o;
    return {

        brandId: "shejijia",
        id: "",
        styles: y(e, t),
        version: 2
    }
},
t.getStyles = y,
t.getStylesMetaMap = m;
var a = n(509398),
o = "cabinet",
i = ["18mm",
    "20mm",
    "22mm"],
r = ["80mm",
    "100mm",
    "120mm",
    "150mm"],
l = ["660mm",
    "700mm"],
s = ["20mm",
    "50mm",
    "80mm",
    "100mm"],
c = {
};

function d(e) {

    return e  &&  e.metadata  &&  e.metadata.contentType  &&  e.metadata.contentType.isTypeOf([HSCatalog.ContentTypeEnum.CabinetDrawer, HSCatalog.ContentTypeEnum.CabinetFlipDoor, HSCatalog.ContentTypeEnum.CabinetDoor])
}

function u(e) {

    return e instanceof HSCore.Model.PMolding  &&  e.getUniqueParent() instanceof HSCore.Model.PAssembly  &&  e.getUniqueParent().contentType.isTypeOf([HSCatalog.ContentTypeEnum.BaseMolding, HSCatalog.ContentTypeEnum.BaseWrapMolding])
}

function p(e) {

    return e instanceof HSCore.Model.PMolding  &&  e.getUniqueParent() instanceof HSCore.Model.PAssembly  &&  e.getUniqueParent().contentType.isTypeOf([HSCatalog.ContentTypeEnum.CrownMolding])
}

function g(e) {

    return HSCatalog.Util.createMetaFromMaterial(e)
}

function f(e, t, n) {

    return e  &&  t  &&  n  &&  n.seekId  &&  (e.hasOwnProperty(n.seekId) ? e[n.seekId] = e[n.seekId] + 1 : e[n.seekId] = 1, t[n.seekId] = n),
    {

        seekmap: e,
        metaMap: t
    }
}

function h(e, t, n) {

    return e[t]  &&  e[t].length > 0 ? e[t][0].seekId : n
}

function m(e) {

    ! function() {

        for (var e in c) c[e].seekMap = {
        },
    c[e].metaMap = {
    }
}();
var t = function(e, n, a) {

    n  &&  (n.call(a, e), e.forEachChild  &&  e.forEachChild((function(e) {

        t(e, n, a)
    })))
};
(e  ||  HSApp.App.getApp().floorplan).forEachPAssembly((function(e) {

    t(e, (function(e) {

        Object.values(c).forEach((function(t) {

            t.filterFun  &&  t.filterFun(e)
        }))
}))
}));
var n = function(e, t) {

    var n = [];
    for (var a in e) n.push({

        seekId: a,
        count: e[a],
        meta: t[a]
    });
return n.sort((function(e, t) {

    return e.count > t.count ? -1 : e.count < t.count ? 1 : 0
})),
n
},
a = {
};
for (var o in c) a[o] = n(c[o].seekMap, c[o].metaMap);
return a
}

function y(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : o,
    n = m(e),
    c = t   == =  o;
    return [{

            id: a.StyleIds.BodyMaterial,
            categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_body_material_sjj,
            name: "柜体材质",
            value: h(n, a.StyleIds.BodyMaterial, c ? "30817a7b-e205-4527-b6ab-f84268c8125c" : "be4faa92-8aec-4297-b947-168332ca25e4")
        },
    {

        id: a.StyleIds.DoorMaterial,
        categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_door_material_sjj,
        name: "门板材质",
        value: h(n, a.StyleIds.DoorMaterial, c ? "4894d159-b323-496e-8310-8ad458cba5f1" : "67f16405-b950-4cd8-a02f-a18bba2def4e")
    },
{

    id: a.StyleIds.HandleMaterial,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_door_material_sjj,
    name: "内嵌把手材质",
    value: h(n, a.StyleIds.HandleMaterial, "f6d8275d-0200-4211-a827-6b1452ed54d7")
},
{

    id: a.StyleIds.GlassMaterial,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_door_material_sjj,
    name: "玻璃材质",
    value: h(n, a.StyleIds.GlassMaterial, "4cb2cf15-2d96-4eb1-8506-73a9a5cb38d9")
},
{

    id: a.StyleIds.DoorStyle,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_door_sjj,
    name: "门板样式",
    value: h(n, a.StyleIds.DoorStyle, c ? "f6ade194-3b3f-475e-8bc8-0ab91eafce07" : "40c4fd93-9d18-4b36-8279-2113cf3fb100")
},
{

    id: a.StyleIds.DoorThickness,
    name: "门板厚度",
    value: h(n, a.StyleIds.DoorThickness, i[1]),
    options: i
},
{

    id: a.StyleIds.HandleStyle,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_handle_sjj,
    name: "把手样式",
    value: h(n, a.StyleIds.HandleStyle, c ? "37498169-bad6-4317-a96f-02a00421ef9e" : "39bcb178-d29a-4f11-9409-5dffea947828")
},
{

    id: a.StyleIds.ToekickMaterial,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_molding_material_sjj,
    name: "脚线材质",
    value: h(n, a.StyleIds.ToekickMaterial, c ? "e78e16ea-b9dc-4d0f-865a-70397517d8db" : "67f16405-b950-4cd8-a02f-a18bba2def4e")
},
{

    id: a.StyleIds.ToekickStyle,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_molding_style_sjj,
    name: "脚线样式",
    value: h(n, a.StyleIds.ToekickStyle, c ? "eaffa55a-7b0e-42b6-b2c5-58fd08ad08f2" : "cd6c3056-9f94-4845-a2d5-0fd8efa306fd")
},
{

    id: a.StyleIds.ToekickHeight,
    name: "脚线高度",
    value: h(n, a.StyleIds.ToekickHeight, r[1]),
    options: c ? r : s
},
{

    id: a.StyleIds.CountertopMaterial,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_countertop_material_sjj,
    name: "台面材质",
    value: h(n, a.StyleIds.CountertopMaterial, "a9891e7c-1320-47fd-a656-90e9b34cb67c")
},
{

    id: a.StyleIds.FrontsplashStyle,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_nodripedge_sjj,
    name: "前挡水样式",
    value: h(n, a.StyleIds.FrontsplashStyle, "1bf9a827-d53a-474c-ae85-6656caf0425a")
},
{

    id: a.StyleIds.BacksplashStyle,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_backsplash_sjj,
    name: "后挡水样式",
    value: h(n, a.StyleIds.BacksplashStyle, "19277b07-4b5f-44cf-9a2e-895eeed7ac02")
},
{

    id: a.StyleIds.ClosingBoardStyle,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_door_sjj,
    name: "封板样式",
    value: h(n, a.StyleIds.ClosingBoardStyle, c ? "f6ade194-3b3f-475e-8bc8-0ab91eafce07" : "40c4fd93-9d18-4b36-8279-2113cf3fb100")
},
{

    id: a.StyleIds.DrawerDoorStyle,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_door_sjj,
    name: "抽屉门样式",
    value: h(n, a.StyleIds.DrawerDoorStyle, c ? "f6ade194-3b3f-475e-8bc8-0ab91eafce07" : "40c4fd93-9d18-4b36-8279-2113cf3fb100")
},
{

    id: a.StyleIds.BaseCabinetHeight,
    name: "地柜高度",
    value: h(n, a.StyleIds.BaseCabinetHeight, l[1]),
    options: l
},
{

    id: a.StyleIds.ToplineMaterial,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_molding_material_sjj,
    name: "顶线材质",
    value: h(n, a.StyleIds.ToplineMaterial, c ? "e78e16ea-b9dc-4d0f-865a-70397517d8db" : "67f16405-b950-4cd8-a02f-a18bba2def4e")
},
{

    id: a.StyleIds.ToplineStyle,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_molding_style_sjj,
    name: "顶线样式",
    value: h(n, a.StyleIds.ToplineStyle, "4211d1f2-8638-4584-a551-59feb1dee91f")
},
{

    id: a.StyleIds.WallMaterial,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_body_material_sjj,
    name: "墙体材质",
    value: h(n, a.StyleIds.WallMaterial, "aeefd927-2d0c-4875-8722-f7997c26b801"),
    showCheckBox: !0,
    checked: !0,
    dropDownable: !1
},
{

    id: a.StyleIds.FloorMaterial,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_body_material_sjj,
    name: "地面材质",
    value: h(n, a.StyleIds.FloorMaterial, "aeefd927-2d0c-4875-8722-f7997c26b801"),
    showCheckBox: !0,
    checked: !0,
    dropDownable: !1
}]
}
c[a.StyleIds.BodyMaterial] = {

    filterFun: function(e) {

        var t = c[a.StyleIds.BodyMaterial].seekMap,
        n = c[a.StyleIds.BodyMaterial].metaMap;
        if (e instanceof HSCore.Model.PBox  ||  e instanceof HSCore.Model.PExtruding) {

            var o = e.material;
            if (!o) return;
            f(t, n, g(o))
        }
},
seekMap: {
},
metaMap: {
}
},
c[a.StyleIds.DoorMaterial] = {

    filterFun: function(e) {

        var t = c[a.StyleIds.DoorMaterial].seekMap,
        n = c[a.StyleIds.DoorMaterial].metaMap;
        if (e instanceof HSCore.Model.Content  &&  d(e)) {

            f(t, n, g(e.getMaterial("cbnt_body")))
        }
},
seekMap: {
},
metaMap: {
}
},
c[a.StyleIds.CountertopMaterial] = {

    filterFun: function(e) {

        var t = c[a.StyleIds.CountertopMaterial].seekMap,
        n = c[a.StyleIds.CountertopMaterial].metaMap;
        if (e instanceof HSCore.Model.PAssembly  &&  (o = e, o  &&  o.metadata  &&  o.metadata.contentType  &&  o.metadata.contentType.isTypeOf([HSCatalog.ContentTypeEnum.Countertop]))) {

            f(t, n, g(e.material))
        }
    var o
},
seekMap: {
},
metaMap: {
}
},
c[a.StyleIds.ToekickMaterial] = {

    filterFun: function(e) {

        var t = c[a.StyleIds.ToekickMaterial].seekMap,
        n = c[a.StyleIds.ToekickMaterial].metaMap;
        if (u(e)) {

            f(t, n, g(e.material))
        }
},
seekMap: {
},
metaMap: {
}
},
c[a.StyleIds.ToplineMaterial] = {

    filterFun: function(e) {

        var t = c[a.StyleIds.ToplineMaterial].seekMap,
        n = c[a.StyleIds.ToplineMaterial].metaMap;
        if (p(e)) {

            f(t, n, g(e.material))
        }
},
seekMap: {
},
metaMap: {
}
},
c[a.StyleIds.DoorStyle] = {

    filterFun: function(e) {

        var t = c[a.StyleIds.DoorStyle].seekMap,
        n = c[a.StyleIds.DoorStyle].metaMap;
        if (e instanceof HSCore.Model.Content  &&  d(e)) {

            f(t, n, e.metadata)
        }
},
seekMap: {
},
metaMap: {
}
},
c[a.StyleIds.HandleStyle] = {

    filterFun: function(e) {

        var t = c[a.StyleIds.HandleStyle].seekMap,
        n = c[a.StyleIds.HandleStyle].metaMap;
        if (e instanceof HSCore.Model.Content  &&  (o = e, o  &&  o.metadata  &&  o.metadata.contentType  &&  o.metadata.contentType.isTypeOf([HSCatalog.ContentTypeEnum.CabinetHandleType1, HSCatalog.ContentTypeEnum.CabinetHandleType0]))) {

            f(t, n, e.metadata)
        }
    var o
},
seekMap: {
},
metaMap: {
}
},
c[a.StyleIds.FrontsplashStyle] = {

    filterFun: function(e) {

        var t = c[a.StyleIds.FrontsplashStyle].seekMap,
        n = c[a.StyleIds.FrontsplashStyle].metaMap;
        if (e instanceof HSCore.Model.PMolding  &&  (o = e, o  &&  o.metadata  &&  o.metadata.contentType  &&  o.metadata.contentType.isTypeOf([HSCatalog.ContentTypeEnum.CabinetFrontSplash, HSCatalog.ContentTypeEnum.CabinetFrontSplashUp, HSCatalog.ContentTypeEnum.CabinetFrontSplashDown]))) {

            f(t, n, e.metadata)
        }
    var o
},
seekMap: {
},
metaMap: {
}
},
c[a.StyleIds.BacksplashStyle] = {

    filterFun: function(e) {

        var t = c[a.StyleIds.BacksplashStyle].seekMap,
        n = c[a.StyleIds.BacksplashStyle].metaMap;
        if (e instanceof HSCore.Model.PMolding  &&  (o = e, o  &&  o.metadata  &&  o.metadata.contentType  &&  o.metadata.contentType.isTypeOf([HSCatalog.ContentTypeEnum.CabinetBackSplash, HSCore.Model.CabinetMoldingEnum.Backsplash]))) {

            f(t, n, e.metadata)
        }
    var o
},
seekMap: {
},
metaMap: {
}
},
c[a.StyleIds.ToekickStyle] = {

    filterFun: function(e) {

        var t = c[a.StyleIds.ToekickStyle].seekMap,
        n = c[a.StyleIds.ToekickStyle].metaMap;
        if (u(e)) {

            f(t, n, e.metadata)
        }
},
seekMap: {
},
metaMap: {
}
},
c[a.StyleIds.ToplineStyle] = {

    filterFun: function(e) {

        var t = c[a.StyleIds.ToplineStyle].seekMap,
        n = c[a.StyleIds.ToplineStyle].metaMap;
        if (p(e)) {

            f(t, n, e.metadata)
        }
},
seekMap: {
},
metaMap: {
}
},
c[a.StyleIds.FloorMaterial] = {

    filterFun: function(e) {

        c[a.StyleIds.FloorMaterial].seekMap,
        c[a.StyleIds.FloorMaterial].metaMap
    },
seekMap: {
},
metaMap: {
}
},
c[a.StyleIds.WallMaterial] = {

    filterFun: function(e) {

        c[a.StyleIds.WallMaterial].seekMap,
        c[a.StyleIds.WallMaterial].metaMap
    },
seekMap: {
},
metaMap: {
}
}
}
