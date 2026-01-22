/**
 * Module: Magic
 * Original ID: 94184
 * Exports: PageSize, PAGES, Magic
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.modules = t.domainList = t.defaultDragModel = t.PageSize = t.PAGES = t.Magic = void 0;
var a,
i = o(n(797560)),
r = n(323949),
l = o(n(873727)),
s = o(n(103923)),
c = o(n(865516)),
u = n(585362);
t.modules = (a = {
}, (0, i.default)((0, i.default)((0, i.default)((0, i.default)((0, i.default)((0, i.default)((0, i.default)((0, i.default)((0, i.default)((0, i.default)(a, r.environment.Default, {

name: "通用/户型/模型"
}), r.environment.CustomizedCeilingModel, {

name: "硬装吊顶"
}), r.environment.CustomizedBackgroundWall, {

name: "硬装背景墙"
}), r.environment.CustomizedPlatform, {

name: "硬装地台"
}), r.environment.MixPaint, {

name: "硬装铺贴"
}), r.environment.CustomizedPM, {

name: "自由造型"
}), r.environment.Render, {

name: "渲染"
}), "atlas-render", {

name: "视频渲染"
}), "upload-model", {

name: "上传模型"
}), r.environment.ConcealedWorkV2, {

name: "水电"
}), (0, i.default)(a, "other", {

name: "其他"
})),
t.PageSize = 50,
t.defaultDragModel = {

    pageSize: {

        width: 300,
        height: 470,
        positionX: "right"
    },
zoomable: {

    used: !1
}
},
t.Magic = function(e) {

    return e.new = "u6tklt3u60yg",
    e.old = "61cd47b78148",
    e
}({
}),
t.domainList = [{

        key: "",
        name: "全部"
    },
{

    key: "tpzz",
    name: "定制生产"
},
{

    key: "ihomeDecoration",
    name: "装企工作台"
},
{

    key: "ihomeStore",
    name: "智慧门店"
},
{

    key: "ihomeFactory",
    name: "定制工厂"
},
{

    key: "ihomeXmerchant",
    name: "线下工作台"
},
{

    key: "designMerchant",
    name: "躺平工作台"
},
{

    key: "shejishi",
    name: "设计师工作台"
},
{

    key: "icbu",
    name: "国际站"
},
{

    key: "enterprise",
    name: "直营店"
},
{

    key: "ihomeServiceProvider",
    name: "定制软件商"
},
{

    key: "ihomeSupplier",
    name: "定制材料供应商"
},
{

    key: "default",
    name: "公开版"
}],
t.PAGES = {

    HomePage: u.HomePage,
    SearchPage: l.default,
    PeriodPage: c.default,
    ArticlePage: s.default
}
}
