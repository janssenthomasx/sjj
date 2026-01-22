/**
 * Module: module_873797
 * Original ID: 873797
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(797560)),
r = n(858122),
o = n(508165);

function s(e, t) {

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

function l(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? s(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : s(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var u = ["ceiling_draw",
    "cabinet_style",
    "ngmmixpaint_draw",
    "tpzzMakeCustome",
    "customized_feature_draw"],
c = function(e) {

    return e.Category = "category",
    e.Favorite = "favorite",
    e.Filter = "filter",
    e.Search = "search",
    e.ScrollPage = "scrollPage",
    e.IndependentPanel = "independentPanel",
    e.Placetocanvas = "placetocanvas",
    e.AddProduct = "addProduct",
    e
}(c  ||  {
}),
d = "当前用户找到合适模型放置画布中",
p = "当前用户没有找到合适模型放置画布中";
t.default = [{

        getListenSignal: function() {

            return HSApp.Catalog.CatalogSignalManager.getInstance().signalCatalogToLog
        },
    listen: function(e, t) {

        var n = HSApp.App.getApp(),
        i = n.userTrackLogger.getLastTrackLog(),
        a = e.data,
        s = a.name ? "".concat(a.name, "目录") : "目录",
        f = a.subMenuData  &&  a.subMenuData.subMenuId  ||  a.id  ||  "",
        h = a.subMenuData  &&  a.subMenuData.disableUtrack  ||  !1,
        g = (0, o.getCategoryInfo)(a),
        y = "",
        v = "",
        m = "需要添加描述",
        S = HSFPConstants.LogGroupTypes.Category,
        C = {
        },
    _ = a.categoryId;
    t.utrackArgs.set("categoryId", _);
    var M = a.logType;
    if (Object.values(HSApp.Catalog.DataConfig.MenuIdEnum).includes(_)  &&  M   == =  c.Category) {

        var P = HSApp.Catalog.EventTrackManager.getInstance().catalogLibTrack;
        P  &&  P("click_the_menu", {

            menuName: _,
            openCatalogType: "root"
        })
}
if (a.logType   == =  c.Search) {

    if ("image"   == =  a.searchType) m = "点击以图搜图按钮",
    ("start"   == =  a.action  ||  "end"   == =  a.action)  &&  (m = "以图搜图");
    else if ("text"   == =  a.searchType) {

        var k = "specialTopicPage"   == =  a.area ? "专题页面" : "模型页面";
        m = "start"   == =  a.action ? "使用搜索框输入*".concat(a.text, "*在").concat(k, "搜索") : "end"   == =  a.action  ||  t.utrackArgs.get("categoryId")  ! ==   a.categoryId ? "使用搜索框输在*".concat(k, "*搜索") : "使用搜索框输入*".concat(a.text, "*寻找中...")
    }
S = HSFPConstants.LogGroupTypes.Search,
y = a.searchType,
v = "".concat("image"   == =  a.searchType ? "以图搜图" : "文本搜索")
} else if (a.logType   == =  c.ScrollPage) m = "在*".concat(s, "*第*").concat(a.pageNum, "*页中翻页查找模型...."),
S = HSFPConstants.LogGroupTypes.ScrollPage,
C = {

    id: c.ScrollPage,
    name: "翻页操作"
};
else if (a.logType   == =  c.Favorite) {

    var b = "".concat(a.isFav ? "收藏" : "取消收藏");
    m = "*".concat(b).concat("merchant"   == =  a.targetType ? "商家" : "模型", "*:*").concat(a.id, "*"),
    S = HSFPConstants.LogGroupTypes.Favorite,
    y = a.targetType,
    v = "".concat("merchant"   == =  a.targetType ? "商家" : "模型"),
    C = {

        id: a.targetType,
        name: v,
        subItem: {

            id: "".concat(a.isFav ? "fav" : "notFav"),
            name: b
        }
}
} else a.logType   == =  c.Filter ? (m = "在*".concat(s, "*中使用更多筛选*").concat("merchant"   == =  a.targetType ? "商家" : "模型", "*"), m = "start"   == =  a.action ? "打开更多面板".concat(m) : "end"   == =  a.action ? "关闭更多筛选项面板" : "inner"   == =  a.area ? "".concat(m, ", 点击了筛选项*").concat(a.filterKeyName, "*, 并选择了*").concat(a.filterValueName, "*") : "点击了筛选项*".concat(a.filterKeyName, "*, 并选择了*").concat(a.filterValueName, "*"), S = HSFPConstants.LogGroupTypes.Filter, y = a.targetType, v = "".concat("merchant"   == =  a.targetType ? "商家" : "模型", "更多筛选"), C = {

id: a.filterKeyId  ||  "",
name: a.filterKeyName  ||  "productLabel"   == =  a.filterKeyId  &&  "商品便签"  ||  "",
subItem: {

    id: a.filterValueId  ||  "",
    name: a.filterValueName  ||  "priceRange"   == =  a.filterKeyId  &&  "价格值"  ||  ""
}
}) : a.logType   == =  c.Category ? (m = "在目录*".concat(s, "*寻找中..."), S = HSFPConstants.LogGroupTypes.Category, t.utrackArgs.set("catalogPath", g.path), C = {

id: c.Category,
name: "目录切换",
subItem: t.utrackArgs.get("catalogPath")
}) : a.logType   == =  c.AddProduct  &&  (m = "".concat(d, ", 并结束在目录中操作"), S = HSFPConstants.LogGroupTypes.PlaceToCanvas, C = {

id: c.Placetocanvas,
name: "模型放置画布",
subItem: t.utrackArgs.get("catalogPath"),
traceIds: a.traceIds
});
var H = i  &&  i.actionType  ||  "";
if (H.includes("choose.Category")  &&  !H.includes("choose.Category.End")  &&  (u.includes(f)  ||  h)) {

    if (t.utrackArgs.get("imageSearchStart")  &&  a.categoryId   == =  f) {

        t.utrackArgs.set("imageSearchStart", !1);
        var w = t.utrackArgs.get("imageSearch")  ||  !1;
        t.utrackArgs.set("imageSearch", !1),
        n.userTrackLogger.push("choose.Category.searchImage", {

            description: "点击".concat(a.name, "，结束以图搜图"),
            group: HSFPConstants.LogGroupTypes.Search,
            type: "image",
            typeName: "以图搜图",
            validOperation: w
        }, {

        triggerType: "end"
    })
}
return t.utrackArgs.set("catalogStart", !1),
[(0, r.createLogData)("choose.Category", {

        description: "".concat(p, ", 并结束在目录中操作"),
        validOperation: !1,
        group: S,
        type: y,
        typeName: v
    }, !1, "end")]
}
if (!u.includes(f)  &&  !h) {

    if (H.includes("choose.Category")  &&  !H.includes("choose.Category.End")  &&  [c.Favorite, c.AddProduct].includes(a.logType)) {

        var E = a.logType   == =  c.AddProduct ? "用户放置了模型至画布" : "用户收藏模型";
        return t.utrackArgs.get("textSearchStart")  &&  (t.utrackArgs.set("textSearchStart", !1), t.utrackArgs.set("textSearch", !1), n.userTrackLogger.push("choose.Category.searchText", {

            description: "".concat(E, ", 结束文本搜索"),
            type: "text",
            typeName: "文本搜索",
            validOperation: !0,
            group: HSFPConstants.LogGroupTypes.Search
        }, {

        triggerType: "end"
    })),
t.utrackArgs.get("imageSearchStart")  &&  (t.utrackArgs.set("imageSearchStart", !1), t.utrackArgs.set("imageSearch", !1), n.userTrackLogger.push("choose.Category.searchImage", {

    description: "".concat(E, ", 结束以图搜图"),
    type: "image",
    typeName: "以图搜图",
    validOperation: !0,
    group: HSFPConstants.LogGroupTypes.Search
}, {

triggerType: "end"
})),
t.utrackArgs.get("catalogIndependentStart")  &&  t.utrackArgs.set("catalogIndependentVaild", !0),
t.utrackArgs.set("catalogStart", !1),
[(0, r.createLogData)("choose.Category", {

        description: "完成".concat(E),
        group: S,
        type: y,
        typeName: v,
        argInfo: g,
        validOperation: !0,
        activeSection: HSApp.Util.EventGroupEnum.Catalog,
        clicksRatio: C
    }, !1, "end")]
}
if (a.logType   == =  c.Search) {

    if ("image"   == =  a.searchType) {

        if ("start"   == =  a.action) {

            var x = {

                description: m,
                argInfo: g,
                type: y,
                typeName: v,
                group: S
            };
        if (H.includes("choose.Category")  &&  !H.includes("choose.Category.End")  ||  (t.utrackArgs.set("catalogStart", !0), n.userTrackLogger.push("choose.Category", l(l({
        }, x), {
    }, {

    description: "点击以图搜图启动目录"
}), {

triggerType: "start"
})), t.utrackArgs.get("imageSearchStart")) {

var L = t.utrackArgs.get("imageSearch")  ||  !1;
t.utrackArgs.set("imageSearch", !1),
x.description = "结束上一次".concat(m),
n.userTrackLogger.push("choose.Category.searchImage", l(l({
}, x), {
}, {

validOperation: L
}), {

triggerType: "end"
})
}
return t.utrackArgs.set("imageSearchStart", !0),
x.description = "开始".concat(m),
Object.assign(x, {

    activeSection: HSApp.Util.EventGroupEnum.Catalog,
    clicksRatio: {

        id: "searchImage",
        name: "以图搜图"
    }
}),
[(0, r.createLogData)("choose.Category.searchImage", x, !1, "start")]
}
if ("end"   == =  a.action  &&  t.utrackArgs.get("imageSearchStart")) {

    var T = t.utrackArgs.get("imageSearch")  ||  !1;
    return t.utrackArgs.set("imageSearch", !1),
    t.utrackArgs.set("imageSearchStart", !1),
    m = "结束".concat(m),
    [(0, r.createLogData)("choose.Category.searchImage", {

            description: m,
            argInfo: g,
            type: y,
            typeName: v,
            group: S,
            validOperation: T
        }, !1, "end")]
}
return H.includes("choose.Category")  &&  !H.includes("choose.Category.End")  ||  (t.utrackArgs.set("catalogStart", !0), n.userTrackLogger.push("choose.Category", {

    description: "点击以图搜图启动目录",
    argInfo: g,
    typeName: v,
    group: S
}, {

triggerType: "start"
})),
m = "".concat(m),
[(0, r.createLogData)("choose.Category.searchImage", {

        description: m,
        argInfo: g,
        type: y,
        typeName: v,
        group: S
    })]
}
if ("text"   == =  a.searchType) {

    if ("start"   == =  a.action) {

        var A = {

            description: m,
            argInfo: g,
            type: y,
            typeName: v,
            group: S
        };
    if (H.includes("choose.Category")  &&  !H.includes("choose.Category.End")  ||  (t.utrackArgs.set("catalogStart", !0), n.userTrackLogger.push("choose.Category", l(l({
    }, A), {
}, {

description: "点击文本搜索启动目录"
}), {

triggerType: "start"
})), t.utrackArgs.get("textSearchStart")) {

var D = t.utrackArgs.get("textSearch")  ||  !1;
t.utrackArgs.set("textSearch", !1),
A.description = "结束上一次".concat(m),
n.userTrackLogger.push("choose.Category.searchText", l(l({
}, A), {
}, {

validOperation: D
}), {

triggerType: "end"
})
}
return t.utrackArgs.set("textSearchStart", !0),
A.description = "开始".concat(m),
Object.assign(A, {

    activeSection: HSApp.Util.EventGroupEnum.Catalog,
    clicksRatio: {

        id: "searchText",
        name: v
    }
}),
[(0, r.createLogData)("choose.Category.searchText", A, !1, "start")]
}
if ("end"   == =  a.action  &&  t.utrackArgs.get("textSearchStart")) {

    var I = t.utrackArgs.get("textSearch")  ||  !1;
    return t.utrackArgs.set("textSearch", !1),
    t.utrackArgs.set("textSearchStart", !1),
    m = "结束".concat(m),
    [(0, r.createLogData)("choose.Category.searchText", {

            description: m,
            argInfo: g,
            type: y,
            typeName: v,
            validOperation: I,
            group: S
        }, !1, "end")]
}
}
} else {

if (a.logType  ! ==   c.Filter) {

    if (H.includes("choose.Category.End")  ||  !H.includes("choose.Category")) {

        if (a.logType   == =  c.Category  &&  t.utrackArgs.get("textSearchStart")) {

            t.utrackArgs.set("textSearchStart", !1);
            var R = t.utrackArgs.get("textSearch")  ||  !1;
            t.utrackArgs.set("textSearch", !1),
            n.userTrackLogger.push("choose.Category.searchText", {

                description: "通过目录切换，结束文本搜索",
                type: "text",
                typeName: "文本搜索",
                validOperation: R,
                group: HSFPConstants.LogGroupTypes.Search
            }, {

            triggerType: "end"
        })
}
if (a.logType   == =  c.Category  &&  a.categoryId   == =  f  &&  t.utrackArgs.get("imageSearchStart")) {

    t.utrackArgs.set("imageSearchStart", !1);
    var O = t.utrackArgs.get("imageSearch")  ||  !1;
    t.utrackArgs.set("imageSearch", !1),
    n.userTrackLogger.push("choose.Category.searchImage", {

        description: "点击".concat(a.name, "，结束以图搜图"),
        type: "image",
        typeName: "以图搜图",
        validOperation: O,
        group: HSFPConstants.LogGroupTypes.Search
    }, {

    triggerType: "end"
})
}
var F = {

    description: m = "开始".concat(m),
    argInfo: g,
    type: y,
    typeName: v,
    group: S
};
return [c.Favorite,
    c.Category,
    c.ScrollPage,
    c.AddProduct].includes(a.logType)  &&  Object.assign(F, {

    activeSection: HSApp.Util.EventGroupEnum.Catalog,
    clicksRatio: C
}),
t.utrackArgs.get("catalogStart")  ||  a.logType  ! ==   c.AddProduct ? (t.utrackArgs.set("catalogStart", !0), [(0, r.createLogData)("choose.Category", F, !1, "start")]) : (F.description = d, [(0, r.createLogData)("choose.Category.AddProduct", F)])
}
if (a.logType   == =  c.Category  &&  t.utrackArgs.get("textSearchStart")) {

    t.utrackArgs.set("textSearchStart", !1);
    var U = t.utrackArgs.get("textSearch")  ||  !1;
    t.utrackArgs.set("textSearch", !1),
    n.userTrackLogger.push("choose.Category.searchText", {

        description: "通过目录切换，结束文本搜索",
        type: "text",
        typeName: "文本搜索",
        validOperation: U,
        group: HSFPConstants.LogGroupTypes.Search
    }, {

    triggerType: "end"
})
}
if (a.logType   == =  c.Category  &&  a.categoryId   == =  f  &&  t.utrackArgs.get("imageSearchStart")) {

    t.utrackArgs.set("imageSearchStart", !1);
    var B = t.utrackArgs.get("imageSearch")  ||  !1;
    t.utrackArgs.set("imageSearch", !1),
    n.userTrackLogger.push("choose.Category.searchImage", {

        description: "点击".concat(a.name, "，结束以图搜图"),
        type: "image",
        typeName: "以图搜图",
        validOperation: B,
        group: HSFPConstants.LogGroupTypes.Search
    }, {

    triggerType: "end"
})
}
var V = {

    description: m = "正".concat(m),
    argInfo: g,
    type: y,
    typeName: v,
    group: S
};
return [c.Category,
    c.ScrollPage].includes(a.logType)  &&  Object.assign(V, {

    activeSection: HSApp.Util.EventGroupEnum.Catalog,
    clicksRatio: C
}),
[(0, r.createLogData)("choose.Category", V, !1)]
}
if ("start"   == =  a.action) return t.utrackArgs.get("catalogStart")  ||  (t.utrackArgs.set("catalogStart", !0), n.userTrackLogger.push("choose.Category", {

    description: "点击更多筛选项启动目录",
    argInfo: g,
    type: y,
    typeName: v,
    group: S
}, {

triggerType: "start"
})),
t.utrackArgs.set("filterPanelStart", !0),
m = "开始".concat(m),
[(0, r.createLogData)("choose.Category.filter", {

        description: m,
        argInfo: g,
        type: y,
        typeName: v,
        group: S
    }, !1, "start")];
if ("end"   == =  a.action  &&  t.utrackArgs.get("filterPanel")) {

    m = "结束".concat(m);
    var z = t.utrackArgs.get("filterPanel")  ||  !1;
    return t.utrackArgs.set("filterPanel", !1),
    t.utrackArgs.set("filterPanelStart", !1),
    [(0, r.createLogData)("choose.Category.filter", {

            description: m,
            argInfo: g,
            type: y,
            typeName: v,
            validOperation: z,
            group: S
        }, !1, "end")]
}
if (!H.includes("choose.Category.filter.End")) return "outer"   == =  a.area ? t.utrackArgs.get("catalogStart")  ||  (n.userTrackLogger.push("choose.Category", {

    description: "点击筛选项".concat(a.filterKeyName  ||  "", "中").concat(a.filterValueName  ||  "", "筛选项重新启动目录"),
    argInfo: g,
    typeName: v,
    group: S
}, {

triggerType: "start"
}), t.utrackArgs.set("catalogStart", !0)) : t.utrackArgs.set("filterPanel", !0),
m = "正".concat(m),
[(0, r.createLogData)("choose.Category.filter", {

        description: m,
        argInfo: g,
        type: y,
        typeName: v,
        group: S,
        activeSection: HSApp.Util.EventGroupEnum.Catalog,
        clicksRatio: C
    }, !1)]
}
}
}
},
{

    getListenSignal: function() {

        return HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).signalIndependentPanelShow
    },
listen: function(e, t) {

    var n = e.data,
    i = HSApp.App.getApp().userTrackLogger.getLastTrackLog(),
    a = i  &&  i.actionType  ||  "";
    if (n  &&  n.isShowIndependent) return t.utrackArgs.set("catalogIndependentStart", !0),
    t.utrackArgs.set("activeSection", HSApp.Util.EventGroupEnum.IndependentPanel),
    t.utrackArgs.set("catalogIndependentVaild", !1),
    [(0, r.createLogData)("choose.Category", {

            description: "替换面板打开",
            activeSection: HSApp.Util.EventGroupEnum.IndependentPanel
        }, !1, "start")];
if ("choose.Category"   == =  a  &&  t.utrackArgs.get("catalogIndependentStart")) {

    t.utrackArgs.set("catalogIndependentStart", !1),
    t.utrackArgs.set("activeSection", HSApp.Util.EventGroupEnum.Catalog),
    t.utrackArgs.set("catalogPath", {
    });
var o = t.utrackArgs.get("catalogIndependentVaild");
return [(0, r.createLogData)("choose.Category", {

        description: "".concat(o ? d : p, ", 并结束在替换目录中操作"),
        validOperation: o,
        activeSection: HSApp.Util.EventGroupEnum.IndependentPanel
    }, !1, "end")]
}
}
},
{

    getListenSignal: function() {

        return HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).signalCatalogTabsClick
    },
listen: function(e, t) {

    if (t.utrackArgs.get("catalogIndependentStart")) {

        var n = e.data,
        i = {

            id: "",
            name: ""
        };
    return i = "first"   == =  n.type ? {

        id: n.tab.value,
        name: n.tab.label
    } : {

    id: "myModelLibrary",
    name: "我的",
    subItem: {

        id: n.tab.value,
        name: n.tab.label
    }
},
t.utrackArgs.set("catalogPath", i),
[(0, r.createLogData)("choose.Category", {

        description: "切换目录节点至".concat(i.name).concat(i.subItem  &&  i.subItem.name  ||  ""),
        group: HSFPConstants.LogGroupTypes.Category,
        activeSection: HSApp.Util.EventGroupEnum.IndependentPanel,
        clicksRatio: i
    }, !1)]
}
}
},
{

    getListenSignal: function() {

        return HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.metrics.Plugin").signalMouseEvent
    },
listen: function(e, t) {

    var n = HSApp.App.getApp(),
    i = n.userTrackLogger.getLastTrackLog(),
    a = e.data,
    s = i  &&  i.actionType  ||  "";
    if (!s.includes("choose.Category.End")  &&  t.utrackArgs.get("catalogStart")  &&  s.includes("choose.Category")  &&  !(0, o.isInCategoryArea)(a)) {

        var l = !1;
        if (n.activeEnvironmentId   == =  HSFPConstants.Environment.FaceMaterial) {

            var u = n.cmdManager.current;
            u.type   == =  HSFPConstants.CommandType.AddMaterial  &&  u.currentMaterial  &&  (l = !0, t.utrackArgs.get("imageSearchStart")  &&  t.utrackArgs.set("imageSearch", l), t.utrackArgs.get("textSearchStart")  &&  t.utrackArgs.set("textSearch", l))
        }
    if (t.utrackArgs.get("textSearchStart")  &&  !(0, o.isInCategoryArea)(a)) {

        t.utrackArgs.set("textSearchStart", !1);
        var c = t.utrackArgs.get("textSearch")  ||  !1;
        t.utrackArgs.set("textSearch", !1),
        n.userTrackLogger.push("choose.Category.searchText", {

            description: "使用鼠标操作非目录区域，结束文本搜索",
            type: "text",
            typeName: "文本搜索",
            validOperation: c,
            group: HSFPConstants.LogGroupTypes.Search
        }, {

        triggerType: "end"
    })
}
if (t.utrackArgs.get("imageSearchStart")  &&  !(0, o.isInCategoryArea)(a)) {

    t.utrackArgs.set("imageSearchStart", !1);
    var f = t.utrackArgs.get("imageSearch")  ||  !1;
    t.utrackArgs.set("imageSearch", !1),
    n.userTrackLogger.push("choose.Category.searchImage", {

        description: "使用鼠标操作非目录区域，结束以图搜图",
        type: "image",
        typeName: "以图搜图",
        validOperation: f,
        group: HSFPConstants.LogGroupTypes.Search
    }, {

    triggerType: "end"
})
}
var h = {

    description: "".concat(l ? d : p, ", 并用鼠标操作非目录区域结束在目录中操作"),
    validOperation: l,
    group: HSFPConstants.LogGroupTypes.PlaceToCanvas
};
return l  &&  Object.assign(h, {

    activeSection: HSApp.Util.EventGroupEnum.Catalog,
    clicksRatio: {

        id: "placetocanvas",
        name: "模型放置画布"
    }
}),
t.utrackArgs.set("catalogStart", !1),
[(0, r.createLogData)("choose.Category", h, !1, "end")]
}
}
},
{

    getListenSignal: function(e) {

        return e.keyboardManager.signalKeyDown
    },
listen: function(e, t) {

    var n = HSApp.App.getApp().userTrackLogger.getLastTrackLog(),
    i = n  &&  n.actionType  ||  "",
    a = HSApp.App.getApp();
    if (!i.includes("choose.Category.End")  &&  t.utrackArgs.get("catalogStart")  &&  i.includes("choose.Category")) {

        if (t.utrackArgs.get("textSearchStart")) {

            t.utrackArgs.set("textSearchStart", !1);
            var o = t.utrackArgs.get("textSearch")  ||  !1;
            t.utrackArgs.set("textSearch", !1),
            a.userTrackLogger.push("choose.Category.searchText", {

                description: "使用键盘操作非目录区域，结束文本搜索",
                type: "text",
                typeName: "文本搜索",
                validOperation: o,
                group: HSFPConstants.LogGroupTypes.Search
            }, {

            triggerType: "end"
        })
}
if (t.utrackArgs.get("imageSearchStart")) {

    t.utrackArgs.set("imageSearchStart", !1);
    var s = t.utrackArgs.get("imageSearch")  ||  !1;
    t.utrackArgs.set("imageSearch", !1),
    a.userTrackLogger.push("choose.Category.searchImage", {

        description: "使用键盘操作非目录区域，结束以图搜图",
        type: "image",
        typeName: "以图搜图",
        validOperation: s,
        group: HSFPConstants.LogGroupTypes.Search
    }, {

    triggerType: "end"
})
}
return t.utrackArgs.set("catalogStart", !1),
[(0, r.createLogData)("choose.Category", {

        description: "".concat(p, ", 并用键盘操作非目录区域结束在目录中操作"),
        validOperation: !1,
        group: HSFPConstants.LogGroupTypes.PlaceToCanvas
    }, !1, "end")]
}
}
},
{

    getListenSignal: function() {

        return HSApp.Catalog.CatalogSignalManager.getInstance().signalCatalogToUserTrackLogger
    },
listen: function(e) {

    var t,
    n = HSApp.App.getApp(),
    i = (0, o.getCategoryInfo)(e.data.argInfo),
    a = Object.assign({
    }, e.data, {

    argInfo: i
});
n.userTrackLogger.push(null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.actionType, a)
}
}]
}
