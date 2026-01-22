/**
 * Module: CategoryGroupEnum
 * Original ID: 623493
 * Exports: GlobalCategoryGroupEnum, CategoryGroupEnum
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.backendCatalogHelper = t.GlobalCategoryGroupEnum = t.CategoryGroupEnum = void 0;
var r = n(a(420799)),
o = n(a(797560)),
i = n(a(684190)),
l = n(a(999944)),
c = a(569624),
s = ["涂料",
    "壁纸",
    "壁布",
    "壁画",
    "瓷砖",
    "地板",
    "马赛克",
    "石材",
    "背景墙",
    "护墙板",
    "吊顶",
    "装饰线条",
    "天窗",
    "石膏线材质",
    "镜面&玻璃",
    "金属",
    "木皮",
    "烤漆",
    "吸塑",
    "双饰面",
    "亚克力",
    "UV耐磨漆",
    "填缝剂",
    "布料",
    "膜压",
    "包覆膜",
    "皮革",
    "黑板漆",
    "PET",
    "防火板",
    "户外地面材质",
    "外墙材质",
    "门",
    "窗",
    "扶手/护栏",
    "楼梯/地台"],
u = ["床",
    "沙发",
    "床榻/榻",
    "柜/架/几",
    "桌几",
    "椅类",
    "墩/凳",
    "隔断/屏风",
    "户外家具",
    "定制品",
    "厨房",
    "卫浴",
    "吸顶灯",
    "吊灯",
    "厨卫灯具",
    "落地灯",
    "台灯",
    "壁灯",
    "筒灯",
    "射灯",
    "轨道灯",
    "其它灯饰",
    "装饰画",
    "墙壁饰品",
    "摆饰",
    "地面摆饰",
    "儿童饰品",
    "玩具",
    "绿植",
    "植物",
    "布艺软饰",
    "窗帘",
    "文体",
    "配饰",
    "春节特辑",
    "圣诞特辑"],
d = ["大家电",
    "数码影像",
    "厨卫电器",
    "水电煤",
    "吊顶电器",
    "生活电器",
    "配电箱",
    "开关",
    "插座"],
p = ["结构部件",
    "门洞",
    "地洞",
    "墙龛",
    "地龛",
    "外景",
    "办公空间",
    "宾馆酒店餐饮",
    "商场超市",
    "人物",
    "临时",
    "品牌Logo",
    "定制衣柜"],
f = t.CategoryGroupEnum = {

    HARD_MATERISL: "HARD_MATERISL",
    FURNITURE: "FURNITURE",
    ELECTRICAL_APPLIANCE: "ELECTRICAL_APPLIANCE",
    EXCLUDE_CATEGORY: "EXCLUDE_CATEGORY",
    OTHER: "OTHER"
},
m = t.GlobalCategoryGroupEnum = {

    HARD_MATERISL: "interior finish",
    FURNITURE: "furnishing",
    ELECTRICAL_APPLIANCE: "electrical",
    EXCLUDE_CATEGORY: "EXCLUDE_CATEGORY",
    OTHER: "OTHER"
},
g = function() {

    return (0, l.default)((function e() {

        (0, i.default)(this, e), this.categoryTreeMap = void 0, this.iDGroup = void 0, this.hardMaterialId = void 0, this.furnitureId = void 0, this.electricalApplianceId = void 0, this.excludeCategory = void 0, this.categoryTypeMap = void 0, this.categoryTreeMap = new Map
    }), [{

        key: "setCatalogData",
        value: function(e, t) {

            this.categoryTreeMap = this.initCategoryTreeMap(e, t)
        }
}, {

key: "initCategoryTreeMap",
value: function(e, t) {

    var a = new Map,
    n = new Map,
    r = [],
    i = [],
    l = [],
    g = [],
    h = [],
    y = f;
    "fp"   == =  t  &&  (y = m), this.iDGroup = (0, o.default)((0, o.default)((0, o.default)((0, o.default)({
    }, y.HARD_MATERISL, r), y.FURNITURE, i), y.ELECTRICAL_APPLIANCE, l), y.OTHER, h);
var v = function(e, t) {

    e.forEach((function(e) {

        var o = "".concat(t, "/").concat(e.id);
        a.set(e.id, o);
        var f = (0, c.isGlobal)() ? (0, c.getEnCategoryTypeName)(e.name) : e.name;
        s.includes(e.name) ? (r.push(e.id), n.set(e.id, f)) : u.includes(e.name) ? (i.push(e.id), n.set(e.id, f)) : d.includes(e.name) ? (l.push(e.id), n.set(e.id, f)) : p.includes(e.name) ? (g.push(e.id), n.set(e.id, f)) : h.push(e.id), v(e.categories, o)
    }))
};
return v(e.items  ||  e, ""), this.hardMaterialId = r, this.furnitureId = i, this.electricalApplianceId = l, this.excludeCategory = g, this.categoryTypeMap = n, a
}
}, {

key: "getValidCategory",
value: function(e) {

    var t = this;
    return e instanceof Array ? e.find((function(e) {

        return t.categoryTreeMap.get(e)
    })) : e
}
}, {

key: "getValidCategoryType",
value: function(e) {

    return e ? this.getValidCategory(e.split(", ")) : void 0
}
}, {

key: "getCategoryTreePath",
value: function(e) {

    return this.categoryTreeMap.get(e)
}
}, {

key: "getCategoryTypeName",
value: function(e) {

    if (e) {

        var t = this.getCategoryTreePath(e);
        if (t) {

            var a = [].concat((0, r.default)(this.hardMaterialId), (0, r.default)(this.furnitureId), (0, r.default)(this.electricalApplianceId)).find((function(e) {

                return t.includes(e)
            }));
        return this.categoryTypeMap.get(a)
    }
}
}
}, {

key: "getGroupLevelType",
value: function(e, t) {

    var a = f;
    "fp"   == =  t  &&  (a = m);
    var n = this.getCategoryTreePath(e);
    if (!n) return a.OTHER;
    var r = function(e, t) {

        return e.some((function(e) {

            return t.includes(e)
        }))
};
return r(this.hardMaterialId, n) ? a.HARD_MATERISL : r(this.furnitureId, n) ? a.FURNITURE : r(this.electricalApplianceId, n) ? a.ELECTRICAL_APPLIANCE : r(this.excludeCategory, n) ? a.EXCLUDE_CATEGORY : a.OTHER
}
}, {

key: "getGroupLevelIndex",
value: function(e, t) {

    var a = this.getGroupLevelType(e, t),
    n = this.getCategoryTreePath(e);
    return n ? this.iDGroup[a] ? this.iDGroup[a].findIndex((function(e) {

        return n.includes(e) > 0
    })) : 0 : Number.MAX_VALUE
}
}])
}();
t.backendCatalogHelper = new g
}
