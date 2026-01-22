/**
 * Module: UserStyleCategory
 * Original ID: 509398
 * Exports: UserStyleCategory, StyleIdsNeedOptions, StyleIds, StyleCategory, SampleCabinetConfigDataMapping, ParamIds, DefaultToekickHeightLength, DefaultStyles, DefaultDoorThicknessLength, DefaultCountertopExtendParam, CabinetStyle, Brands, BrandIdEnum
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.doorStylesMapping = t.UserStyleCategory = t.StyleIdsNeedOptions = t.StyleIds = t.StyleCategory = t.SampleCabinetConfigDataMapping = t.ParamIds = t.DefaultToekickHeightLength = t.DefaultStyles = t.DefaultDoorThicknessLength = t.DefaultCountertopExtendParam = t.CabinetStyle = t.Brands = t.BrandIdEnum = void 0,
t.getCountertopHeightFromStyle = function(e) {

    var t = 0;
    if (!e  ||  !e.stoneStyle) return t;
    return e.stoneStyle.attributes.every((function(e) {

        return "attr-cabinet-countertop-thickness"  ! ==   e.id  ||  (t = e.values[0].value, !1)
    })),
t
},
t.parseCategoryStyle = function(e, t) {

    if (!e  ||  !e.styles  ||  !e.styles.attributes) return "";
    var n = "";
    if (e.contentType.isTypeOf(["cupboard-cabinet"])) {

        var a = e.styles.attributes.find((function(e) {

            return e.id   == =  f
        }));
    a  &&  a.values  &&  a.values.length > 0  &&  (t  &&  I[t], n = a.values[0].id)
} else {

var o = e.styles.attributes.find((function(e) {

    return e.id   == =  g
}));
o  &&  o.values  &&  o.values.length > 0  &&  (t  &&  w[t]  &&  (w[t][o.values[0].value] = o.values[0].id), n = o.values[0].id)
}
return n
},
t.replaceMetaUserFreeDataOfMaterial = function(e, t) {

    if (!e  ||  !t) return;
    for (var n = t.seekId, a = e.userFreeData.material, o = 0; o < e.userFreeData.resources.length; o  +=  1)
    if (e.userFreeData.resources[o]   == =  a) {

        e.userFreeData.resources[o] = n;
        break
    }
e.productDataById  &&  e.productDataById[a]  &&  (delete e.productDataById[a], e.productDataById[n] = t);
e.userFreeData.material = n
},
t.replaceSchemaOfMaterial = function(e, t) {

    if (!e  ||  !t) return;
    for (var n = t.seekId, a = 0; a < e.resources.length; a  +=  1)
    if (e.resources[a]   == =  e.material) {

        e.resources[a] = n;
        break
    }
e.material = n
};
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(169096)),
c = t.StyleIds = {

    BodyMaterial: "cabinet_body_material",
    DoorMaterial: "cabinet_door_material",
    DoorStyle: "cabinet_door_style",
    DoorThickness: "cabinet_door_thickness",
    HandleStyle: "cabinet_handle_style",
    ToekickMaterial: "cabinet_toekick_material",
    ToekickHeight: "cabinet_toekick_height",
    CountertopMaterial: "cabinet_countertop_material",
    FrontsplashStyle: "cabinet_frontsplash_style",
    BacksplashStyle: "cabinet_backsplash_style",
    ClosingBoardStyle: "cabinet_closingboard_style",
    HandleMaterial: "cabinet_handle_material",
    GlassMaterial: "cabinet_glass_material",
    DrawerDoorStyle: "cabinet_drawerdoor_style",
    BaseCabinetHeight: "cabinet_base_height",
    ApplianceStyle: "cabinet_appliance_style",
    BasketStyle: "cabinet_basket_style",
    ToekickStyle: "cabinet_toekick_molding",
    ToplineMaterial: "cabinet_topline_material",
    ToplineStyle: "cabinet_topline_style",
    BarLegStyle: "cabinet_barleg_style",
    LightlineMaterial: "cabinet_lightline_material",
    LightlineStyle: "cabinet_lightline_style",
    FloorMaterial: "floor_material",
    WallMaterial: "wall_material"
},
d = t.StyleIdsNeedOptions = [c.DoorThickness,
    c.ToekickHeight,
    c.BaseCabinetHeight],
u = t.SampleCabinetConfigDataMapping = {

    "attr-cabinet-body-material": c.BodyMaterial,
    "attr-cabinet-door-material": c.DoorMaterial,
    "attr-cabinet-board-material": c.CountertopMaterial,
    "attr-cabinet-handle-style": c.HandleStyle,
    "attr-cabinet-kicking-material": c.ToekickMaterial,
    "attr-cabinet-backretain-style": c.BacksplashStyle,
    "attr-cabinet-frontretain-style": c.FrontsplashStyle,
    "attr-cabinet-door-thick": c.DoorThickness,
    "attr-cabinet-kicking-height": c.ToekickHeight,
    "attr-cabinet-door-style": c.DoorStyle,
    attr_defaultHeight: c.BaseCabinetHeight
},
p = t.doorStylesMapping = {

    "9b8fb18f-5b2d-4b57-9965-178a582abd1b": {

        shroudingStyle: "f6ade194-3b3f-475e-8bc8-0ab91eafce07",
        drawerStyle: "f6ade194-3b3f-475e-8bc8-0ab91eafce07"
    },
"790d7399-e796-4a74-bb84-7947a349378d": {

    shroudingStyle: "f6ade194-3b3f-475e-8bc8-0ab91eafce07",
    drawerStyle: "f6ade194-3b3f-475e-8bc8-0ab91eafce07"
},
"358ac85a-918a-4bee-8a5b-e5f054a4747b": {

    shroudingStyle: "f6ade194-3b3f-475e-8bc8-0ab91eafce07",
    drawerStyle: "f6ade194-3b3f-475e-8bc8-0ab91eafce07"
},
"3b4de2ab-a6e7-429d-9b6e-b16e4330f65f": {

    shroudingStyle: "f6ade194-3b3f-475e-8bc8-0ab91eafce07",
    drawerStyle: "f6ade194-3b3f-475e-8bc8-0ab91eafce07"
},
"be9746ac-1fae-4408-8cac-3fc8e49e0a93": {

    shroudingStyle: "f6ade194-3b3f-475e-8bc8-0ab91eafce07",
    drawerStyle: "f6ade194-3b3f-475e-8bc8-0ab91eafce07"
},
"316bb35c-4a60-456a-8507-03522a7b2740": {

    shroudingStyle: "f6ade194-3b3f-475e-8bc8-0ab91eafce07",
    drawerStyle: "f6ade194-3b3f-475e-8bc8-0ab91eafce07"
}
},
g = "attr-cabinet-series",
f = "attr-cabinet-style",
h = t.DefaultDoorThicknessLength = ["18mm",
    "20mm",
    "22mm"],
m = t.DefaultToekickHeightLength = ["80mm",
    "100mm",
    "120mm",
    "150mm"],
y = ["660mm",
    "700mm"],
_ = t.DefaultStyles = [{

        id: c.BodyMaterial,
        categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_body_material_zb,
        name: "柜体材质",
        value: "30817a7b-e205-4527-b6ab-f84268c8125c"
    },
{

    id: c.DoorMaterial,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_door_material_zb,
    name: "门板材质",
    value: "4894d159-b323-496e-8310-8ad458cba5f1"
},
{

    id: c.HandleMaterial,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_door_material_zb,
    name: "内嵌把手材质",
    value: "f6d8275d-0200-4211-a827-6b1452ed54d7"
},
{

    id: c.GlassMaterial,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_door_material_zb,
    name: "玻璃材质",
    value: "4cb2cf15-2d96-4eb1-8506-73a9a5cb38d9"
},
{

    id: c.DoorStyle,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_door_zb,
    name: "门板样式",
    value: "f6ade194-3b3f-475e-8bc8-0ab91eafce07"
},
{

    id: c.DoorThickness,
    name: "门板厚度",
    value: h[1],
    options: h
},
{

    id: c.HandleStyle,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_handle_zb,
    name: "拉手样式",
    value: "37498169-bad6-4317-a96f-02a00421ef9e"
},
{

    id: c.ToekickStyle,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_molding_style_zb,
    name: "脚线样式",
    value: "eaffa55a-7b0e-42b6-b2c5-58fd08ad08f2"
},
{

    id: c.ToekickMaterial,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_molding_material_zb,
    name: "踢脚材质",
    value: "e78e16ea-b9dc-4d0f-865a-70397517d8db"
},
{

    id: c.ToekickHeight,
    name: "踢脚高度",
    value: m[1],
    options: m
},
{

    id: c.CountertopMaterial,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_countertop_material_zb,
    name: "台面材质",
    value: "a9891e7c-1320-47fd-a656-90e9b34cb67c"
},
{

    id: c.FrontsplashStyle,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_nodripedge_zb,
    name: "前挡水样式",
    value: "1bf9a827-d53a-474c-ae85-6656caf0425a"
},
{

    id: c.BacksplashStyle,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_backsplash_zb,
    name: "后挡水样式",
    value: "19277b07-4b5f-44cf-9a2e-895eeed7ac02"
},
{

    id: c.ClosingBoardStyle,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_door_zb,
    name: "封板样式",
    value: "f6ade194-3b3f-475e-8bc8-0ab91eafce07"
},
{

    id: c.DrawerDoorStyle,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_door_zb,
    name: "抽屉门样式",
    value: "f6ade194-3b3f-475e-8bc8-0ab91eafce07"
},
{

    id: c.BaseCabinetHeight,
    name: "地柜高度",
    value: y[1],
    options: y
},
{

    id: c.ToplineMaterial,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_molding_material_zb,
    name: "顶线材质",
    value: "4894d159-b323-496e-8310-8ad458cba5f1"
},
{

    id: c.ToplineStyle,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_molding_style_zb,
    name: "顶线样式",
    value: "71579603-1f07-440f-bf46-cfc5023b7e80"
},
{

    id: c.LightlineMaterial,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_molding_material_zb,
    name: "灯线材质",
    value: "4894d159-b323-496e-8310-8ad458cba5f1"
},
{

    id: c.LightlineStyle,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_molding_style_zb,
    name: "灯线样式",
    value: "d73bc1ce-8d7d-4eee-a821-afc7705ec5c9"
},
{

    id: c.WallMaterial,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_body_material_sjj,
    name: "墙体材质",
    value: "aeefd927-2d0c-4875-8722-f7997c26b801",
    showCheckBox: !0,
    checked: !0,
    dropDownable: !1
},
{

    id: c.FloorMaterial,
    categoryId: HSCatalog.CategoryTypeEnum.ext_cabinet_body_material_sjj,
    name: "地面材质",
    value: "aeefd927-2d0c-4875-8722-f7997c26b801",
    showCheckBox: !0,
    checked: !0,
    dropDownable: !1
}],
v = t.ParamIds = {

    CountertopExtendLeft: "cabinet_countertop_extend_left",
    CountertopExtendRight: "cabinet_countertop_extend_right",
    CountertopExtendFront: "cabinet_countertop_extend_front",
    CountertopExtendBack: "cabinet_countertop_extend_back",
    CountertopExtendNodripedgeHeight: "cabinet_countertop_nodripedge_height",
    CountertopExtendBacksplashHeight: "cabinet_countertop_backsplash_height",
    CountertopHeight: "cabinet_countertop_height",
    CountertopConnection: "cabinet_countertop_connection",
    CountertopSinkPosition: "cabinet_countertop_sinkposition"
},
C = t.DefaultCountertopExtendParam = [{

        id: v.CountertopExtendLeft,
        name: "左延伸",
        value: "0"
    },
{

    id: v.CountertopExtendRight,
    name: "右延伸",
    value: "0"
},
{

    id: v.CountertopExtendFront,
    name: "前延伸",
    value: "0"
},
{

    id: v.CountertopExtendBack,
    name: "后延伸",
    value: "0"
},
{

    id: v.CountertopExtendNodripedgeHeight,
    name: "前挡水高度",
    value: "0.037"
},
{

    id: v.CountertopExtendBacksplashHeight,
    name: "后挡水高度",
    value: "0.050"
},
{

    id: v.CountertopHeight,
    name: "台面厚度",
    value: "0.015"
},
{

    id: v.CountertopConnection,
    name: "连接台面",
    value: !0
},
{

    id: v.CountertopSinkPosition,
    name: "台盆位置",
    value: "top"
}],
b = (t.BrandIdEnum = {

    Shejijia: "shejijia",
    Zhibang: "zhibang"
}, {

shejijia: {
},
zhibang: {
}
});
b.shejijia[c.ClosingBoardStyle] = {

    hidden: !0
},
b.shejijia[c.HandleMaterial] = {

    hidden: !0
},
b.shejijia[c.GlassMaterial] = {

    hidden: !0
},
b.shejijia[c.DrawerDoorStyle] = {

    hidden: !0
},
b.shejijia[c.BaseCabinetHeight] = {

    hidden: !0
},
b.zhibang[c.ClosingBoardStyle] = {

    hidden: !0
},
b.zhibang[c.HandleMaterial] = {

    hidden: !0
},
b.zhibang[c.GlassMaterial] = {

    hidden: !0
},
b.zhibang[c.DrawerDoorStyle] = {

    hidden: !0
};
var S = t.Brands = [{

        id: "shejijia"
    },
{

    id: "zhibang"
}],
w = t.StyleCategory = {

    zhibang: {

        现代美厨: "5301fa95-c589-4473-aa1b-83017bf246ec",
        现代名仕: "47470263-bb70-477d-b95e-5ae2961752d2",
        现代御庭: "b14bac80-a305-4cc9-b3be-027d775ddc8a",
        新古典维也纳: "46441c55-5136-49c3-b155-bc621a1a6ce2"
    },
shejijia: {

    现代风格: "3f39fe2c-1909-4aee-9dae-cef542e1c5bc",
    欧式风格: "4a5ed429-780d-41ea-b25b-4e3788e6e966"
}
},
I = t.UserStyleCategory = {

    shejijia: {

        现代风格: "20a836c9-49c9-43ea-bc8d-3299be5d338b",
        欧式风格: "38601cc9-a777-480b-b688-bd9d5d7fa102",
        其他风格: "864b7f49-a2dc-4d7f-9833-59333c624dfa"
    }
},
M = null,
A = null;
t.CabinetStyle = function() {

    function e(t, n) {

        (0, r.default)(this, e);
        var a = t  ||  {
        };
    this.id = a.id  ||  "",
    this.name = a.name  ||  "",
    this.desc = a.desc  ||  "",
    this.style = a.style  ||  a.styleCategoryId  ||  "",
    this.brandId = HSApp.Config.ZHIBANG_TRIAL_USER ? S[1].id : a.brandId  ||  S[0].id,
    this.image_large = a.image_large  ||  a.thumbnail  ||  "",
    this.image_small = a.image_small  ||  a.imageResized  ||  a.thumbnail  ||  "",
    this.version = a.version;
    var o = function(e) {

        var t = [];
        return e ? (Array.isArray(e) ? e.forEach((function(e) {

            t.push(Object.assign({
            }, e))
    })) : t = Object.assign({
}, e), t) : t
}(a.styles);
if (a.constructor   == =  Object  ||  a.constructor   == =  e) {

    a.originalStyle ? this.originalStyle = a.originalStyle : a.constructor   == =  Object  &&  (this.originalStyle = o);
    var i = a.version  ||  0;
    !0   == =  n  &&  i < 2 ? this.migrateStyle(a) : this.styles = Object.assign(JSON.parse(JSON.stringify(_)), o),
    this.loaded = a.loaded
} else this.originalStyle = {
},
this.styles = Object.assign(JSON.parse(JSON.stringify(_)), o),
this.changed = !1,
this.loaded = !1;
this.countertopparam = JSON.parse(JSON.stringify(C)),
this.processVisibilityOverride(),
a.constructor   == =  HSCatalog.Meta  &&  o  &&  o.attributes  &&  (this.originalStyle = o.attributes, function(e, t) {

    var n, a;
    e.attributes.forEach((function(e) {

        var o = u[e.id];
        if (o) {

            var i = t.styles.find((function(e) {

                return e.id   == =  o
            }));
        i  &&  (i.name = e.name, e.free  &&  (i.value = e.free[0], o   == =  c.DoorThickness ? -1   == =  h.indexOf(i.value)  &&  h.push(i.value) : o   == =  c.ToekickHeight ? -1   == =  m.indexOf(i.value)  &&  m.push(i.value) : o   == =  c.BaseCabinetHeight  &&  -1   == =  y.indexOf(i.value)  &&  y.push(i.value)))
    } else e.id   == =  g ? n = e : e.id   == =  f  &&  (a = e)
})), a  &&  !n ? t.style = a.values[0].id : n  &&  n.values  &&  (t.style = n.values[0].id)
}(o, this))
}
return (0, l.default)(e, [{

        key: "imagePreview",
        value: function() {

            return this.image_large
        }
}, {

key: "setImagePreview",
value: function(e) {

    this.image_large = e, this.image_small = e
}
}, {

key: "migrateStyle",
value: function(e) {

    switch (e.version  ||  0) {

        case 0:
        case 1:
        this.styles = JSON.parse(JSON.stringify(_)), this.brandId = S[0].id
    }
this.version = 2
}
}, {

key: "processDoorStyleOverride",
value: function() {

    var e = this.styles.find((function(e) {

        return e.id   == =  c.DoorStyle
    }));
if (e) {

    var t = p[e.value];
    if (t) this.styles.forEach((function(e) {

        e.id   == =  c.ClosingBoardStyle  &&  (e.value = t.shroudingStyle), e.id   == =  c.DrawerDoorStyle  &&  (e.value = t.drawerStyle)
    }));
else {

    var n = this.styles.find((function(e) {

        return e.id   == =  c.DrawerDoorStyle
    }));
n  &&  (n.value = e.value)
}
}
}
}, {

key: "processVisibilityOverride",
value: function() {

    var e;
    b[this.brandId]  &&  (e = b[this.brandId]), this.styles.forEach((function(t) {

        e  &&  e[t.id] ? t.hidden = e[t.id].hidden : delete t.hidden
    }))
}
}, {

key: "changeBrand",
value: function(e) {

    this.brandId = e, this.processVisibilityOverride()
}
}, {

key: "isEmpty",
value: function() {

    var e = !this.originalStyle  ||  0   == =  Object.keys(this.originalStyle).length;
    return e  &&  !this.changed
}
}, {

key: "setChanged",
value: function() {

    this.changed = !0
}
}, {

key: "styleLoaded",
value: function() {

    return this.loaded
}
}, {

key: "getMetaById",
value: function(e) {

    var t = this.styles.find((function(t) {

        return t.id   == =  e
    }));
return t ? t.meta ? t.meta : t.value : null
}
}, {

key: "setMetaById",
value: function(e, t) {

    var n = this.styles.find((function(t) {

        return t.id   == =  e
    }));
n  &&  (n.meta = t)
}
}, {

key: "getValueById",
value: function(e) {

    var t = this.styles.find((function(t) {

        return t.id   == =  e
    }));
return t  &&  t.value ? t.value : null
}
}, {

key: "getValueByParamId",
value: function(e) {

    var t = this.countertopparam.find((function(t) {

        return t.id   == =  e
    }));
return t.value ? t.value : null
}
}, {

key: "getNumberByParamId",
value: function(e) {

    return parseFloat(this.getValueByParamId(e))
}
}, {

key: "setValueByParamId",
value: function(e, t) {

    var n = this.countertopparam.find((function(t) {

        return t.id   == =  e
    }));
n  &&  (n.value = t)
}
}, {

key: "loadStyles",
value: (t = (0, i.default)(o.default.mark((function e() {

    var t = this;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return this.styles.forEach((function(e) {

                if (d.includes(e.id)  &&  !e.options) {

                    var t = _.find((function(t) {

                        return t.id   == =  e.id
                    }));
                t  &&  (e.options = t.options)
            }
    })), e.next = 1, new Promise((function(e, n) {

    s.default.getStylesBySeekIds(t.styles).then((function() {

        t.loaded = !0, e()
    })).catch((function(e) {

    n(e)
}))
}));
case 1:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return t.apply(this, arguments)
})
}, {

key: "fillProperties",
value: function(e) {

    e  &&  (this.name = e.name, this.desc = e.desc, this.style = e.styleCategoryId, this.image_large = e.image, this.image_small = e.imageResized)
}
}, {

key: "toPlain",
value: function() {

    return {

        id: this.id,
        brandId: this.brandId,
        version: 2,
        styles: this.styles.map((function(e) {

            return {

                id: e.id,
                categoryId: e.categoryId,
                name: e.name,
                value: e.value
            }
    }))
}
}
}, {

key: "clone",
value: function() {

    return new e(this)
}
}], [{

key: "getCabinetStyle",
value: function() {

    return M  ||  new e
}
}, {

key: "getPlainCabinetStyle",
value: function() {

    return (M = M  ||  new e).toPlain()
}
}, {

key: "signalStyleActivated",
value: function() {

    return A  ||  (A = new HSCore.Util.Signal(this)), A
}
}, {

key: "disposeSignal",
value: function() {

    A  &&  (A.dispose(), A = null)
}
}, {

key: "setCabinetStyle",
value: function(t, n) {

    return t  &&  (M = new e(t, n)).setChanged(), new Promise((function(e, t) {

        M ? M.loadStyles().then((function() {

            M.processDoorStyleOverride(), e()
        })).catch((function() {

        t()
    })) : e()
}))
}
}]);
var t
}()
}
