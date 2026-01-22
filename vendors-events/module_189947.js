/**
 * Module: module_189947
 * Original ID: 189947
 */

(e, t, n) => {

    "use strict";
    n.r(t),
    n.d(t, {

        default: () => ba
    });
var o = n(883327),
a = n(276033),
r = n.n(a),
i = n(304883),
s = n.n(i),
c = n(165752),
l = n(948579),
d = n(296203),
g = n(900616),
u = n(166861),
p = n.n(u),
h = n(697159),
f = n(695305),
m = n(798639),
v = n(495472),
E = n(67153),
x = n(722592),
y = n(873185),
w = n.n(y),
b = n(241596),
_ = n(174156),
C = n(465040),
A = n(338117),
S = function(e, t) {

    return S = Object.setPrototypeOf  ||  {

        __proto__: []
    }
instanceof Array  &&  function(e, t) {

    e.__proto__ = t
}  ||  function(e, t) {

for (var n in t) Object.prototype.hasOwnProperty.call(t, n)  &&  (e[n] = t[n])
},
S(e, t)
};

function P(e, t) {

    if ("function"  !=  typeof t  &&  null  ! ==   t) throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");

    function n() {

        this.constructor = e
    }
S(e, t),
e.prototype = null   == =  t ? Object.create(t) : (n.prototype = t.prototype, new n)
}
var I = function() {

    return I = Object.assign  ||  function(e) {

        for (var t, n = 1, o = arguments.length; n < o; n++)
        for (var a in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, a)  &&  (e[a] = t[a]);
        return e
    },
I.apply(this, arguments)
};

function T(e, t) {

    var n = {
    };
for (var o in e) Object.prototype.hasOwnProperty.call(e, o)  &&  t.indexOf(o) < 0  &&  (n[o] = e[o]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (o = Object.getOwnPropertySymbols(e); a < o.length; a++) t.indexOf(o[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, o[a])  &&  (n[o[a]] = e[o[a]])
}
return n
}

function M(e, t, n, o) {

    return new(n  ||  (n = Promise))((function(a, r) {

        function i(e) {

            try {

                c(o.next(e))
            } catch (e) {

            r(e)
        }
}

function s(e) {

    try {

        c(o.throw(e))
    } catch (e) {

    r(e)
}
}

function c(e) {

    var t;
    e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {

        e(t)
    }))).then(i, s)
}
c((o = o.apply(e, t  ||  [])).next())
}))
}

function F(e, t) {

    var n,
    o,
    a,
    r = {

        label: 0,
        sent: function() {

            if (1 & a[0]) throw a[1];
            return a[1]
        },
    trys: [],
    ops: []
},
i = Object.create(("function"  ==  typeof Iterator ? Iterator : Object).prototype);
return i.next = s(0),
i.throw = s(1),
i.return = s(2),
"function"  ==  typeof Symbol  &&  (i[Symbol.iterator] = function() {

    return this
}),
i;

function s(s) {

    return function(c) {

        return function(s) {

            if (n) throw new TypeError("Generator is already executing.");
            for (; i  &&  (i = 0, s[0]  &&  (r = 0)), r;) try {

                if (n = 1, o  &&  (a = 2 & s[0] ? o.return : s[0] ? o.throw  ||  ((a = o.return)  &&  a.call(o), 0) : o.next)  &&  !(a = a.call(o, s[1])).done) return a;
                switch (o = 0, a  &&  (s = [2 & s[0], a.value]), s[0]) {

                    case 0:
                    case 1:
                    a = s;
                    break;
                    case 4:
                    return r.label++,
                    {

                        value: s[1],
                        done: !1
                    };
                case 5:
                r.label++,
                o = s[1],
                s = [0];
                continue;
                case 7:
                s = r.ops.pop(),
                r.trys.pop();
                continue;
                default:
                if (!((a = (a = r.trys).length > 0  &&  a[a.length - 1])  ||  6  ! ==   s[0]  &&  2  ! ==   s[0])) {

                    r = 0;
                    continue
                }
            if (3   == =  s[0]  &&  (!a  ||  s[1] > a[0]  &&  s[1] < a[3])) {

                r.label = s[1];
                break
            }
        if (6   == =  s[0]  &&  r.label < a[1]) {

            r.label = a[1],
            a = s;
            break
        }
    if (a  &&  r.label < a[2]) {

        r.label = a[2],
        r.ops.push(s);
        break
    }
a[2]  &&  r.ops.pop(),
r.trys.pop();
continue
}
s = t.call(e, r)
} catch (e) {

s = [6,
    e],
o = 0
} finally {

n = a = 0
}
if (5 & s[0]) throw s[1];
return {

    value: s[0] ? s[1] : void 0,
    done: !0
}
}([s, c])
}
}
}

function k(e) {

    var t = "function"  ==  typeof Symbol  &&  Symbol.iterator,
    n = t  &&  e[t],
    o = 0;
    if (n) return n.call(e);
    if (e  &&  "number"  ==  typeof e.length) return {

        next: function() {

            return e  &&  o  >=  e.length  &&  (e = void 0),
            {

                value: e  &&  e[o++],
                done: !e
            }
    }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
}

function V(e, t) {

    var n = "function"  ==  typeof Symbol  &&  e[Symbol.iterator];
    if (!n) return e;
    var o,
    a,
    r = n.call(e),
    i = [];
    try {

        for (;
        (void 0   == =  t  ||  t-- > 0)  &&  !(o = r.next()).done;) i.push(o.value)
    } catch (e) {

    a = {

        error: e
    }
} finally {

try {

    o  &&  !o.done  &&  (n = r.return)  &&  n.call(r)
} finally {

if (a) throw a.error
}
}
return i
}

function N() {

    for (var e = [], t = 0; t < arguments.length; t++) e = e.concat(V(arguments[t]));
    return e
}
"function"  ==  typeof SuppressedError  &&  SuppressedError;
var D,
B,
R,
L,
U,
O = Object.freeze({

    INIT_CATALOG: "INIT_CATALOG",
    SELECT_MENU: "SELECT_MENU",
    CHANGE_PAGE_WIDTH: "CHANGE_PAGE_WIDTH",
    CHANGE_TREE_WIDTH: "CHANGE_TREE_WIDTH",
    SELECT_MENU_ITEM: "SELECT_MENU_ITEM",
    RESET_MENU_ITEM: "RESET_MENU_ITEM",
    GET_CACHE_PAGE: "GET_CACHE_PAGE",
    RESET_MENU_SELECTED: "RESET_MENU_SELECTED",
    SWITCH_ACTIVITY: "SWITCH_ACTIVITY",
    SET_MODEL_TREE_EXPAND_STATUS: "SET_MODEL_TREE_EXPAND_STATUS",
    SHOW_PAGE: "SHOW_PAGE",
    SET_STYLER_MEMBER: "SET_STYLER_MEMBER",
    SET_SELECTED_MENU_ITEM: "SET_SELECTED_MENU_ITEM"
}),
z = {

    subMenuData: void 0,
    menuCatalogData: void 0,
    selectedCategory: void 0,
    customConfig: void 0,
    defaultExpandCatalogTree: !1
},
W = {

    show: !0,
    pageWidth: 280,
    offsetTreeWidth: 0
},
j = {

    isSearchState: !1
},
Q = {

    showTree: !1,
    isDefaultExpandTree: !1
},
H = {

    stylerMember: !1
},
K = {

    selectedState: !1
},
G = (0, c.y$)((0, c.HY)({

    selectMenu: function(e, t) {

        switch (void 0   == =  e  &&  (e = z), t.type) {

            case O.SELECT_MENU:
            case O.SELECT_MENU_ITEM:
            case O.GET_CACHE_PAGE:
            return Object.assign({
            }, e, t.data);
        case O.RESET_MENU_ITEM:
        return Object.assign({
        }, z);
    default:
    return e
}
},
resetMenuSelect: function(e, t) {

    return void 0   == =  e  &&  (e = j), t.type   == =  O.RESET_MENU_SELECTED ? Object.assign({
    }, e, {

    isSearchState: t.data
}) : e
},
pageContainer: function(e, t) {

    switch (void 0   == =  e  &&  (e = W), t.type) {

        case O.CHANGE_PAGE_WIDTH:
        return Object.assign({
        }, e, {

        pageWidth: t.pageWidth
    });
case O.SHOW_PAGE:
return Object.assign({
}, e, {

show: t.show
});
default:
return e
}
},
modalTreeExpandStatus: function(e, t) {

    return void 0   == =  e  &&  (e = Q), t.type   == =  O.SET_MODEL_TREE_EXPAND_STATUS ? Object.assign({
    }, e, t.data) : e
},
memberSystem: function(e, t) {

    return void 0   == =  e  &&  (e = H), t.type   == =  O.SET_STYLER_MEMBER ? Object.assign({
    }, e, {

    stylerMember: t.data
}) : e
},
showSubMenuItemSelectedState: function(e, t) {

    return void 0   == =  e  &&  (e = K), t.type   == =  O.SET_SELECTED_MENU_ITEM ? Object.assign({
    }, e, {

    selectedState: t.data
}) : e
}
}));
(U = D  ||  (D = {
})).ProductPage = "productPage",
U.EnterprisePage = "enterprisePage",
U.AgentEnterprisePage = "agentEnterprisePage",
U.AgentEnterpriseMaterialPage = "agentEnterpriseMaterialPage",
U.MyProductPage = "myProductPage",
U.MyFavoritePage = "myFavoritePage",
U.MyMaterialPage = "myMaterialPage",
U.MyRecentPage = "myRecentPage",
U.ModelHomePage = "homePage",
U.ShrinkProductPage = "shrinkProductPage",
function(e) {

    e.modelLibrary = "modelLibrary",
    e.enterpriseModelLibrary = "enterpriseModelLibrary",
    e.agentEnterpriseModelLibrary = "agentEnterpriseModelLibrary",
    e.agentEnterpriseMaterialLibrary = "agentEnterpriseMaterialLibrary",
    e.myModelLibrary = "myModelLibrary"
}(B  ||  (B = {
})),
function(e) {

    e.modelTab = "modelLibrary",
    e.agentEnterpriseTab = "agentEnterpriseModelLibraryTab",
    e.enterpriseTab = "enterpriseModelLibrary",
    e.myTab = "myLibrary"
}(R  ||  (R = {
})),
function(e) {

    e.specialTopic = "specialTopic",
    e.merchantModelLibrary = "merchantModelLibrary",
    e.myFavorites = "myfavorites",
    e.myOwnProducts = "myownproducts",
    e.myRecent = "myrecent",
    e.myPaid = "mypaid",
    e.modelHomePage = "homePage",
    e.teamBrandPage = "teamBrandPage"
}(L  ||  (L = {
}));
var q,
Y = function(e) {

    return {

        type: O.SELECT_MENU,
        data: e
    }
},
X = function(e) {

    return {

        type: O.SHOW_PAGE,
        show: e
    }
},
J = function(e) {

    return {

        type: O.RESET_MENU_SELECTED,
        data: e
    }
},
Z = function(e) {

    return {

        type: O.SET_STYLER_MEMBER,
        data: e
    }
},
$ = function(e) {

    return {

        type: O.SET_SELECTED_MENU_ITEM,
        data: e
    }
},
ee = (0, g.createFromIconfontCN)({

    scriptUrl: ["//at.alicdn.com/t/a/font_2367128_2im7gqwug9a.js"]
}),
te = {

    color: "#1c1c1c",
    fontSize: "18px"
},
ne = function(e) {

    var t = e.showType,
    n = e.hoverColor,
    o = e.clickColor,
    a = e.mouseDownColor,
    r = e.mouseUpColor,
    c = e.iconOnclick,
    l = e.onMouseEnter,
    d = e.onMouseLeave,
    g = e.customClass,
    u = void 0   == =  g ? "" : g,
    p = e.customStyle,
    h = void 0   == =  p ? te : p,
    f = V((0, i.useState)(Object.assign({
    }, te, h)), 2),
m = f[0],
v = f[1];
return (0, i.useEffect)((function() {

    h  &&  v(Object.assign({
    }, te, h))
}), [h]),
s().createElement("div", {

    className: "hsc-iconfont-view " + u,
    onMouseEnter: function() {

        l  &&  l(), n  &&  v(Object.assign({
        }, te, h, {

        color: n
    }))
},
onMouseLeave: function() {

    d  &&  d(), n  &&  v(Object.assign({
    }, te, h))
},
onMouseDown: function(e) {

    a  &&  v(Object.assign({
    }, te, h, {

    color: a
}))
},
onMouseUp: function(e) {

    r  &&  v(Object.assign({
    }, te, h, {

    color: r
}))
},
onClick: function(e) {

    return function(e) {

        c  &&  c(e), o  &&  v(Object.assign({
        }, te, h, {

        color: o
    }))
}(e)
}
}, s().createElement(ee, {

type: t,
style: m
}))
},
oe = function(e) {

    var t = Object.assign({
    }, e),
n = e.background,
o = e.customClass;
delete t.background,
delete t.customClass;
var a = {

    width: n.width,
    height: n.height
},
r = V((0, i.useState)(a), 2),
c = r[0],
l = r[1],
d = function() {

    l(n)
},
g = function() {

    l(a)
};
return s().createElement("div", {

    className: "hsc-radius-view " + o,
    style: c,
    onMouseEnter: d,
    onMouseLeave: g,
    onMouseDown: g,
    onMouseUp: d
}, s().createElement(ne, I({
}, t)))
},
ae = function(e) {

    var t = e.dropdownOptions,
    n = e.onDropdownChange,
    o = e.onBack,
    a = e.rightContent,
    r = e.showManagement,
    c = void 0  ! ==   r  &&  r,
    l = e.favContent,
    g = e.className,
    u = e.showBackIcon,
    h = void 0   == =  u  ||  u,
    f = V((0, i.useState)(!1), 2),
    m = f[0],
    v = f[1],
    E = V((0, i.useState)(e.title), 2),
    x = E[0],
    y = E[1],
    w = (0, i.useRef)({
    });
(0, i.useEffect)((function() {

    y(x)
}), [x]);
var b = [];
return t  &&  t.forEach((function(e, t) {

    b.push(s().createElement("p", {

        key: t,
        className: "option-name",
        onClick: function() {

            return o = (t = e).name, v(!1), void(n  &&  (y(o), n(t)));
            var t, o
        }
}, e.name))
})),
s().createElement("div", {

    className: "hsc-back-header " + g
}, s().createElement("span", {

className: "back-img",
onClick: o
}, h  &&  s().createElement(oe, {

showType: "hs_xian_fanhui",
mouseDownColor: "#396efe",
mouseUpColor: "#1c1c1c",
background: {

    width: "30px",
    height: "30px",
    borderRadius: "30px",
    background: "#efefef"
}
})), s().createElement("div", {

className: "content " + (b.length > 0 ? "" : "no-background")
}, function() {

if (w  &&  w.current) {

    var e = w.current;
    if (e.scrollWidth - e.offsetWidth > 0) return !0
}
return !1
}() ? s().createElement(d.m_, {

title: x  ||  "",
placement: "top",
color: "dark"
}, s().createElement("div", {

className: p()("title", {

    "title-max-width": !!a  &&  c
}),
onClick: function() {

    return v(!m)
},
ref: w
}, x)) : s().createElement("div", {

className: p()("title", {

    "title-max-width": !!a  &&  c
}),
onClick: function() {

    return v(!m)
},
ref: w
}, x), b.length > 0  &&  s().createElement(ne, {

showType: "hs_xiao_danjiantou_xia",
customClass: "arrow",
customStyle: {

    fontSize: "8px"
},
iconOnclick: function() {

    return v(!m)
}
}), m  &&  b.length > 0  &&  s().createElement("div", {

className: "option-block"
}, s().createElement(d.OY, {

scrollYTip: !0,
className: "option-scroll-area"
}, b))), a  &&  s().createElement("span", {

className: p()("manage-content-wrapper", {

    "right-content-right-margin": c
})
}, a), l  &&  s().createElement("span", {

className: p()("fav-content-wrapper", {

    "right-content-right-margin": c
})
}, l))
},
re = {

    CURRENCY_SYMBOL: "¥",
    SHEJIJIA_CATALOG_SEARCH_HISTORY: "shejijiaCatalogSearchHistory",
    CATALOG_PANEL_SHOW_TYPE_ENUM: {

        Tree: "tree",
        FlatCategory: "flatCategory",
        Cascader: "cascader",
        Flat: "flat"
    },
SEARCH_BACK_ICON_TYPE: {

    Back: "back",
    Delete: "delete"
},
TENANT: "ezhome",
SHOW_COMMISSION: !0
},
ie = function() {

    function e() {
    }
return e.mergeAppConfig = function(e, t) {

    void 0   == =  e  &&  (e = {
    }),
void 0   == =  t  &&  (t = {
}),
Object.assign(re, e, {

    userInfo: t
})
},
Object.defineProperty(e, "Config", {

    get: function() {

        return re
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e, "UserInfo", {

    get: function() {

        return re.userInfo
    },
enumerable: !1,
configurable: !0
}),
e
}(),
se = function() {

    function e() {
    }
return e.setLang = function(e) {

    this.currentLang = e
},
e.getLang = function() {

    return this.currentLang
},
e.mergeAppConfig = function(e, t) {

    void 0   == =  e  &&  (e = {
    }),
void 0   == =  t  &&  (t = {
}),
ie.mergeAppConfig(e, t)
},
e.setGoodsDesConfig = function(e) {

    this.goodsDesConfig = e
},
e.getGoodsDesConfig = function() {

    return ""   == =  this.goodsDesConfig  &&  le.setGoodsConfig(),
    this.goodsDesConfig
},
e.currentLang = "zh_CN",
e.goodsDesConfig = "",
e
}(),
ce = "MODEL_CARD_HOVER",
le = function() {

    function e() {
    }
return e.getQueryStrings = function() {

    var e = {
    };
return location.search.replace("?", "").split("&").forEach((function(t) {

    var n = t.split("=");
    2   == =  n.length  &&  (e[n[0]] = decodeURIComponent(n[1].replace(/\+/g, "%20")))
})),
e
},
e.isHXRR = function() {

    return "true"   == =  this.getQueryStrings().hxrr
},
e.isIHomeDecoration = function() {

    return "ihomeDecoration"   == =  this.getQueryStrings().env
},
e.isIhomeXmerchant = function() {

    return "ihomeXmerchant"   == =  this.getQueryStrings().env
},
e.buildContentSize = function(e) {

    var t;
    return null   == =  (t = wa.getUtils())  ||  void 0   == =  t ? void 0 : t.buildContentSize(e)
},
e.matchGUID = function(e) {

    var t = decodeURIComponent(e).trim();
    if (36  ! ==   t.length) return !1;
    if (t) {

        var n = /\b[a-f0-9]{
            8
        }(?:-[a-f0-9]{
        4
    }){
    3
}-[a-f0-9]{
12
}\b/i.exec(t);
return n  &&  n[0]
}
},
e.getDeepItems = function(e) {

    var t = this.getChild(e, []);
    return {

        name: this.currentName,
        items: t
    }
},
e.getChild = function(e, t) {

    var n,
    o = e[0];
    return o  &&  (t.push(o.id), this.currentName = o.name),
    (null   == =  (n = null  ==  o ? void 0 : o.categories)  ||  void 0   == =  n ? void 0 : n.length) > 0 ? this.getChild(o.categories, t) : t
},
e.getPoolIdList = function(t, n) {

    return void 0   == =  n  &&  (n = []),
    t ? (t instanceof Array  ||  (t = [t]), t.forEach((function(t) {

        (null  ==  t ? void 0 : t.poolId)  &&  n.push(null  ==  t ? void 0 : t.poolId), (null  ==  t ? void 0 : t.children)  &&  e.getPoolIdList(t.children, n)
    })), n) : n
},
e.alignCategoriesToChilren = function(e) {

    var t = this;
    e  &&  !e.children  &&  (e.categories  &&  e.categories.length > 0 ? (Object.assign(e, {

        children: e.categories
    }), e.categories.forEach((function(e) {

    return t.alignCategoriesToChilren(e)
}))) : Object.assign(e, {

children: []
}))
},
e.getCategoriesPathById = function(e, t, n, o) {

    for (var a, r, i = 0; i < t.length; i++) {

        var s = t[i],
        c = (null   == =  (a = s.custAttr)  ||  void 0   == =  a ? void 0 : a.split(", "))  ||  [];
        if (s.id   == =  e  ||  o  &&  c.includes(o)) return n.path.push(s),
        !0;
        if ((null   == =  (r = null  ==  s ? void 0 : s.categories)  ||  void 0   == =  r ? void 0 : r.length) > 1) {

            if (n.path.push(s), this.getCategoriesPathById(e, s.categories, n)) return !0;
            n.path.pop()
        }
}
return !1
},
e.getCategoriesIndex = function(e, t) {

    return e  &&  (null  ==  e ? void 0 : e.findIndex((function(e) {

        var n, o;
        return (null  ==  e ? void 0 : e.id)   == =  (null   == =  (o = null   == =  (n = null  ==  t ? void 0 : t.path)  ||  void 0   == =  n ? void 0 : n[0])  ||  void 0   == =  o ? void 0 : o.id)
    })))
},
e.getValidCategories = function(e, t) {

    if ("default"  ! ==   xa.getInstance().activeEnvironmentId) return e;
    var n = Array.prototype.concat(e);
    if ("homePage"   == =  t) n = n.find((function(e) {

        return "homePage"   == =  (null  ==  e ? void 0 : e.custAttr)
    }));
else {

    var o = n.findIndex((function(e) {

        return "homePage"   == =  (null  ==  e ? void 0 : e.custAttr)
    }));
o > -1  &&  n.splice(o, 1)
}
return n
},
e.getCategoriesById = function(e, t, n, o) {

    if (e  ||  o) {

        var a = this.getValidCategories(t, o);
        this.getCategoriesPathById(e, a, n, o),
        n.index = this.getCategoriesIndex(t, n)
    }
},
e.addParam = function(e, t, n) {

    var o = e;
    return e.includes("?") ? o  +=  "&" : o  +=  "?",
    o + (t + "=") + n
},
e.nearlyEquals = function(e, t, n) {

    return void 0   == =  n  &&  (n = .1),
    Math.abs(e - t)  <=  n
},
e.setCurrentExpandTree = function(e, t) {

    this.currentExpandTree[e] = t
},
e.getCurrentExpandTree = function(e) {

    return this.currentExpandTree[e]
},
e.setGoodsConfig = function() {

    return M(this, void 0, void 0, (function() {

        var e, t;
        return F(this, (function(n) {

            switch (n.label) {

                case 0:
                return e = xa.getInstance().CatalogManager, [4, ((t = e  &&  e.dataManager)  &&  t.getGoodsConfig  &&  t.getGoodsConfig.bind(t))({

                        keyList: [ce]
                    }).then((function(e) {

                    var t = "";
                    e  &&  e.result  &&  e.result.map((function(e) {

                        e.key   == =  ce  &&  (t = e.config)
                    })), se.setGoodsDesConfig(t)
            }))];
    case 1:
    return n.sent(), [2]
}
}))
}))
},
e.getPackageDetailList = function(e) {

    return M(this, void 0, void 0, (function() {

        var t, n, o, a, r;
        return F(this, (function(i) {

            switch (i.label) {

                case 0:
                t = xa.getInstance().CatalogManager, n = t  &&  t.dataManager, o = n  &&  n.getPackageDetailList  &&  n.getPackageDetailList.bind(n), i.label = 1;
                case 1:
                return i.trys.push([1, 3, , 4]), [4, o({

                        modelId: e,
                        poolId: "",
                        pageNum: 1,
                        pageSize: 3
                    })];
            case 2:
            return (a = i.sent()) ? [2, a  ||  {
                }] : [2, Promise.reject(a)];
        case 3:
        return r = i.sent(), [2, Promise.reject(r)];
        case 4:
        return [2]
    }
}))
}))
},
e.getSortParam = function(e) {

    var t = ["hotSelling",
        "rebate"];
    return (null  ==  t ? void 0 : t.indexOf(e)) > -1 ? {

        sortAssist: e,
        sort: "rank",
        sortId: e
    } : {

    sortAssist: "",
    sort: e,
    sortId: e
}
},
e.isParametricReplace = function(e) {

    return ["hardcover_params_backdrop_product",
        "hardcover_params_backdrop_inner",
        "hardcover_params_backdrop_semi_product",
        "hardcover_params_backdrop_profile",
        "material"].includes(e)
},
e.currentName = "",
e.currentExpandTree = {
},
e.dir = function(e, t) {

    for (var n = []; e  &&  9  ! ==   e.nodeType;) 1   == =  e.nodeType  &&  n.push(e),
    e = e[t];
    return n
},
e.parents = function(t) {

    var n = t.parentNode;
    return e.dir(n, "parentNode")
},
e.getRefRect = function(e, t) {

    return e  &&  e.current ? e.current.getBoundingClientRect()[t] : 0
},
e.calcHeight = function(t, n, o) {

    for (var a = 0, r = 0, i = 0; i < n.length; i++) a  +=  e.getRefRect(n[i], t);
    for (i = 0; i < o.length; i++) r  +=  e.getRefRect(o[i], t);
    return a - r
},
e.getSameItem = function(e, t) {

    for (var n = "", o = 0; o < t.length; o++)
    for (var a = t[o], r = 0; r < e.length; r++) {

        var i = e[r];
        if (a   == =  i) {

            n = i;
            break
        }
}
return n
},
e.buildAllTreeData = function(t) {

    var n = [];
    return null  ==  t  ||  t.forEach((function(t) {

        var o = e.buildTreeData([t], "firstpath", t);
        n = n.concat(o)
    })),
n
},
e.buildTreeData = function(t, n, o) {

    void 0   == =  n  &&  (n = "firstpath");
    var a = [];
    return Array.isArray(t)  &&  0  ! ==   (null  ==  t ? void 0 : t.length) ? (null  ==  t  ||  t.map((function(t) {

        var r = t.id,
        i = void 0   == =  r ? "" : r,
        s = t.name,
        c = void 0   == =  s ? "" : s,
        l = t.thumbnail,
        d = void 0   == =  l ? "" : l,
        g = t.type,
        u = void 0   == =  g ? "" : g;
        t.props;
        var p = t.categories,
        h = void 0   == =  p ? [] : p;
        t.poolId;
        var f = t.branchId,
        m = n + "/" + i,
        v = "firstpath"   == =  n,
        E = !(f  ||  h  &&  (null  ==  h ? void 0 : h.length)),
        x = o  &&  ("package"   == =  (null  ==  o ? void 0 : o.type)  ||  "package"   == =  (null  ==  o ? void 0 : o.id)),
        y = x ? e.getPackageChildIdsList(t, m) : [String(i)],
        w = x ? [null  ==  o ? void 0 : o.poolId] : e.getPoolIdList(t),
        b = m.split("/");
        b.shift();
        var _ = {

            key: String(i),
            title: c,
            id: String(i),
            categories: h,
            categoriesIds: String(i),
            icon: d,
            poolIds: w,
            poolType: u,
            path: m,
            children: h  &&  h.length > 0 ? e.buildTreeData(h, m, o) : [],
            isLeaf: E,
            decoFolderIdList: y,
            searchInSelectedFolder: !v,
            rootPoolId: (null  ==  o ? void 0 : o.rootPoolId)  ||  "",
            rootId: null  ==  b ? void 0 : b[0],
            needExpendKeys: b
        };
    a.push(Object.assign(t, _))
})), a) : []
},
e.getPackageChildIdsList = function(t, n) {

    if (n) {

        var o = n  &&  n.split("/")  ||  [],
        a = [null  ==  t ? void 0 : t.id];
        return o.length > 2  &&  (a = e.getIdList(t, [])),
        a
    }
},
e.getIdList = function(t, n) {

    return void 0   == =  n  &&  (n = []),
    t ? (t instanceof Array  ||  (t = [t]), t.forEach((function(t) {

        (null  ==  t ? void 0 : t.id)  &&  n.push(null  ==  t ? void 0 : t.id), (null  ==  t ? void 0 : t.categories)  &&  e.getIdList(t.categories, n)
    })), n) : n
},
e.addToSearchBoxHistoryList = function(e) {

    var t = localStorage.getItem(ie.Config.SHEJIJIA_CATALOG_SEARCH_HISTORY),
    n = t ? JSON.parse(t) : [],
    o = null  ==  n ? void 0 : n.indexOf(e);
    - 1  ! ==   o  &&  n.splice(o, 1),
    n.unshift(e),
    localStorage.setItem(ie.Config.SHEJIJIA_CATALOG_SEARCH_HISTORY, JSON.stringify(n.slice(0, 10)))
},
e.getSearchBoxHistoryList = function() {

    var e = localStorage.getItem(ie.Config.SHEJIJIA_CATALOG_SEARCH_HISTORY);
    return e ? JSON.parse(e) : []
},
e.clearSearchBoxHistoryList = function() {

    localStorage.removeItem(ie.Config.SHEJIJIA_CATALOG_SEARCH_HISTORY)
},
e.getAllKeys = function(e) {

    var t = [],
    n = function(e) {

        t.push(e.key),
        e.children  &&  e.children.forEach((function(e) {

            n(e)
        }))
};
return e.forEach((function(e) {

    e.children.forEach((function(e) {

        n(e)
    }))
})),
t
},
e.getAllIds = function(e) {

    var t = [];
    return e.forEach((function(e) {

        t.push(e.key)
    })),
t
},
e.addToArr = function(e, t) {

    if (-1   == =  (null  ==  e ? void 0 : e.findIndex((function(e) {

        return e   == =  t
    })))) return e.concat(t)
},
e.delFromArr = function(e, t) {

    var n = null  ==  e ? void 0 : e.findIndex((function(e) {

        return e   == =  t
    }));
if (-1  ! ==   n) return e.splice(n, 1),
e
},
e.getAllEnterprisePoolIds = function() {

    var e = xa.getInstance().getMenuData(),
    t = (null  ==  e ? void 0 : e.find((function(e) {

        return "enterpriseModelLibrary"   == =  e.id
    }))).data,
n = [];
return (void 0   == =  t ? [] : t).forEach((function(e) {

    var t, o = e.id,
    a = void 0   == =  o ? "" : o,
    r = e.categories,
    i = void 0   == =  r ? [] : r;
    if ("hardcover_params_backdrop"   == =  a) i.forEach((function(e) {

        var t;
        if (e) {

            var o = e.categories,
            a = void 0   == =  o ? [] : o,
            r = (null  ==  a ? void 0 : a.length) > 0  &&  (null   == =  (t = a[0])  ||  void 0   == =  t ? void 0 : t.poolId);
            n.push(r)
        }
}));
else {

    var s = (null  ==  i ? void 0 : i.length) > 0  &&  (null   == =  (t = i[0])  ||  void 0   == =  t ? void 0 : t.poolId)  ||  "";
    s  &&  n.push(s)
}
})),
n
},
e.loopTreeNodeIcon = function(t, n) {

    n(t),
    t.map((function(t) {

        n(null  ==  t ? void 0 : t.children), t.children  &&  t.children.length  &&  e.loopTreeNodeIcon(t.children, n)
    }))
},
e.getSwitcherFakeIcon = function(t) {

    var n = t  ||  [];
    if (n.length > 0) {

        var o = !1;
        if (n.forEach((function(e) {

            var t;
            (null   == =  (t = e.children)  ||  void 0   == =  t ? void 0 : t.length) > 0  &&  (o = !0)
        })), o) n.forEach((function(t) {

        e.getSwitcherFakeIcon(t)
    }));
else
for (var a in n) n[a].className = n[a].className ? n[a].className + " switcher-noop-hide" : "switcher-noop-hide"
}
return n
},
e.accMultiply = function(e, t) {

    var n = 0,
    o = e.toString(),
    a = t.toString();
    try {

        n  +=  o.split(".")[1].length
    } catch (e) {
}
try {

    n  +=  a.split(".")[1].length
} catch (e) {
}
return Number(o.replace(".", "")) * Number(a.replace(".", "")) / Math.pow(10, n)
},
e.accSub = function(e, t) {

    var n,
    o,
    a;
    try {

        n = e.toString().split(".")[1].length
    } catch (e) {

    n = 0
}
try {

    o = t.toString().split(".")[1].length
} catch (e) {

o = 0
}
return ((e * (a = Math.pow(10, Math.max(n, o))) - t * a) / a).toFixed(n  >=  o ? n : o)
},
e.accAdd = function(e, t) {

    var n,
    o,
    a,
    r;
    try {

        n = e.toString().split(".")[1].length
    } catch (e) {

    n = 0
}
try {

    o = t.toString().split(".")[1].length
} catch (e) {

o = 0
}
if (r = Math.abs(n - o), a = Math.pow(10, Math.max(n, o)), r > 0) {

    var i = Math.pow(10, r);
    n > o ? (e = Number(e.toString().replace(".", "")), t = Number(t.toString().replace(".", "")) * i) : (e = Number(e.toString().replace(".", "")) * i, t = Number(t.toString().replace(".", "")))
} else e = Number(e.toString().replace(".", "")),
t = Number(t.toString().replace(".", ""));
return (e + t) / a
},
e.onesRound = function(t, n) {

    var o = e.accMultiply(parseInt(t), .1);
    return o = "min"   == =  n ? Math.floor(o) : Math.ceil(o),
    e.accMultiply(o, 10)
},
e.getSimilarValue = function(t, n, o) {

    var a;
    return a = "min"   == =  o ? e.accMultiply(Number(e.accSub(100, n)), .01) : e.accMultiply(Number(e.accAdd(100, n)), .01),
    e.accMultiply(t, a)
},
e
}(),
de = function() {

    function e() {
    }
return e.getProducts = function(e, t) {

    var n,
    o = this,
    a = [],
    r = e.offset,
    i = e.limit,
    s = void 0   == =  i ? 30 : i,
    c = e.text,
    l = e.requestId,
    d = e.treeId,
    g = e.categoriesIds,
    u = e.imageSearch,
    p = e.modelId,
    h = e.trackFilters,
    f = Math.floor(r / s) + 1,
    v = xa.getInstance().CatalogManager,
    E = null   == =  (n = v.getSearchMode)  ||  void 0   == =  n ? void 0 : n.call(v);
    return le.matchGUID(c)  &&  "category"  ! ==   E ? v.dataManager.getProductById(c).then((function(e) {

        if (e  &&  e.result  &&  e.result.item) {

            var t = HSCatalog.MetaManager.instance();
            return t.buildProductMeta.bind(t)(e.result.item).then((function(t) {

                var n, o, a, r, i, s, c, l;
                if ((null   == =  (n = e.result.item)  ||  void 0   == =  n ? void 0 : n.animation)  &&  (null   == =  (r = null   == =  (a = null   == =  (o = e.result)  ||  void 0   == =  o ? void 0 : o.item)  ||  void 0   == =  a ? void 0 : a.model)  ||  void 0   == =  r ? void 0 : r.animationImageUrl)) {

                    var d = null   == =  (i = e.result.item)  ||  void 0   == =  i ? void 0 : i.animation;
                    Object.assign(t, {

                        animation: d,
                        animationImage: d ? null   == =  (l = null   == =  (c = null   == =  (s = e.result)  ||  void 0   == =  s ? void 0 : s.item)  ||  void 0   == =  c ? void 0 : c.model)  ||  void 0   == =  l ? void 0 : l.animationImageUrl : ""
                    })
            }
        return Object.assign({
        }, {

        items: [t],
        filters: {
        },
    total: 1
})
}))
}
return Promise.resolve(Object.assign({
}, {

items: [],
filters: {
},
total: 0
}))
})) : this.queryProducts(e, t).then((function(e) {

var t, n = e.items,
i = e.attributes,
v = e.premiumSearch,
E = e.categoryFacets,
x = e.facetResults,
y = e.total,
w = e.traceIds,
b = void 0   == =  w ? {
} : w,
_ = o.processFilters({

    categoryFacets: E,
    facetResults: x,
    attributes: i,
    premiumSearch: v
});
if (!(n  &&  n instanceof Array)) return Object.assign(e, {

    total: 0,
    items: [],
    filters: _
});
if (y  ||  Object.assign(e, {

    total: n.length
}), 0   == =  y) return Object.assign(e, {

items: [],
filters: _
});
for (var C = Math.min(n.length, s), A = 0; A < C; A++) {

    var S = n[A],
    P = o.buildProduct(S);
    P.requestId = l, P.page = f, P.index = A, P.uniqueIndex = r + A, P.uuid = (0, m.v4)(), P.traceIds = b, a.push(P)
}
var I = Object.assign(e, {

    items: a,
    filters: _
}),
T = n.map((function(e) {

    return e.id
})),
M = T.length,
F = JSON.stringify(T),
k = u ? "image" : c ? "text" : p ? "replace" : "category",
V = null   == =  (t = xa.getInstance().EventTrackManager)  ||  void 0   == =  t ? void 0 : t.catalogLibTrack;
return V  &&  V("catalog_search_event", {

    requestId: l,
    searchStr: c,
    pageNum: f,
    pageSize: M,
    productList: F,
    tid: d,
    categoriesIds: g,
    searchContext: k,
    filters: h
}), I
})).catch((function(e) {

return {

    items: [],
    total: 0
}
}))
},
e.setQueryProduct = function(t) {

    e.queryProducts = t
},
e.setProductBuilder = function(t) {

    e.buildProduct = t
},
e.setProcessFilters = function(t) {

    e.processFilters = t
},
e
}();
! function(e) {

    e.default = "default",
    e.image = "image",
    e.favorite = "favorite",
    e.recent = "recent",
    e.searchById = "searchById"
}(q  ||  (q = {
}));
var ge,
ue,
pe,
he,
fe,
me,
ve,
Ee = function(e) {

    var t = e.categoryFacets,
    n = e.facetResults,
    o = n.premiumSearch,
    a = n.brandsIdsSearchString,
    r = n.colorBlockSearchString;
    n.colorCardSearchString;
    var i = {

        id: "colorBlock",
        name: "颜色",
        values: r
    },
s = N([{

        id: "brandsIds",
        name: "品牌",
        values: a
    }, {

    id: "categoriesIds",
    name: "分类",
    values: t
}], n.attributes),
c = i;
(s = s.filter((function(e) {

    return e.values  &&  0  ! ==   e.values.length
}))).push(c);
var l = s.slice(0, 3),
d = s.slice(3).concat(o[0]);
return {

    outerFilters: l,
    restFilters: d,
    allFilters: N(l, d)
}
},
xe = function(e) {

    return e
},
ye = function(e) {

    return {

        id: "sort",
        name: "",
        values: [{

                name: o.A.t("product.default"),
                id: "rank"
            },
        {

            name: o.A.t("product.new"),
            id: "approxCreationTime"
        }]
}
},
we = function() {

    function e() {
    }
return e.setCacheSearchData = function(e, t, n, o) {

    if (n) {

        var a = this.cacheData.get(xa.getInstance().activeEnvironmentId)  ||  {
        },
    r = a[n]  ||  {
    };
"common"   == =  e  &&  delete r.search,
o ? r  &&  r[e]  &&  (r[e][o] = t) : r[e] = t,
a[n] = r,
this.cacheData.set(xa.getInstance().activeEnvironmentId, a)
}
},
e.setKeyVal = function(e, t) {

    this.cacheData.set(e, t)
},
e.clearKeyVal = function(e) {

    this.cacheData.delete(e)
},
e.getKeyVal = function(e) {

    return this.cacheData.get(e)
},
e.clearCacheDataByKeys = function(e, t) {

    t  &&  ((this.cacheData.get(xa.getInstance().activeEnvironmentId)  ||  {
    })[t] = void 0)
},
e.clearCacheSearchDataByKeys = function(e, t) {

    if (t) {

        var n = this.cacheData.get(xa.getInstance().activeEnvironmentId)  ||  {
        };
    n[t]  &&  (n[t][e] = void 0)
}
},
e.clearCacheSearchData = function() {

    this.cacheData.delete(xa.getInstance().activeEnvironmentId)
},
e.getCacheSearchData = function(e, t) {

    if (t) {

        var n = this.cacheData.get(xa.getInstance().activeEnvironmentId);
        return n  &&  n[t]  &&  n[t][e]
    }
},
e.getProducts = function(t, n, o, a, r) {

    var i,
    s = (0, m.v4)();
    de.setQueryProduct(n  ||  e.defaultQueryProducts),
    de.setProductBuilder(o  ||  e.defaultProductBuilder),
    de.setProcessFilters(a  ||  e.defaultProcessFilters);
    var c = t.poolIdData,
    l = t.source,
    d = void 0   == =  l ? "" : l;
    if ((null  ==  t ? void 0 : t.searchByPoolId)  &&  c  &&  "customRender"  ! ==   d) {

        Object.assign(t, {

            all: c.isRoot
        });
    var g = (null  ==  c ? void 0 : c.poolIds)  ||  [];
    if (t.text  &&  !c.children  &&  c.categories  &&  c.categories.length > 0  &&  le.alignCategoriesToChilren(c), g.length  ||  le.getPoolIdList(c, g), (null  ==  g ? void 0 : g.length) > 0  &&  Object.assign(t, {

        poolIds: g,
        poolType: c.poolType  ||  t.poolType
    }), null  ==  c ? void 0 : c.fromEnterpriseCatalog)
if ("hardcover_params_backdrop"   == =  (null  ==  c ? void 0 : c.id)) {

    var u = [];
    null  ==  c  ||  c.categories.map((function(e) {

        var t, n = e  &&  (null  ==  e ? void 0 : e.categories)  &&  (null   == =  (t = null  ==  e ? void 0 : e.categories[0])  ||  void 0   == =  t ? void 0 : t.poolId);
        n  &&  u.push(n)
    })),
Object.assign(t, {

    poolIds: u
})
} else {

var p = (null  ==  c ? void 0 : c.categories)  &&  (null   == =  (i = null  ==  c ? void 0 : c.categories[0])  ||  void 0   == =  i ? void 0 : i.poolId);
p  &&  Object.assign(t, {

    poolIds: [p]
})
}
}
return r = Object.assign(r  ||  {
}, {

selectedCategoryData: c,
source: d
}),
null  ==  t  ||  delete t.poolIdData,
null  ==  t  ||  delete t.searchAllEnterprise,
null  ==  t  ||  delete t.fromEnterpriseCatalog,
de.getProducts(I(I({
}, t), {

order: "desc",
requestId: s
}), r)
},
e.defaultProductBuilder = xe,
e.defaultProcessFilters = Ee,
e.getSortItems = ye,
e.cacheData = new Map,
e.useOriginFilter = !1,
e.setDefaultFunc = function(t) {

    var n = t.queryProducts,
    o = t.productBuilder,
    a = t.processFilters,
    r = t.getSortItems;
    e.defaultQueryProducts = n,
    e.defaultProductBuilder = o  ||  xe,
    e.defaultProcessFilters = a  ||  Ee,
    e.getSortItems = r  ||  ye
},
e
}(),
be = function(e) {

    var t,
    n = (0, i.useRef)(null),
    o = e.items,
    a = e.onFilterSearch,
    r = e.currentConfig,
    c = void 0   == =  r ? {
    } : r,
l = e.searchContext,
d = e.categoryTitle,
g = V((0, i.useState)(), 2),
u = g[0],
p = g[1],
m = c.sortAssist,
v = c.sort,
E = m  ||  v,
x = V((0, i.useState)(E), 2),
y = x[0],
w = x[1];
(0, i.useEffect)((function() {

    w(m  ||  v)
}), [E]),
(0, i.useEffect)((function() {

    M(void 0, void 0, void 0, (function() {

        var e;
        return F(this, (function(t) {

            switch (t.label) {

                case 0:
                return o instanceof Promise ? [4, o] : [3, 2];
                case 1:
                return e = t.sent(), p(e), [3, 3];
                case 2:
                p(o), t.label = 3;
                case 3:
                return [2]
            }
    }))
}))
}), [o]);
var b = E ? null   == =  (t = null  ==  u ? void 0 : u.values)  ||  void 0   == =  t ? void 0 : t.find((function(e) {

    return e.id   == =  y
})) : void 0;
return s().createElement(s().Fragment, null, s().createElement("div", {

    className: "hsc-dropdown-area",
    ref: n
}), s().createElement(f.default, {

className: "hsc-sort-item",
overlayClassName: "hsc-sort-item-overwarp",
getPopupContainer: function() {

    return n.current  ||  document.body
},
placement: "bottomCenter",
trigger: ["click"],
overlay: s().createElement(h.default, {

    selectedKeys: [null  ==  b ? void 0 : b.id]
}, u  &&  u.values  &&  u.values.map((function(e) {

return s().createElement(h.default.Item, {

    key: e.id,
    onClick: function() {

        return function(e) {

            var t;
            we.useOriginFilter = !0;
            var n = le.getSortParam(e.id);
            u  &&  a  &&  a(Object.assign({
            }, c, {

            offset: 0
        }, n)), w(e.id);
    var o = null   == =  (t = xa.getInstance().EventTrackManager)  ||  void 0   == =  t ? void 0 : t.catalogLibTrack;
    null  ==  o  ||  o("catalog_filter_event", {

        filterItem: e.name,
        filterGroup: "排序",
        searchContext: l,
        CategoryName: d,
        searchStr: null  ==  c ? void 0 : c.text
    }), (null  ==  c ? void 0 : c.imageSearch)  &&  o  &&  o("image_search_sort_event", {

    sCategory: "catalogSort",
    sValue: e.name
});
var r = "approxCreationTime"   == =  (null  ==  u ? void 0 : u.id) ? "catalog_sort_name_create_event" : "catalog_sort_name_default_event";
o  &&  o(r)
}(e)
}
}, e.name)
})))
}, s().createElement("div", null, s().createElement(ne, {

showType: "hs_xian_paixu"
}), s().createElement("div", {

className: "display-sort-item"
}, null  ==  b ? void 0 : b.name))))
},
_e = {

    findCategoryById: function(e, t) {

        for (var n = function(e) {

            if (e.id   == =  t) return e;
            for (var o = e.categories, a = 0; a < (o ? o.length : 0); a++) {

                var r = n(o[a]);
                if (r) return r
            }
    }, o = 0; o < (e ? e.length : 0); o++) {

    var a = n(e[o]);
    if (a) return a
}
},
findCategoryByName: function(e, t) {

    for (var n = function(e) {

        if (e.name   == =  t) return e;
        for (var o = e.categories, a = 0; a < (o ? o.length : 0); a++) {

            var r = n(o[a]);
            if (r) return r
        }
}, o = 0; o < (e ? e.length : 0); o++) {

var a = n(e[o]);
if (a) return a
}
},
getCategoryNodeLevel: function(e) {

    var t = 1,
    n = [t],
    o = function(e, a) {

        var r;
        if (!e.categories  ||  0   == =  e.categories.length) return n.push(t),
        void(t = a - 1);
        (null  ==  e ? void 0 : e.categories) instanceof Array  &&  (null   == =  (r = e.categories)  ||  void 0   == =  r  ||  r.map((function(e) {

            o(e, t = a + 1)
        })))
};
o(e, 1);
var a = n[0];
return n.forEach((function(e) {

    e > a  &&  (a = e)
})),
a
},
isActivityPool: function(e) {

    var t = !1;
    if (e  &&  e.attributes) {

        var n = e.attributes.filter((function(e) {

            return "attr-activity-pool-id"   == =  e.id  ||  "attr-activity-pool-id"   == =  e.typeId
        }));
    n  &&  n.length > 0  &&  (t = !0)
}
return t
},
getActivityPoolId: function(e) {

    var t = "";
    if (!(e  &&  e.attributes  &&  e.attributes.length)) return e.id;
    var n = e.attributes.find((function(e) {

        return "attr-activity-pool-id"   == =  e.id  ||  "attr-activity-pool-id"   == =  e.typeId
    }));
return n  &&  (t = n.free ? n.free[0] : ""),
t
},
getActivityPoolTagId: function(e) {

    var t = "";
    if (!(e  &&  e.attributes  &&  e.attributes.length)) return e.id;
    var n = e.attributes.find((function(e) {

        return "attr-pool-tag-id"   == =  e.id  ||  "attr-pool-tag-id"   == =  e.typeId
    }));
if (n  &&  n.free) {

    var o = n.free;
    t = o.length > 1 ? o.join(", ") : o[0]
}
return t
},
bulidWallPaintCategories: function(e) {

    for (var t, n = [], o = void 0, a = 0; a < e.length; a++) {

        var r = e[a],
        i = null   == =  (t = null  ==  r ? void 0 : r.attributes)  ||  void 0   == =  t ? void 0 : t.find((function(e) {

            return "attr-material"   == =  e.id
        }));
    i  &&  i.values  &&  i.values[0]  &&  i.values[0].id ? "wall-paint"   == =  i.values[0].id ? o = r.categories.find((function(e) {

        return "e7d30e72-ac3d-3f7d-bbb9-c13e32040ef7"   == =  e.id
    })) : "paint"   == =  i.values[0].id ? (n.push(r), r.categories.find((function(e) {

    return "e7d30e72-ac3d-3f7d-bbb9-c13e32040ef7"   == =  e.id
}))  ||  r.categories.unshift(o)) : n.push(r) : n.push(r)
}
return n
},
getDefaultSubCategory: function(e) {

    var t = this;
    if (e.attributes) {

        var n,
        o = e.attributes.find  &&  e.attributes.find((function(e) {

            return "attr-category-defaultSelected"   == =  e.id
        })),
    a = o  &&  o.free  &&  o.free[0];
    if (a) return (a = a.split(", ")).find((function(o) {

        var a = t.findCategoryById(e.categories, o);
        if (a) return n = a, !0
    })),
n
}
}
},
Ce = function(e) {

    var t,
    n = e.onClick,
    o = e.title,
    a = e.children,
    r = e.compact,
    i = e.classname,
    c = e.data,
    l = e.clearItemsFn,
    g = e.bottomLine,
    u = void 0  ! ==   g  &&  g,
    p = i  ||  "",
    h = [];
    return c  &&  c.forEach((function(e, t) {

        var o = s().createElement("div", {

            className: "hsc-search-card__content-item",
            onMouseDown: function() {

                n  &&  n(e)
            },
        key: t
    }, s().createElement(d.jZ, {

    className: "hsc-search-card__content-item-text",
    popoverStyle: {

        zIndex: 2001
    }
}, e));
h.push(o)
})),
r  &&  (p  +=  " hsc-search-card__compact"),
a  &&  Array.isArray(a)  &&  (t = a.map((function(e) {

    var t = e.props,
    n = t.className;
    return n  +=  r ? " hsc-search-card__content-item" : " hsc-search-card__content-item__custom", s().createElement(e.type, I({
    }, t, {

    className: n
}), t.children)
}))),
s().createElement("div", {

    className: "hsc-search-card " + p
}, o ? s().createElement("div", {

className: "hsc-search-card__title hsc-search-card__title"
}, s().createElement("p", null, o), l  &&  s().createElement("div", {

onMouseDown: function(e) {

    l  &&  l()
}
}, s().createElement(ne, {

showType: "hs_mian_shanchu",
hoverColor: "#396efe",
customStyle: {

    color: "#9B9FAB",
    fontSize: "16px"
}
}))) : null, s().createElement("div", {

className: "hsc-search-card__content"
}, t  ||  (h.length > 0 ? h : null)), u ? s().createElement("p", {

className: "hsc-search-card__bottomline"
}) : null)
},
Ae = function() {

    function e() {

        this.cache = {
        }
}
return e.getInstance = function() {

    return this.instance  ||  (this.instance = new e),
    this.instance
},
e.prototype.on = function(e, t) {

    var n = this.cache[e] = this.cache[e]  ||  [];
    return -1   == =  (null  ==  n ? void 0 : n.indexOf(t))  &&  n.push(t),
    this
},
e.prototype.trigger = function(e, t) {

    var n = this.cache[e];
    return Array.isArray(n)  &&  n.forEach((function(e) {

        e(t)
    })),
this
},
e.prototype.off = function(e, t) {

    var n = this.cache[e];
    if (Array.isArray(n))
    if (t) {

        var o = null  ==  n ? void 0 : n.indexOf(t);
        - 1  ! ==   o  &&  n.splice(o, 1)
    } else n.length = 0;
return this
},
e.prototype.clear = function() {

    return this.cache = {
    },
this
},
e
}();
! function(e) {

    e.showPageById = "showPageById",
    e.showMenuToolTip = "showMenuToolTip",
    e.refreshPage = "refreshPage",
    e.closePageContainer = "closePageContainer",
    e.refreshCabinetStyleCatalog = "refreshCabinetStyleCatalog",
    e.refreshMaterialProductPage = "refreshMaterialProductPage",
    e.getCategoryTree = "getCategoryTree",
    e.showPage = "showPage",
    e.handleWheel = "handleWheel",
    e.showProductRename = "showProductRename",
    e.hideMenuNewRedDot = "hideMenuNewRedDot",
    e.expandTree = "expandTree",
    e.editModel = "editModel",
    e.getEnterpriseCategoryTree = "getEnterpriseCategoryTree",
    e.showEnterprisePageById = "showEnterprisePageById",
    e.searchEntPackageText = "searchEntPackageText",
    e.clearSearchInputText = "clearSearchInputText",
    e.setPageVisible = "setPageVisible",
    e.showSubMenuItemSelectedState = "showSubMenuItemSelectedState"
}(ge  ||  (ge = {
})),
function(e) {

    e.isPaid = "isPaid",
    e.isSale = "isSale",
    e.isPoint = "isPoint",
    e.unPaid = "unPaid",
    e.stylerMember = "stylerMember",
    e.windowParameter = "windowParameter",
    e.needUpdate = "needUpdate",
    e.designerFavorite = "designerFavorite",
    e.hotNewProducts = "hotNewProducts",
    e.editionsSelected = "editionsSelected",
    e.tagRebate = "tagRebate",
    e.delivery = "delivery",
    e.animation = "animation",
    e.multifacet = "multifacet"
}(ue  ||  (ue = {
})),
function(e) {

    e.delivery = "delivery",
    e.commission = "commission"
}(pe  ||  (pe = {
})),
function(e) {

    e.EDIT = "EDIT",
    e.READONLY = "READONLY",
    e.VIEWER = "VIEWER",
    e.NO_UI = "NO_UI",
    e.NO_PERMISSION = "NO_PERMISSION"
}(he  ||  (he = {
})),
function(e) {

    e.BackBtn = "BackBtn",
    e.Input = "Input",
    e.SearchPic = "SearchPic",
    e.AutoSuggest = "AutoSuggest",
    e.AutoSuggestSearchHistory = "AutoSuggestSearchHistory",
    e.AutoSuggestCategorySearch = "AutoSuggestCategorySearch",
    e.AutoSuggestCategoryRecommend = "AutoSuggestCategoryRecommend",
    e.SearchHistory = "SearchHistory",
    e.SearchHistoryHotword = "SearchHistoryHotword",
    e.SearchHistoryList = "SearchHistoryList"
}(fe  ||  (fe = {
})),
function(e) {

    e.Title = "Title",
    e.BackBtn = "BackBtn",
    e.FavShopIcon = "FavShopIcon",
    e.RefreshIcon = "RefreshIcon",
    e.ExpandBtn = "ExpandBtn",
    e.SortItems = "SortItems",
    e.TreeControl = "TreeControl",
    e.ShowTree = "ShowTree"
}(me  ||  (me = {
})),
function(e) {

    e.categoryRecommend = "categoryRecommend",
    e.categorySearch = "categorySearch",
    e.fpCategorySearch = "fpCategorySearch",
    e.enterPriseCategorySearch = "enterPriseCategorySearch",
    e.pressEnter = "pressEnter",
    e.pressIcon = "pressIcon",
    e.historyList = "historyList",
    e.suggesionValue = "suggesionValue",
    e.customizeCategotyOption1 = "customizeCategotyOption1",
    e.customizeCategotyOption2 = "customizeCategotyOption2",
    e.selectedTitle = "selectedTitle",
    e.modelLibrary = "modelLibrary",
    e.enterpriseModelLibrary = "enterpriseModelLibrary"
}(ve  ||  (ve = {
}));
var Se,
Pe = Object.freeze({

    __proto__: null,
    get IProductTagEnum() {

        return ue
    },
get IModuleTagEnum() {

    return pe
},
get ENUM_EDIT_MODEL() {

    return he
},
get SEARCHBOX_PARAMS() {

    return fe
},
get HEADER_PARAMS() {

    return me
},
get SEARCH_BOX_SEARCH_TYPE() {

    return ve
}
}),
Ie = function(e) {

    var t,
    n = (0, l.useDispatch)(),
    a = e.value,
    r = e.onClick,
    c = e.showAutoSuggestCategory,
    g = e.noNeedShowCategoryOption,
    u = void 0  ! ==   g  &&  g,
    p = e.isEnterprise,
    h = e.catalogData,
    f = e.handleClearUp,
    m = xa.getInstance().getMenuData(),
    v = m.find((function(e) {

        return e.id   == =  B.modelLibrary
    })),
E = m.find((function(e) {

    return e.id   == =  B.enterpriseModelLibrary
})),
x = function(e) {

    if (p) return we.getKeyVal("enterpriseModelLibrary");
    if (c) {

        var t = void 0;
        if (e.trim().length > 0) {

            var n = xa.getInstance().getMenuData().find((function(e) {

                return e.id   == =  B.modelLibrary
            }));
        if (n) {

            var o = n.selectCategoryId;
            t = _e.findCategoryById(n.data, o)
        }
}
return t
}
},
y = function(t) {

    var n = e.isEnterprise;
    return u ? s().createElement(s().Fragment, null) : "fp"   == =  ie.Config.TENANT ? s().createElement("p", {

        className: "category-option",
        onMouseDown: function() {

            return r(t.category, ve.fpCategorySearch)
        }
}, s().createElement("p", {

className: "category-option-default"
}, o.A.t("search.category_search"))) : n ? s().createElement(s().Fragment, null, null  ==  t ? void 0 : t.category.map((function(e, t) {

return s().createElement("p", {

    className: "category-option",
    onMouseDown: function() {

        return r(e, ve.enterPriseCategorySearch)
    }
}, s().createElement("p", {

className: "category-option-default-normal"
}, o.A.t("search.in"), s().createElement("span", {

className: "category-name"
}, " ", null  ==  e ? void 0 : e.name, " "), o.A.t("search.category_search_modelLibrary")))
}))) : s().createElement("p", {

className: "category-option",
onMouseDown: function() {

    return r(t.category, ve.categorySearch)
}
}, s().createElement("p", {

className: "category-option-default-normal"
}, o.A.t("search.in"), s().createElement("span", {

className: "category-name"
}, " ", t.category.name, " "), o.A.t("search.category_search")))
},
w = function(e, t) {

    return s().createElement(Ce, {

        title: e,
        bottomLine: t,
        onClick: function(e) {

            return e.stopPropagation()
        }
}, [o.A.t("search.empty")].map((function(e) {

return s().createElement("div", {

    className: "suggest-category-empty"
}, e)
})))
},
b = function(e) {

    var t = [],
    a = xa.getInstance().CatalogManager.getIndependentMode();
    if (c  &&  (null  ==  e ? void 0 : e.category))
    if (p) {

        var i = s().createElement(Ce, {

            bottomLine: !0
        }, s().createElement("p", {

        className: "category-option",
        onMouseDown: function() {

            return r(null, ve.enterpriseModelLibrary)
        }
}, s().createElement("p", null, o.A.t("search.in"), s().createElement("span", {

className: "category-name"
}, " ", E.text, " "), o.A.t("search.category_search_modelLibrary")), s().createElement("p", {

className: "category-option-icon"
}, "⏎")), y(e), (null  ==  P ? void 0 : P.title) ? s().createElement("p", {

className: "category-option",
onMouseDown: function() {

    return r(P, ve.selectedTitle)
}
}, s().createElement("p", {

className: "category-option-default-normal"
}, o.A.t("search.in"), s().createElement("span", {

className: "category-name"
}, " ", P.title, " "), o.A.t("search.category_search_modelLibrary"))) : s().createElement(s().Fragment, null));
t.push(i)
} else i = s().createElement(Ce, {

bottomLine: !0
}, s().createElement("p", {

className: "category-option",
onMouseDown: function() {

    return r(null, ve.modelLibrary)
}
}, s().createElement("p", null, o.A.t("search.in"), s().createElement("span", {

className: "category-name"
}, " ", v.text, " "), o.A.t("search.category_search_modelLibrary")), s().createElement("p", {

className: "category-option-icon"
}, "⏎")), y(e)),
t.push(i);
a  ||  "tpzz"  ! ==   xa.getInstance().activeEnvironmentId  &&  "tpzz-cabinet"  ! ==   xa.getInstance().activeEnvironmentId  ||  (i = s().createElement(Ce, {

    bottomLine: !0
}, h  &&  s().createElement("p", {

className: "category-option",
onMouseDown: function() {

    return r(h, ve.customizeCategotyOption1)
}
}, s().createElement("p", {

className: "category-option-default-normal"
}, o.A.t("search.in"), s().createElement("span", {

className: "category-name"
}, " ", null  ==  h ? void 0 : h.name, " "), o.A.t("search.category_search_modelLibrary"))), function() {

if (!P) return s().createElement(s().Fragment, null);
var e = P.path,
t = void 0   == =  e ? "" : e;
return t  &&  t.includes("firstpath") ? s().createElement("p", {

    className: "category-option",
    onMouseDown: function() {

        return r(P, ve.customizeCategotyOption2)
    }
}, s().createElement("p", {

className: "category-option-default-normal"
}, o.A.t("search.in"), s().createElement("span", {

className: "category-name"
}, " ", null  ==  P ? void 0 : P.name, " "), o.A.t("search.category_search_modelLibrary"))) : s().createElement(s().Fragment, null)
}()), t.push(i));
var l = !p  &&  "fp"  ! ==   ie.Config.TENANT;
if (c  &&  l)
if ((null  ==  e ? void 0 : e.frontCategoryLevels)  &&  (null  ==  e ? void 0 : e.frontCategoryLevels.length) > 0) i = s().createElement(Ce, {

    title: o.A.t("search.category_suggest"),
    bottomLine: !0
}, null  ==  e ? void 0 : e.frontCategoryLevels.map((function(e, t) {

var o;
return s().createElement("div", {

    className: "suggest-category",
    onMouseDown: function() {

        return function(e, t) {

            var o, a = e.name,
            i = null   == =  (o = xa.getInstance().EventTrackManager)  ||  void 0   == =  o ? void 0 : o.catalogLibTrack;
            i  &&  i("search_suggestion_hint_event", {

                keyword: a,
                pos: t
            }), Ae.getInstance().trigger(ge.showPageById, {

            categoryId: e.categoryId,
            menuId: B.modelLibrary,
            isOpenCategory: !0
        }), f  &&  f(), r(null, ve.categoryRecommend), n(J(!1))
}(e, t)
}
}, s().createElement("div", {

className: "suggest-category-left"
}, s().createElement("img", {

className: "suggest-category-img",
src: e.thumbnail
}), s().createElement("p", {

key: e.categoryId,
className: "suggest-category-value"
}, null   == =  (o = e.levelNames)  ||  void 0   == =  o ? void 0 : o.join("/"))), s().createElement(ne, {

customStyle: {

    fontSize: "10px",
    color: "#60646F"
},
showType: "hs_xiao_danjiantou_you"
}))
}))),
t.push(i);
else {

    var d = w(o.A.t("search.category_suggest"), !0);
    t.push(d)
}
var g = (null  ==  e ? void 0 : e.suggestValue)  &&  (null  ==  e ? void 0 : e.suggestValue.length);
return g  &&  l ? (i = s().createElement(Ce, {

    title: o.A.t("search.search_suggest")
}, null  ==  e ? void 0 : e.suggestValue.map((function(e, t) {

var n = Number(null  ==  e ? void 0 : e.modelCount) > 999 ? "999+" : null  ==  e ? void 0 : e.modelCount;
return s().createElement("p", {

    key: t,
    onMouseDown: function() {

        return function(e, t) {

            var n, o = e.name,
            a = null   == =  (n = xa.getInstance().EventTrackManager)  ||  void 0   == =  n ? void 0 : n.catalogLibTrack;
            a  &&  a("search_suggestion_hint_event", {

                keyword: o,
                pos: t
            }), r(e, ve.suggesionValue)
    }(e, t)
}
}, s().createElement("div", {

className: "hsc-search-card_suggest_count_wrapper"
}, s().createElement("div", {

className: "hsc-search-card_suggest_name"
}, e.name), s().createElement("div", {

className: "hsc-search-card_suggest_count"
}, o.A.t("search.search_suggest_count_1"), n, o.A.t("search.search_suggest_count_2"))))
}))), t.push(i)) : l  &&  !g  &&  (d = w(o.A.t("search.search_suggest"), !1), t.push(d)),
t
},
_ = (t = {

    category: x(a)
}, b(t)),
C = V((0, i.useState)(_), 2),
A = C[0],
S = C[1],
P = e.selectedCategory;
return (0, i.useEffect)((function() {

    var e = setTimeout((function() {

        a  &&  function(e) {

            var t = x(e);
            return function(e) {

                var t = {

                    searchText: e,
                    offset: 0,
                    limit: 6
                };
            return xa.getInstance().CatalogManager.dataManager.getSearchSuggestions({

                data: t
            }).then((function(e) {

            return e  ||  {
            }
    }))
}(e).then((function(e) {

var n = e.suggestResults,
o = e.frontCategoryLevels;
return {

    category: t,
    frontCategoryLevels: o,
    suggestValue: n.textValues,
    suggestAttr: n.attrValues
}
}))
}(a).then((function(e) {

var t = b(I({
}, e));
S(t)
}))
}), 500);
return function() {

    return clearTimeout(e)
}
}), [a]),
(null  ==  A ? void 0 : A.length) ? s().createElement("div", {

    className: "hsc-auto-suggest"
}, s().createElement(d.OY, null, A)) : s().createElement(s().Fragment, null)
},
Te = function(e) {

    var t = e.onClick,
    n = e.notNeedHotWords,
    a = localStorage.getItem(ie.Config.SHEJIJIA_CATALOG_SEARCH_HISTORY),
    r = V((0, i.useState)(a ? JSON.parse(a) : []), 2),
    c = r[0],
    l = r[1],
    d = V((0, i.useState)([]), 2),
    g = d[0],
    u = d[1];
    (0, i.useEffect)((function() {

        p()
    }), []);
var p = function() {

    xa.getInstance().CatalogManager.dataManager.getSearchHotWords().then((function(e) {

        if (e) {

            var t = e.hotSearchWords;
            u(t)
        }
}))
},
h = [],
f = "default"   == =  xa.getInstance().activeEnvironmentId;
return g  &&  g.length  &&  (c.length  &&  h.push(s().createElement(Ce, {

    compact: !0,
    title: o.A.t("search.recent_search"),
    data: c,
    clearItemsFn: function() {

        localStorage.removeItem(ie.Config.SHEJIJIA_CATALOG_SEARCH_HISTORY), l([])
    },
bottomLine: !n,
onClick: t
})), !n  &&  f  &&  h.push(s().createElement(Ce, {

compact: !0,
title: o.A.t("search.hot_search"),
data: g,
onClick: t
}))),
s().createElement("div", {

    className: "hsc-search-history"
}, h)
},
Me = [{

        id: "enterKey",
        name: "目录-回车搜索"
    },
{

    id: "searchClick",
    name: "目录-点击搜索"
},
{

    id: "searchInAll",
    name: "目录-公共库搜索"
},
{

    id: "searchInCategory",
    name: "目录-类目搜索"
},
{

    id: "searchAutoSuggest",
    name: "目录-自动推荐"
},
{

    id: "searchHistory",
    name: "目录-历史搜索"
}],
Fe = function(e) {

    function t(t) {

        var n = e.call(this, t)  ||  this;
        n.updateSearchHistoryStyle = function() {

            if (n.state.showSearchHistory  &&  n.searchBoxRef) {

                var e = document.getElementsByClassName("hsc-search-history"),
                t = document.getElementsByClassName("history-name"),
                o = n.inputRef.input.getBoundingClientRect();
                if (e  &&  e[0]) {

                    var a = e[0];
                    a.style.left = n.searchBoxRef.offsetLeft + "px",
                    a.style.top = n.searchBoxRef.offsetTop + 40 + "px",
                    a.style.width = n.searchBoxRef.offsetWidth + "px",
                    Array.from(t).forEach((function(e) {

                        e.style.width = o.width - 10 + "px"
                    }))
            }
    }
},
n.updateAutoSuggestStyle = function() {

    if (n.state.showAutoSuggest  &&  n.searchBoxRef) {

        var e = document.getElementsByClassName("hsc-auto-suggest"),
        t = n.searchBoxRef.getBoundingClientRect();
        e  &&  e[0]  &&  (e[0].style.width = t.width + "px")
    }
},
n.onChange = function(e) {

    n.inputRef.input.focus();
    var t = e.target.value;
    n.setState({

        searchKeys: t
    }),
t ? n.setState({

    showAutoSuggest: !0,
    showSearchHistory: !1
}) : n.setState({

showAutoSuggest: !1,
showSearchHistory: !0
})
},
n.onFocus = function(e) {

    var t;
    n.onChange(e);
    var o = xa.getInstance().EventTrackManager;
    null   == =  (t = null  ==  o ? void 0 : o.signalCatalogToUserTrackLogger)  ||  void 0   == =  t  ||  t.call(o, {

        activeSection: "catalog",
        activeSectionName: "激活搜索框",
        description: "激活搜索框",
        actionType: "catalog.search.focus"
    })
},
n.debounce = function(e, t) {

    clearTimeout(n.autoSuggestTimer),
    n.autoSuggestTimer = setTimeout((function() {

        e()
    }), t)
},
n.onPressEnter = function(e, t, o) {

    var a;
    if (e  &&  !n.props.disabled) {

        var r = n.props.subMenuId,
        i = xa.getInstance(),
        s = i.activeEnvironmentId,
        c = i.EventTrackManager;
        if (e) {

            n.inputRef.input.blur();
            var l = "default"   == =  s  &&  "modelLibrary"   == =  r ? null : t;
            (null  ==  t ? void 0 : t.fromEnterpriseCatalog)  ||  n.saveToStorage(e),
            null   == =  (a = n.props)  ||  void 0   == =  a  ||  a.handleSearch(e, l, ve.pressEnter)
        }
    n.userTrackLogger(o);
    var d = null  ==  c ? void 0 : c.catalogLibTrack;
    d  &&  d("leftPanel_searchBtn_search_event", {

        label: "" + e,
        searchStr: "" + e
    }),
n.setState({

    showSearchHistory: !1,
    showAutoSuggest: !1
})
}
},
n.saveToStorage = function(e) {

    var t = localStorage.getItem(ie.Config.SHEJIJIA_CATALOG_SEARCH_HISTORY),
    n = t ? JSON.parse(t) : [],
    o = null  ==  n ? void 0 : n.indexOf(e);
    - 1  ! ==   o  &&  n.splice(o, 1),
    n.unshift(e),
    localStorage.setItem(ie.Config.SHEJIJIA_CATALOG_SEARCH_HISTORY, JSON.stringify(n.slice(0, 10)))
},
n.onHistoryClick = function(e) {

    var t;
    n.saveToStorage(e),
    n.inputRef.input.blur(),
    null   == =  (t = n.props)  ||  void 0   == =  t  ||  t.handleSearch(e, null, ve.historyList),
    n.setState({

        searchKeys: e
    }),
n.userTrackLogger(Me[5])
},
n.handleAutoSuggest = function(e, t) {

    n.inputRef.input.blur();
    var o = t   == =  ve.suggesionValue ? null  ==  e ? void 0 : e.name : n.state.searchKeys;
    n.props.handleSearch(o, e, t),
    n.props.resetMenuSelect(!0);
    var a = Me[4].id;
    n.userTrackLogger({

        id: a,
        name: null  ==  e ? void 0 : e.name
    })
},
n.handleClearUp = function() {

    var e = n.props.isInSearchState;
    e  &&  n.inputRef.input.focus(),
    n.setState({

        searchKeys: "",
        showSearchHistory: !!e,
        showAutoSuggest: !1
    });
var t = n.props.cleanupFunc;
t  &&  t()
},
n.handleClearInput = function() {

    var e;
    n.handleClearUp();
    var t = xa.getInstance().EventTrackManager;
    null   == =  (e = null  ==  t ? void 0 : t.signalCatalogToUserTrackLogger)  ||  void 0   == =  e  ||  e.call(t, {

        activeSection: "catalog",
        activeSectionName: "清空输入框搜索词",
        description: "清空输入框搜索词",
        actionType: "catalog.search.clear"
    })
},
n.leaveSearchBox = function() {

    n.setState({

        isHoverSearchBox: !1
    }),
n.debounce((function() {

    n.state.isHoverSearchBox  ||  (n.inputRef.input.blur(), n.setState({

        showSearchHistory: !1,
        showAutoSuggest: !1,
        isHoverSearchBox: !1
    }))
}), 500)
},
n.hoverSearchBox = function() {

    n.setState({

        isHoverSearchBox: !0
    })
},
n.onSetPageData = function(e) {

    var t = n.props,
    o = t.setPageData,
    a = t.searchPictureFunc,
    r = {

        showProductPage: !1,
        searchPictureOptions: e
    };
o  &&  o(r),
a  &&  a(r)
},
n.userTrackLogger = function(e) {

    var t,
    o;
    null   == =  (o = null   == =  (t = n._eventTrackManager)  ||  void 0   == =  t ? void 0 : t.signalCatalogToUserTrackLogger)  ||  void 0   == =  o  ||  o.call(t, {

        activeSection: "catalog",
        activeSectionName: "搜索",
        description: e.name,
        clicksRatio: {

            id: e.id,
            name: e.name
        },
    actionType: "catalog.model.search"
})
},
n.state = {

    defaultSearchKey: n.props.defaultSearchKey  ||  "",
    searchKeys: n.props.defaultSearchKey  ||  "",
    showSearchHistory: !1,
    showAutoSuggest: !1,
    isInSearchState: n.props.isInSearchState  ||  !1,
    isHoverSearchBox: !1
},
n._eventTrackManager = xa.getInstance().EventTrackManager;
var o = xa.getInstance().CatalogManager;
return n._eventsManager = o.eventsManager,
n.imageSearchIcon = n._eventsManager.imageSearchIcon,
n
}
return P(t, e),
t.prototype.componentDidMount = function() {

    this.updateSearchHistoryStyle(),
    this.updateAutoSuggestStyle(),
    this.inputRef.input.blur()
},
t.prototype.componentDidUpdate = function() {

    this.updateSearchHistoryStyle(),
    this.updateAutoSuggestStyle()
},
t.getDerivedStateFromProps = function(e, t) {

    return !e.isInSearchState  &&  t.isInSearchState ? {

        searchKeys: "",
        isInSearchState: e.isInSearchState,
        showSearchHistory: !1
    } : e.isInSearchState  &&  !t.isInSearchState  &&  e.defaultSearchKey ? {

    defaultSearchKey: e.defaultSearchKey,
    searchKeys: e.defaultSearchKey,
    isInSearchState: e.isInSearchState,
    showSearchHistory: !1
} : e.defaultSearchKey  ! ==   (null  ==  t ? void 0 : t.defaultSearchKey) ? {

searchKeys: e.defaultSearchKey  ||  "",
defaultSearchKey: e.defaultSearchKey
} : {

isInSearchState: e.isInSearchState
}
},
t.prototype.render = function() {

    var e,
    t = this,
    n = this.props,
    a = n.placeholder,
    r = n.showSearchPicture,
    i = n.backIconType,
    c = n.notNeedAutoSuggest,
    l = n.handleBack,
    d = n.showAutoSuggestCategory,
    g = n.notNeedHotWords,
    u = n.noNeedShowCategoryOption,
    h = n.useDiyPlaceholder,
    f = n.isEnterprise,
    m = n.selectedCategory,
    E = n.catalogData,
    x = n.showBackIcon,
    y = void 0   == =  x  ||  x,
    w = this.state,
    b = w.searchKeys,
    _ = w.showSearchHistory,
    C = w.showAutoSuggest,
    A = i   == =  ie.Config.SEARCH_BACK_ICON_TYPE.Back ? "hs_xian_fanhui" : "hs_xian_guanbi";
    return e = !0   == =  h ? a  ||  "" : "fp"   == =  ie.Config.TENANT ? "" + o.A.t("search.category_search") : f  ||  a ? "" + o.A.t("search.placeholder_1") + a + o.A.t("search.placeholder_2") : o.A.t("search.placeholder"),
    s().createElement("div", {

        className: p()("hsc-search-box", {

            disabled: !!this.props.disabled
        }),
    onMouseLeave: function() {

        return t.leaveSearchBox.bind(t)
    },
onMouseEnter: function() {

    return t.hoverSearchBox()
}
}, s().createElement("div", {

className: "hsc-search-bar"
}, i  &&  y  &&  s().createElement("span", {

className: "search-back-icon",
onClick: l
}, s().createElement(oe, {

showType: A,
mouseDownColor: "#396efe",
mouseUpColor: "#1c1c1c",
background: {

    width: "30px",
    height: "30px",
    borderRadius: "30px",
    background: "#efefef"
}
})), s().createElement("div", {

className: "hsc-search-area",
ref: function(e) {

    t.searchBoxRef = e
}
}, s().createElement(v.default.Group, {

compact: !0,
className: "search-input-group"
}, s().createElement(v.default, {

disabled: this.props.disabled,
ref: function(e) {

    t.inputRef = e
},
allowClear: !0,
placeholder: e,
value: b,
onChange: this.onChange.bind(this),
onFocus: this.onFocus.bind(this),
onBlur: function() {

    setTimeout((function() {

        t.setState({

            showSearchHistory: !1,
            showAutoSuggest: !1
        })
}))
},
onPressEnter: function(e) {

    return t.onPressEnter(e.target.value, m, Me[0])
}
})), !c  &&  C  &&  s().createElement(Ie, {

showAutoSuggestCategory: d,
value: b,
onClick: this.handleAutoSuggest,
noNeedShowCategoryOption: u,
isEnterprise: f,
selectedCategory: m,
catalogData: E,
handleClearUp: this.handleClearUp
}), r  &&  s().createElement("div", {

className: p()({

    "picture-search-btn": !0,
    "picture-search-hide ": b.length > 0
})
}, s().createElement(this.imageSearchIcon, {

showPicture: this.onSetPageData
})), b.length > 0  &&  s().createElement("div", {

className: "clear-icon",
onClick: this.handleClearInput
}, s().createElement(ne, {

showType: "hs_xiao_shanchu",
customStyle: {

    fontSize: "10px"
}
})), s().createElement(ne, {

showType: "hs_xian_sousuo",
hoverColor: this.props.disabled ? "#9B9FAB" : "#396efe",
customClass: "search-icon",
customStyle: {

    color: "#9B9FAB",
    fontSize: "16px"
},
iconOnclick: function() {

    return t.onPressEnter(b, m, Me[1])
}
}))), _  &&  s().createElement(Te, {

notNeedHotWords: g,
onClick: this.onHistoryClick
}))
},
t
}(s().Component),
ke = (0, l.connect)((function(e) {

    return {

        subMenuData: e.selectMenu.subMenuData
    }
}), {

resetMenuSelect: J
})(Fe),
Ve = function(e) {

    var t = e.mainTitle,
    n = e.secondTitle,
    o = e.tooltipContent,
    a = e.showTree,
    r = o  ||  {
    },
c = r.icon,
l = r.iconHover,
g = r.tooltipTitle,
u = V((0, i.useState)(c), 2),
p = u[0],
h = u[1];
return s().createElement("div", {

    className: "hsc-page-title " + (a ? "show-tree" : "")
}, s().createElement("span", {

className: "main-title"
}, t), n  &&  s().createElement("span", {

className: "desc"
}, "  ", s().createElement("span", {

className: "desc-divider"
}, "| "), n), g  &&  p  &&  s().createElement(d.m_, {

placement: "top",
title: g,
overlayClassName: "catalog-pagetitle-tooltip",
color: "dark"
}, s().createElement("span", null, s().createElement(ne, {

onMouseEnter: function() {

    return h(l  ||  c)
},
onMouseLeave: function() {

    return h(c)
},
showType: p,
customClass: "page-title-tips-icon",
customStyle: {

    fontSize: "16px"
}
}))))
},
Ne = "support_more_languages",
De = function(e) {

    var t,
    n = (0, l.useDispatch)(),
    a = e.entryText,
    r = void 0   == =  a ? "" : a,
    c = e.categoryTitle,
    g = void 0   == =  c ? "" : c,
    u = e.searchPlaceholder,
    p = void 0   == =  u ? "" : u,
    h = e.showTreeControl,
    f = e.toggleModelTreeShow,
    m = e.onProductHeaderSearch,
    v = e.sortItems,
    E = e.onFilterSearch,
    x = e.currentConfig,
    y = e.onHeaderBack,
    w = e.showHeaderBack,
    b = e.dropdownOptions,
    _ = e.onDropdownChange,
    C = e.backTitle,
    A = e.showTree,
    S = void 0  ! ==   A  &&  A,
    P = e.setPageData,
    I = e.showExpandBtn,
    T = e.changePageWidth,
    M = e.handleBack,
    F = e.showSearchPicture,
    k = e.showFavShopIcon,
    N = e.favShopData,
    D = e.subMenuId,
    R = e.tooltipContent,
    U = e.showAutoSuggestCategory,
    O = e.isEnterprise,
    z = e.renderCom,
    W = void 0   == =  z ? null : z;
    e.isActivity;
    var j = e.showRefreshIcon,
    Q = void 0  ! ==   j  &&  j,
    H = e.handleRefresh,
    K = e.selectedCategory,
    G = e.catalogData,
    q = e.searchKey,
    Y = e.showBackIcon,
    X = e.noNeedShowCategoryOption,
    J = e.inSearchState,
    Z = e.useDiyPlaceholder;
    e.uncontrolled;
    var ee = e.disabledSearch,
    te = void 0  ! ==   ee  &&  ee,
    re = V((0, i.useState)(J), 2),
    se = re[0],
    ce = re[1],
    le = V((0, i.useState)(p), 2),
    de = le[0],
    ge = le[1],
    ue = V((0, i.useState)(e.backIconType), 2),
    pe = ue[0],
    he = ue[1],
    fe = V((0, i.useState)(q), 2),
    me = fe[0],
    Ee = fe[1],
    xe = V((0, i.useState)(N  &&  N.isShopCollected), 2),
    ye = xe[0],
    _e = xe[1],
    Ce = (0, i.useRef)(null),
    Ae = (0, i.useRef)(null),
    Se = !localStorage.getItem(Ne)  &&  "fp"   == =  ie.Config.TENANT;
    (0, i.useEffect)((function() {

        J  ||  (he(""), Ee("")), ce(J)
    }), [J]),
(0, i.useEffect)((function() {

    Ee(q)
}), [q]);
var Pe = xa.getInstance().CatalogManager;
(0, i.useEffect)((function() {

    (null  ==  Oe ? void 0 : Oe.id)   == =  B.enterpriseModelLibrary  &&  Oe.selectCategoryId  ! ==   L.teamBrandPage  &&  Oe.selectCategoryId  ! ==   B.agentEnterpriseMaterialLibrary ? ge(o.A.t("search.enterprise")) : ge(p)
}), [p]);
var Ie = we.getCacheSearchData("search", D);
(0, i.useEffect)((function() {

    var t = e.switchSearchState,
    n = e.uncontrolled,
    o = void 0  ! ==   n  &&  n;
    xa.getInstance().needRecover  &&  !o  &&  Ie  &&  Ie.queryConfig  &&  Ie.queryConfig.text  &&  (he(ie.Config.SEARCH_BACK_ICON_TYPE.Back), t  &&  t(!0))
}), [null   == =  (t = null  ==  Ie ? void 0 : Ie.queryConfig)  ||  void 0   == =  t ? void 0 : t.text]);
var Te = function(e, t, o) {

    o  ! ==   ve.categoryRecommend ? (m(e, t, o), he(ie.Config.SEARCH_BACK_ICON_TYPE.Back), Ee(e), o   == =  ve.categorySearch  &&  t ? n($(!0)) : n($(!1))) : f  &&  f(!0)
},
Me = function() {

    y  &&  y()
},
Fe = function() {

    var t,
    n = e.switchSearchState;
    M  &&  M(),
    he(""),
    Z ? ge(de) : (null  ==  Oe ? void 0 : Oe.id)   == =  B.enterpriseModelLibrary  &&  ge(o.A.t("search.enterprise")),
    Ee(""),
    n  &&  n(!1);
    var a = xa.getInstance().EventTrackManager;
    null   == =  (t = null  ==  a ? void 0 : a.signalCatalogToUserTrackLogger)  ||  void 0   == =  t  ||  t.call(a, {

        activeSection: "catalog",
        activeSectionName: "退出搜索页面",
        description: "退出搜索页面",
        actionType: "catalog.search.end"
    })
},
De = function() {

    f  &&  f(!S);
    var e = xa.getInstance(),
    t = e.activeEnvironmentId,
    n = e.EventTrackManager,
    o = null  ==  n ? void 0 : n.catalogLibTrack;
    o  &&  o("efficient_mode_entry_click_event", {

        IF_env: t,
        isOpen: !S,
        menuName: r
    })
},
Be = {

    fontSize: S ? "16px" : "20px"
},
Re = V((0, i.useState)(!1), 2),
Le = Re[0],
Ue = Re[1],
Oe = (0, l.useSelector)((function(e) {

    return e.selectMenu
})).subMenuData;
(0, i.useEffect)((function() {

    D   == =  Oe.id  &&  Pe.eventsManager.expandProductPage(Le)
}), [Oe]);
return s().createElement("div", {

    className: "hsc-product-header"
}, s().createElement("div", {

className: "page-header-top"
}, function() {

var t = e.uncontrolled,
n = e.inSearchState,
a = e.catalogData;
if (w) {

    var i = "homePage"   == =  (null  ==  a ? void 0 : a.custAttr)  ||  !t  ||  !n;
    return s().createElement(ae, {

        title: C  ||  "",
        showBackIcon: i,
        onBack: Me,
        dropdownOptions: b,
        onDropdownChange: _
    })
}
return s().createElement(Ve, {

    mainTitle: o.A.t(r),
    secondTitle: o.A.t(g).length > 0  &&  !se ? o.A.t(g) : "",
    tooltipContent: R,
    showTree: S
})
}(), k  &&  s().createElement("div", {

className: "shop-fav-icon",
onClick: function() {

    _e(!ye);
    var e = N  ||  {
    },
t = e.ownerId,
n = e.handleAfterFav;
n  &&  n(t, !ye), Pe.getFavPlugin().handleMerchantFav(t, ye, "productHeader")
}
}, s().createElement(ne, {

showType: "hs_mian_shoucang",
customStyle: {

    color: ye ? "#FFB739" : "#D4D7E1",
    fontSize: "18px"
},
clickColor: "#FFB739",
hoverColor: ye ? "#FFB739" : "#60646f"
})), Q  &&  s().createElement("div", {

className: "shop-fav-icon",
onClick: function(e) {

    H  &&  H(e)
}
}, s().createElement(ne, {

showType: "hs_line_gengxin",
customStyle: {

    fontSize: "18px"
},
clickColor: "#FFB739",
hoverColor: "#60646f"
})), s().createElement("div", {

className: "customized-com"
}, W), I  &&  s().createElement(oe, {

customClass: "expand-btn",
customStyle: {

    fontSize: "20px"
},
iconOnclick: function() {

    Pe.eventsManager.expandProductPage(!Le), Ue(!Le), T  &&  T(!Le)
},
showType: Le ? "hs_xian_suoxiao" : "hs_xian_zhankai",
background: {

    width: "30px",
    height: "30px",
    borderRadius: "30px",
    background: "#efefef"
}
})), s().createElement("div", {

className: "product-header-block",
ref: Ae
}, h  &&  !se  &&  !S  &&  s().createElement(d.m_, {

title: o.A.t("catalog.efficient_mode"),
placement: "top",
color: "dark"
}, s().createElement("div", {

className: "show-tree",
onClick: De
}, s().createElement(oe, {

showType: "hs_xian_zhankaimulu",
customStyle: Be,
background: {

    width: "30px",
    height: "30px",
    borderRadius: "30px",
    background: "#efefef"
}
}))), h  &&  !se  &&  S  &&  s().createElement("div", {

className: "show-tree expand-tree",
onClick: De
}, s().createElement(ne, {

showType: "hs_xian_guanbimulu",
customStyle: Be
}), s().createElement("span", {

className: "desc"
}, o.A.t("catalog.fold"))), s().createElement("div", {

className: "search-area"
}, s().createElement("div", {

className: "search-box-control"
}, Se ? s().createElement(d.m_, {

overlayClassName: "filter-item-tool-tip",
placement: "topRight",
trigger: "new",
title: s().createElement("div", {

    className: "tool-tip-area"
}, s().createElement("div", {

className: "tool-tip-title"
}, o.A.t("catalog.support_more_languages")), s().createElement(ne, {

showType: "hs_xian_guanbi",
iconOnclick: function() {

    var e;
    localStorage.setItem(Ne, "shown"), null   == =  (e = null  ==  Ce ? void 0 : Ce.current)  ||  void 0   == =  e  ||  e.close()
},
customStyle: {

    fontSize: "14px",
    color: "rgba(255, 255, 255, 0.6)"
}
})),
ref: Ce,
getPopupContainer: function() {

    return Ae  &&  Ae.current
}
}, s().createElement(ke, {

showAutoSuggestCategory: U,
isEnterprise: O,
placeholder: de,
handleSearch: Te,
backIconType: pe,
setPageData: P,
handleBack: Fe,
isInSearchState: se,
defaultSearchKey: me,
showSearchPicture: F,
selectedCategory: K,
catalogData: G,
subMenuId: D,
showBackIcon: Y,
noNeedShowCategoryOption: X,
useDiyPlaceholder: Z,
disabled: te
})) : s().createElement(ke, {

showAutoSuggestCategory: U,
isEnterprise: O,
placeholder: de,
handleSearch: Te,
backIconType: pe,
setPageData: P,
handleBack: Fe,
isInSearchState: se,
defaultSearchKey: me,
showSearchPicture: F,
selectedCategory: K,
catalogData: G,
subMenuId: D,
showBackIcon: Y,
noNeedShowCategoryOption: X,
useDiyPlaceholder: Z,
disabled: te
})), v  &&  s().createElement(be, {

items: v,
onFilterSearch: E,
currentConfig: x,
categoryTitle: g,
searchContext: x.text ? "text" : "category"
}))))
},
Be = function(e) {

    var t = e.item,
    n = e.onExpandPanelFilterClick,
    o = e.selectedItem,
    a = e.originFilter,
    r = e.className,
    i = void 0   == =  r ? "" : r,
    c = e.filterItemSize,
    l = a.id,
    g = a.name,
    u = a.values,
    h = a  &&  a.values  ||  u,
    f = "";
    return o  &&  (f = o.id),
    s().createElement("div", {

        className: "hsc-filter-group " + i
    }, s().createElement("div", {

    className: "header"
}, s().createElement("p", {

className: "title"
}, g)), s().createElement("div", {

className: "hsc-filter-group-wrapper"
}, h  &&  h.map((function(e) {

var a, r = e.id,
i = null   == =  (a = null  ==  t ? void 0 : t.values)  ||  void 0   == =  a ? void 0 : a.find((function(e) {

    return e.id   == =  r
})),
g = !i  ||  (null  ==  i ? void 0 : i.disable);
return s().createElement("div", {

    className: p()("item-filter-wrapper", {

        disable: g  ||  0   == =  e.count,
        large: "large"   == =  c,
        selected: o  &&  f   == =  r
    }),
key: r,
onClick: function() {

    return function(e) {

        var t = e ? e.id : void 0;
        n(l, t  ! ==   f ? e : void 0)
    }(e)
}
}, s().createElement(d.jZ, {

placement: "left",
popoverStyle: {

    zIndex: 2001
}
}, null  ==  e ? void 0 : e.name))
}))))
},
Re = function(e) {

    var t = e.item,
    n = e.onExpandPanelFilterClick,
    o = e.selectedItem,
    a = e.className,
    r = t.id,
    i = t.values,
    c = "";
    return o  &&  (c = o.id),
    s().createElement("div", {

        className: "hsc-radio-filter " + a
    }, s().createElement(d.z6, {

    value: c,
    onChange: function(e) {

        var t = null  ==  i ? void 0 : i.find((function(t) {

            return t.id   == =  e
        }));
    n(r, t)
}
}, null  ==  i ? void 0 : i.map((function(e) {

return s().createElement(d.sx, {

    key: e.id,
    value: e.id
}, e.name)
}))))
},
Le = function(e) {

    var t = e.name,
    n = e.colorList,
    o = e.onItemClick,
    a = e.showName,
    r = e.className,
    i = void 0   == =  r ? "" : r,
    c = e.selectedItem,
    l = e.item,
    d = "";
    c  &&  (d = c.id);
    var g = function(e) {

        o(e)
    };
return s().createElement("div", {

    className: "hsc-filter-color " + i
}, a  &&  s().createElement("div", {

className: "header"
}, s().createElement("p", {

className: "title"
}, t)), n  &&  s().createElement(s().Fragment, null, s().createElement("div", {

className: "item-color-wrapper " + (c ? "" : "selected")
}, s().createElement("div", {

className: "item-color all-color",
onClick: function() {

    return g()
}
})), n.map((function(e) {

var t, n = e.id,
o = null   == =  (t = null  ==  l ? void 0 : l.values)  ||  void 0   == =  t ? void 0 : t.find((function(e) {

    return e.id   == =  n
})),
a = 0   == =  (null  ==  o ? void 0 : o.count);
return s().createElement("div", {

    className: "item-color-wrapper " + (n   == =  d ? "selected" : ""),
    key: n
}, s().createElement("div", {

className: "item-color " + (a ? "disable" : ""),
style: {

    background: e.name
},
onClick: function() {

    return g(e)
}
}))
}))))
},
Ue = function(e) {

    var t = e.colorList,
    n = e.onItemClick,
    o = e.needRefresh,
    a = V((0, i.useState)([]), 2),
    r = a[0],
    c = a[1];
    return (0, i.useEffect)((function() {

        o  &&  c([])
    }), [o]),
s().createElement("div", {

    className: "hsc-filter-color"
}, t  &&  s().createElement(s().Fragment, null, t.map((function(e) {

var t = e.id;
return s().createElement("div", {

    className: "item-color-wrapper " + (r.includes(t) ? "selected" : ""),
    key: t
}, s().createElement("div", {

className: "item-color",
style: {

    background: e.name
},
onClick: function() {

    return function(e) {

        var t = e.id,
        o = r.includes(t) ? r.filter((function(e) {

            return e  ! ==   t
        })) : N(r, [t]);
    c(o), n(o)
}(e)
}
}))
}))))
},
Oe = function(e) {

    var t = e.brandList,
    n = e.onItemClick,
    a = e.maxHeight,
    r = e.showLetter,
    c = [];
    (0, i.useEffect)((function() {

        c = l(g)
    }));
var l = function(e) {

    var t = [];
    return e.forEach((function(e) {

        var n = document.getElementsByClassName("filter-letter-" + e.letter);
        if (n  &&  n[0]) {

            var o = n[0].firstElementChild,
            a = o  &&  o.offsetTop;
            t.push({

                letter: e.letter,
                position: a
            })
    }
})),
t
},
g = function(e) {

    if (!String.prototype.localeCompare  ||  0   == =  e.length) return [];
    var t = "#abcdefghijklmnopqrstuvwxyz".split(""),
    n = "阿八嚓哒妸发旮哈讥讥咔垃痳拏噢妑七呥扨它穵穵穵夕丫帀a".split(""),
    o = e.filter((function(e) {

        return e
    })),
a = new Intl.Collator("zh-Hans-CN"),
r = [];
if (t.forEach((function(e, i) {

    var s = {

        letter: e,
        data: []
    };
(o = o.filter((function(e) {

    return e
}))).forEach((function(e, r) {

e  &&  (i < 27  &&  (!n[i - 1]  ||  a.compare(n[i - 1], e.name)  <=  0)  &&  a.compare(n[i], e.name) > 0  ||  0  ! ==   i  &&  i < 27  &&  a.compare(t[i], e.name)  <=  0  &&  (!t[i + 1]  ||  a.compare(t[i + 1], e.name) > 0))  &&  (o[r] = void 0, s.data.push(e))
})), s.data.length  &&  (r.push(s), s.data.sort((function(e, t) {

return a.compare(e.name, t.name)
})))
})), "#"   == =  r[0].letter) {

var i = r.shift();
i  &&  r.push(i)
}
return r
}(t),
u = V((0, i.useState)("a"), 2),
p = u[0],
h = u[1],
f = (0, i.useRef)(null);
return s().createElement("div", {

    className: "hsc-sorted-letter-panel"
}, s().createElement("ul", {

ref: f,
className: "filter-names",
onScroll: function() {

    var e = f  &&  f.current;
    if (e) {

        var t, n = e.scrollTop;
        c.forEach((function(e) {

            t ? (Math.ceil(n)  >=  t.position  &&  Math.ceil(n)  <=  e.position  &&  p  ! ==   t.letter  &&  h(t.letter), t = e) : t = e
        }))
}
},
style: {

    maxHeight: 0   == =  a ? "unset" : a
}
}, s().createElement("li", {

className: "item-name",
onClick: function() {

    return n()
}
}, o.A.t("catalog.all")), g.map((function(e) {

return s().createElement("ul", {

    key: e.letter,
    className: "letter filter-letter-" + e.letter
}, function(e) {

return s().createElement(s().Fragment, null, e.data.map((function(e) {

    return s().createElement("li", {

        key: e.id,
        className: "item-name",
        onClick: function() {

            return n(e)
        }
}, s().createElement(d.jZ, {

placement: "left",
popoverStyle: {

    zIndex: 2001
}
}, e.name))
})))
}(e))
}))), r  &&  s().createElement("ul", {

className: "letters-ul"
}, g.map((function(e) {

var t = e.letter,
n = p   == =  t ? "active" : "";
return s().createElement("li", {

    key: e.letter,
    className: "letter-li " + n,
    onClick: function() {

        return function(e) {

            var t = f  &&  f.current,
            n = c.find((function(t) {

                return t.letter   == =  e
            }));
        h(e), t  &&  n  &&  t.scrollTo(0, n.position)
    }(t)
}
}, t.toUpperCase())
}))))
};
! function(e) {

    e.categoriesIds = "categoriesIds",
    e.sort = "sort",
    e.order = "order",
    e.brandsIds = "brandsIds",
    e.colorBlock = "colorBlock",
    e.sortAssist = "sortAssist",
    e.recommend = "recommend",
    e.itemAttribute = "itemAttribute",
    e.modelAttribute = "modelAttribute"
}(Se  ||  (Se = {
}));
var ze,
We = function(e) {

    var t = {

        brandIds: [],
        colorIds: [],
        categoryIds: []
    },
n = [];
return e.forEach((function(e, o) {

    "modelSize"  ! ==   o ? e  &&  void 0  ! ==   e.id  &&  o in Se ? (o   == =  Se.categoriesIds  &&  (t.categoryIds = [e.id]), o   == =  Se.brandsIds  &&  (t.brandIds = [e.id]), o   == =  Se.colorBlock  &&  (t.colorIds = [e.id])) : n.push(o + "_" + e.id) : Object.assign(t, e)
})),
t.attributeIds = n,
t
},
je = function(e) {

    var t = e.enableSearch,
    n = void 0   == =  t  ||  t,
    a = e.onItemClick,
    r = e.filterItem,
    c = e.children,
    l = e.values,
    g = e.selectedData,
    u = e.showType,
    p = void 0   == =  u ? "default" : u,
    h = new Map,
    f = l  &&  l.map((function(e) {

        var t = e.name;
        return h.set(t, e), {

            value: t
        }
})),
m = V((0, i.useState)(!1), 2),
x = m[0],
y = m[1];
if (!l) return s().createElement(s().Fragment, null);
var w = (0, i.useRef)(null),
b = V((0, i.useState)(0), 2),
_ = b[0],
C = b[1];
return (0, i.useEffect)((function() {

    C(540 - le.getRefRect(w, "height") - 16)
}), []),
s().createElement("div", {

    className: "hsc-filter-search-panel",
    style: {

        maxHeight: "540px"
    }
}, s().createElement("div", {

ref: w,
style: {

    width: "inherit"
}
}, n  &&  l.length  >=  12  &&  s().createElement(E.default, {

className: "filter-auto-complete",
options: f,
open: x,
filterOption: function(e, t) {

    var n, o;
    return !!t  &&  -1  ! ==   (null   == =  (o = null   == =  (n = t.value)  ||  void 0   == =  n ? void 0 : n.toUpperCase())  ||  void 0   == =  o ? void 0 : o.indexOf(e.toUpperCase()))
},
onChange: function(e) {

    y(!!e)
},
onSelect: function(e) {

    var t = h.get(e);
    a(t)
},
getPopupContainer: function() {

    return w.current ? w.current : document.body
}
}, s().createElement(v.default, {

className: "search-input",
placeholder: "" + o.A.t("catalog.search") + ((null  ==  r ? void 0 : r.name) ? r.name : "")
}))), function() {

if (c) return c;
if ("letter"   == =  p) return s().createElement(Oe, {

    maxHeight: _,
    brandList: l,
    onItemClick: a,
    showLetter: n  &&  l.length  >=  12
});
switch (null  ==  r ? void 0 : r.id) {

    case Se.brandsIds:
    return s().createElement(Oe, {

        maxHeight: _,
        brandList: l,
        onItemClick: a,
        showLetter: n  &&  l.length  >=  12
    });
case Se.colorBlock:
return s().createElement(Le, {

    colorList: l,
    onItemClick: a,
    selectedItem: g
});
default:
return s().createElement("div", {

    className: "filter-names"
}, s().createElement("div", {

className: "item-name " + (g ? "" : "selected"),
onClick: function() {

    return a()
}
}, o.A.t("catalog.all")), l.map((function(e) {

var t = (null  ==  e ? void 0 : e.id)   == =  (null  ==  r ? void 0 : r.id)  ||  (null  ==  g ? void 0 : g.id)   == =  (null  ==  e ? void 0 : e.id);
return s().createElement("div", {

    className: "item-name " + (t ? "selected" : ""),
    key: e.id,
    onClick: function() {

        return a(e)
    }
}, s().createElement(d.jZ, {

placement: "left",
popoverStyle: {

    zIndex: 2001
}
}, e.name))
})))
}
}())
},
Qe = function(e) {

    var t = e.name,
    n = e.showName,
    a = e.className,
    r = void 0   == =  a ? "" : a,
    c = e.selectedItem,
    l = e.item,
    g = e.values,
    u = e.onItemClick,
    p = e.originFilter,
    h = e.needRefresh,
    f = e.setNeedRefresh,
    m = p  &&  p.values  ||  g,
    v = V((0, i.useState)(!1), 2),
    E = v[0],
    x = v[1];
    (0, i.useEffect)((function() {

        h  &&  (b(void 0), f(!1))
    }), [h]);
var y = V((0, i.useState)(c), 2),
w = y[0],
b = y[1],
_ = [];
m  &&  m.length > 9 ? (_ = m.slice(0, 8)).push({

    name: o.A.t("catalog.more"),
    id: "showMoreBrand"
}) : _ = m  ||  [];
var C = function(e) {

    b(e),
    u(e),
    x(!1)
};
return s().createElement("div", {

    className: "hsc-filter-brand " + r
}, n  &&  s().createElement("div", {

className: "header"
}, s().createElement("span", {

className: "title"
}, t), s().createElement("span", {

className: "selectedBrand"
}, null  ==  w ? void 0 : w.name)), m  &&  s().createElement(s().Fragment, null, _.map((function(e) {

var t = e.id,
n = e.name,
o = void 0   == =  n ? "" : n;
return s().createElement("div", {

    className: "item-brand-wrapper " + (t   == =  (null  ==  w ? void 0 : w.id) ? "selected" : ""),
    key: t,
    onClick: function() {

        return function(e) {

            e  &&  ("showMoreBrand"   == =  (null  ==  e ? void 0 : e.id) ? x(!0) : (null  ==  w ? void 0 : w.id)   == =  (null  ==  e ? void 0 : e.id) ? C(void 0) : C(e))
        }(e)
}
}, s().createElement(d.jZ, {

placement: "left",
popoverStyle: {

    zIndex: 2001
}
}, o))
}))), E  &&  s().createElement("div", {

className: "hsc-filter-option-panel",
style: {

    position: "absolute",
    left: 270,
    top: 120
}
}, s().createElement(je, {

filterItem: l,
onItemClick: C,
values: m,
showType: "letter"
})))
},
He = function(e) {

    var t,
    n,
    a = e.className,
    r = void 0   == =  a ? "" : a,
    c = e.onItemClick,
    l = e.originFilter,
    d = e.item,
    g = e.selectedItem,
    u = e.needRefresh,
    p = e.setNeedRefresh,
    h = l.id,
    f = l.name,
    m = V((0, i.useState)(g  ||  (null   == =  (t = null  ==  l ? void 0 : l.values)  ||  void 0   == =  t ? void 0 : t[0])), 2),
    v = m[0],
    E = m[1];
    return s().createElement("div", {

        className: "brands-series-group " + r
    }, s().createElement(Qe, {

    key: h,
    className: "hsc-filter",
    onItemClick: function(e) {

        c(l.id, e), e  &&  E(e)
    },
originFilter: l,
selectedItem: g,
item: d,
showName: !0,
name: f,
needRefresh: u,
setNeedRefresh: p
}), v  &&  (null   == =  (n = null  ==  v ? void 0 : v.values)  ||  void 0   == =  n ? void 0 : n.length) ? s().createElement(Qe, {

key: null  ==  v ? void 0 : v.id,
className: "hsc-filter",
onItemClick: function(e) {

    v  &&  c(l.id, I(I({
    }, v), {

    selectedItem: e
}))
},
originFilter: v,
selectedItem: null  ==  g ? void 0 : g.selectedItem,
showName: !0,
name: o.A.t("catalog.topic"),
needRefresh: u,
setNeedRefresh: p
}) : s().createElement(s().Fragment, null))
},
Ke = function(e) {

    var t = e.data,
    n = e.onSubmitSliderData,
    a = e.cacheRef,
    r = e.disableResetBtnStatus,
    c = e.className,
    l = e.hideResetBtn,
    g = e.name,
    u = e.needRefresh,
    p = e.setNeedRefresh,
    h = V((0, i.useState)(!!r  &&  !a.current), 2),
    f = h[0],
    m = h[1],
    v = V((0, i.useState)(function() {

        if (null  ==  a ? void 0 : a.current) return a.current;
        var e = {
        };
    return t.forEach((function(t) {

        var n = t.id,
        o = t.value;
        e["" + n] = o
    })), e
}()), 2),
E = v[0],
y = v[1];
(0, i.useEffect)((function() {

    r  &&  m(r)
}), [r]);
var w = function() {

    var e = function() {

        var e = {
        };
    return t.forEach((function(t) {

        var n = t.id,
        o = t.defaultValue;
        e["" + n] = o
    })),
e
}();
a.current = e,
y(e),
m(!0)
};
return (0, i.useEffect)((function() {

    u  &&  (w(), null  ==  p  ||  p(!1))
}), [u]),
s().createElement("div", {

    className: "slider-selector-container " + c
}, g  &&  s().createElement("div", {

className: "header"
}, s().createElement("div", {

className: "title"
}, g)), s().createElement(s().Fragment, null, t.map((function(e) {

var t = e.min,
n = e.max,
o = e.name,
r = void 0   == =  o ? "" : o,
i = e.id,
c = e.marks,
l = void 0   == =  c ? [] : c,
g = e.defaultValue,
u = e.unit,
p = void 0   == =  u ? "mm" : u,
h = e.option,
v = e.step,
x = void 0   == =  v ? 10 : v,
w = E["" + i],
b = r + "(" + p + ")";
return (null  ==  h ? void 0 : h.nameWithValue)  &&  (b = r + ": " + t + " - " + n + " " + p), s().createElement(s().Fragment, null, s().createElement("p", null, b), s().createElement(d.Ap, {

    range: !0,
    min: t,
    max: n,
    marks: l,
    step: x,
    defaultValue: g,
    value: w,
    onChange: function(e) {

        return function(e, t) {

            E["" + t] = e, (null  ==  a ? void 0 : a.current)  &&  (a.current = E), we.setKeyVal("modelSize", E), y(Object.assign({
            }, E)), f  &&  m(!1)
    }(e, i)
},
tooltipVisible: !0,
tooltipPlacement: "bottom",
getTooltipPopupContainer: function(e) {

    return e.parentNode
}
}))
}))), s().createElement("div", {

className: "slider-selector-btn-wrapper"
}, !l  &&  s().createElement(x.default, {

size: "small",
shape: "round",
type: "primary",
className: "reset-btn",
disabled: f,
onClick: w
}, o.A.t("reset")), s().createElement(x.default, {

size: "small",
shape: "round",
onClick: function() {

    var e = {
    };
Object.keys(E).forEach((function(n) {

    var o, a, r = null  ==  n ? void 0 : n.toLowerCase().replace(/( |^)[a-z]/g, (function(e) {

        return e.toUpperCase()
    })),
i = null   == =  (o = null  ==  E ? void 0 : E["" + n])  ||  void 0   == =  o ? void 0 : o[0],
s = null   == =  (a = null  ==  E ? void 0 : E["" + n])  ||  void 0   == =  a ? void 0 : a[1],
c = t.find((function(e) {

    return e.id   == =  n
}));
void 0  ! ==   (null  ==  c ? void 0 : c.unit)  &&  "mm"  ! ==   (null  ==  c ? void 0 : c.unit)  &&  c.convertDataUnit  &&  (i = Math.floor(c.convertDataUnit(i, c.unit, "mm")), s = Math.ceil(c.convertDataUnit(s, c.unit, "mm"))), e["min" + r] = i, e["max" + r] = s
})), n(e)
},
type: "primary",
className: "submit-btn"
}, o.A.t("confirm"))))
},
Ge = function() {

    function e() {
    }
return e.getPathBounds = function(e) {

    var t,
    n,
    o = xa.getInstance().CatalogManager;
    try {

        var a = null   == =  (n = (t = o.dataManager).getPathBounds)  ||  void 0   == =  n ? void 0 : n.call(t, e);
        if (a) return {

            x: a.x,
            y: a.y,
            width: a.width,
            height: a.height
        }
} catch (e) {

throw console.error("Error calculating path bounds:", e),
e
}
},
e.calculateTransform = function(e, t, n, o) {

    void 0   == =  t  &&  (t = 100),
    void 0   == =  n  &&  (n = 100),
    void 0   == =  o  &&  (o = 0);
    var a = this.getPathBounds(e);
    if (!a) return {

        scale: 1,
        translateX: 0,
        translateY: 0,
        transform: "none",
        strokeWidth: 0
    };
var r = n - 2 * o,
i = (t - 2 * o) / a.width,
s = r / a.height,
c = Math.min(i, s),
l = (t - a.width * c) / 2 - a.x * c,
d = (n - a.height * c) / 2 - a.y * c;
return {

    scale: c,
    translateX: l,
    translateY: d,
    transform: "scale(" + c + ") translate(" + l / c + ", " + d / c + ")",
    strokeWidth: .02 / i
}
},
e
}(),
qe = function(e) {

    var t = e.path,
    n = e.width,
    o = e.height,
    a = e.strokeColor,
    r = void 0   == =  a ? "#555" : a,
    i = e.padding,
    c = void 0   == =  i ? 0 : i,
    l = Ge.calculateTransform(t, n, o, c),
    d = l.transform;
    return l.strokeWidth,
    s().createElement("svg", {

        width: n,
        height: o
    }, s().createElement("g", {

    transform: d
}, s().createElement("path", {

d: t,
fill: "none",
stroke: r,
strokeWidth: 1,
"vector-effect": "non-scaling-stroke"
})))
},
Ye = function(e) {

    var t = e.data,
    n = e.onSubmit,
    o = e.className,
    a = e.name,
    r = e.selectItems,
    c = e.mode,
    l = void 0   == =  c ? "multiple" : c,
    g = e.needRefresh,
    u = e.setNeedRefresh;
    (0, i.useEffect)((function() {

        g  &&  (u  &&  u(!1), f([]))
    }), [g]);
var p = V((0, i.useState)(r  ||  []), 2),
h = p[0],
f = p[1];
return s().createElement("div", {

    className: "image-check-list " + o + " "
}, a  &&  s().createElement("div", {

className: "header"
}, s().createElement("div", {

className: "title"
}, a)), s().createElement("div", {

className: "image-check-list-content"
}, null  ==  t ? void 0 : t.map((function(e) {

return s().createElement("div", {

    className: "image-check-item " + (h.includes(e.id) ? "checked" : ""),
    onClick: function() {

        return t = e.id, o = h.includes(t) ? h.filter((function(e) {

            return e  ! ==   t
        })) : "single"   == =  l ? [t] : N(h, [t]), f(o), void n(o);
    var t, o
}
}, s().createElement("div", {

className: "svg-container"
}, e.svg  &&  s().createElement(qe, {

path: e.svg,
width: 50,
height: 34
})), s().createElement("div", {

className: "image-check-item-name"
}, s().createElement(d.jZ, null, e.name)))
}))))
};
! function(e) {

    e.Premium = "premium",
    e.Merchant = "sortAssist",
    e.Color = "colorBlock",
    e.ProductLabel = "productLabel",
    e.BrandsIds = "brandsIds"
}(ze  ||  (ze = {
}));
var Xe = function(e) {

    var t = e.items,
    n = e.onExpandPanelFilterClick,
    a = e.filterContainerRef,
    r = e.closeExpandPanel,
    c = e.filterMap,
    l = void 0   == =  c ? new Map : c,
    d = e.originFilters,
    g = e.keepOpenClassName,
    u = e.modelSizeCacheRef,
    p = e.hideHeader;
    (0, i.useEffect)((function() {

        return document.addEventListener("mousedown", h),
        function() {

            document.removeEventListener("mousedown", h)
        }
}), []);
var h = function(e) {

    var t;
    e.stopPropagation();
    for (var n = e.target, o = le.parents(n), i = !0, s = function(e) {

        var n = o[e],
        r = [(null   == =  (t = null  ==  a ? void 0 : a.current)  ||  void 0   == =  t ? void 0 : t.className)  ||  "", g, "ant-select-dropdown"],
        s = (null  ==  n ? void 0 : n.className)  ||  "";
        if (r.map((function(e) {

            var t = n.className;
            n  &&  e  &&  void 0  ! ==   t  &&  t  &&  "string"  ==  typeof s  &&  (null  ==  s ? void 0 : s.indexOf(e)) > -1  &&  (i = !1)
        })), !i) return "break"
}, c = 0; c < o.length  &&  "break"  ! ==   s(c); c++);
i  &&  r(e)
},
f = function(e) {

    n(ze.Color, e)
},
m = function(e) {

    n(ze.BrandsIds, e)
},
v = V((0, i.useState)(!1), 2),
E = v[0],
x = v[1],
y = function(e) {

    return e.map((function(e) {

        var t, n = e.id,
        o = e.name,
        a = e.min,
        r = void 0   == =  a ? 0 : a,
        i = e.max,
        s = void 0   == =  i ? 100 : i;
        return {

            id: n,
            name: o,
            min: r,
            max: s,
            value: [r, s],
            defaultValue: [r, s],
            unit: "cm",
            marks: (t = {
            }, t[r] = "", t[s] = "", t)
    }
}))
};
return s().createElement("div", {

    className: "hsc-filter-expand-panel"
}, !p  &&  s().createElement("p", {

className: "expand-panel-header"
}, o.A.t("catalog.search_more")), s().createElement("div", {

className: "filter-content",
style: {

    maxHeight: "390px"
}
}, d.map((function(e) {

var o = e.id,
a = e.name,
r = e.values,
i = l.get(o),
c = null  ==  t ? void 0 : t.find((function(e) {

    return e.id   == =  o
}));
switch (o) {

    case ze.ProductLabel:
    return s().createElement(Re, {

        key: o,
        className: "hsc-filter",
        item: e,
        onExpandPanelFilterClick: n,
        selectedItem: i
    });
case ze.Color:
return s().createElement(Le, {

    key: o,
    className: "hsc-filter",
    name: a,
    showName: !0,
    colorList: r,
    item: c,
    onItemClick: f,
    selectedItem: i
});
case ze.BrandsIds:
return s().createElement(Qe, {

    key: o,
    className: "hsc-filter",
    name: a,
    showName: !0,
    item: c,
    values: r,
    onItemClick: m,
    selectedItem: i,
    originFilter: e,
    needRefresh: E,
    setNeedRefresh: x
});
case "brandsAndSeries":
return s().createElement(He, {

    key: o,
    className: "hsc-filter",
    onItemClick: n,
    selectedItem: i,
    originFilter: e,
    needRefresh: E,
    setNeedRefresh: x,
    item: c
});
case "modelSize":
return s().createElement(Ke, {

    key: o,
    className: "hsc-filter",
    name: a,
    data: y(r),
    onSubmitSliderData: function(e) {

        return n(o, e)
    },
cacheRef: u,
needRefresh: E,
setNeedRefresh: x,
hideResetBtn: !0
});
case "attr-t-se":
return s().createElement(Ye, {

    key: o,
    className: "hsc-filter",
    name: a,
    data: r,
    selectItems: i  &&  [i.id],
    mode: "single",
    onSubmit: function(e) {

        ! function(e, t) {

            n(e, (null  ==  t ? void 0 : t.length) ? {

                id: t[0],
                name: t[0]
            } : void 0)
    }(o, e)
},
needRefresh: E,
setNeedRefresh: x
});
default:
return s().createElement(Be, {

    key: o,
    className: "hsc-filter",
    filterItemSize: o   == =  ze.Merchant ? "large" : "middle",
    item: c,
    onExpandPanelFilterClick: n,
    selectedItem: i,
    originFilter: e
})
}
}))), s().createElement("div", {

className: "footer"
}, s().createElement("div", {

className: "button",
onClick: function() {

    return n(), void x(!0)
}
}, o.A.t("reset")), s().createElement("div", {

className: "button",
onClick: r
}, o.A.t("close"))))
},
Je = function(e) {

    var t = e.item,
    n = e.handleMouseEnter,
    o = e.handleMouseLeave,
    a = e.onItemClick,
    r = e.isSelected,
    c = e.isOpenPanel;
    void 0   == =  e.maxNameLength  &&  ie.Config.TENANT;
    var l = e.showColor,
    g = e.disable,
    u = e.filterItemSize,
    h = e.showSuffix,
    f = e.text,
    m = (0, i.useRef)(null),
    v = V((0, i.useState)(c), 2),
    E = v[0],
    x = v[1];
    (0, i.useEffect)((function() {

        x(c)
    }), [c]);
var y = function() {

    if (l) {

        var e = /^rgb/.exec(f);
        return s().createElement("span", {

            className: "color",
            style: l  &&  e ? {

                background: f
            } : {
        }
})
}
return s().createElement("span", null, s().createElement(d.jZ, {

    placement: "left",
    popoverStyle: {

        zIndex: 2001
    },
className: "small"   == =  u ? "filter-item-text-small" : "filter-item-text-normal"
}, f))
},
w = function(e) {

    g  ||  (a  &&  a(t, e, null  ==  t ? void 0 : t.id), e  &&  x(!1))
};
return r ? s().createElement("div", {

    className: p()("hsc-filter-item", {

        selected: !0,
        color: l,
        disable: g  ||  0   == =  t.count,
        large: "large"   == =  u,
        isOpenPanel: E
    }),
ref: m
}, s().createElement("div", {

className: "filter-item-close-btn",
onMouseEnter: function() {

    return n ? n(t) : function() {
    }
},
onMouseLeave: function() {

    return o ? o(t) : function() {
    }
},
onMouseDown: function() {

    return w(!1)
}
}, y()), h  &&  s().createElement("span", {

onMouseDown: function() {

    return w(!0)
},
className: "filter-suffix"
})) : s().createElement("div", {

className: p()("hsc-filter-item", {

    color: l,
    disable: g  ||  0   == =  t.count,
    large: "large"   == =  u,
    isOpenPanel: E
}),
onMouseEnter: function() {

    return n ? n(t) : function() {
    }
},
onMouseLeave: function() {

    return o ? o(t) : function() {
    }
},
onMouseDown: function() {

    return w(!1)
},
ref: m
}, y(), h  &&  s().createElement("span", {

className: "filter-suffix"
}))
},
Ze = {

    length: 10,
    width: 5,
    height: 5
},
$e = function(e) {

    var t = e.showFilterItem,
    n = e.handleSearchPanelItemClick,
    a = e.handleFilterOptionHover,
    r = e.selectedItem,
    c = e.className,
    d = void 0   == =  c ? "" : c,
    g = e.filterItemSize,
    u = e.modelSize,
    h = e.notInCatalogPage,
    f = e.position,
    m = t.id,
    v = t.name,
    E = t.values,
    x = t.newDot,
    y = void 0  ! ==   x  &&  x,
    b = (0, i.useRef)(null),
    _ = {

        id: "",
        name: ""
    };
h  ||  (_ = (0, l.useSelector)((function(e) {

    return e.selectMenu
})).selectedCategory);
var C = V((0, i.useState)(!1), 2),
A = C[0],
S = C[1],
P = V((0, i.useState)(r), 2),
I = P[0],
T = P[1];
(0, i.useEffect)((function() {

    T(r)
}), [null  ==  r ? void 0 : r.name]),
(0, i.useEffect)((function() {

    b.current = null
}), [null  ==  _ ? void 0 : _.id]),
(0, i.useEffect)((function() {

    return document.addEventListener("mousedown", M),
    function() {

        document.removeEventListener("mousedown", M)
    }
}), []);
var M = function(e) {

    var t;
    e.stopPropagation();
    for (var n = e.target, o = le.parents(n), a = !0, r = function(e) {

        var n = o[e],
        r = (null  ==  N ? void 0 : N.current)  &&  [null   == =  (t = null  ==  N ? void 0 : N.current)  ||  void 0   == =  t ? void 0 : t.className]  ||  [],
        i = null  ==  n ? void 0 : n.className;
        if (r  &&  r.map((function(e) {

            i  &&  "string"  ==  typeof i  &&  (null  ==  i ? void 0 : i.indexOf(e)) > -1  &&  (a = !1)
        })), !a) return "break"
}, i = 0; i < o.length  &&  "break"  ! ==   r(i); i++);
a  &&  S(!1)
},
F = function(e) {

    e  &&  T(e),
    n(m, e),
    S(!1)
},
k = !!r,
N = (0, i.useRef)(null),
D = (0, i.useRef)(null),
B = function(e) {

    T({

        name: o.A.t("product.size")
    }),
S(!1),
n(m, e)
},
R = localStorage.getItem("click_filter_item_new_dot")  ||  "",
L = t  &&  A;
return s().createElement("div", {

    ref: N,
    className: p()("hsc-filter-option", d, "filter-option-refId-" + (null  ==  t ? void 0 : t.id), {

        "hsc-new-dot": y  &&  !R
    })
}, s().createElement(Je, {

key: m,
text: (null  ==  I ? void 0 : I.name)  ||  v,
item: t,
handleMouseEnter: function(e) {

    a(e.id)
},
onItemClick: function(e, t, o) {

    var a;
    if (localStorage.setItem("click_filter_item_new_dot", "true"), t) T(e), n(m);
    else {

        var r = document.getElementsByClassName("filter-option-panel-refId-" + o),
        i = r  &&  r[0];
        if (i) {

            var s = document.getElementsByClassName("hsc-filter-option-panel"),
            c = s  &&  s[0];
            if (null   == =  (a = null  ==  c ? void 0 : c.className)  ||  void 0   == =  a ? void 0 : a.includes("filter-option-panel-refId-" + o)) {

                var l = "none"   == =  c.style.display;
                i.style.display = l ? "block" : "none", S(l)
            } else c.style.display = "none"
    } else S(!0)
}
},
isSelected: k,
isOpenPanel: L,
showSuffix: !0,
showColor: "colorBlock"   == =  m,
filterItemSize: g,
disable: !k  &&  0   == =  (null  ==  E ? void 0 : E.length)
}), function(n) {

var o = n ? function() {

    if (f) return f;
    var e = N.current,
    t = ((null  ==  e ? void 0 : e.offsetLeft)  ||  0) + ((null  ==  e ? void 0 : e.offsetWidth)  ||  0) / 2 - 140,
    n = "large"   == =  g ? 372 : -12,
    o = t;
    return t  <=  -12 ? o = -12 : t  >=  n  &&  (o = n), {

        left: o
    }
}() : {
};
if (n) {

    if ("modelSize"   == =  (null  ==  t ? void 0 : t.id)) {

        var a = function() {

            if (t) {

                var n = e.modelSize,
                o = t.values,
                a = void 0   == =  o ? [] : o,
                r = t.categorySizeConfig,
                i = t.option,
                s = t.unit,
                c = t.convertDataUnit;
                if (0  ! ==   (null  ==  a ? void 0 : a.length)  &&  r) return null  ==  a ? void 0 : a.map((function(e) {

                    var t = {
                    },
                o = e.id,
                a = void 0   == =  o ? "" : o,
                l = r.extremumSize,
                d = r.similarSize,
                g = null  ==  a ? void 0 : a.toLowerCase().replace(/( |^)[a-z]/g, (function(e) {

                    return e.toUpperCase()
                })),
            u = le.onesRound(null  ==  l ? void 0 : l["min" + g], "min"),
            p = le.onesRound(null  ==  l ? void 0 : l["max" + g], "max");
            u % 10  !=  0  &&  (u = 10 * Math.floor(u / 10)), p % 10  !=  0  &&  (p = 10 * Math.ceil(p / 10));
            var h = p - u,
            f = 10;
            h < 100  &&  (f = h / 100);
            var m, v, E = (null  ==  d ? void 0 : d["min" + g + "Percent"])  ||  Ze[a],
            x = (null  ==  d ? void 0 : d["max" + g + "Percent"])  ||  Ze[a];
            if (t["" + u] = u, t["" + p] = p, (null  ==  i ? void 0 : i.noMark)  &&  (t["" + u] = "", t["" + p] = ""), n) return m = n["min" + w().capitalize(a)], v = n["max" + w().capitalize(a)], s  &&  "mm"  ! ==   s  &&  c  &&  (m = c(m, "mm", s), v = c(v, "mm", s)), Object.assign(e, {

                value: [m, v],
                marks: t,
                defaultValue: [u, p],
                min: u,
                max: p,
                unit: s,
                option: i,
                convertDataUnit: c,
                step: f
            });
        var y = (null  ==  n ? void 0 : n[a])  &&  le.accMultiply(null  ==  n ? void 0 : n[a], 1e3);
        return m = y ? le.getSimilarValue(y, E, "min") : u, v = y ? le.getSimilarValue(y, x, "max") : p, p < m ? (m = p, v = p) : v < u ? (m = u, v = u) : (m = m < u ? u : m, v = v > p ? p : v), Object.assign(e, {

            min: u,
            max: p,
            marks: t,
            defaultValue: [u, p],
            value: [m, v],
            unit: s,
            option: i,
            convertDataUnit: c,
            step: f
        })
}))
}
}()  ||  [],
r = !u;
return s().createElement("div", {

    className: p()("hsc-filter-option-panel", "filter-option-panel-slider", "filter-option-panel-refId-" + (null  ==  t ? void 0 : t.id)),
    style: o,
    ref: D
}, s().createElement(Ke, {

data: a,
onSubmitSliderData: B,
cacheRef: b,
disableResetBtnStatus: r
}))
}
return s().createElement("div", {

    className: p()("hsc-filter-option-panel", "filter-option-panel-refId-" + (null  ==  t ? void 0 : t.id)),
    style: o,
    ref: D
}, s().createElement(je, {

selectedData: I,
filterItem: t,
onItemClick: F,
enableSearch: "colorBlock"  ! ==   m,
values: null  ==  t ? void 0 : t.values
}))
}
}(L))
},
et = function(e) {

    function t(t) {

        var n = e.call(this, t)  ||  this;
        n.expandFilterMap = new Map,
        n.timeId = 0,
        n.eventTrackManager = xa.getInstance().EventTrackManager,
        n.getFilters = function(e) {

            var t,
            o = e.filters,
            a = e.filterSource,
            r = e.isExpand,
            i = e.filterMap;
            if (t = o  ||  (0, xa.getInstance().CatalogManager.dataManager.processFilters)(a, r), null  ==  i ? void 0 : i.size) {

                var s = t.outerFilters,
                c = t.restFilters,
                l = s.map((function(e) {

                    var t;
                    return e.id   == =  (null   == =  (t = n.currentSelectFilterOption)  ||  void 0   == =  t ? void 0 : t.id)  &&  (e = n.currentSelectFilterOption), e
                }));
            t = {

                outerFilters: l,
                restFilters: c,
                allFilters: N(l, c)
            }
    }
return t
},
n.cloneFilterMap = function(e) {

    void 0   == =  e  &&  (e = new Map);
    var t = new Map;
    return e.forEach((function(e, n) {

        t.set(n, e)
    })),
t
},
n.onFilterChange = function(e, t) {

    var o,
    a = n.props,
    r = a.onFilterSearch,
    i = a.filterMap,
    s = void 0   == =  i ? new Map : i,
    c = a.buildFiltersQueryParams;
    we.useOriginFilter = !0;
    var l = null   == =  (o = n.filters)  ||  void 0   == =  o ? void 0 : o.allFilters,
    d = null  ==  l ? void 0 : l.find((function(t) {

        return t.id   == =  e
    }));
e ? t ? (s.set(e, t), n.currentSelectFilterOption = d) : (s.delete(e), n.currentSelectFilterOption = void 0) : (s.clear(), n.currentSelectFilterOption = void 0);
var g = (null  ==  c ? void 0 : c(s))  ||  function(e) {

    var t = {

        brandsIds: "",
        colorBlock: "",
        sortAssist: "",
        recommend: "",
        itemAttribute: "",
        modelAttribute: ""
    },
n = [],
o = {
};
return e.forEach((function(e, a) {

    "modelSize"   == =  a ? Object.assign(t, e) : (o[a] = [e.id], e  &&  void 0  ! ==   e.id  &&  a in Se ? t[a] = e.id : n.push(a + "_" + e.id))
})),
t.attributeIds = n.join(", "),
t.trackFilters = JSON.stringify(o),
t
}(s);
r(I(I({
}, g), {

offset: 0
})),
n.trackFilterData(d, t)
},
n.trackFilterData = function(e, t) {

    var o,
    a,
    r,
    i,
    s = n.props.title,
    c = {

        filterItem: null  ==  t ? void 0 : t.name,
        filterGroup: null  ==  e ? void 0 : e.name,
        CategoryName: s  ||  "全部"
    };
null   == =  (a = null   == =  (o = xa.getInstance().EventTrackManager)  ||  void 0   == =  o ? void 0 : o.catalogLibTrack)  ||  void 0   == =  a  ||  a.call(o, "catalog_filter_event", c);
var l = n.originFilter.outerFilters.findIndex((function(t) {

    return t.id   == =  (null  ==  e ? void 0 : e.id)
}))  >=  0 ? "outer" : "inner";
null   == =  (i = null   == =  (r = n.eventTrackManager)  ||  void 0   == =  r ? void 0 : r.signalCatalogToLog)  ||  void 0   == =  i  ||  i.call(r, {

    logType: "filter",
    targetType: "model",
    area: l,
    filterKeyId: null  ==  e ? void 0 : e.id,
    filterKeyName: null  ==  e ? void 0 : e.name,
    filterValueId: null  ==  t ? void 0 : t.id,
    filterValueName: null  ==  t ? void 0 : t.name
})
},
n.handleFilterOptionHover = function(e) {

    n.setState({

        hoverFilterOptionId: e
    })
},
n.handleMouseClick = function() {

    var e,
    t;
    clearTimeout(n.timeId),
    n.setState({

        showExpandPanel: !0
    }),
null   == =  (t = null   == =  (e = n.eventTrackManager)  ||  void 0   == =  e ? void 0 : e.signalCatalogToLog)  ||  void 0   == =  t  ||  t.call(e, {

    logType: "filter",
    targetType: "model",
    area: "outer",
    action: "start"
})
},
n.handleMouseEnter = function() {

    clearTimeout(n.timeId)
},
n.handleMouseOut = function() {

    0   == =  n.expandFilterMap.size  &&  (n.timeId = window.setTimeout((function() {

        n.closeExpandPanel()
    }), 1e3))
},
n.closeExpandPanel = function(e) {

    var t,
    o;
    n.setState({

        showExpandPanel: !1
    }),
null  ==  e  ||  e.stopPropagation(),
null   == =  (o = null   == =  (t = n.eventTrackManager)  ||  void 0   == =  t ? void 0 : t.signalCatalogToLog)  ||  void 0   == =  o  ||  o.call(t, {

    logType: "filter",
    targetType: "model",
    area: "outer",
    action: "end"
})
},
n.closeToolTip = function() {

    var e;
    localStorage.setItem("filter_modelSize_new_tooltip", "shown"),
    null   == =  (e = n.tooltipRef)  ||  void 0   == =  e  ||  e.close()
},
n.tooltipCanRemove = function() {

    return s().createElement("div", {

        className: "tool-tip-area"
    }, s().createElement("div", {

    className: "tool-tip-title"
}, o.A.t("catalog.filter_modelSize_new_tooltip")), s().createElement(ne, {

showType: "hs_xian_guanbi",
iconOnclick: n.closeToolTip.bind(n),
customStyle: {

    fontSize: "14px",
    color: "rgba(255, 255, 255, 0.3)"
}
}))
},
n.state = {

    showExpandPanel: !1,
    hoverFilterOptionId: ""
};
var a = t.filters,
r = t.filterSource,
i = t.isExpand,
c = void 0  ! ==   i  &&  i,
l = t.filterMap;
return n.filters = n.getFilters({

    filters: a,
    filterSource: r,
    isExpand: c,
    filterMap: l
}),
n.originFilter = n.filters,
n.originFilterSource = Object.assign({
}, r),
n.onFilterChange = n.onFilterChange.bind(n),
n.handleFilterOptionHover = n.handleFilterOptionHover.bind(n),
n.handleMouseClick = n.handleMouseClick.bind(n),
n.handleMouseEnter = n.handleMouseEnter.bind(n),
n.handleMouseOut = n.handleMouseOut.bind(n),
n.closeExpandPanel = n.closeExpandPanel.bind(n),
n.getFilters = n.getFilters.bind(n),
n.trackFilterData = n.trackFilterData.bind(n),
n
}
return P(t, e),
t.prototype.shouldComponentUpdate = function(e, t) {

    var n = e.filters,
    o = e.filterSource,
    a = e.isExpand,
    r = void 0  ! ==   a  &&  a,
    i = e.filterMap;
    n   == =  this.props.filters  &&  o   == =  this.props.filterSource  &&  r   == =  this.props.isExpand  ||  (this.filters = this.getFilters({

        filters: n,
        filterSource: o,
        isExpand: r,
        filterMap: i
    })),
n   == =  this.props.filters  &&  o   == =  this.props.filterSource  ||  (we.useOriginFilter ? we.useOriginFilter = !1 : (this.originFilter = this.filters, this.originFilterSource = Object.assign({
}, o)));
var s = this.props.isExpand;
return r  ! ==   (void 0  ! ==   s  &&  s)  &&  (this.originFilter = this.getFilters({

    filterSource: this.originFilterSource,
    isExpand: r,
    filterMap: i
})),
!0
},
t.prototype.render = function() {

    var e,
    t = this,
    n = this.props,
    a = n.forwardRef,
    r = n.filterMap,
    i = void 0   == =  r ? new Map : r,
    c = n.isExpand;
    n.modelSize;
    var l = this.originFilter,
    d = l.outerFilters,
    g = l.restFilters,
    u = null   == =  (e = this.filters)  ||  void 0   == =  e ? void 0 : e.allFilters;
    this.expandFilterMap.clear(),
    i.forEach((function(e, n) {

        null  ==  g  ||  g.forEach((function(o) {

            o.id   == =  n  &&  t.expandFilterMap.set(n, e)
        }))
}));
var p = this.expandFilterMap.size,
h = c ? "large-filter-option" : "",
f = c ? "large" : "small";
return s().createElement("div", {

    className: "hsc-filter-container",
    ref: a
}, s().createElement("div", {

onMouseLeave: function() {

    return t.handleFilterOptionHover("")
},
className: "filter-option-group"
}, d  &&  0  ! ==   d.length  &&  d.map((function(e) {

var n = e.id,
o = null  ==  u ? void 0 : u.find((function(e) {

    return e.id   == =  n
})),
a = o  ||  Object.assign({
}, e, {

values: []
}),
r = i.get(n);
return s().createElement($e, {

    key: n,
    className: h,
    filterItemSize: f,
    showFilterItem: a,
    selectedItem: r,
    handleSearchPanelItemClick: t.onFilterChange,
    handleFilterOptionHover: t.handleFilterOptionHover,
    isHovered: t.state.hoverFilterOptionId   == =  n,
    modelSize: null  ==  i ? void 0 : i.get("modelSize"),
    notInCatalogPage: t.props.notInCatalogPage,
    position: t.props.position
})
}))), s().createElement("div", {

className: "more-filter-container",
onMouseEnter: this.handleMouseEnter,
onMouseLeave: this.handleMouseOut
}, g  &&  0  ! ==   g.length  &&  s().createElement("div", {

className: "more-filters",
onClick: this.handleMouseClick
}, s().createElement("span", {

className: "line"
}), s().createElement("span", {

className: "text"
}, o.A.t("catalog.more")), s().createElement("span", {

className: "num"
}, p > 0 ? p : "")), g  &&  this.state.showExpandPanel  &&  s().createElement(Xe, {

filterMap: i,
closeExpandPanel: function(e) {

    return t.closeExpandPanel(e)
},
filterContainerRef: a,
items: u,
onExpandPanelFilterClick: this.onFilterChange,
originFilters: g
})))
},
t
}(s().Component),
tt = (0, i.forwardRef)((function(e, t) {

    return s().createElement(et, I({
    }, e, {

    forwardRef: t
}))
})),
nt = function(e) {

    function t(t) {

        var n = e.call(this, t)  ||  this;
        n.requestedPages = new Set,
        n.lastPageNum = 0,
        n.total = n.props.total,
        n.initItems = function(e, t, n) {

            var o = [];
            if (1   == =  e) o = N(t);
            else
            for (var a = 0; a < t.length; a++) o[n * (e - 1) + a] = t[a];
            return o
        },
    n.handleRecordCurrentPageNum = function() {

        var e = n.state.currentPageNum,
        t = n.props.requestLimit,
        o = n.items[(e - 1) * t];
        if (o  &&  n.lastPageNum  ! ==   e) {

            n.lastPageNum = e;
            var a = o.requestId;
            (0, n.props.recordCurrentPageNum)(e, a)
        }
},
n.saveCurrentPageInfo = function() {

    var e = n.state,
    t = e.currentPageNum,
    o = e.scrollTop;
    n.props.fixPosition  &&  we.setKeyVal("infiniteLoader", {

        pageNum: t,
        scrollTop: o
    })
},
n.onScroll = function(e) {

    (0, n.props.handleWheel)(e),
    window.requestAnimationFrame((function() {

        var e = n.props,
        t = e.itemHeight,
        o = e.itemWidth,
        a = e.requestLimit,
        r = n.calcData({

            itemHeight: t,
            itemWidth: o,
            requestLimit: a
        });
    n.setState((function(e) {

        return I(I({
        }, e), r)
}), (function() {

n.handleRecordCurrentPageNum(), n.saveCurrentPageInfo()
}));
var i = n.state,
s = i.startIndex,
c = i.lastIndex;
n.fetchData(s, c)
}))
},
n.setData = function(e) {

    var t = n.props,
    o = t.itemHeight,
    a = t.itemWidth,
    r = t.requestLimit,
    i = n.calcData(I(I({
    }, e), {

    itemHeight: o,
    itemWidth: a,
    requestLimit: r
})),
s = i.startIndex,
c = i.lastIndex,
l = i.scrollTop,
d = i.currentPageNum;
n.setState((function(e) {

    return I(I({
    }, e), i)
}), (function() {

n.handleRecordCurrentPageNum(), n.containerRef.scrollTop = (null  ==  e ? void 0 : e.initScrollTop) ? null  ==  e ? void 0 : e.initScrollTop : l
})),
n.fetchData(s, c, d)
},
n.calcScrollTop = function(e, t) {

    var o,
    a,
    r = (null   == =  (o = n.containerRef)  ||  void 0   == =  o ? void 0 : o.scrollTop)  ||  0;
    if (e  &&  (null  ==  e ? void 0 : e.initScrollTop)) return null  ==  e ? void 0 : e.initScrollTop;
    if (e) {

        var i = e.pageNum,
        s = e.viewStartIndex;
        if (s) {

            var c = n.props,
            l = c.itemHeight,
            d = void 0   == =  l ? 128 : l,
            g = c.itemWidth,
            u = void 0   == =  g ? 128 : g,
            p = (null   == =  (a = n.containerRef)  ||  void 0   == =  a ? void 0 : a.getBoundingClientRect().width)  ||  0,
            h = Math.floor(p / u);
            r = Math.floor(s / h) * d
        }
    i  &&  t  &&  (r = t * (i - 1))
}
return r
},
n.calcData = function(e) {

    var t,
    o,
    a = e.itemHeight,
    r = void 0   == =  a ? 128 : a,
    i = e.itemWidth,
    s = void 0   == =  i ? 128 : i,
    c = e.requestLimit,
    l = void 0   == =  c ? 30 : c,
    d = n.total,
    g = l,
    u = (null   == =  (t = n.containerRef)  ||  void 0   == =  t ? void 0 : t.getBoundingClientRect().width)  ||  280,
    p = ((null   == =  (o = n.containerRef)  ||  void 0   == =  o ? void 0 : o.getBoundingClientRect().height)  ||  0) - 22,
    h = Math.floor(u / s),
    f = Math.floor(l / h) * r,
    m = n.calcScrollTop(e, f),
    v = l,
    E = Math.ceil(m / r) * h,
    x = E + v - 1,
    y = Math.ceil(d / l),
    w = (null  ==  e ? void 0 : e.pageNum)  ||  Math.min(Math.ceil(Math.ceil((m + p) / r) * h / l), y),
    b = Math.max(0, E - g);
    return {

        containerWidth: u,
        viewStartIndex: E,
        viewLastIndex: x,
        startIndex: b,
        lastIndex: Math.min(d - 1, x + g),
        translateY: b * r / h,
        currentPageNum: w,
        scrollTop: m
    }
},
n.fetchData = function(e, t, o) {

    for (var a = n.items, r = n.props, i = r.getData, s = r.requestLimit, c = [], l = Math.floor(e / s) + 1, d = Math.floor(t / s) + 1, g = l; g  <=  d; g++) n.requestedPages.has(g)  ||  a[(g - 1) * s]  ||  c.includes(g)  ||  c.push(g);
    c.length > 2  &&  o  &&  c.includes(o)  &&  (c = c.filter((function(e) {

        return e  ! ==   o
    }))).unshift(o),
c.forEach((function(e) {

    n.requestedPages.add(e), i(e).then((function(t) {

        for (var o = 0; o < t.length; o++) a[s * (e - 1) + o] = t[o];
        var r = Math.ceil(n.total / s);
        if (e   == =  r) {

            var i = s * (r - 1) + t.length;
            n.total = i
        }
    n.setState({

        currentRequestPage: e
    }, (function() {

    n.handleRecordCurrentPageNum()
}))
})).catch((function(t) {

n.requestedPages.delete(e)
}))
}))
},
n.handlePageChange = function(e) {

    n.setData({

        pageNum: e
    })
};
var o = t.items,
a = t.pageNum,
r = void 0   == =  a ? 1 : a,
i = t.requestLimit,
s = void 0   == =  i ? 30 : i,
c = t.scrollTop,
l = void 0   == =  c ? 0 : c,
d = t.itemHeight;
n.items = n.initItems(r, o, s),
n.onScroll = n.onScroll.bind(n),
n.setData = n.setData.bind(n),
n.calcScrollTop = n.calcScrollTop.bind(n),
n.calcData = n.calcData.bind(n),
n.fetchData = n.fetchData.bind(n),
n.handlePageChange = n.handlePageChange.bind(n),
n.getListDataToDisplay = n.getListDataToDisplay.bind(n),
n.handleRecordCurrentPageNum = n.handleRecordCurrentPageNum.bind(n);
var g = n.calcData({

    pageNum: r,
    initScrollTop: l,
    itemHeight: d
});
return n.state = I({

    currentRequestPage: 0,
    pageNum: r
}, g),
n._eventTrackManager = xa.getInstance().EventTrackManager,
n
}
return P(t, e),
t.prototype.componentDidMount = function() {

    var e = this.state,
    t = e.startIndex,
    n = e.lastIndex,
    o = e.scrollTop;
    this.fetchData(t, n),
    this.handleRecordCurrentPageNum(),
    this.containerRef.scrollTop = o,
    this.observeContainerWidth()
},
t.prototype.observeContainerWidth = function() {

    var e = this;
    this.resizeObserver = new ResizeObserver((function() {

        globalThis.requestAnimationFrame((function() {

            var t, n = e.state,
            o = n.containerWidth,
            a = n.viewStartIndex,
            r = (null   == =  (t = e.containerRef)  ||  void 0   == =  t ? void 0 : t.getBoundingClientRect().width)  ||  0;
            r  ! ==   o  &&  0  ! ==   r  &&  e.setData({

                viewStartIndex: a
            }), e.userTrackLogger()
    }))
})),
this.resizeObserver.observe(this.containerRef)
},
t.prototype.userTrackLogger = function() {

    var e,
    t;
    null   == =  (t = null   == =  (e = this._eventTrackManager)  ||  void 0   == =  e ? void 0 : e.signalCatalogToUserTrackLogger)  ||  void 0   == =  t  ||  t.call(e, {

        activeSection: "catalogProductList",
        activeSectionName: "目录列表",
        description: "目录-列表扩展",
        clicksRatio: {

            id: "catalog-infiniteLoader",
            name: "catalog-infiniteLoader"
        },
    actionType: "resize.observer"
})
},
t.prototype.componentWillReceiveProps = function(e) {

    if (e.items  ! ==   this.props.items) {

        this.requestedPages.clear();
        var t = e.pageNum,
        n = void 0   == =  t ? 1 : t,
        o = e.items,
        a = e.requestLimit,
        r = e.total,
        i = e.scrollTop;
        this.total = r,
        this.items = this.initItems(n, o, a),
        this.setData({

            pageNum: n,
            initScrollTop: i
        })
}
},
t.prototype.componentWillUnmount = function() {

    this.resizeObserver.unobserve(this.containerRef)
},
t.prototype.getListDataToDisplay = function() {

    for (var e = this.props, t = e.itemWidth, n = void 0   == =  t ? 128 : t, o = e.itemHeight, a = void 0   == =  o ? 128 : o, r = e.children, i = this.state, c = i.startIndex, l = i.lastIndex, d = this.items, g = [], u = c; u  <=  l; u++) {

        var p = d[u];
        p ? g.push.apply(g, N(r([p]))) : g.push(s().createElement("div", {

            style: {

                width: n - 12 + "px",
                height: a - 12 + "px",
                marginBottom: "12px",
                marginRight: "12px",
                borderRadius: "6px",
                background: "#f5f5f5"
            }
    }))
}
return g
},
t.prototype.itemRender = function(e, t, n) {

    return "prev"   == =  t ? s().createElement(ne, {

        showType: "hs_xiao_danjiantou_zuo",
        hoverColor: "#396efe",
        customStyle: {

            fontSize: "8px",
            color: "#9B9FAB"
        }
}) : "next"   == =  t ? s().createElement(ne, {

showType: "hs_xiao_danjiantou_you",
hoverColor: "#396efe",
customStyle: {

    fontSize: "8px",
    color: "#9B9FAB"
}
}) : n
},
t.prototype.render = function() {

    var e = this,
    t = this.props,
    n = t.suffixRender,
    o = t.handleWheel,
    a = t.requestLimit,
    r = t.containerHeight,
    i = t.pageNum,
    c = void 0   == =  i ? 1 : i,
    l = t.simple,
    g = void 0   == =  l  ||  l,
    u = t.className,
    p = void 0   == =  u ? "" : u,
    h = this.state,
    f = h.lastIndex,
    m = h.translateY,
    v = h.currentPageNum,
    E = this.total,
    x = this.getListDataToDisplay(),
    w = "hsc-infinite-loader";
    return p  &&  (w  +=  " " + p),
    s().createElement("div", {

        className: w
    }, s().createElement(d.OY, {

    options: {

        minScrollbarLength: 50
    },
containerRef: function(t) {

    e.containerRef = t
},
className: "product-container",
style: {

    height: r - 22 + "px"
},
onScrollCapture: o,
onScrollY: (0, y.debounce)(this.onScroll, 24)
}, s().createElement("div", {

className: "product-list-content",
style: {

    transform: "translateY(" + m + "px)"
}
}, s().createElement("div", {

className: "product-list"
}, x), f + 1   == =  E  &&  n  &&  n())), s().createElement(b.default, {

className: g ? "product-list-pagination" : "product-list-pagination-normal",
simple: g,
size: "small",
current: v,
defaultCurrent: c,
pageSize: a,
total: E,
showSizeChanger: !1,
onChange: this.handlePageChange,
itemRender: this.itemRender
}))
},
t
}(s().PureComponent),
ot = "data:image/svg+xml, %3c%3fxml version='1.0' encoding='UTF-8'%3f%3e%3csvg width='82px' height='81px' viewBox='0 0 82 81' version='1.1' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink'%3e %3ctitle%3e%e7%9f%a9%e5%bd%a2%3c/title%3e %3cdefs%3e %3cpolygon id='path-1' points='0 80.0376 81.596 80.0376 81.596 -0.0004 0 -0.0004'%3e%3c/polygon%3e %3c/defs%3e %3cg id='Pad%e5%af%bc%e8%b4%ad%e7%89%88' stroke='none' stroke-width='1' fill='none' fill-rule='evenodd'%3e %3cg id='%e6%b1%87%e6%80%bb%e5%a4%87%e4%bb%bd' transform='translate(-220.000000%2c -805.000000)'%3e %3cg id='%e7%bc%96%e7%bb%84' transform='translate(211.000000%2c 786.000000)'%3e %3cg transform='translate(9.000000%2c 19.000000)'%3e %3cpath d='M74.0894%2c64.2583 L61.2384%2c71.7473 C61.0824%2c71.8383 60.9084%2c71.8833 60.7354%2c71.8833 C60.5044%2c71.8833 60.2744%2c71.8033 60.0894%2c71.6473 C59.7664%2c71.3733 59.6504%2c70.9263 59.7994%2c70.5303 L61.5694%2c65.8383 C61.5704%2c65.8363 61.5714%2c65.8333 61.5724%2c65.8303 L63.0314%2c61.8533 C63.1924%2c61.4153 63.6374%2c61.1453 64.0984%2c61.2063 L73.7054%2c62.4013 C74.1324%2c62.4523 74.4784%2c62.7713 74.5654%2c63.1923 C74.6524%2c63.6123 74.4604%2c64.0423 74.0894%2c64.2583 M79.4084%2c61.7923 C79.2644%2c61.7163 79.0944%2c61.6653 78.8954%2c61.6363 L69.1274%2c60.3553 C69.1174%2c60.3543 69.1074%2c60.3523 69.0974%2c60.3513 L63.7074%2c59.6443 C63.4214%2c59.6063 63.1644%2c59.4473 63.0054%2c59.2073 L61.9424%2c57.6123 C61.7884%2c57.3743 61.6574%2c57.2813 61.5754%2c57.2423 C61.3514%2c57.2303 61.1644%2c57.2673 60.9864%2c57.3623 C60.8414%2c57.4403 60.6784%2c57.4813 60.5134%2c57.4813 L60.1594%2c57.4813 C59.5894%2c57.4333 59.0864%2c57.2503 58.5714%2c56.9343 C58.5054%2c56.8933 58.4434%2c56.8443 58.3884%2c56.7893 C57.9894%2c56.3903 57.7354%2c55.9023 57.6334%2c55.3393 C57.4694%2c54.7723 57.5724%2c54.2293 57.9284%2c53.8023 C57.9714%2c53.7503 58.0204%2c53.7033 58.0724%2c53.6613 C58.3654%2c53.4273 58.7274%2c53.2823 59.1474%2c53.2293 C59.2194%2c53.2203 59.2914%2c53.2193 59.3644%2c53.2253 C59.9054%2c53.2753 60.3964%2c53.4923 60.8234%2c53.8723 C60.8574%2c53.9033 60.8894%2c53.9353 60.9194%2c53.9693 C60.9774%2c54.0373 61.0104%2c54.0463 61.0234%2c54.0493 C61.0934%2c54.0673 61.1624%2c54.0923 61.2284%2c54.1253 C61.4264%2c54.2253 61.6254%2c54.2423 61.8674%2c54.1813 C61.9634%2c54.1423 62.1264%2c53.9923 62.2704%2c53.7513 C62.3214%2c53.6433 62.3314%2c53.4873 62.2684%2c53.2953 C62.1764%2c53.0213 62.0484%2c52.9213 61.9604%2c52.8693 C61.9044%2c52.8373 61.8534%2c52.8003 61.8054%2c52.7583 C61.0484%2c52.0953 60.2184%2c51.7823 59.2984%2c51.8093 C58.2594%2c51.8093 57.4594%2c52.1513 56.8234%2c52.8533 L56.7104%2c52.9693 C56.1724%2c53.7033 55.9994%2c54.5323 56.1784%2c55.5013 C56.2774%2c56.4273 56.6634%2c57.1683 57.3674%2c57.8293 C57.4364%2c57.8653 57.4994%2c57.9083 57.5534%2c57.9583 C58.3604%2c58.6943 59.2104%2c59.0283 60.1544%2c58.9833 C60.1714%2c58.9823 60.1874%2c58.9823 60.2034%2c58.9823 L60.5584%2c58.9823 C60.9144%2c58.9823 61.2434%2c59.1713 61.4224%2c59.4793 L61.7324%2c60.0103 C61.8814%2c60.2673 61.9094%2c60.5773 61.8074%2c60.8573 L58.7524%2c69.2263 C58.7494%2c69.2333 58.7474%2c69.2403 58.7444%2c69.2473 L56.7544%2c74.6003 C56.6884%2c74.7483 56.6524%2c74.8713 56.7024%2c75.0883 C56.7344%2c75.1703 56.8274%2c75.3043 56.9724%2c75.4193 C57.0024%2c75.4443 57.0304%2c75.4693 57.0574%2c75.4953 C57.0664%2c75.5053 57.0994%2c75.5243 57.1684%2c75.5413 C57.2084%2c75.5523 57.3494%2c75.5473 57.4824%2c75.5683 C57.4764%2c75.5663 57.5394%2c75.5623 57.6704%2c75.5183 C57.7344%2c75.4973 57.7984%2c75.4833 57.8644%2c75.4743 L79.1954%2c63.0453 C79.3674%2c62.9143 79.4904%2c62.7783 79.5594%2c62.6383 C79.5994%2c62.5383 79.6104%2c62.3803 79.5694%2c62.2003 C79.5404%2c62.0453 79.4884%2c61.9173 79.4084%2c61.7923' id='Fill-1' fill='white'%3e%3c/path%3e %3cpolygon id='Fill-3' fill='white' points='64.6343 63.2915 64.3933 63.9495 65.3723 63.3865'%3e%3c/polygon%3e %3cpolygon id='Fill-5' fill='white' points='36.127 64.3647 28.383 59.8947 21.708 63.7087 29.452 68.1787'%3e%3c/polygon%3e %3cpolygon id='Fill-7' fill='white' points='42.4526 47.4878 34.5906 42.9668 27.0566 47.3078 42.4526 56.1698'%3e%3c/polygon%3e %3cpolygon id='Fill-9' fill='white' points='45.9346 2.1538 24.6286 14.4268 45.9346 26.6998 67.2406 14.4268'%3e%3c/polygon%3e %3cpolygon id='Fill-11' fill='%231C1C1C' points='29.1704 57.1343 28.5204 56.3403 28.8934 57.2933'%3e%3c/polygon%3e %3cpath d='M29.5161%2c54.3989 L31.4641%2c56.7779 C31.6501%2c57.0049 31.7271%2c57.3029 31.6741%2c57.5909 C31.6211%2c57.8799 31.4441%2c58.1309 31.1901%2c58.2779 L30.3871%2c58.7419 L38.1321%2c63.2129 L41.4581%2c61.2729 L29.5161%2c54.3989 Z' id='Fill-13' fill='%231C1C1C'%3e%3c/path%3e %3cpolygon id='Fill-15' fill='%231C1C1C' points='36.5991 41.8149 42.4531 45.1809 42.4531 40.4829 40.7021 39.4669'%3e%3c/polygon%3e %3cpolygon id='Fill-17' fill='%231C1C1C' points='41.3633 37.5386 42.4523 38.1706 42.4523 30.5596 29.5133 23.1116'%3e%3c/polygon%3e %3cpolygon id='Fill-19' fill='%231C1C1C' points='39.1812 38.0327 29.6582 26.4377 35.0992 40.3687'%3e%3c/polygon%3e %3cpath d='M25.2651%2c18.5234 C25.2931%2c18.5224 25.3201%2c18.5234 25.3481%2c18.5244 C25.3851%2c18.5274 25.4221%2c18.5324 25.4591%2c18.5384 C25.5791%2c18.5604 25.6961%2c18.6034 25.8031%2c18.6684 L43.9521%2c29.1144 C44.2621%2c29.2934 44.4521%2c29.6244 44.4521%2c29.9814 L44.4521%2c57.8994 C44.4521%2c58.2564 44.2621%2c58.5864 43.9531%2c58.7654 C43.6441%2c58.9434 43.2641%2c58.9434 42.9531%2c58.7664 L24.7851%2c48.3084 C24.7011%2c48.2594 24.6251%2c48.1994 24.5601%2c48.1314 C24.4671%2c48.1594 24.3681%2c48.1754 24.2651%2c48.1754 L23.6251%2c48.1754 L23.6251%2c50.6194 L24.7651%2c49.9534 C24.7981%2c49.9344 24.8341%2c49.9264 24.8681%2c49.9114 C24.8871%2c49.9024 24.8991%2c49.8854 24.9191%2c49.8774 C24.9361%2c49.8714 24.9531%2c49.8744 24.9691%2c49.8694 C25.0651%2c49.8364 25.1631%2c49.8194 25.2631%2c49.8174 C25.2841%2c49.8174 25.3031%2c49.8124 25.3241%2c49.8124 C25.3291%2c49.8134 25.3341%2c49.8104 25.3401%2c49.8114 L25.3411%2c49.8114 C25.3821%2c49.8134 25.4221%2c49.8174 25.4611%2c49.8254 C25.4621%2c49.8254 25.4621%2c49.8254 25.4621%2c49.8254 L25.4631%2c49.8254 C25.5041%2c49.8334 25.5411%2c49.8574 25.5811%2c49.8704 C25.6351%2c49.8874 25.6861%2c49.9034 25.7361%2c49.9294 C25.7571%2c49.9404 25.7821%2c49.9414 25.8031%2c49.9544 L43.9361%2c60.3914 C44.0891%2c60.4764 44.2221%2c60.6014 44.3161%2c60.7634 C44.4121%2c60.9274 44.4561%2c61.1074 44.4521%2c61.2844 L44.4521%2c70.9274 C44.4521%2c71.2824 44.2641%2c71.6114 43.9571%2c71.7914 L42.5611%2c72.6064 L44.9341%2c73.9804 L44.9341%2c28.4324 L25.2651%2c17.1024 L25.2651%2c18.5234 Z' id='Fill-21' fill='%23E0E0E0'%3e%3c/path%3e %3cpath d='M17.8154%2c66.2627 C18.0904%2c65.7837 18.7014%2c65.6197 19.1814%2c65.8957 L22.6374%2c67.8897 C23.1154%2c68.1667 23.2794%2c68.7777 23.0034%2c69.2567 C22.8184%2c69.5777 22.4824%2c69.7567 22.1364%2c69.7567 C21.9674%2c69.7567 21.7954%2c69.7137 21.6374%2c69.6227 L18.1814%2c67.6287 C17.7034%2c67.3527 17.5394%2c66.7407 17.8154%2c66.2627 L17.8154%2c66.2627 Z M12.2804%2c67.9587 L28.4494%2c77.3277 L28.4494%2c69.9097 L12.2804%2c60.6007 L12.2804%2c67.9587 Z' id='Fill-23' fill='%23E0E0E0'%3e%3c/path%3e %3cpath d='M27.1382%2c58.2969 L24.7782%2c52.2619 L23.1322%2c53.2219 C23.1292%2c53.2239 23.1262%2c53.2259 23.1232%2c53.2279 L13.2892%2c58.8739 L19.7012%2c62.5519 L27.1382%2c58.2969 Z' id='Fill-25' fill='%23E0E0E0'%3e%3c/path%3e %3cpolygon id='Fill-27' fill='%23E0E0E0' points='23.2651 46.1753 23.2651 20.2573 2.0001 20.2573 2.0001 46.1753 22.6251 46.1753'%3e%3c/polygon%3e %3cpolygon id='Fill-29' fill='%23E0E0E0' points='26.2837 45.4448 33.3457 41.3758 26.2837 23.2988'%3e%3c/polygon%3e %3cmask id='mask-2' fill='white'%3e %3cuse xlink:href='%23path-1'%3e%3c/use%3e %3c/mask%3e %3cg id='Clip-32'%3e%3c/g%3e %3cpolygon id='Fill-31' fill='%23E0E0E0' mask='url(%23mask-2)' points='2 18.2576 23.265 18.2576 23.265 17.8646 2 17.8646'%3e%3c/polygon%3e %3cpath d='M25.2632%2c49.8179 C25.2842%2c49.8179 25.3032%2c49.8119 25.3242%2c49.8129 C25.3032%2c49.8119 25.2842%2c49.8179 25.2632%2c49.8179' id='Fill-33' fill='black' mask='url(%23mask-2)'%3e%3c/path%3e %3cpath d='M34.0957%2c40.9438 L35.0997%2c40.3688 L29.6577%2c26.4378 L26.2837%2c22.3308 L26.2837%2c23.2988 L33.3457%2c41.3758 L34.0907%2c40.9468 C34.0927%2c40.9458 34.0947%2c40.9448 34.0957%2c40.9438' id='Fill-34' fill='black' mask='url(%23mask-2)'%3e%3c/path%3e %3cpath d='M24.8677%2c49.9116 C24.9007%2c49.8956 24.9347%2c49.8806 24.9697%2c49.8696 C24.9527%2c49.8746 24.9357%2c49.8716 24.9197%2c49.8776 C24.8997%2c49.8856 24.8867%2c49.9026 24.8677%2c49.9116' id='Fill-35' fill='black' mask='url(%23mask-2)'%3e%3c/path%3e %3cpath d='M25.7363%2c49.9292 C25.6863%2c49.9032 25.6343%2c49.8872 25.5813%2c49.8702 C25.6333%2c49.8872 25.6863%2c49.9042 25.7363%2c49.9292' id='Fill-36' fill='black' mask='url(%23mask-2)'%3e%3c/path%3e %3cpolygon id='Fill-37' fill='black' mask='url(%23mask-2)' points='28.8931 57.293 28.5201 56.34 25.0511 52.103 24.7781 52.262 27.1381 58.297'%3e%3c/polygon%3e %3cpath d='M46.9346%2c73.9854 L46.9346%2c28.4324 L68.2436%2c16.1564 L68.2436%2c58.2224 L64.4166%2c57.7204 L63.6146%2c56.5164 C63.4366%2c56.2394 63.2356%2c56.0054 63.0116%2c55.8134 C63.3976%2c55.5614 63.7326%2c55.2004 64.0216%2c54.7134 C64.3466%2c54.0664 64.3956%2c53.3584 64.1656%2c52.6634 C63.9516%2c52.0204 63.5776%2c51.5274 63.0546%2c51.1944 C61.9346%2c50.2404 60.6626%2c49.7764 59.2726%2c49.8094 C57.6846%2c49.8094 56.3616%2c50.3824 55.3766%2c51.4744 L55.2396%2c51.6114 C55.2086%2c51.6434 55.1796%2c51.6764 55.1526%2c51.7114 C54.2406%2c52.9154 53.9236%2c54.3134 54.2016%2c55.7864 C54.3456%2c57.1934 55.0106%2c58.4244 56.1766%2c59.4484 C56.2296%2c59.4954 56.2906%2c59.5354 56.3566%2c59.5694 C57.3516%2c60.4284 58.4516%2c60.9004 59.6346%2c60.9764 L56.9966%2c68.2044 L46.9346%2c73.9854 Z M30.4496%2c77.2664 L30.4496%2c69.9124 L38.6156%2c65.2464 C38.6286%2c65.2384 38.6416%2c65.2314 38.6546%2c65.2234 L42.4526%2c63.0084 L42.4526%2c70.3544 L30.4496%2c77.2664 Z M24.6286%2c14.4274 L45.9346%2c2.1534 L67.2406%2c14.4274 L45.9346%2c26.7004 L24.6286%2c14.4274 Z M34.5906%2c42.9664 L42.4526%2c47.4874 L42.4526%2c56.1704 L27.0566%2c47.3084 L34.5906%2c42.9664 Z M42.4526%2c38.1714 L41.3636%2c37.5384 L29.5136%2c23.1114 L42.4526%2c30.5604 L42.4526%2c38.1714 Z M42.4526%2c45.1804 L36.5996%2c41.8154 L40.7016%2c39.4664 L42.4526%2c40.4834 L42.4526%2c45.1804 Z M33.3456%2c41.3764 L26.2836%2c45.4444 L26.2836%2c23.2984 L26.2836%2c22.3304 L29.6576%2c26.4384 L39.1816%2c38.0324 L35.0996%2c40.3694 L34.0956%2c40.9434 C34.0946%2c40.9444 34.0926%2c40.9454 34.0906%2c40.9464 L33.3456%2c41.3764 Z M28.3836%2c59.8944 L36.1266%2c64.3644 L29.4516%2c68.1794 L21.7076%2c63.7094 L28.3836%2c59.8944 Z M23.1226%2c53.2274 C23.1256%2c53.2264 23.1286%2c53.2244 23.1316%2c53.2224 L24.7786%2c52.2624 L25.0506%2c52.1034 L28.5196%2c56.3404 L29.1706%2c57.1344 L28.8926%2c57.2934 L27.1386%2c58.2974 L19.7016%2c62.5524 L13.2886%2c58.8734 L23.1226%2c53.2274 Z M30.3866%2c58.7414 L31.1896%2c58.2774 C31.4446%2c58.1314 31.6216%2c57.8804 31.6746%2c57.5914 C31.7266%2c57.3024 31.6496%2c57.0054 31.4646%2c56.7784 L29.5166%2c54.3994 L41.4576%2c61.2734 L38.1326%2c63.2134 L30.3866%2c58.7414 Z M1.9996%2c20.2574 L23.2656%2c20.2574 L23.2656%2c46.1754 L22.6246%2c46.1754 L1.9996%2c46.1754 L1.9996%2c20.2574 Z M1.9996%2c18.2574 L23.2646%2c18.2574 L23.2646%2c17.8644 L1.9996%2c17.8644 L1.9996%2c18.2574 Z M28.4496%2c77.3274 L12.2806%2c67.9584 L12.2806%2c60.6004 L28.4496%2c69.9094 L28.4496%2c77.3274 Z M44.9346%2c73.9804 L42.5616%2c72.6074 L43.9576%2c71.7914 C44.2646%2c71.6114 44.4526%2c71.2824 44.4526%2c70.9274 L44.4526%2c61.2844 C44.4556%2c61.1074 44.4126%2c60.9274 44.3166%2c60.7634 C44.2226%2c60.6014 44.0886%2c60.4764 43.9356%2c60.3914 L25.8026%2c49.9544 C25.7826%2c49.9424 25.7576%2c49.9404 25.7366%2c49.9294 C25.6866%2c49.9034 25.6336%2c49.8874 25.5806%2c49.8704 C25.5406%2c49.8574 25.5046%2c49.8334 25.4626%2c49.8254 L25.4626%2c49.8254 C25.4616%2c49.8254 25.4616%2c49.8254 25.4616%2c49.8254 C25.4216%2c49.8184 25.3816%2c49.8134 25.3416%2c49.8114 L25.3406%2c49.8114 C25.3346%2c49.8104 25.3296%2c49.8134 25.3236%2c49.8124 C25.3036%2c49.8114 25.2836%2c49.8184 25.2636%2c49.8184 C25.1636%2c49.8194 25.0656%2c49.8374 24.9696%2c49.8694 C24.9346%2c49.8814 24.9006%2c49.8964 24.8676%2c49.9114 C24.8336%2c49.9264 24.7976%2c49.9344 24.7656%2c49.9534 L23.6246%2c50.6194 L23.6246%2c48.1754 L24.2656%2c48.1754 C24.3676%2c48.1754 24.4666%2c48.1594 24.5596%2c48.1314 C24.6246%2c48.1994 24.7006%2c48.2594 24.7846%2c48.3084 L42.9536%2c58.7664 C43.2636%2c58.9434 43.6436%2c58.9434 43.9536%2c58.7654 C44.2626%2c58.5864 44.4526%2c58.2564 44.4526%2c57.8994 L44.4526%2c29.9824 C44.4526%2c29.6244 44.2616%2c29.2934 43.9516%2c29.1144 L25.8026%2c18.6684 C25.6966%2c18.6034 25.5796%2c18.5604 25.4586%2c18.5384 C25.4226%2c18.5324 25.3856%2c18.5274 25.3476%2c18.5254 C25.3206%2c18.5244 25.2936%2c18.5224 25.2656%2c18.5234 L25.2656%2c17.1024 L44.9346%2c28.4324 L44.9346%2c73.9804 Z M79.5596%2c62.6384 C79.4906%2c62.7774 79.3676%2c62.9144 79.1956%2c63.0454 L57.8646%2c75.4744 C57.7986%2c75.4834 57.7336%2c75.4974 57.6706%2c75.5184 C57.5396%2c75.5624 57.4766%2c75.5664 57.4826%2c75.5684 C57.3496%2c75.5474 57.2076%2c75.5524 57.1676%2c75.5414 C57.0996%2c75.5244 57.0666%2c75.5054 57.0576%2c75.4954 C57.0306%2c75.4694 57.0026%2c75.4434 56.9726%2c75.4194 C56.8276%2c75.3044 56.7336%2c75.1704 56.7026%2c75.0884 C56.6516%2c74.8714 56.6886%2c74.7484 56.7536%2c74.6004 L58.7446%2c69.2474 C58.7476%2c69.2404 58.7496%2c69.2334 58.7526%2c69.2264 L61.8076%2c60.8574 C61.9096%2c60.5774 61.8816%2c60.2674 61.7326%2c60.0104 L61.4226%2c59.4794 C61.2436%2c59.1714 60.9146%2c58.9824 60.5586%2c58.9824 L60.2036%2c58.9824 C60.1876%2c58.9824 60.1706%2c58.9824 60.1546%2c58.9834 C59.2096%2c59.0274 58.3596%2c58.6934 57.5536%2c57.9584 C57.4996%2c57.9084 57.4356%2c57.8654 57.3676%2c57.8294 C56.6636%2c57.1684 56.2776%2c56.4274 56.1786%2c55.5014 C55.9986%2c54.5324 56.1726%2c53.7034 56.7096%2c52.9694 L56.8236%2c52.8534 C57.4586%2c52.1514 58.2596%2c51.8094 59.2986%2c51.8094 C60.2186%2c51.7824 61.0486%2c52.0954 61.8056%2c52.7584 C61.8526%2c52.8004 61.9046%2c52.8374 61.9596%2c52.8694 C62.0486%2c52.9214 62.1766%2c53.0214 62.2676%2c53.2954 C62.3316%2c53.4864 62.3216%2c53.6434 62.2696%2c53.7514 C62.1256%2c53.9924 61.9636%2c54.1424 61.8676%2c54.1814 C61.6246%2c54.2424 61.4266%2c54.2254 61.2276%2c54.1254 C61.1626%2c54.0924 61.0936%2c54.0674 61.0226%2c54.0494 C61.0106%2c54.0464 60.9776%2c54.0374 60.9186%2c53.9694 C60.8896%2c53.9354 60.8576%2c53.9024 60.8236%2c53.8724 C60.3956%2c53.4924 59.9056%2c53.2754 59.3646%2c53.2254 C59.2916%2c53.2194 59.2196%2c53.2204 59.1476%2c53.2294 C58.7266%2c53.2824 58.3656%2c53.4274 58.0726%2c53.6614 C58.0196%2c53.7034 57.9716%2c53.7504 57.9286%2c53.8024 C57.5726%2c54.2294 57.4696%2c54.7724 57.6336%2c55.3394 C57.7356%2c55.9024 57.9896%2c56.3904 58.3886%2c56.7894 C58.4436%2c56.8444 58.5056%2c56.8934 58.5716%2c56.9344 C59.0856%2c57.2504 59.5896%2c57.4334 60.1596%2c57.4814 L60.5136%2c57.4814 C60.6786%2c57.4814 60.8416%2c57.4404 60.9866%2c57.3614 C61.1636%2c57.2674 61.3516%2c57.2304 61.5756%2c57.2424 C61.6576%2c57.2814 61.7886%2c57.3744 61.9416%2c57.6114 L63.0046%2c59.2074 C63.1646%2c59.4474 63.4206%2c59.6064 63.7066%2c59.6444 L69.0976%2c60.3514 C69.1076%2c60.3524 69.1176%2c60.3544 69.1276%2c60.3554 L78.8946%2c61.6364 C79.0946%2c61.6654 79.2646%2c61.7164 79.4086%2c61.7924 C79.4886%2c61.9174 79.5396%2c62.0454 79.5696%2c62.2004 C79.6106%2c62.3804 79.5996%2c62.5384 79.5596%2c62.6384 L79.5596%2c62.6384 Z M81.5276%2c61.7954 C81.4376%2c61.3084 81.2216%2c60.8464 80.8826%2c60.4224 C80.8226%2c60.3474 80.7526%2c60.2804 80.6736%2c60.2254 C80.2486%2c59.9294 79.7466%2c59.7384 79.1666%2c59.6554 L70.2436%2c58.4844 L70.2436%2c14.4444 C70.2466%2c14.2744 70.2056%2c14.1004 70.1176%2c13.9414 C70.1176%2c13.9414 70.1186%2c13.9404 70.1166%2c13.9394 C70.1126%2c13.9314 70.1076%2c13.9244 70.1036%2c13.9174 C70.1026%2c13.9164 70.1026%2c13.9164 70.1026%2c13.9154 C70.0096%2c13.7574 69.8786%2c13.6354 69.7276%2c13.5514 L46.4336%2c0.1334 C46.1246%2c-0.0446 45.7446%2c-0.0446 45.4356%2c0.1334 L22.1426%2c13.5514 C22.1346%2c13.5554 22.1276%2c13.5594 22.1206%2c13.5644 C22.0476%2c13.6064 21.9796%2c13.6574 21.9186%2c13.7184 C21.8566%2c13.7804 21.8036%2c13.8504 21.7606%2c13.9244 C21.7156%2c14.0014 21.6816%2c14.0834 21.6586%2c14.1714 C21.6356%2c14.2564 21.6246%2c14.3424 21.6246%2c14.4284 L21.6246%2c14.4454 L21.6246%2c15.8644 L0.9996%2c15.8644 C0.4476%2c15.8644 -0.0004%2c16.3124 -0.0004%2c16.8644 L-0.0004%2c47.1754 C-0.0004%2c47.7274 0.4476%2c48.1754 0.9996%2c48.1754 L21.6246%2c48.1754 L21.6246%2c51.7814 L10.7966%2c57.9984 C10.6456%2c58.0814 10.5146%2c58.2054 10.4196%2c58.3634 C10.4206%2c58.3644 10.4186%2c58.3654 10.4196%2c58.3654 C10.4146%2c58.3724 10.4106%2c58.3804 10.4066%2c58.3874 C10.4056%2c58.3874 10.4056%2c58.3894 10.4056%2c58.3904 C10.3176%2c58.5484 10.2776%2c58.7214 10.2806%2c58.8914 L10.2806%2c68.5344 C10.2806%2c68.8914 10.4706%2c69.2214 10.7786%2c69.4004 L28.9036%2c79.9024 C29.0616%2c79.9934 29.2346%2c80.0374 29.4046%2c80.0374 C29.4136%2c80.0374 29.4216%2c80.0374 29.4306%2c80.0364 C29.6696%2c80.0484 29.9336%2c79.9364 30.1146%2c79.7644 L40.5706%2c73.7654 L45.4306%2c76.5774 C45.4316%2c76.5774 45.4326%2c76.5784 45.4336%2c76.5784 C45.4426%2c76.5844 45.4516%2c76.5894 45.4596%2c76.5934 C45.4606%2c76.5944 45.4606%2c76.5944 45.4616%2c76.5944 C45.6716%2c76.7074 45.9036%2c76.7374 46.1226%2c76.6954 C46.1226%2c76.6954 46.1236%2c76.6954 46.1236%2c76.6954 C46.1766%2c76.6854 46.2276%2c76.6714 46.2786%2c76.6524 C46.3376%2c76.6314 46.3946%2c76.6044 46.4486%2c76.5704 L55.9096%2c71.1354 L54.9066%2c73.8374 C54.6656%2c74.3664 54.6146%2c74.9404 54.7786%2c75.6304 C54.9526%2c76.1524 55.2566%2c76.5964 55.6836%2c76.9494 C55.9526%2c77.2034 56.2876%2c77.3824 56.6826%2c77.4824 C56.8586%2c77.5264 57.0486%2c77.5504 57.2496%2c77.5544 C57.5356%2c77.5874 57.8456%2c77.5534 58.1866%2c77.4524 C58.3746%2c77.4254 58.5736%2c77.3594 58.8016%2c77.2424 L80.2496%2c64.7454 C80.2786%2c64.7294 80.3066%2c64.7104 80.3336%2c64.6914 C80.7886%2c64.3604 81.1306%2c63.9694 81.3766%2c63.4704 C81.6066%2c62.9214 81.6546%2c62.3434 81.5276%2c61.7954 L81.5276%2c61.7954 Z' id='Fill-38' fill='%231C1C1C' mask='url(%23mask-2)'%3e%3c/path%3e %3cpath d='M64.6343%2c63.2915 L65.3723%2c63.3865 L64.3933%2c63.9495 L64.6343%2c63.2915 Z M62.6643%2c68.6015 L63.3163%2c66.8745 L68.6553%2c63.8065 L70.5093%2c64.0305 L62.6643%2c68.6015 Z M73.7053%2c62.4015 L64.0983%2c61.2065 C63.6373%2c61.1455 63.1923%2c61.4155 63.0313%2c61.8535 L61.5723%2c65.8305 C61.5713%2c65.8335 61.5703%2c65.8365 61.5693%2c65.8385 L59.7993%2c70.5305 C59.6503%2c70.9265 59.7663%2c71.3735 60.0893%2c71.6465 C60.2743%2c71.8035 60.5043%2c71.8835 60.7353%2c71.8835 C60.9083%2c71.8835 61.0823%2c71.8385 61.2383%2c71.7475 L74.0893%2c64.2585 C74.4603%2c64.0415 74.6523%2c63.6125 74.5653%2c63.1915 C74.4783%2c62.7705 74.1323%2c62.4525 73.7053%2c62.4015 L73.7053%2c62.4015 Z' id='Fill-39' fill='%231C1C1C' mask='url(%23mask-2)'%3e%3c/path%3e %3cpath d='M18.1816%2c67.6284 L21.6376%2c69.6224 C21.7956%2c69.7134 21.9676%2c69.7564 22.1366%2c69.7564 C22.4826%2c69.7564 22.8186%2c69.5774 23.0036%2c69.2564 C23.2796%2c68.7774 23.1156%2c68.1664 22.6376%2c67.8904 L19.1816%2c65.8964 C18.7016%2c65.6194 18.0906%2c65.7844 17.8156%2c66.2624 C17.5396%2c66.7404 17.7036%2c67.3524 18.1816%2c67.6284' id='Fill-40' fill='%231C1C1C' mask='url(%23mask-2)'%3e%3c/path%3e %3c/g%3e %3c/g%3e %3c/g%3e %3c/g%3e%3c/svg%3e",
at = {

    className: "",
    hint: "No Result",
    icon: ot,
    show: !0
},
rt = function(e) {

    var t;
    void 0   == =  e  &&  (e = at);
    var n = e.hint,
    a = e.icon,
    r = void 0   == =  a ? ot : a,
    i = e.className,
    c = e.show,
    l = void 0   == =  c  ||  c,
    d = e.moreTipsRender,
    g = e.noResultHintAction,
    u = (null   == =  (t = ie.UserInfo)  ||  void 0   == =  t ? void 0 : t.hideFeedback)  ||  e.hideFeedback ? o.A.t("search.search_res_empty") : s().createElement("div", {

        className: "empty-model-apply"
    }, s().createElement("p", null, o.A.t("search.no_result_view_hint_1"), o.A.t("search.no_result_view_hint_2")), s().createElement("p", null, "" + o.A.t("search.try"), s().createElement("span", {

    className: "noResultViewJumpTo",
    onClick: function() {

        var e = xa.getInstance().CatalogManager;
        null  ==  e  ||  e.eventsManager.showModelApplyPanel()
    }
}, o.A.t("search.model_apply"))));
return s().createElement("div", {

    className: p()({

        "hsc-hint-view": !0,
        hidden: !l,
        className: i
    })
}, s().createElement("div", {

className: "content"
}, s().createElement("img", {

className: "icon",
src: r
}), "string"  ==  typeof n ? s().createElement("div", {

className: "tooltipstext",
onClick: g,
dangerouslySetInnerHTML: {

    __html: n
}
}) : s().createElement("div", {

className: "tooltipstext"
}, n  ||  u)), d)
},
it = function(e) {

    var t = e.show,
    n = void 0   == =  t  ||  t;
    return s().createElement("div", {

        className: p()({

            loadingIcon: !0,
            center: !0,
            hidden: !n
        })
}, s().createElement("img", {

src: "data:image/gif;
base64, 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"
}))
},
st = function(e) {

    var t = e.tip,
    n = "fp"   == =  ie.Config.TENANT ? "hsc-model-apply-view-global" : "";
    return s().createElement("div", {

        className: p()("hsc-model-apply-view " + n)
    }, s().createElement("div", {

    className: "hsc-catalog-divider-left"
}), s().createElement("span", {

className: "no-relative-model-text"
}, o.A.t(t), " " + o.A.t("search.try") + " "), s().createElement("span", {

className: "model-apply-tip",
onClick: function() {

    var e = xa.getInstance().CatalogManager;
    null  ==  e  ||  e.eventsManager.showModelApplyPanel()
}
}, o.A.t("search.model_apply")), s().createElement("span", {

className: "no-relative-model-text no-relative-model-text-ba"
}, o.A.t("search.ba")), s().createElement("div", {

className: "hsc-catalog-divider-right"
}))
},
ct = function(e) {

    var t = e.itemHeight,
    n = e.itemWidth,
    o = e.isLoading,
    a = e.total,
    r = e.children,
    c = e.requestLimit,
    l = e.items,
    d = e.getData,
    g = e.containerHeight,
    u = e.pageNum,
    p = e.cacheCurrentPageNum,
    h = e.changeHeight,
    f = e.needModelApply,
    m = e.noResultHint,
    v = e.noResultHintAction,
    E = e.noResultIcon,
    x = e.suffixHeight,
    y = e.needLog,
    w = e.suffixDom,
    b = e.simple,
    _ = e.scrollTop,
    C = e.fixPosition,
    A = e.className,
    S = void 0   == =  A ? "" : A,
    P = xa.getInstance(),
    I = P.CatalogManager,
    T = P.EventTrackManager,
    M = null  ==  I ? void 0 : I.eventsManager;
    return (0, i.useEffect)((function() {

        return window.addEventListener("resize", h),
        function() {

            window.removeEventListener("resize", h)
        }
}), []),
s().createElement(s().Fragment, null, o ? s().createElement(it, null) : 0   == =  a ? s().createElement(rt, {

    hint: m,
    icon: E,
    noResultHintAction: v
}) : s().createElement(nt, {

pageNum: u,
itemHeight: t,
itemWidth: n,
requestLimit: c,
items: l,
simple: b,
getData: d,
containerHeight: g,
total: a,
suffixRender: function() {

    var e = [];
    return w ? e.push(w) : !ie.UserInfo.hideFeedback  &&  ["ezhome", "fp"].includes(ie.Config.TENANT)  &&  f  &&  e.push(s().createElement(st, {

        tip: "search.model_apply_tip"
    })), x  &&  e.push(s().createElement("div", {

    style: {

        height: x + "px"
    }
})), e.length ? s().createElement(s().Fragment, null, e) : null
},
handleWheel: function(e) {

    Ae.getInstance().trigger(ge.handleWheel, {

        e
    }), null  ==  M  ||  M.listenMouseEvent(e)
},
recordCurrentPageNum: function(e, t) {

    var n, o;
    p  &&  p(e);
    var a = null   == =  (n = P.EventTrackManager)  ||  void 0   == =  n ? void 0 : n.catalogLibTrack;
    a  &&  a("exposure_page_event", {

        currentPage: e,
        requestId: t
    }), (p  ||  y)  &&  (null   == =  (o = null  ==  T ? void 0 : T.signalCatalogToLog)  ||  void 0   == =  o  ||  o.call(T, {

    pageNum: e,
    logType: "scrollPage"
}))
},
scrollTop: _,
fixPosition: C,
className: S
}, (function(e) {

return r(e)
})))
},
lt = function(e) {

    var t = e.src,
    n = e.activeIcon,
    o = void 0   == =  n ? t : n,
    a = e.className,
    r = void 0   == =  a ? "" : a,
    c = e.errorIcon,
    l = void 0   == =  c ? t : c,
    d = e.imageOnMouseDown,
    g = V((0, i.useState)(t), 2),
    u = g[0],
    p = g[1];
    return (0, i.useEffect)((function() {

        p(t)
    }), [t]),
s().createElement("img", {

    onMouseDown: d,
    className: "image " + r,
    onMouseEnter: function() {

        p(o)
    },
onMouseLeave: function() {

    p(t)
},
src: u,
onError: function() {

    p(l)
}
})
},
dt = function(e) {

    var t = e.isFavored,
    n = {

        color: t ? "#FFB739" : "#9B9FAB",
        fontSize: "14px"
    };
return s().createElement(ne, {

    showType: "hs_mian_shoucang",
    iconOnclick: function() {

        e.handleFavoriteClicked()
    },
customStyle: n,
hoverColor: t ? "#FFB739" : "#60646f"
})
},
gt = [{

        hosts: ["juran-prod-assets.s3.cn-north-1.amazonaws.com.cn",
            "s3.shejijia.com/juran-prod-assets"],
        cnamePattern: "s3#index#.homestyler.com/juran-prod-assets",
        count: 10
    },
{

    hosts: ["juran-prod-contents.s3.cn-north-1.amazonaws.com.cn",
        "s3.shejijia.com/juran-prod-contents"],
    cnamePattern: "s3#index#.homestyler.com/juran-prod-contents",
    count: 10
},
{

    hosts: ["juran-staging-contents.s3.cn-north-1.amazonaws.com.cn",
        "s3.shejijia.com/juran-staging-contents"],
    cnamePattern: "s3#index#.homestyler.com/juran-staging-contents",
    count: 10
},
{

    hosts: ["//s3.cn-north-1.amazonaws.com.cn",
        "//s3.shejijia.com"],
    cnamePattern: "//s3#index#.homestyler.com",
    count: 10
},
{

    hosts: ["//juran-prod-assets-iso.oss-cn-beijing.aliyuncs.com",
        "//juran-prod-assets.oss-cn-beijing.aliyuncs.com"],
    cnamePattern: "//a#index#.homestyler.com",
    count: 10
}],
ut = /\b[a-f0-9]{
    8
}(?:-[a-f0-9]{
4
}){
3
}-[a-f0-9]{
12
}\b/i;

function pt(e) {

    if (e) {

        var t = ut.exec(e);
        return t  &&  t[0]
    }
}
var ht,
ft = function(e, t) {

    void 0   == =  t  &&  (t = 0);
    for (var n = 0, o = gt.length; n < o; n  +=  1) {

        var a = gt[n],
        r = a.hosts.find((function(t) {

            return e.includes(t)
        }));
    if (r) {

        var i = void 0,
        s = pt(e);
        if (s) {

            var c = s;
            i = (Number.parseInt("0x" + c.substr(0, 8)) + t) % a.count
        } else i = Math.floor(Math.random() * a.count);
    var l = e.replace(r, a.cnamePattern);
    return l.replace("#index#", i.toString())
}
}
return e
},
mt = function(e) {

    var t = e.variations,
    n = e.selectedVariationId,
    o = e.height,
    a = e.onRelatedModelSelect,
    r = V((0, i.useState)(n), 2),
    c = r[0],
    l = r[1],
    d = (0, i.useRef)(null),
    g = {

        height: o + "px"
    },
u = function(e) {

    var t = "";
    window.devicePixelRatio  &&  (t = e + "?x-oss-process=style/" + (window.devicePixelRatio > 1.5 ? "iso-large" : "iso-normal"));
    var n = xa.getInstance().CatalogManager;
    return n  &&  n.getCNameUrl  &&  n.getCNameUrl(t)  ||  ft(t)
};
return s().createElement("div", {

    className: "hsc-image-list-view"
}, s().createElement(ne, {

showType: "hs_xiao_danjiantou_shang",
iconOnclick: function() {

    var e = 120,
    t = setInterval((function() {

        d.current ? (d.current.scrollTop  +=  1, --e  <=  0  &&  clearInterval(t)) : clearInterval(t)
    }), 1)
},
clickColor: "#396efe",
customStyle: {

    fontSize: "8px",
    color: "#60646F"
}
}), s().createElement("div", {

className: "image-list",
style: g,
ref: d
}, t.map((function(e, n) {

return e.image ? s().createElement("div", {

    className: p()({

        "img-container": !0,
        current: c  ==  e.id
    }),
key: e.id,
onClick: function(e) {

    return function(e, n) {

        var r = e.currentTarget.getBoundingClientRect().top;
        if (r > o) var i = 40,
        s = setInterval((function() {

            d.current ? (d.current.scrollTop  +=  1, --i  <=  0  &&  clearInterval(s)) : clearInterval(s)
        }), 1);
    else if (r < 70) var c = 40,
    g = setInterval((function() {

        d.current ? (d.current.scrollTop  -=  1, --c  <=  0  &&  clearInterval(g)) : clearInterval(g)
    }), 1);
l(t[n].id), a  &&  a(t[n])
}(e, n)
}
}, s().createElement("img", {

src: u(e.image)
})) : null
}))), s().createElement(ne, {

showType: "hs_xiao_danjiantou_xia",
iconOnclick: function() {

    var e = 120,
    t = setInterval((function() {

        d.current ? (d.current.scrollTop  -=  1, --e  <=  0  &&  clearInterval(t)) : clearInterval(t)
    }), 1)
},
clickColor: "#396efe",
customStyle: {

    fontSize: "8px",
    color: "#60646F"
}
}))
},
vt = "data:image/jpeg;
base64, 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 == ",
Et = "data:image/png;
base64, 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",
xt = function() {

    function e() {
    }
return e.getImageUrl = function(t) {

    var n,
    o;
    if (e.isShowProcessingImg(t)) return "fp"   == =  ie.Config.TENANT ? Et : vt;
    var a = t.renderImage  ||  t.image;
    return (null   == =  (n = null  ==  t ? void 0 : t.customizedLargeViewData)  ||  void 0   == =  n ? void 0 : n.image)  &&  (a = null   == =  (o = null  ==  t ? void 0 : t.customizedLargeViewData)  ||  void 0   == =  o ? void 0 : o.image),
    a  ||  (Array.isArray(t.images)  &&  t.images.length > 0 ? a = t.images[0] : "string"  ==  typeof t.images  &&  (a = t.images), a  ||  t.thumbnail  ||  t.textureURI  ||  "")
},
e.isShowProcessingImg = function(e) {

    var t = "fp"   == =  ie.Config.TENANT;
    return !e.searchable  &&  !t  &&  2   == =  e.status
},
e.getRealProductImageUrl = function(e) {

    var t = "";
    return e.mainImage ? t = e.mainImage : e.images  &&  (Array.isArray(e.images) ? 0  ! ==   e.images.length  &&  (t = e.images[0]) : "string"  ==  typeof e.images  &&  (e.images = JSON.parse(e.images))),
    t
},
e.getContentLogo = function(e) {

    return e.vendorUrl ? e.vendorUrl : ie.UserInfo.largeViewDefaultLogo  ||  ie.Config.RES_BASEPATH + "v2/image/logo/cateloglargeviewlogo.png"
},
e.renderSize = function(e) {

    var t = s().createElement("div", null);
    if (e  &&  e.size  &&  Array.isArray(e.size)) {

        var n = s().createElement("span", {

            className: "describe"
        }, e.sizeName + e.sizeUnit),
    o = s().createElement("span", {

        className: "describe"
    }, " x ");
1   == =  e.size.length ? t = s().createElement("span", {

    className: "value"
}, e.size[0], n) : 2   == =  e.size.length ? t = s().createElement("span", {

className: "value"
}, e.size[0], o, e.size[1], n) : e.size.length  >=  3  &&  (t = s().createElement("span", {

className: "value"
}, e.size[0], o, e.size[1], o, e.size[2], n))
}
return t
},
e.getPriceInfo = function(e) {

    var t,
    n,
    o = {
    };
try {

    for (var a = k(Object.entries(e)), r = a.next(); !r.done; r = a.next()) {

        var i = V(r.value, 2),
        s = i[0],
        c = i[1];
        if ("rate"   == =  s  ||  "price"   == =  s  ||  "rebate"   == =  s) {

            var l = c  &&  c.split(", ");
            o[s] = l,
            l  &&  1   == =  l.length  &&  0   == =  parseFloat(l[0])  &&  (o[s] = ""),
            l  &&  2   == =  l.length  &&  (o[s] = l.join(" ~ "))
        }
}
} catch (e) {

t = {

    error: e
}
} finally {

try {

    r  &&  !r.done  &&  (n = a.return)  &&  n.call(a)
} finally {

if (t) throw t.error
}
}
return {

    price: o.price  ||  "",
    rate: o.rate  ||  "",
    rebate: o.rebate  ||  ""
}
},
e.description = function(e) {

    return e.description ? e.description.trim() : void 0
},
e.buildPriceString = function(e, t) {

    return void 0   == =  e  &&  (e = void 0),
    e ? (t  ||  ie.Config.CURRENCY_SYMBOL) + e : e
},
e.buildMaterialCode = function(e) {

    if (e) {

        if (null  ==  e ? void 0 : e.materialCode) return null  ==  e ? void 0 : e.materialCode;
        var t = (null  ==  e ? void 0 : e.attributes)  &&  (null  ==  e ? void 0 : e.attributes.find((function(e) {

            return "attr-material-code"   == =  (null  ==  e ? void 0 : e.id)
        })));
    return t  &&  (null  ==  t ? void 0 : t.free)  &&  (null  ==  t ? void 0 : t.free.length) > 0 ? null  ==  t ? void 0 : t.free[0] : null
}
},
e
}(),
yt = function(e, t) {

    var n,
    a,
    r = e.productItem,
    i = e.productInfo,
    c = i.price,
    l = i.rate,
    d = i.rebate,
    g = i.serveBuyerCount,
    u = void 0   == =  g ? 0 : g,
    p = i.designerCltScore,
    h = void 0   == =  p ? 0 : p,
    f = i.channelIcon,
    m = i.channelName,
    v = i.channelCode,
    E = i.unitDisplay;
    return (null   == =  (n = ie.UserInfo)  ||  void 0   == =  n ? void 0 : n.hasRate)  &&  (l  ||  d)  &&  se.getGoodsDesConfig(),
    s().createElement("div", {

        className: "hsc-product-detail-view",
        onClick: function() {

            i.detailUrl  &&  (window.open(i.detailUrl, "_blank"), function() {

                var e, t = r.v  ||  r.vendor,
                n = null   == =  (e = xa.getInstance().EventTrackManager)  ||  void 0   == =  e ? void 0 : e.catalogLibTrack;
                n  &&  n("catalog_large_product_click_event", {

                    modelID: r.id,
                    brand: t,
                    channelCode: v
                })
        }())
}
}, s().createElement("img", {

className: "model-img",
src: xt.getRealProductImageUrl(i)
}), s().createElement("div", {

className: "product-content-info"
}, s().createElement("div", {

className: "product-header"
}, s().createElement("div", {

className: "product-title"
}, i.title)), s().createElement("div", {

className: "text-details-content"
}, s().createElement("div", {

className: "price-text-container"
}, s().createElement("div", {

className: "price describe"
}, s().createElement("span", null, " ", o.A.t("product.price")), s().createElement("span", {

className: "price-value"
}, xt.buildPriceString(c, E))), (f  ||  m)  &&  s().createElement("div", {

className: "channel"
}, f  &&  s().createElement("img", {

className: "channel-icon",
src: f
}), m  &&  s().createElement("span", {

className: "channel-name"
}, m)), d  &&  (null   == =  (a = ie.UserInfo)  ||  void 0   == =  a ? void 0 : a.hasRate)  &&  s().createElement("div", {

className: "commission describe"
}, s().createElement("span", null, o.A.t("product.commission"), " "), s().createElement("span", {

className: "commission-value"
}, xt.buildPriceString(d, E))), u > 0  &&  s().createElement("div", {

className: "describe"
}, "已服务本地区域", s().createElement("span", {

className: "span-number"
}, u), "次"), h > 0  &&  s().createElement("div", {

className: "describe"
}, "已被", s().createElement("span", {

className: "span-number"
}, h), "位设计师收藏")), i.detailUrl  &&  s().createElement("a", {

className: "text-check-detail",
target: "_blank"
}, o.A.t("product.detail"), s().createElement(ne, {

customClass: "more-detail",
showType: "hs_xiao_danjiantou_you",
customStyle: {

    fontSize: "12px"
}
})))))
},
wt = function(e) {

    var t,
    n,
    a = e.productItem,
    r = e.stylerMember,
    c = a.saleInfo,
    l = a.id,
    d = V((0, i.useState)({
    }), 2),
g = d[0],
u = d[1],
p = V((0, i.useState)(!0), 2),
h = p[0],
f = p[1];
null  ==  c  ||  c.sale;
var m = c  &&  4   == =  c.sale;
null  ==  c  ||  c.paid;
(0, i.useEffect)((function() {

    ! function() {

        var e;
        M(void 0, void 0, void 0, (function() {

            var e;
            return F(this, (function(t) {

                switch (t.label) {

                    case 0:
                    return t.trys.push([0, 2, , 3]), [4, le.getPackageDetailList(l)];
                    case 1:
                    return (e = t.sent())  &&  u(e), [3, 3];
                    case 2:
                    return t.sent(), [3, 3];
                    case 3:
                    return f(!1), [2]
                }
        }))
}));
var t = null   == =  (e = xa.getInstance().EventTrackManager)  ||  void 0   == =  e ? void 0 : e.catalogLibTrack;
t  &&  t("info_expose_event", {
}, "modelchannel")
}()
}), []);
var v = function() {

    var e,
    t = xa.getInstance().CatalogManager;
    null  ==  t  ||  t.eventsManager.showModelChannelPanel(a);
    var n = null   == =  (e = xa.getInstance().EventTrackManager)  ||  void 0   == =  e ? void 0 : e.catalogLibTrack;
    n  &&  n("info_unlock_click_event", {
    }, "modelchannel")
},
E = "";
if (null  ==  g ? void 0 : g.signModelCalendarConfig) {

    var x = g.signModelCalendarConfig,
    y = x.month,
    w = x.day;
    E = o.A.t("checkin_card_date").replace("{
        y
    }", "" + y).replace("{
    d
}", "" + w)
}
return s().createElement("div", {

    className: "hsc-model-package-detail-view"
}, m ? s().createElement("div", {

className: "calendar-info"
}, E) : s().createElement("div", {

className: "wrapper"
}, s().createElement(it, {

show: h
}), !h  &&  s().createElement(s().Fragment, null, s().createElement("div", {

className: "left"
}, s().createElement("div", {

className: "img-wrapper"
}, (null   == =  (t = null  ==  g ? void 0 : g.renderUrlList)  ||  void 0   == =  t ? void 0 : t.length)  &&  s().createElement("img", {

className: "main-img",
src: null  ==  g ? void 0 : g.renderUrlList[0]
})), s().createElement("ul", {

className: "model-list"
}, null   == =  (n = null  ==  g ? void 0 : g.modelList)  ||  void 0   == =  n ? void 0 : n.map((function(e, t) {

return s().createElement("li", {

    className: "model-list-item"
}, s().createElement("img", {

className: "model-list-item-img",
src: e.image
}), t   == =  (null  ==  g ? void 0 : g.modelList.length) - 1  &&  s().createElement("div", {

className: "model-list-item-mask"
}, s().createElement("strong", {

className: "model-list-item-num"
}, null  ==  g ? void 0 : g.modelCount), s().createElement("p", {

className: "model-list-item-text"
}, o.A.t("catalog.model_package_name"))))
})))), s().createElement("div", {

className: "right"
}, s().createElement("h4", {

className: "title"
}, null  ==  g ? void 0 : g.enName), s().createElement("p", {

className: "volume"
}, "__Vol. ", null  ==  g ? void 0 : g.volume), r  ||  1   == =  (null  ==  c ? void 0 : c.paid) ? s().createElement("a", {

className: "button button-default",
onClick: v
}, o.A.t("catalog.model_package_view"), s().createElement(ne, {

customClass: "icon-arrow",
showType: "hs_xiao_danjiantou_you",
customStyle: {

    fontSize: "10px",
    color: "#1c1c1c"
}
}), s().createElement(ne, {

customClass: "icon-arrow-hover",
showType: "hs_xiao_danjiantou_you",
customStyle: {

    fontSize: "10px",
    color: "#fff"
}
})) : s().createElement("a", {

className: "button button-primary",
onClick: v
}, o.A.t("catalog.model_package_Unlock"), s().createElement(ne, {

customClass: "icon-arrow",
showType: "hs_xiao_danjiantou_you",
customStyle: {

    fontSize: "10px",
    color: "#F9FFB1"
}
}))))))
},
bt = function(e) {

    var t = e.productInfo,
    n = t.decorationType,
    a = t.title,
    r = t.decorationBrand,
    i = t.price,
    c = t.decoGoodMark,
    l = t.propertyValue,
    d = t.unitDisplay,
    g = "product.decoGoodMarkNormal";
    return 2   == =  c  &&  (g = "product.decoGoodMarkUpgrade"),
    s().createElement("div", {

        className: "hsc-off-line-product-detail-view"
    }, s().createElement("div", {

    className: "text-details-content"
}, n  &&  s().createElement("div", {

className: "content-item"
}, s().createElement("span", null, " ", o.A.t("product.decorationType")), s().createElement("span", {

className: "content-value"
}, n)), a  &&  s().createElement("div", {

className: "content-item"
}, s().createElement("span", null, " ", o.A.t("product.productName")), s().createElement("span", {

className: "content-value"
}, a)), r  &&  s().createElement("div", {

className: "content-item"
}, s().createElement("span", null, " ", o.A.t("product.decorationBrand")), s().createElement("span", {

className: "content-value"
}, r)), void 0  ! ==   i ? s().createElement("div", {

className: "content-item"
}, s().createElement("span", null, " ", o.A.t("product.salesPrice")), s().createElement("span", {

className: "price-value"
}, " " + xt.buildPriceString(i, d))) : null, l  &&  s().createElement("div", {

className: "content-item"
}, s().createElement("span", null, " ", o.A.t("product.propertyValue")), s().createElement("span", {

className: "content-value"
}, l)), c  &&  s().createElement("div", {

className: "content-item"
}, s().createElement("span", null, " ", o.A.t(g)))))
},
_t = function(e, t) {

    var n = e.productInfo,
    a = n.title,
    r = n.price,
    i = n.skuCode,
    c = n.mainImage,
    l = n.brandName,
    d = n.detailUrl,
    g = n.unitDisplay;
    return s().createElement("div", {

        className: "hsc-ea-product-detail-view"
    }, s().createElement("img", {

    className: "model-img",
    src: c
}), s().createElement("div", {

className: "product-content-info"
}, s().createElement("div", {

className: "product-header"
}, s().createElement("div", {

className: "product-title"
}, a)), s().createElement("div", {

className: "ea-text-details-content"
}, s().createElement("div", {

className: "ea-text-container"
}, s().createElement("div", {

className: "info describe"
}, s().createElement("span", {

className: "price-key"
}, " ", o.A.t("product.price")), s().createElement("span", {

className: "info-value"
}, xt.buildPriceString(r, g))), s().createElement("div", {

className: "info describe"
}, s().createElement("span", {

className: "info-key"
}, " ", o.A.t("product.brandName")), s().createElement("span", {

className: "info-value"
}, l)), s().createElement("div", {

className: "info describe"
}, s().createElement("span", {

className: "info-key"
}, " ", o.A.t("product.skuCode")), s().createElement("span", {

className: "info-value"
}, i)), s().createElement("div", {

className: "info detail-link describe"
}, s().createElement("a", {

className: "text-check-detail",
href: d,
target: "_blank"
}, o.A.t("product.skuDetail"), s().createElement(ne, {

customClass: "more-detail",
showType: "hs_xiao_danjiantou_you",
customStyle: {

    fontSize: "12px"
}
})))))))
},
Ct = function(e) {

    var t = e.handleClicked,
    n = e.customStyle;
    return s().createElement("div", {

        className: "membership-flag",
        onClick: function() {

            return null  ==  t ? void 0 : t()
        },
    style: n  ||  {
    }
}, s().createElement(ne, {

showType: "hs_zhanshi_renderingmembership_black",
customStyle: {

    color: "#1C1C1C",
    fontSize: "13px"
}
}))
};
! function(e) {

    e.offLine = "offLine",
    e.onLine = "onLine"
}(ht  ||  (ht = {
}));
var At,
St = s().forwardRef((function(e, t) {

    var n, a = e.productItem,
    r = e.productInfo,
    c = void 0   == =  r ? [] : r,
    l = e.showReport,
    g = void 0   == =  l  ||  l,
    u = e.FavContainer,
    p = e.bgColor,
    h = e.enableFavIcon,
    f = void 0   == =  h  ||  h,
    m = e.productTabs,
    v = e.largeViewTagArr,
    E = e.stylerMember,
    x = void 0  ! ==   E  &&  E,
    y = e.onFavFunc,
    w = e.modelStatus;
    e.tagProductImage;
    var b = e.showContentLogo,
    _ = e.enableVipIcon,
    C = void 0  ! ==   _  &&  _,
    A = a.id,
    S = a.code,
    P = a.memo,
    I = a.indexingTitle,
    T = a.legendImg,
    M = a.aliModelId,
    F = a.delivery,
    k = a.saleInfo,
    N = a.animationImage,
    D = a.customizedLargeViewData,
    B = a.isGroup,
    R = a.customizedData,
    L = "fp"   == =  ie.Config.TENANT,
    U = le.getQueryStrings().showBackendCategoryInfo  &&  a.backendCategoryInfo  &&  a.backendCategoryInfo.name,
    O = a.v  ||  a.vendor,
    z = le.buildContentSize(a),
    W = xt.buildPriceString(a.price),
    j = v  &&  v.length,
    Q = L ? [] : v  &&  j  &&  (1   == =  j ? [] : v.slice(1, j))  ||  [],
    H = v  &&  v[0],
    K = xt.buildMaterialCode(a),
    G = (0, i.useRef)({
    }),
q = function() {

    return xt.getImageUrl(a)
},
Y = V((0, i.useState)(q), 2),
X = Y[0],
J = Y[1];
N  &&  fetch(N).then((function(e) {

    e  &&  200   == =  e.status  &&  J(N)
}));
var Z = V((0, i.useState)(ht.offLine), 2),
$ = Z[0],
ee = Z[1],
te = function(e, t) {

    void 0   == =  t  &&  (t = ht.offLine), $  ! ==   t  &&  ee(t)
},
oe = m.length  >=  2 ? c.filter((function(e) {

    return e.productType   == =  $
})) : c;
(null  ==  oe ? void 0 : oe[0])  &&  a.decoGoodMark  &&  Object.assign(oe[0], {

    decoGoodMark: a.decoGoodMark
});
var ae = oe  &&  (null   == =  (n = oe[0])  ||  void 0   == =  n ? void 0 : n.tagList)  ||  [],
re = k  &&  [1, 2].includes(null  ==  k ? void 0 : k.sale),
se = k  &&  4   == =  k.sale,
ce = 1   == =  (null  ==  k ? void 0 : k.paid),
de = document.body.clientHeight - 50;
return (0, i.useEffect)((function() {

    var e = q();
    e  ! ==   X  &&  J(e)
}), [e]), s().createElement("div", {

className: "hsc-model-detail-view-container",
style: {

    maxHeight: de
},
ref: t
}, s().createElement(d.OY, {

options: {

    suppressScrollX: !0
}
}, s().createElement("div", {

className: "hsc-model-detail-view"
}, s().createElement("div", {

className: "image-view"
}, s().createElement("div", {

className: "corner-mark"
}, function() {

if (H  &&  "{
}"  ! ==   JSON.stringify(H)  &&  !L) return s().createElement("div", {

className: "item-mark optimized",
key: null  ==  H ? void 0 : H.icon
}, s().createElement(ne, {

showType: null  ==  H ? void 0 : H.showType,
customStyle: {

    fontSize: "22px"
}
}), o.A.t("" + (null  ==  H ? void 0 : H.text)))
}()), X ? s().createElement("img", {

className: "model-img",
src: HSApp.Util.Url.getCNameURL(X, 5)
}) : s().createElement("img", {

className: "model-img",
style: {

    background: p
}
}), function() {

if (w) {

    var e = w.largeViewText;
    return w.isShowInLargeView  &&  e ? s().createElement("div", {

        className: "large-view-verification " + w.style
    }, s().createElement("div", {

    className: "text"
}, e)) : void 0
}
}(), function() {

if (L) {

    var e = "";
    return C ? s().createElement(Ct, {

        customStyle: {

            position: "absolute",
            top: "4px",
            right: "4px"
        }
}) : (!re  ||  ce  ||  x  ||  (e = "hs_zhanshi_stylerblack"), e  &&  s().createElement(ne, {

showType: e,
customClass: "icon-model-charge",
customStyle: {

    fontSize: "24px"
}
}))
}
}(), (f  ||  g  ||  T)  &&  s().createElement("div", {

className: "icon-info"
}, s().createElement("div", {

className: "top-right-corner"
}), s().createElement("div", {

className: "bottom-left-corner"
}), s().createElement("div", {

className: "icons"
}, function() {

if (f  &&  u) {

    var e = a;
    if (B) {

        if (!y) return;
        return s().createElement("div", {

            className: "fav-icon"
        }, s().createElement(u, {

        seekId: A,
        isBatchMove: !1
    }, (function(e, t) {

    return s().createElement(dt, {

        isFavored: t,
        handleFavoriteClicked: y
    })
})))
}
return s().createElement("div", {

    className: "fav-icon"
}, s().createElement(u, {

seekId: A,
item: e,
isBatchMove: !1
}, (function(e, t) {

return s().createElement(dt, {

    isFavored: t,
    handleFavoriteClicked: e
})
})))
}
}()))), s().createElement("div", {

className: "content-info"
}, s().createElement("div", {

className: "content-first-level"
}, b  &&  s().createElement("img", {

className: "content-logo",
src: xt.getContentLogo(a),
onError: function(e) {

    e.target.onerror = null, e.target.src = ie.Config.RES_BASEPATH + "v2/image/logo/cateloglargeviewlogo.png"
}
}), s().createElement("div", {

className: "content-name"
}, (null  ==  D ? void 0 : D.title)  ||  a.name)), s().createElement("div", {

className: "text-content-tag"
}, Q.map((function(e) {

return s().createElement("div", {

    className: "content-tag-block",
    key: e.icon,
    style: null  ==  e ? void 0 : e.customStyle
}, e.showType  &&  s().createElement(ne, {

customClass: "content-tag-img",
showType: e.showType,
customStyle: {

    fontSize: "16px"
}
}), e.text  &&  s().createElement("span", {

className: "content-tag-tip" + (L ? " content-tag-tip-fp" : "")
}, o.A.t("" + e.text)))
})))), (O  ||  z  ||  W)  &&  !c  &&  s().createElement("div", {

className: "grey-block-2"
}), function() {

var e, t, n;
return (null  ==  D ? void 0 : D.renderInfoComponent) ? null   == =  (e = null  ==  D ? void 0 : D.renderInfoComponent)  ||  void 0   == =  e ? void 0 : e.call(D, a) : s().createElement(s().Fragment, null, s().createElement("div", {

    className: "text-details-content"
}, O  &&  s().createElement("div", {

className: "text-container"
}, s().createElement("span", {

className: "describe"
}, o.A.t("product.brand"), "："), s().createElement("span", {

className: "value"
}, O)), z  &&  s().createElement("div", {

className: "text-container"
}, s().createElement("span", {

className: "describe"
}, o.A.t("product.size"), "："), s().createElement("span", {

className: "value"
}, " ", xt.renderSize(z))), !!M  &&  s().createElement("div", {

className: "text-container"
}, s().createElement("span", {

className: "describe"
}, o.A.t("product.aliModelId")), s().createElement("span", {

className: "value"
}, M)), K  &&  s().createElement("div", {

className: "text-container"
}, s().createElement("span", {

className: "describe"
}, o.A.t("product.materialCode"), ":"), s().createElement("span", {

className: "value"
}, " ", K)), U  &&  s().createElement("div", {

className: "text-container"
}, s().createElement("span", {

className: "describe"
}, o.A.t("product.backend")), s().createElement("span", {

className: "value"
}, U)), S  &&  s().createElement("div", {

className: "text-container"
}, s().createElement("span", {

className: "describe"
}, o.A.t("product.coding"), "  "), s().createElement("span", {

className: "value"
}, S)), P  &&  s().createElement("div", {

className: "text-container"
}, s().createElement("span", {

className: "describe"
}, o.A.t("product.memo"), "  "), s().createElement("span", {

className: "value"
}, P)), s().createElement("div", {

className: "text-details-content__customized"
}, R  &&  R.map((function(e) {

return s().createElement("div", {

    className: "text-container"
}, s().createElement("span", {

className: "describe"
}, e.label, ":  "), s().createElement("span", {

className: "value"
}, e.value))
}))), I  &&  s().createElement("div", {

className: "text-container"
}, s().createElement("span", {

className: "describe"
}, o.A.t("product.indexingTitle"), "  "), function() {

if (G  &&  G.current) {

    var e = G.current;
    if (e.scrollWidth - e.offsetWidth > 0) return !0
}
return !1
}() ? s().createElement(d.m_, {

title: I  ||  "",
placement: "top",
color: "dark",
overlayClassName: "hsc-large-view-tooltip"
}, s().createElement("span", {

className: "value",
ref: G
}, I)) : s().createElement("span", {

className: "value",
ref: G
}, I)), ae  &&  ae.length > 0  &&  ae.map((function(e, t) {

var n = e.groupName,
a = void 0   == =  n ? "" : n,
r = e.tagName,
i = void 0   == =  r ? "" : r,
c = t > 0 ? "large-view-tag-groupname" : "";
return s().createElement("div", {

    className: "text-container"
}, 0  ==  t  &&  s().createElement("span", {

className: "describe"
}, o.A.t("product.tagTitle"), "  "), s().createElement("span", {

className: "value " + c
}, a, "    "), s().createElement("span", {

className: "value"
}, i, "    "))
}))), m.length  >=  2  &&  (null  ==  c ? void 0 : c.length) > 1  &&  s().createElement(d.tU, {

tabs: m,
size: "middle",
color: "light",
onChange: te
}), le.isIhomeXmerchant()  &&  oe[0]  &&  s().createElement(_t, {

productInfo: oe[0]
}), (re  ||  se)  &&  s().createElement(wt, {

productItem: a,
stylerMember: x
}), (null   == =  (t = oe[0])  ||  void 0   == =  t ? void 0 : t.productType)  ==  ht.onLine  &&  oe.map((function(e, t) {

return s().createElement(yt, {

    key: t,
    productItem: a,
    productInfo: e,
    delivery: F
})
})), (null   == =  (n = oe[0])  ||  void 0   == =  n ? void 0 : n.productType)  ==  ht.offLine  &&  s().createElement(bt, {

productInfo: oe[0]
}))
}())))
}));
! function(e) {

    e.UploadModel = "myuploaded",
    e.UploadModel3D = "myuploaded_3d",
    e.UploadModel2D = "myuploaded_2d",
    e.MyTile = "mytile",
    e.MyFavorites = "myfavorites",
    e.MyOwnProducts = "myownproducts",
    e.MyRecent = "myrecent",
    e.MyMaterial = "mymaterial",
    e.MyDIY = "mydiy",
    e.MyCeiling = "myceiling",
    e.MyFeatureWall = "myfeaturewall",
    e.MyFixedFurniture = "myfixedfurniture",
    e.MyPersonalizedModel = "mypersonalizedmodel",
    e.MyFloor = "myfloor",
    e.MyFurniture = "myfurniture",
    e.MyGroup = "mygroup",
    e.MyMerchantGroup = "my_merchant_group",
    e.Filter2D = "filter2d",
    e.SC_Baseboard = "sc_baseboard",
    e.SC_Cornice = "sc_cornice",
    e.SC_Top_Rail = "sc_top_rail",
    e.SC_Seam_Filler = "sc_seam_filler",
    e.SC_Pocket = "sc_pocket",
    e.SC_Mixpaint_WaterjetTiles = "sc_mixpaint_waterjettiles",
    e.Color = "color",
    e.AiResult = "airesult"
}(At  ||  (At = {
}));
var Pt,
It,
Tt,
Mt,
Ft,
kt = function() {

    return "fp"   == =  ie.Config.TENANT
},
Vt = function() {

    var e = !0;
    try {

        appSettingsUtil  &&  (e = null   == =  appSettingsUtil  ||  void 0   == =  appSettingsUtil ? void 0 : appSettingsUtil.showProductInfo)
    } catch (e) {
}
return e
},
Nt = function(e) {

    var t,
    n = xa.getInstance().CatalogManager,
    o = n  &&  n.eventsManager;
    return null   == =  (t = null  ==  o ? void 0 : o.checkDataIfShowFavIcon)  ||  void 0   == =  t ? void 0 : t.call(o, e)
},
Dt = function(e) {

    return e.aiGenerateModel  &&  "1"   == =  e.aiGenerateModel  ||  e.aiGenerateMaterial  &&  "1"   == =  e.aiGenerateMaterial
},
Bt = function(e) {

    return Dt(e)  &&  e.aiGeneratePending  &&  "1"   == =  e.aiGeneratePending
},
Rt = function(e) {

    return !(e.searchable  ||  2  ! ==   e.status  &&  "value-postProcessingStatus-pending-max2obj"  ! ==   e.postProcessingStatus  ||  Dt(e))
},
Lt = function(e, t) {

    var n;
    if (Rt(t)) return kt() ? Et : vt;
    var o = "";
    if (e) {

        var a;
        a = e  &&  e.includes  &&  e.includes("-prod-")  &&  t.productType  &&  "Wallpapers"   == =  t.productType ? window.devicePixelRatio  &&  window.devicePixelRatio > 1.5 ? "iso-large-d2" : "iso-normal-d2" : window.devicePixelRatio  &&  window.devicePixelRatio > 1.5 ? "iso-large" : "iso-normal",
        o = e + "?x-oss-process=style/" + a
    } else t.thumbnail  &&  (o = "" + t.thumbnail);
o.startsWith("https")  ||  (o = o.split("?")[0]);
var r = xa.getInstance().CatalogManager,
i = r  &&  (null   == =  (n = r.getCNameUrl)  ||  void 0   == =  n ? void 0 : n.bind(r)),
s = i ? i(o) : o;
if (s  &&  t.isUserUpload) {

    var c = (0, m.v4)();
    s = le.addParam(s, "reqid", c)
}
return s
},
Ut = ["designerFavorite",
    "hotNewProducts",
    "editionsSelected"],
Ot = ["tagRebate",
    "delivery"],
zt = ["animation"],
Wt = {

    designerFavorite: {

        icon: ue.editionsSelected,
        showType: "hs_zhanshi_shejishizuiai",
        text: "product.designerFavorite"
    },
hotNewProducts: {

    icon: ue.hotNewProducts,
    showType: "hs_zhanshi_xinpin_new",
    text: "product.boutique"
},
editionsSelected: {

    icon: ue.editionsSelected,
    showType: "hs_zhanshi_youxuan_new1",
    text: "product.editionsSelected"
},
tagRebate: {

    icon: ue.tagRebate,
    showType: "hs_zhanshi_yongjin",
    text: "product.commissionTag"
},
delivery: {

    icon: ue.delivery,
    showType: "hs_zhanshi_songzhuang_new",
    text: "product.supportSend"
},
animation: {

    icon: ue.animation,
    showType: "hs_zhanshi_dongtai",
    text: "product.largeViewAnimation"
},
needUpdate: {

    icon: ue.needUpdate,
    showType: "hs_icon_shengji",
    text: "product.needUpdate"
},
multifacet: {

    icon: ue.multifacet,
    showType: "hs_icon_liebiao_yishiduomian",
    text: "product.plugin_ex_material",
    customStyle: {

        fontSize: "16px"
    }
},
windowParameter: {

    icon: ue.windowParameter,
    showType: "hs_zhanshi_canshuhua",
    text: "product.parameter"
}
},
jt = function(e) {

    if (e) return Wt["" + e]
},
Qt = function(e) {

    var t = e ? e.split(", ") : [];
    return t  &&  1   == =  t.length  &&  0   == =  parseFloat(t[0]) ? [] : t
},
Ht = function(e) {

    var t = e.data,
    n = e.largeViewTagArr,
    a = e.modelStatus,
    r = e.tagProductImage,
    c = Nt(t),
    l = e.showVariation,
    d = void 0   == =  l  ||  l,
    g = e.onRelatedModelSelect,
    u = e.enableFavIcon,
    p = void 0   == =  u ? c : u,
    h = e.enableReportIcon,
    f = void 0   == =  h  ||  h,
    m = e.changeLargeViewPosition,
    v = e.stylerMember,
    E = void 0  ! ==   v  &&  v,
    x = e.onFavFunc,
    y = e.enableVipIcon,
    w = void 0  ! ==   y  &&  y,
    b = we.getKeyVal("selectedCatalogMenu"),
    _ = V((0, i.useState)(t), 2),
    C = _[0],
    A = _[1],
    S = V((0, i.useState)(t.id), 2),
    P = S[0],
    I = S[1],
    T = t.id,
    M = t.color,
    F = t.colorStyle;
    F = null  !=  F ? F : function(e) {

        if (e  &&  "object"  !=  typeof e) {

            var t = e.toString(16);
            return "#" + new Array(Math.abs(6 - t.length + 1)).join("0") + t
        }
}(M);
var k = V((0, i.useState)(), 2),
N = k[0],
D = k[1],
B = V((0, i.useState)(0), 2),
R = B[0],
L = B[1],
U = (0, i.useCallback)((function(e) {

    null  ! ==   e  &&  O(e.getBoundingClientRect().height)
}), [N]),
O = function(e) {

    e > R  &&  L(e - 36)
},
z = xa.getInstance().CatalogManager,
W = z  &&  z.dataManager,
j = z  &&  z.eventsManager,
Q = j  &&  j.FavContainer,
H = e.favContainer,
K = void 0   == =  H ? Q : H,
G = V((0, i.useState)([]), 2),
q = G[0],
Y = G[1],
X = e.getRelatedProductsById,
J = void 0   == =  X ? function(e) {

    var t;
    return (null   == =  (t = null  ==  z ? void 0 : z.getRelatedProductsById)  ||  void 0   == =  t ? void 0 : t.bind(z))(e.id, null  ==  e ? void 0 : e.branch)
} : X,
Z = e.getModelPriceById,
$ = void 0   == =  Z ? function(e) {

    var t;
    return (null   == =  (t = null  ==  W ? void 0 : W.getModelPriceById)  ||  void 0   == =  t ? void 0 : t.bind(W))(e)
} : Z,
ee = le.isIHomeDecoration() ? [{

        value: "offLine",
        label: o.A.t("product.offlineProductInfo")
    },
{

    value: "onLine",
    label: o.A.t("product.onlineProductInfo")
}] : [];
(0, i.useEffect)((function() {

    Vt()  &&  $(t).then((function(e) {

        0  ! ==   Object.keys(e).length ? D(e.result) : D(void 0)
    }))
}), [T, P]);
var te,
ne,
oe,
ae,
re = (te = xa.getInstance().activeEnvironmentId, ne = xa.getInstance().CatalogManager.getIndependentMode(), ae = (oe = localStorage.getItem("CATALOG_REPLACE_TAB_SELECT")  ||  "") ? JSON.parse(oe) : {
}, ne  &&  "enterpriseModelLibrary"   == =  ae[te]  ||  !ne  &&  "enterpriseModelLibrary"   == =  b);
return (0, i.useEffect)((function() {

    var e = t;
    re  &&  (e = Object.assign(t, {

        branch: "enterprise"
    })), J(e).then((function(e) {

    var t, n, o = e.result;
    Y(o), o  &&  1   == =  o.length  &&  (null   == =  (t = o[0])  ||  void 0   == =  t ? void 0 : t.materialCode)  &&  (C.materialCode = null   == =  (n = o[0])  ||  void 0   == =  n ? void 0 : n.materialCode, A(C))
}))
}), []),
(0, i.useEffect)((function() {

    A(t)
}), [T]),
(0, i.useEffect)((function() {

    m  &&  m()
})),
s().createElement("div", {

    className: "hsc-large-view-container"
}, q  &&  q.length > 1  &&  d  &&  s().createElement(mt, {

variations: q,
height: R,
selectedVariationId: P,
onRelatedModelSelect: function(e) {

    e.contentType = t.contentType;
    var n = g  &&  g(e);
    I(e.id), A(n  ||  e)
}
}), s().createElement(St, {

ref: U,
productItem: C,
productInfo: N,
FavContainer: K,
handleReportClicked: function(e) {

    null  ==  z  ||  z.eventsManager.showReportPanel(e)
},
bgColor: F,
enableFavIcon: p,
showReport: f,
showProductThumbnail: function(e) {

    null  ==  z  ||  z.eventsManager.showProductThumbnail(e)
},
productTabs: ee,
stylerMember: E,
largeViewTagArr: n,
onFavFunc: x,
modelStatus: a,
tagProductImage: r,
showContentLogo: re,
enableVipIcon: w
}))
};
! function(e) {

    e.shoppingCart = "shoppingCart",
    e.info = "info"
}(Pt  ||  (Pt = {
}));
var Kt,
Gt = !1,
qt = function(e) {

    var t,
    n,
    a = e.item,
    c = e.image,
    l = e.styleName,
    u = e.modelStatus,
    h = e.enableReportIcon,
    f = void 0   == =  h  ||  h,
    m = e.enableFavIcon,
    v = void 0   == =  m  ||  m,
    E = e.infoIcon,
    x = e.tagProductImage,
    w = e.productInfo,
    b = e.enableItemInfo,
    _ = e.onItemEnter,
    C = e.onItemLeave,
    A = e.onItemClick,
    S = e.trackUseModel,
    P = e.showRate,
    I = e.productInfoPriority,
    T = e.FavContainer,
    M = e.currentConfig,
    F = e.showCheckbox,
    k = e.isChecked,
    N = e.handleCheckBoxChange,
    D = e.getRelatedProductsById,
    B = e.getModelPriceById,
    R = e.stylerMember,
    L = e.showLiveHint,
    U = e.largeViewTagArr,
    O = V((0, i.useState)(a), 2),
    z = O[0],
    W = O[1];
    (0, i.useEffect)((function() {

        W(a)
    }), [a]);
var j = z.id,
Q = z.name,
H = z.colorStyle,
K = z.page,
G = z.index,
q = z.isUserUpload,
Y = z.postProcessingStatus,
X = z.saleInfo,
J = null  ==  w ? void 0 : w.price,
Z = null  ==  w ? void 0 : w.rate,
$ = null  ==  w ? void 0 : w.rebate,
ee = "fp"   == =  ie.Config.TENANT,
te = 1   == =  (null  ==  X ? void 0 : X.paid),
oe = X  &&  [1,
    2].includes(null  ==  X ? void 0 : X.sale),
ae = X  &&  4   == =  (null  ==  X ? void 0 : X.sale)  &&  !te,
re = (0, i.useRef)(null),
se = V((0, i.useState)(!1), 2),
ce = se[0],
de = se[1],
ue = V((0, i.useState)(!1), 2),
pe = ue[0],
he = ue[1],
fe = P  &&  (Z  ||  $),
me = V((0, i.useState)(!1), 2),
ve = me[0],
Ee = me[1],
xe = V((0, i.useState)(Q), 2),
ye = xe[0],
we = xe[1],
be = V((0, i.useState)(!1), 2),
_e = be[0],
Ce = be[1],
Se = V((0, i.useState)(!1), 2),
Pe = Se[0],
Ie = Se[1],
Te = (0, i.useRef)(null);
(0, i.useEffect)((function() {

    Te  &&  Te.current  &&  Te.current.focus()
}));
var Me = function() {

    var e;
    if (z) {

        var t = xa.getInstance().CatalogManager;
        null  ==  t  ||  t.eventsManager.showModelChannelPanel(z);
        var n = null   == =  (e = xa.getInstance().EventTrackManager)  ||  void 0   == =  e ? void 0 : e.catalogLibTrack,
        o = z.id,
        a = z.page,
        r = z.index,
        i = z.requestId,
        s = z.payIndexFlag,
        c = z.saleInfo,
        l = M  ||  {
        },
    d = l.text,
    g = l.imageSearch,
    u = l.treeId,
    p = l.modelId;
    n  &&  n("catalog_darg_product_event", {

        pid: o,
        pageNum: a,
        pos: r + 1,
        searchContext: g ? "image" : d ? "text" : p ? "replace" : "category",
        tid: u,
        requestId: i,
        payIndexFlag: s,
        saleInfo: c
    })
}
},
Fe = function(e) {

    var t,
    n;
    if (ze(), !e  ||  0   == =  e.button) {

        var o = xa.getInstance().CatalogManager,
        r = (null   == =  (n = null  ==  o ? void 0 : (t = o.eventsManager).isGuideStarted)  ||  void 0   == =  n ? void 0 : n.call(t))  ||  !1;
        if (_e  &&  !Pe  &&  !r) return function() {

            var e = xa.getInstance().CatalogManager;
            null  ==  e  ||  e.eventsManager.showMarketModal("render", "catalog__" + a.id)
        }();
    if (ee  &&  oe  &&  !R  &&  !te  &&  !r) return Me();
    if (ee  &&  ae  &&  !r) return Me();
    A  &&  A(e, z),
    L  &&  L(e, z),
    function() {

        if (z  &&  M) {

            var e = xa.getInstance().getSearchProductsFlag(),
            t = Object.assign({

                searchStatus: e
            }, M);
        if (S  &&  S instanceof Function) S(z, t);
        else {

            var n = xa.getInstance().EventTrackManager;
            null  ==  n  ||  n.trackUseModel(z, t)
        }
}
}()
}
},
ke = function() {

    var e;
    Mt  &&  clearTimeout(Mt),
    he(!0);
    var t = null   == =  (e = xa.getInstance().EventTrackManager)  ||  void 0   == =  e ? void 0 : e.catalogLibTrack;
    t  &&  t("catalog_large_view_event", {

        modelID: j
    })
},
Ve = function() {

    he(!1),
    Oe()
},
Ne = V((0, i.useState)(c), 2),
De = Ne[0],
Be = Ne[1];
(null  ==  z ? void 0 : z.animationImage)  &&  fetch(null  ==  z ? void 0 : z.animationImage).then((function(e) {

    e  &&  200   == =  e.status  &&  Be((null  ==  z ? void 0 : z.animationImage)  ||  "")
})),
(0, i.useEffect)((function() {

    var e;
    W(a);
    var t = a.image,
    n = a.images,
    o = t  ||  (n  &&  n[0] ? n[0] : ""),
    r = Lt(o, a);
    Be(r), Ce(function(e) {

        var t = e.attributes  &&  e.attributes.find((function(e) {

            return "attr-vip-model"   == =  e.id
        }));
    if (t) {

        var n = t.values;
        if (n  &&  n.length > 0) {

            var o = n.find((function(e) {

                return "attr-vip-model-true"   == =  e.id
            }));
        if (o  &&  "true"   == =  o.value) return !0
    }
}
return !1
}(a));
var i = null   == =  (e = null   == =  adskUser  ||  void 0   == =  adskUser ? void 0 : adskUser.memberInfo)  ||  void 0   == =  e ? void 0 : e.memberType;
Ie(2   == =  i  ||  3   == =  i  ||  4   == =  i)
}), [j]);
var Re = function(e) {

    var t = xa.getInstance().CatalogManager.dataManager,
    n = t.getBuilder()._toXLength(e.boundingBox, z.unit),
    o = t.getBuilder()._toYLength(e.boundingBox, z.unit),
    a = t.getBuilder()._toZLength(e.boundingBox, z.unit),
    r = e.image ? e.image : e.images  &&  e.images[0] ? e.images[0] : "",
    i = Lt(r, e);
    return e.contentType = z.contentType,
    Be(i),
    Object.assign(z, e, {

        aliModelId: e.modelId,
        XLength: n,
        YLength: o,
        ZLength: a
    }),
W(z),
z  &&  (null  ==  z ? void 0 : z.name)  &&  we(null  ==  z ? void 0 : z.name),
z
},
Le = function() {

    var e = xa.getInstance().CatalogManager;
    if (e.canShowFloatView()  &&  re.current) {

        Mt  &&  clearTimeout(Mt);
        var t = e.getIndependentMode();
        It = document.querySelector(t ? ".hsc-independent-large-view" : ".hsc-large-view-fixed"),
        r().render(s().createElement("div", {

            className: "large-view-area",
            onMouseEnter: ke,
            onMouseLeave: Ve
        }, s().createElement(Ht, {

        enableFavIcon: v,
        enableReportIcon: f,
        data: z,
        onRelatedModelSelect: Re,
        changeLargeViewPosition: Ue,
        favContainer: T,
        getRelatedProductsById: D,
        getModelPriceById: B,
        stylerMember: R,
        largeViewTagArr: U,
        modelStatus: u,
        tagProductImage: x,
        enableVipIcon: _e  &&  !Pe
    })), It)
}
},
Ue = function() {

    var e;
    re.current  ||  Oe(),
    Gt = !0;
    var t = null  ==  (Tt = null   == =  (e = re.current)  ||  void 0   == =  e ? void 0 : e.parentNode) ? void 0 : Tt.getBoundingClientRect().right,
    n = null  ==  Tt ? void 0 : Tt.getBoundingClientRect().left,
    o = je(re, "top"),
    a = It.getBoundingClientRect().height,
    r = document.documentElement.offsetHeight;
    It.style.top = o + a + 50 > r ? r - a - 50 + "px" : o + "px";
    var i = document.querySelector(".large-view-area");
    document.documentElement.offsetWidth - t < i.offsetWidth ? It.style.left = n - i.offsetWidth + "px" : It.style.left = t + "px"
},
Oe = function() {

    Ft  &&  clearTimeout(Ft),
    Mt  &&  clearTimeout(Mt),
    Mt = window.setTimeout(ze, 800)
},
ze = function() {

    It  &&  !pe  &&  Gt  &&  (r().unmountComponentAtNode(It), Gt = !1)
};
(0, i.useEffect)((function() {

    return Gt = !1, Ae.getInstance().on(ge.handleWheel, ze), Ae.getInstance().on(ge.showProductRename, (function(e) {

        Ee(e.id   == =  j)
    })),
function() {

    Ae.getInstance().off(ge.handleWheel, ze), Ae.getInstance().off(ge.showProductRename, (function() {

        Ee(!1)
    })), ze()
}
}), []);
var We = function(e) {

    var t = "hs_mian_bianji";
    switch (e) {

        case "copy":
        t = "hs_mian_fuzhi";
        break;
        case "delete":
        t = "hs_mian_shanchu"
    }
return t
},
je = function(e, t) {

    return e  &&  e.current ? e.current.getBoundingClientRect()[t] : 0
},
Qe = function() {

    var e = null  ==  ye ? void 0 : ye.trim();
    if (""  ! ==   e) {

        var t = xa.getInstance().CatalogManager,
        n = null  ==  t ? void 0 : t.dataManager;
        (n  &&  n.updateProductName  &&  n.updateProductName({

            name: e,
            productId: j
        })).then((function(t) {

        if (t  &&  t.code.includes("SUCCESS")) {

            Ee(!1);
            var n = z;
            n.name = e, W(n), we(e);
            var a = o.A.t("catalog.my_productpage_rename_success")  ||  "";
            return d.QB.success(a), t
        }
    var r = o.A.t("catalog.my_productpage_rename_fail")  ||  "";
    return d.QB.error(r), Promise.reject(t)
})).catch((function(e) {

var t = o.A.t("catalog.my_productpage_rename_fail")  ||  "";
return d.QB.error(t), Promise.reject(e), {
}
}))
}
},
He = x  &&  x[0],
Ke = (null  ==  u ? void 0 : u.isDisable)  ||  F  ||  q  &&  Y  &&  "value-postProcessingStatus-success"  ! ==   Y,
Ge = "true"   == =  le.getQueryStrings().fcdbg,
qe = Ke  &&  !Ge ? "item-image-disabled" : "",
Ye = null   == =  (t = null   == =  adskUser  ||  void 0   == =  adskUser ? void 0 : adskUser.checkBenefit("whiteLabel", "tilelookAgentCustomization"))  ||  void 0   == =  t ? void 0 : t.useful;
return s().createElement("div", {

    className: p()("hsc-product-item", l, {

        addItemInfoHeight: b
    }, {

    "checkbox-checked": F  &&  k
}, {

disable: !Ge  &&  (null  ==  u ? void 0 : u.isDisable)
}, {

"need-check-in": ae
}, null  ==  u ? void 0 : u.style),
key: j,
onClick: function() {

    N  &&  N(j, !k)
},
"data-page": K,
"data-index": G,
onMouseEnter: function() {

    de(!0), _  &&  _(z)
},
onMouseLeave: function() {

    de(!1), Ee(!1), C  &&  C(z)
},
ref: re
}, u  &&  u.text  &&  s().createElement("div", {

className: "verification " + u.style
}, u.icon  &&  s().createElement("img", {

className: "icon",
src: u.icon
}), s().createElement("div", {

className: "text"
}, u.text), "value-postProcessingStatus-pending-max2obj"   == =  Y  &&  "1"   == =  (null  ==  z ? void 0 : z.aiGenerateModel)  &&  s().createElement("div", {

className: "viewer-3d",
onClick: function() {

    var t;
    return null   == =  (t = e.show3DViewer)  ||  void 0   == =  t ? void 0 : t.call(e, {

        jid: z.id
    })
}
}, o.A.t("aidesignerpg_roomview_button"))), ae  &&  s().createElement("div", {

className: "check-in-text"
}, s().createElement("div", {

className: "text"
}, o.A.t("available_check-in"))), s().createElement("div", {

className: "item-image " + qe
}, !De  &&  s().createElement("div", {

style: {

    background: H,
    width: "inherit",
    height: "inherit",
    borderRadius: "6px"
},
onMouseDown: (0, y.debounce)(Fe, 400, {

    leading: !0
})
}), De  &&  s().createElement(lt, {

className: p()({

    hover: ce
}),
src: De,
imageOnMouseDown: (0, y.debounce)(Fe, 400, {

    leading: !0
})
}), ce  &&  !Ke ? s().createElement(s().Fragment, null, E  &&  s().createElement("div", {

className: "info-icon",
onMouseEnter: function() {

    ze(), Ft = window.setTimeout(Le, 500)
},
onMouseLeave: Oe
}, "shoppingCart"   == =  E  &&  s().createElement(ne, {

showType: "hs_mian_goumai",
customStyle: {

    fontSize: "14px",
    color: "#9B9FAB"
}
}), "info"   == =  E  &&  s().createElement(ne, {

showType: "hs_mian_liebiaoxiangqing",
customStyle: {

    fontSize: "14px",
    color: "#9B9FAB"
}
})), !F  &&  v  &&  T  &&  s().createElement("div", {

className: "fav-icon"
}, s().createElement(T, {

seekId: j,
item: z,
isBatchMove: !1
}, (function(e, t) {

return s().createElement(dt, {

    isFavored: t,
    handleFavoriteClicked: e
})
}))), function(e) {

var t = e.name;
if (e.contentType) {

    var n = le.buildContentSize(e),
    o = (n = n ? n.size.join("*") + n.sizeUnit : n)  &&  xa.getInstance().CatalogManager,
    a = e.productType   == =  HSCatalog.ProductTypeEnum.PAssemblyPackage  ||  e.productType   == =  HSCatalog.ProductTypeEnum.PAssembly  ||  (null  ==  o ? void 0 : o.isNeedRenderTextInfo(e)),
    r = !b  &&  t  &&  (e.productType   == =  HSCatalog.ProductTypeEnum.PAssemblyPackage  ||  e.productType   == =  HSCatalog.ProductTypeEnum.PAssembly  ||  e.productType   == =  HSCatalog.ProductTypeEnum.DAssembly  ||  e.productType   == =  HSCatalog.ProductTypeEnum.CAssemblyPackage),
    i = function(e) {

        var t = e.contextmenu,
        n = [];
        if (t  &&  t.items  &&  t.items.length)
        for (var o = function(e) {

            var o = t.items[e],
            a = void 0,
            r = o.popover,
            i = o.disabled ? " disabledicon" : "",
            c = s().createElement("div", {

                key: j,
                className: o.id + " img_icon " + i,
                onClick: function(e) {

                    return function(e, t) {

                        return e.preventDefault(), e.stopPropagation(), t.onclick instanceof Function  &&  (t.onclick(z, t.id), !1)
                    }(e, o)
            }
    }, s().createElement(ne, {

    showType: We(o.id),
    hoverColor: "#396efe"
}));
if (r  &&  r instanceof Object) {

    var l = s().createElement(d.AM.Item, {

        overlayClassName: "hsc-homestyler-popover-container"
    }, s().createElement("div", {

    className: "hsc-popover-card"
}, s().createElement("img", {

className: "card-img",
src: r.imageUrl
}), s().createElement("div", {

className: "card-text"
}, r.text)));
a = s().createElement(d.AM.Trigger, {

    popover: l,
    placement: "bottomLeft",
    trigger: r.trigger,
    delay: r.delay,
    getPopupContainer: function() {

        return document.querySelector(".img_icon." + o.id)
    },
arrowPointAtCenter: !0
}, c)
} else a = o.name ? s().createElement(d.m_, {

placement: "top",
title: o.name,
color: "dark",
getPopupContainer: function() {

    return document.querySelector(".img_icon." + o.id)
}
}, c) : c;
n.push(a)
}, a = 0; a < t.items.length; a++) o(a);
return n.length > 0 ? s().createElement("div", {

    className: "operate-icon-info"
}, n) : null
}(e),
c = "tpzz"   == =  xa.getInstance().activeEnvironmentId  ||  "tpzz-cabinet"   == =  xa.getInstance().activeEnvironmentId ? "contentname cabinet_value" : "contentname value";
return s().createElement(s().Fragment, null, (a  ||  r  ||  i)  &&  s().createElement("div", {

    className: "content-info"
}, s().createElement("div", {

className: "text-content"
}, a  &&  s().createElement("div", {

className: "text_container"
}, s().createElement("div", {

className: "value",
title: n
}, n)), r  &&  s().createElement("div", {

className: "text_container"
}, s().createElement("div", {

className: c,
title: t
}, t))), i))
}
}(z)) : s().createElement(s().Fragment, null, s().createElement("div", {

className: "tags-icon-content"
}, s().createElement("div", {

className: "content-tag-img"
}, (!ee  ||  Ye)  &&  function(e) {

if (e  &&  (null  ==  He ? void 0 : He.showType)) return s().createElement(ne, {

    showType: null  ==  He ? void 0 : He.showType,
    customStyle: (null  ==  He ? void 0 : He.customStyle)  ||  {

        fontSize: "20px"
    }
})
}(He)), !(le.isIhomeXmerchant()  ||  le.isHXRR())  &&  J  &&  s().createElement(ne, {

showType: "hs_mian_goumai",
customClass: "goumai",
customStyle: {

    fontSize: "14px",
    color: "#FFB739"
}
}), (null   == =  (n = z.otherInfo)  ||  void 0   == =  n ? void 0 : n.customizedDiyComponent)  &&  s().createElement(ne, {

showType: "hs_mian_zujian_colorful",
customStyle: {

    fontSize: "20px"
}
})), ee ? function() {

if (_e  &&  !Pe) return s().createElement(Ct, {

    customStyle: {

        position: "absolute",
        top: "4px",
        right: "4px"
    }
});
var e = "";
return R  ||  !oe  ||  te  ||  (e = "hs_zhanshi_styler"), e  &&  s().createElement(ne, {

    showType: e,
    customClass: "icon-model-charge",
    customStyle: {

        fontSize: "20px"
    }
})
}() : function() {

if (!le.isIhomeXmerchant()  &&  !le.isHXRR()) return I  &&  fe ? s().createElement("div", {

    className: "product-info-detail"
}, $  &&  s().createElement("div", {

className: "info-content"
}, s().createElement("div", {

className: "name"
}, o.A.t("product.commission")), s().createElement("div", {

className: "value"
}, xt.buildPriceString($))), s().createElement("div", {

className: "img"
})) : void 0
}()), F  &&  s().createElement("div", {

className: "product-checkbox" + (k ? " checked" : "")
})), ve ? s().createElement("div", {

className: "product-rename-wrapper"
}, s().createElement(d.pd, {

onChange: function(e) {

    we(e.target.value)
},
value: ye,
ref: Te,
onPressEnter: Qe
}), s().createElement("div", {

className: "confirm-area",
onClick: Qe
}, s().createElement(g.CheckOutlined, {

style: {

    color: "#FFFFFF"
}
}))) : b  &&  s().createElement("div", {

className: "item-info"
}, s().createElement("div", {

className: "name"
}, ye)))
},
Yt = function(e) {

    var t = e.item,
    n = e.getSchedule,
    a = e.show3DViewer,
    r = V((0, i.useState)(0), 2),
    s = r[0],
    c = r[1],
    l = V((0, i.useState)(""), 2),
    d = l[0],
    g = l[1],
    u = V((0, i.useState)(""), 2),
    p = u[0],
    h = u[1];
    (0, i.useEffect)((function() {

        return E(),
        function() {

            m()
        }
}), []);
var f = (0, i.useRef)(),
m = function() {

    clearInterval(f.current)
},
v = function() {

    return n({

        jid: t.id
    }).then((function(e) {

    var t = e.processSchedule;
    return t  &&  c(t), {

        percent: t,
        status: e.status,
        coverImageUrl: e.coverImageUrl,
        taskId: e.taskId
    }
}))
},
E = function() {

    v().then((function(n) {

        2  ! ==   n.status  &&  100  ! ==   n.percent  &&  (f.current = setInterval((function() {

            v().then((function(n) {

                var o;
                2  ! ==   n.status  &&  100  ! ==   n.percent  ||  (m(), c(100), g(n.coverImageUrl), t.aiGeneratePending = "0", t.image = n.coverImageUrl, null   == =  (o = e.stopPolling)  ||  void 0   == =  o  ||  o.call(e))
            }))
    }), 5e3), h(n.taskId))
}))
};
return React.createElement(React.Fragment, null, 100   == =  s ? React.createElement("div", {

    className: "hsc-processing-product-item"
}, React.createElement("div", {

className: "processing-status"
}, o.A.t("modelupload_ctn21")), React.createElement("img", {

src: d,
className: "img"
}), "1"   == =  t.aiGenerateModel  &&  React.createElement("div", {

className: "viewer-3d",
onClick: function() {

    return null  ==  a ? void 0 : a({

        taskId: p
    })
}
}, o.A.t("aidesignerpg_roomview_button"))) : React.createElement("div", {

className: "hsc-processing-product-item"
}, React.createElement("div", {

className: "processing-percent"
}, 0  ! ==   s ? s + "%" : ""), React.createElement("div", {

className: "processing-text"
}, o.A.t("ai_modeler_uploading"))))
},
Xt = function(e) {

    var t = e.item,
    n = e.showCheckbox,
    a = e.isChecked,
    r = e.stylerMember,
    i = void 0  ! ==   r  &&  r,
    c = e.handleCheckBoxChange,
    l = e.getRelatedProductsById,
    d = e.getModelPriceById,
    g = e.filterAttributeIds,
    u = e.stopPolling,
    p = function(e, t) {

        var n,
        a = e.image,
        r = e.images,
        i = e.otherInfo,
        s = e.animationImage,
        c = e.animation,
        l = a  ||  (r  &&  r[0] ? r[0] : ""),
        d = Lt(l, e),
        g = "";
        ((null  ==  i ? void 0 : i.animation)  ||  c)  &&  s  &&  (g = Lt(s, e));
        var u,
        p = e.productType,
        h = function(e) {

            var t = e.status,
            n = e.modelStatus,
            a = e.customIsoRenderStatus,
            r = e.isUserUpload,
            i = e.postProcessingStatus,
            s = e.isPublic,
            c = Dt(e),
            l = "",
            d = "";
            if (Rt(e)) return {

                style: "",
                text: "",
                isDisable: !1
            };
        if ("processing"   == =  a) return {

            style: " processing",
            text: o.A.t("catalog.catalog_product_item_render_processing"),
            isDisable: !1,
            isShowInLargeView: !0,
            largeViewText: o.A.t("catalog.catalog_large_view_render_processing")
        };
    if (r  ||  !s) switch (i) {

        case "value-postProcessingStatus-pending-max2obj":
        return {

            style: c ? " ai-generate-model" : "user-upload-enabled",
            text: o.A.t("modelupload_ctn21"),
            icon: c ? "" : "data:image/png;
            base64, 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 == ",
            isDisable: !0
        };
    case "value-postProcessingStatus-failed":
    return {

        style: " user-upload-enabled",
        text: o.A.t("modelupload_ctn16"),
        icon: "data:image/png;
        base64, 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 == ",
        isDisable: !0
    }
}
if (n) {

    switch (n) {

        case "processing":
        l = o.A.t("catalog.catalog_product_item_processing"),
        d = " processing";
        break;
        case "auditFailed":
        l = o.A.t("catalog.catalog_product_item_auditFailed"),
        d = " auditFailed";
        break;
        case "fileMissing":
        l = o.A.t("catalog.catalog_product_item_fileMissing"),
        d = " fileMissing"
    }
return {

    style: d,
    text: l,
    isDisable: !1
}
}
switch (t) {

    case 0:
    l = o.A.t("catalog.catalog_product_item_deleted"),
    d = " deleted";
    break;
    case 2:
    l = o.A.t("catalog.catalog_product_item_inactive"),
    d = " inactive";
    break;
    case 3:
    l = o.A.t("catalog.catalog_product_item_private"),
    d = " deleted";
    break;
    case 4:
    case 5:
    l = e.statusDisableText  ||  "",
    d = " deleted"
}
return {

    style: d,
    text: l,
    isDisable: !!d
}
}(e),
f = function(e) {

    var t,
    n;
    if (Vt()) {

        var o = e.productPriceInfo;
        if (!o) return o;
        var a = o;
        try {

            for (var r = k(Object.entries(o)), i = r.next(); !i.done; i = r.next()) {

                var s = V(i.value, 2),
                c = s[0],
                l = s[1];
                switch (c) {

                    case "price":
                    a.price = Qt(l)[0];
                    break;
                    case "rate":
                    a.rate = Qt(l).pop();
                    break;
                    case "rebate":
                    a.rebate = Qt(l).pop()
                }
        }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    i  &&  !i.done  &&  (n = r.return)  &&  n.call(r)
} finally {

if (t) throw t.error
}
}
return a
}
}(e);
f  &&  (u = f);
var m = null   == =  (n = ie.UserInfo)  ||  void 0   == =  n ? void 0 : n.hasRate,
v = Vt(),
E = (kt() ? function(e) {

    var t = e.multiFacetType,
    n = e.otherInfo,
    o = [];
    if ("attr-multifacetType-tile"   == =  t  ||  "attr-multifacetType-tile"   == =  (null  ==  n ? void 0 : n.multifacetType)) {

        var a = jt("multifacet");
        a  &&  o.push(a)
    }
return o
}(e) : function(e, t) {

var n, o, a = e.label,
r = void 0   == =  a ? {
} : a,
i = r.recommend,
s = r.modelAttribute,
c = [],
l = t ? JSON.parse(t) : void 0;
if (null  ==  l ? void 0 : l.recommend) {

    if (!i) return [];
    (u = jt(null   == =  (n = null  ==  l ? void 0 : l.recommend)  ||  void 0   == =  n ? void 0 : n[0]))  &&  c.push(u)
} else if ((null   == =  (o = null  ==  l ? void 0 : l.modelAttribute)  ||  void 0   == =  o ? void 0 : o.indexOf("animation")) > -1  &&  1   == =  (null  ==  s ? void 0 : s.animation))(u = jt("animation"))  &&  c.push(u);
else {

    if (!i) return [];
    for (var d = 0; d < Ut.length; d++) {

        var g = Ut[d];
        if (1   == =  i["" + g]) {

            var u;
            (u = jt(g))  &&  c.push(u);
            break
        }
}
}
return c
}(e, t))  ||  [],
x = function(e, t) {

    var n;
    if (kt()) return [];
    var o = [],
    a = e.label,
    r = void 0   == =  a ? {
    } : a,
i = r.recommend,
s = r.itemAttribute,
c = r.modelAttribute,
l = {
};
if (i) {

    var d = t ? JSON.parse(t) : void 0;
    if (null  ==  d ? void 0 : d.recommend) l = jt(null   == =  (n = null  ==  d ? void 0 : d.recommend)  ||  void 0   == =  n ? void 0 : n[0]);
    else
    for (var g = 0; g < Ut.length; g++) {

        var u = Ut[g];
        if (1   == =  i["" + u]) {

            l = jt(u);
            break
        }
}
}
return o.push(l),
s  &&  Ot.map((function(e) {

    if (1   == =  s["" + e]) {

        var t = jt(e);
        t  &&  o.push(t)
    }
})),
c  &&  zt.map((function(e) {

    if (1   == =  c["" + e]) {

        var t = jt(e);
        t  &&  o.push(t)
    }
})),
o
}(e, t),
y = Pt.info;
return e.productPriceInfo  &&  u  &&  !kt()  &&  !le.isIhomeXmerchant()  &&  (y = Pt.shoppingCart),
{

    imageSrc: d,
    animationImageSrc: g,
    stylerName: p,
    modelStatus: h,
    productInfo: f,
    tagProductImage: E,
    showRate: m,
    productInfoPriority: v,
    infoIcon: y,
    showFavIconRelyOnData: Nt(e),
    largeViewTagArr: x,
    isAIPending: Bt(e)
}
}(I(I({
}, t), {

stylerMember: i
}), g),
h = p.imageSrc,
f = p.stylerName,
m = p.modelStatus,
v = p.productInfo,
E = p.tagProductImage,
x = p.showRate,
y = p.productInfoPriority,
w = p.infoIcon,
b = p.showFavIconRelyOnData,
_ = p.animationImageSrc,
C = p.largeViewTagArr,
A = p.isAIPending,
S = e.enableFavIcon,
P = void 0   == =  S  ||  S,
T = e.enableReportIcon,
M = e.enableItemInfo,
F = e.isMyCategory,
N = e.onItemClick,
D = e.trackUseModel,
B = e.currentConfig,
R = e.needRenderText,
L = e.className,
U = xa.getInstance().CatalogManager,
O = U  &&  U.eventsManager;
xa.getInstance().EventTrackManager;
var z = null  ==  U ? void 0 : U.dataManager,
W = f;
L  &&  (W  +=  " " + L);
var j = function(e) {

    O.show3DViewer(e)
},
Q = O  &&  O.FavContainer,
H = e.favContainer,
K = void 0   == =  H ? Q : H;
return "value-postProcessingStatus-failed"  ! ==   t.postProcessingStatus  &&  A ? s().createElement(Yt, {

    item: t,
    getSchedule: null  ==  z ? void 0 : z.queryAiModelerSchedule,
    stopPolling: u,
    show3DViewer: j
}) : s().createElement(qt, {

item: t,
image: h,
animationImage: _,
modelStatus: m,
styleName: W,
infoIcon: w,
tagProductImage: E,
largeViewTagArr: C,
isMyCategory: F,
productInfo: v,
enableFavIcon: P  &&  b,
enableReportIcon: T,
enableItemInfo: M,
onItemEnter: function(e) {

    O  &&  O.handleItemEnter(e)
},
onItemLeave: function(e) {

    O  &&  O.handleItemLeave(e)
},
onItemClick: function(e, t) {

    N ? N(e, t) : O  &&  O.handleItemClick(e, t, null  ==  B ? void 0 : B.treeId)
},
trackUseModel: D,
showRate: x,
productInfoPriority: y,
FavContainer: K,
currentConfig: B,
needRenderText: R,
showCheckbox: n,
isChecked: a,
handleCheckBoxChange: c,
getRelatedProductsById: l,
getModelPriceById: d,
stylerMember: i,
showLiveHint: function(e, t) {

    null  ==  O  ||  O.showLiveHintForUseModel(t)
},
show3DViewer: j
})
},
Jt = function(e) {

    var t,
    n,
    o = (0, l.useDispatch)(),
    a = e.productConfig,
    r = e.showFilter,
    c = void 0   == =  r  ||  r,
    d = e.productListNode,
    g = V((0, i.useState)(a), 2),
    u = g[0],
    p = g[1],
    h = (0, i.useRef)(d);
    (0, i.useEffect)((function() {

        !h.current  &&  b(a)
    }), [a]);
var f = V((0, i.useState)({

    isLoading: !0,
    filterSource: {

        attributes: [],
        premiumSearch: {
        }
},
items: [],
total: 0,
height: 0,
stylerMember: !1
}), 2),
m = f[0],
v = f[1],
E = (0, i.useRef)();
(0, i.useEffect)((function() {

    h.current = d;
    var e = x(!d);
    v((function(t) {

        return I(I({
        }, t), {

        height: e
    })
}))
}), [d]);
var x = function(t) {

    var n = (0, e.calcHeight)();
    return n  -=  t ? 48 : 10
},
y = (0, i.useRef)(a),
w = function(t) {

    var n = e.searchData,
    o = e.buildProduct,
    a = e.processFilters;
    y.current = t;
    var r = null  ==  n ? void 0 : n(t);
    return we.getProducts(t, r, o, a)
},
b = function(t) {

    var n = e.productConfig,
    a = Object.assign(t, {

        sort: null  ==  n ? void 0 : n.sort,
        sortAssist: null  ==  n ? void 0 : n.sortAssist
    });
return v((function(e) {

    return I(I({
    }, e), {

    isLoading: !0
})
})),
p(t),
w(a).then((function(n) {

    var a, r, i = n.items,
    s = void 0   == =  i ? [] : i,
    c = n.total,
    l = n.sortId,
    d = n.stylerMember,
    g = void 0  ! ==   d  &&  d,
    u = n.categorySizeConfig,
    p = e.setSortId,
    f = m.height,
    E = !!(!h.current  &&  (null  ==  e ? void 0 : e.showFilter)  &&  (null   == =  (a = null  ==  n ? void 0 : n.attributes)  ||  void 0   == =  a ? void 0 : a.length) > 0);
    f = x(E), null   == =  (r = null  ==  n ? void 0 : n.attributes)  ||  void 0   == =  r  ||  r.forEach((function(e) {

        "modelSize"   == =  (null  ==  e ? void 0 : e.id)  &&  (e.categorySizeConfig = u)
    })), v({

    isLoading: !1,
    filterSource: n,
    items: s,
    total: c,
    height: f,
    stylerMember: g
}), o(Z(g)), "default"   == =  (null  ==  t ? void 0 : t.sort)  &&  l  &&  p  &&  p(l)
})).catch((function(e) {

v((function(e) {

    return I(I({
    }, e), {

    isLoading: !1
})
}))
}))
},
_ = e.filterMap,
C = void 0   == =  _ ? new Map : _,
A = e.title,
S = e.pageWidth,
P = e.buildFiltersQueryParams,
T = e.enableItemInfo,
M = e.showPriceFilter,
F = e.needModelApply,
k = e.noResultHint,
N = e.noResultIcon,
D = e.onItemClick,
B = e.enableFavIcon,
R = y.current,
L = R.offset,
U = void 0   == =  L ? 0 : L,
O = R.limit,
z = void 0   == =  O ? 30 : O,
W = U / z + 1,
j = m.isLoading,
Q = m.filterSource,
H = m.items,
K = m.total,
G = m.height,
q = m.stylerMember,
Y = (null  ==  m ? void 0 : m.filterSource)  &&  c  &&  (null   == =  (n = null   == =  (t = null  ==  m ? void 0 : m.filterSource)  ||  void 0   == =  t ? void 0 : t.attributes)  ||  void 0   == =  n ? void 0 : n.length) > 0;
return s().createElement("div", {

    className: "hsc-model-container",
    style: {

        width: S + "px"
    }
}, !!d  &&  s().createElement("div", {

className: "custom-product-list",
style: {

    height: G
}
}, d), !d  &&  s().createElement(s().Fragment, null, Y  &&  s().createElement(tt, {

filterSource: Q,
isExpand: 664   == =  S,
ref: E,
onFilterSearch: function(e) {

    var t = y.current;
    ["maxHeight", "maxLength", "maxWidth", "minHeight", "minLength", "minWidth"].forEach((function(e) {

        delete t[e]
    }));
var n = Object.assign({
}, t, e);
b(n)
},
filterMap: C,
title: A,
buildFiltersQueryParams: P,
showPriceFilter: M
}), s().createElement(ct, {

pageNum: W,
isLoading: j,
requestLimit: z,
items: H,
itemHeight: T ? 172 : 128,
getData: function(e) {

    void 0   == =  e  &&  (e = 1);
    var t = y.current.limit,
    n = (void 0   == =  t ? 30 : t) * (e - 1),
    o = Object.assign({
    }, y.current, {

    offset: n
});
return w(o).then((function(e) {

    return e.items
}))
},
containerHeight: G,
changeHeight: function() {

    var e = le.getRefRect(E, "height"),
    t = x(e > 0);
    v((function(e) {

        return I(I({
        }, e), {

        height: t
    })
}))
},
total: K,
needModelApply: F,
cacheCurrentPageNum: function(t) {

    var n = e.cacheRealConfig;
    n  &&  n(t, y.current)
},
needPatchItemInfo: !0,
noResultHint: k,
noResultIcon: N,
className: Y ? "" : "hsc-infinite-loader-customedrender"
}, (function(e) {

return e.map((function(e) {

    var t = e.uuid;
    return s().createElement(Xt, {

        key: t,
        item: e,
        onItemClick: D,
        currentConfig: y.current,
        enableItemInfo: T,
        enableFavIcon: B,
        stylerMember: q,
        filterAttributeIds: null  ==  u ? void 0 : u.trackFilters
    })
}))
}))))
},
Zt = function(e) {

    var t,
    n = e.data,
    o = e.onClick,
    a = e.currentCategory,
    r = e.showNewIcon;
    return s().createElement("div", {

        className: p()("hsc-category-item", {

            "hsc-category-item-thumbnail-margin": null  ==  n ? void 0 : n.thumbnail
        })
}, s().createElement("div", {

className: "hsc-category-label"
}, n.thumbnail  &&  s().createElement("img", {

src: null  ==  n ? void 0 : n.thumbnail
}), s().createElement("span", {

className: "category-name" + (a  &&  a.id   == =  n.id ? " active" : ""),
onClick: function() {

    return o(n)
}
}, n.name), r  &&  s().createElement("div", {

className: "category-item-new-icon"
}, s().createElement("span", {

className: "category-item-new-icon-text"
}, "NEW"))), Array.isArray(null  ==  n ? void 0 : n.categories)  &&  (null   == =  (t = null  ==  n ? void 0 : n.categories)  ||  void 0   == =  t ? void 0 : t.length) > 0  &&  s().createElement("div", {

className: p()("sub-category-block", {

    "sub-category-block-thumbnail-margin": null  ==  n ? void 0 : n.thumbnail
})
}, function() {

var e, t = [];
return null   == =  (e = null  ==  n ? void 0 : n.categories)  ||  void 0   == =  e  ||  e.forEach((function(e) {

    var n = a  &&  String(a.id)   == =  String(e.id) ? " active" : "";
    t.push(s().createElement("span", {

        key: e.id,
        className: "sub-category-name" + n,
        onClick: function() {

            o(e)
        }
}, e.name))
})), t
}()))
},
$t = "catalog_menu_category_id_new_red_dot",
en = ["a7e8122c-fd3f-4fd6-82de-b45190001798",
    "3942971c-4d9f-4039-adb0-167aacab808f",
    "36e567e8-ebb9-4156-b4c8-6d4d1de44cce"],
tn = function(e) {

    var t = e.data,
    n = e.onClick,
    o = (0, l.useSelector)((function(e) {

        return e.selectMenu.selectedCategory
    })),
a = V((0, i.useState)(o), 2),
r = a[0],
c = a[1],
d = (0, l.useDispatch)();
(0, i.useEffect)((function() {

    c(o)
}), [o]);
var g = function(e) {

    n(e),
    "haixunreverserender"   == =  (null  ==  e ? void 0 : e.source)  &&  d(Y({

        selectedCategory: e
    })),
c(e);
var t = localStorage.getItem($t)  ||  "";
if (en.includes(null  ==  e ? void 0 : e.id)  &&  !t.includes(null  ==  e ? void 0 : e.id)) {

    var o = t + ", " + (null  ==  e ? void 0 : e.id);
    localStorage.setItem($t, o),
    Ae.getInstance().trigger(ge.hideMenuNewRedDot, {
    })
}
Ae.getInstance().trigger(ge.showPage, {

    isShow: !0
})
};
return s().createElement("div", {

    className: "hsc-model-category"
}, t.categories  &&  t.categories.map((function(e) {

// Class: t
var t = function(e) {

    var t = localStorage.getItem($t)  ||  "";
    return !!en.includes(null  ==  e ? void 0 : e.id)  &&  !t.includes(null  ==  e ? void 0 : e.id)
}(e);
return s().createElement(Zt, {

    data: e,
    onClick: g,
    key: e.id,
    currentCategory: r,
    showNewIcon: t
})
})))
},
nn = function(e) {

    var t = e.onExpand,
    n = e.onSelect,
    o = e.onMenuClick,
    a = e.expandedKeys,
    r = e.defaultSelectedKeys,
    c = e.openKeys,
    l = e.handleOpenMenu,
    g = e.currentCategory,
    u = e.selectedKeys,
    p = e.needGetCategories,
    h = e.isActivity,
    f = e.isPackage,
    m = V((0, i.useState)(!1), 2),
    v = m[0],
    E = m[1],
    x = V((0, i.useState)(e.data), 2),
    y = x[0],
    w = x[1],
    b = V((0, i.useState)(!1), 2),
    C = b[0],
    A = b[1],
    S = xa.getInstance().CatalogManager,
    P = y.thumbnail ? " has-thumbnail-style" : "";
    (0, i.useEffect)((function() {

        h  ||  0  ! ==   y.children.length  &&  f  &&  0   == =  e.data.children.length  ||  w(e.data)
    }), [e.data]),
(0, i.useEffect)((function() {

    c.includes(y.key) ? E(!0) : E(!1)
}), [c]);
var I = function(e, t) {

    var n = [];
    return e.map((function(e) {

        var o = {

            key: t + "/" + e.id,
            title: k(e.name),
            id: e.id,
            name: e.name,
            icon: e.thumbnail,
            disabled: e.disableClick,
            poolId: e.poolId,
            poolType: e.type,
            attributes: e.attributes,
            children: e.categories  &&  e.categories.length > 0 ? I(e.categories, t) : []
        };
    n.push(o)
})),
n
},
T = function(e, t) {

    void 0   == =  t  &&  (t = "firstpath");
    var n = [];
    return e.forEach((function(e) {

        var o = t + "/" + e.id,
        a = !0;
        e.branchId  &&  (a = !1), e.categories  &&  e.categories.length  &&  (a = !1);
        var r = e.id ? String(e.id) : e.id,
        i = {

            key: r,
            title: e.name,
            id: r,
            name: e.name,
            icon: e.thumbnail,
            disabled: e.disableClick,
            poolId: e.poolId,
            poolType: e.type,
            branchId: e.branchId,
            attributes: e.attributes,
            path: o,
            children: e.categories  &&  e.categories.length > 0 ? T(e.categories, o) : [],
            notAllocated: e.notAllocated,
            isLeaf: a
        };
    n.push(i)
})),
n
},
M = function() {

    var t,
    n;
    E(!v),
    f  &&  p ? (A(!0), F(y)) : !p  ||  y.children  &&  0  ! ==   y.children.length  ||  (A(!0), n = {

        poolId: (t = y).id,
        categoryId: t.key
    }, S.dataManager.getCatalogPool(n).then((function(n) {

    var o = [];
    n.categories.forEach((function(e) {

        var n = I([e], t.key);
        o = o.concat(n)
    }));
var a = Object.assign({
}, t, {

children: o
});
le.loopTreeNodeIcon(o, le.getSwitcherFakeIcon), Object.assign(e.data, {

    children: o
}), w(a), A(!1)
})).catch((function() {

A(!1)
}))),
l(c, y.key, !v)
},
F = function(t) {

    var n,
    o = t.branchId,
    a = t.path.match("firstpath");
    return o  ||  a ? null   == =  (n = null  ==  S ? void 0 : S.dataManager)  ||  void 0   == =  n ? void 0 : n.getModelEnterprisePackageList({

        branchId: o
    }).then((function(t) {

    var n;
    if (t) {

        var o = (null   == =  (n = null  ==  t ? void 0 : t.result[0])  ||  void 0   == =  n ? void 0 : n.categories)  ||  [],
        a = T(o, "firstpath/" + e.data.key);
        le.loopTreeNodeIcon(a, le.getSwitcherFakeIcon);
        var r = Object.assign({
        }, e.data, {

        children: a
    });
w(r), A(!1)
}
})) : Promise.resolve(!1)
},
k = function(e) {

    return s().createElement(d.m_, {

        placement: "right",
        title: e
    }, s().createElement("span", null, e))
},
N = !g  ||  g.key  ! ==   y.key  &&  g.id  ! ==   y.key ? "" : " active";
return le.loopTreeNodeIcon(null  ==  y ? void 0 : y.children, le.getSwitcherFakeIcon),
s().createElement("div", {

    className: "hsc-model-tree-menu-item"
}, s().createElement("div", {

className: "menu-title" + N,
onClick: function() {

    o(y.key, y), M()
}
}, y.thumbnail  &&  s().createElement("img", {

src: y.thumbnail
}), s().createElement("div", {

className: "menu-label"
}, s().createElement(d.jZ, null, y.title))), !C  &&  0  ! ==   y.children.length  &&  s().createElement(ne, {

showType: "hs_xiao_shijiantou_xia",
customStyle: {

    fontSize: "10px"
},
customClass: "tree-menu-item-arrow" + (v ? " up-arrow" : ""),
iconOnclick: M
}), C  &&  s().createElement("i", {

className: "tree-item-loading"
}), v  &&  s().createElement("div", {

className: P
}, s().createElement(_.default, {

treeData: y.children,
onExpand: t,
onSelect: function(e, t) {

    (null  ==  t ? void 0 : t.node)  &&  "default"   == =  t.node.poolType  &&  Object.assign(t.node, {

        searchInSelectedFolder: t.selected
    }), (null  ==  t ? void 0 : t.node)  &&  "default"   == =  t.node.poolType  &&  "package"   == =  (null  ==  y ? void 0 : y.poolType)  &&  Object.assign(t.node, {

    poolId: null  ==  y ? void 0 : y.poolId
}), n(e, t, y, f)
},
expandedKeys: a,
selectedKeys: u,
defaultSelectedKeys: r,
blockNode: !0,
titleRender: function(e) {

    return s().createElement(d.jZ, {

        className: "tree-item-node",
        placement: "left"
    }, null  ==  e ? void 0 : e.name)
}
})))
},
on = function(e) {

    var t = e.defaultExpandedKeys,
    n = e.defaultSelectedKeys,
    a = e.onClick,
    r = e.needGetCategories,
    c = e.isActivity,
    d = e.selectedTreeNode,
    g = e.isExpandTree,
    u = e.isPackage,
    p = e.isCategoryPool,
    h = e.type,
    f = V((0, i.useState)(e.data), 2),
    m = f[0],
    v = f[1],
    E = V((0, i.useState)(!1), 2),
    x = E[0],
    y = E[1],
    w = V((0, i.useState)([]), 2),
    b = w[0],
    _ = w[1],
    C = V((0, i.useState)(t), 2),
    A = C[0],
    S = C[1],
    P = (0, l.useSelector)((function(e) {

        return e.selectMenu.selectedCategory
    })),
I = V((0, i.useState)(P), 2),
T = I[0],
M = I[1],
F = V((0, i.useState)(n), 2),
k = F[0],
N = F[1],
D = V((0, i.useState)(""), 2),
B = D[0],
R = D[1],
L = (0, l.useDispatch)();
(0, i.useEffect)((function() {

    v(e.data), y(!1), 1   == =  e.data.length  &&  W(!0)
}), [e.data]),
(0, i.useEffect)((function() {

    if (c  ||  g) {

        M(m[0]), S([m[0].id]);
        var n = function(e) {

            var t;
            return e  &&  (null  ==  e ? void 0 : e.children)  &&  (null  ==  e ? void 0 : e.children.length) > 0 ? [null   == =  (t = e.children[0])  ||  void 0   == =  t ? void 0 : t.id] : []
        }(m[0]);
    N(n)
} else {

var o = P.path,
a = t  ||  [],
r = [];
if (o) {

    var i = o.split("/");
    i.shift(), a = [i.shift()], r = i
}(k  &&  1   == =  k.length  &&  k[0]  ! ==   P.id  ||  "panel"   == =  h)  &&  (M(P), N([P.id]), S(a), _(r), R(a[0])), v(e.data)
}
}), [P]),
(0, i.useEffect)((function() {

    n  &&  N(n)
}), [n]),
(0, i.useEffect)((function() {

    t  &&  S(t)
}), [t]),
(0, i.useEffect)((function() {

    d  &&  M(d)
}), [d]);
var U = function(e, t) {

    var n = [];
    if (t.expanded) n = b.concat(t.node.key);
    else {

        var o = b.findIndex((function(e) {

            return e   == =  t.node.key
        }));
    b.splice(o, 1),
    n = b.slice(0)
}
_(n)
},
O = function(e, t, n, o) {

    if (t.selected) {

        var r = t.node,
        i = [];
        if (a(r, n, o), c  ||  p  ||  o ? N(e) : L(Y({

            selectedCategory: r
        })), b.includes(r.key)) {

        var s = b.findIndex((function(e) {

            return e   == =  r.key
        }));
    b.splice(s, 1),
    i = b.slice(0)
} else i = b.concat(r.key);
_(i),
R((null  ==  n ? void 0 : n.id)  ||  ""),
M({
})
}
},
z = function(e, t) {

    (null  ==  t ? void 0 : t.disabled)  ||  a(Object.assign({
    }, t, {

    id: e
}), t, u),
B  ! ==   e  &&  R(e  ||  ""),
k  ! ==   [e]  &&  N([e]),
M(t),
c  ||  p  ||  L(Y({

    selectedCategory: t
}))
},
W = function(e) {

    var t,
    n = null  !=  e ? e : !x;
    if (n) {

        var o = function(e) {

            var t = [],
            n = function(e) {

                t.push(e.key),
                e.children  &&  e.children.forEach((function(e) {

                    n(e)
                }))
        };
    return e.forEach((function(e) {

        e.children.forEach((function(e) {

            n(e)
        }))
})),
t
}(m);
_(o);
var a = function() {

    var e = [];
    return m.forEach((function(t) {

        e.push(t.key)
    })),
e
}();
S(a)
} else _([]),
S([]);
y(n);
var r = n ? "展开" : "收起",
i = xa.getInstance().EventTrackManager;
null   == =  (t = null  ==  i ? void 0 : i.signalCatalogToUserTrackLogger)  ||  void 0   == =  t  ||  t.call(i, {

    activeSection: "catalog",
    activeSectionName: r + "全部分组",
    description: r + "全部分组",
    clicksRatio: {

        id: r,
        name: r
    },
actionType: "catalog.folder.expand"
})
},
j = function(e, t, n) {

    var o = e;
    if (n) o.push(t),
    S(o);
    else {

        var a = o.findIndex((function(e) {

            return e   == =  t
        }));
    - 1  ! ==   a  &&  (o.splice(a, 1), S(o))
}
0   == =  o.length  &&  _([])
};
return s().createElement("div", {

    className: "hsc-model-tree"
}, s().createElement("div", null, null  ==  m ? void 0 : m.map((function(e) {

return s().createElement(nn, {

    key: e.key,
    data: e,
    onExpand: U,
    onSelect: O,
    onMenuClick: z,
    expandedKeys: b,
    defaultSelectedKeys: n  ||  [],
    openKeys: (1   == =  m.length ? [e.key] : A)  ||  [],
    handleOpenMenu: j,
    currentCategory: T,
    selectedKeys: B   == =  (null  ==  e ? void 0 : e.id) ? k : [],
    needGetCategories: r,
    isActivity: c,
    isPackage: u
})
}))), s().createElement("div", {

className: "expand-tree",
onClick: function() {

    return W()
}
}, s().createElement("span", {

className: "expand-content"
}, s().createElement(ne, {

showType: x ? "hs_mian_quanbushouqi" : "hs_mian_quanbuzhankai",
customStyle: {

    fontSize: "16px"
}
}), x ? o.A.t("catalog.foldAll") : o.A.t("catalog.expandAll"))))
},
an = function(e) {

    var t,
    n,
    o = (0, i.useRef)(),
    a = e.data,
    r = e.defaultExpandedKeys,
    c = e.defaultSelectedKeys,
    g = e.searchProducts,
    u = e.showTree,
    h = e.searchByPoolId,
    f = e.entryText,
    m = e.isActivity,
    v = e.isCategoryPool,
    E = e.isExpandTree,
    x = e.isPageShrink,
    y = (0, l.useSelector)((function(e) {

        return e.selectMenu
    })),
w = y.selectedCategory,
b = y.subMenuData,
_ = y.menuCatalogData;
(0, i.useEffect)((function() {

    (null  ==  o ? void 0 : o.current)  &&  A(w)
}), [w]);
var C = (0, l.useDispatch)();
if (!a  ||  !a.categories  ||  0   == =  a.categories.length) return null;
var A = function(e) {

    var t,
    n,
    r,
    i = null  ! ==   (t = null  ==  a ? void 0 : a.categories)  &&  void 0  ! ==   t ? t : [],
    s = document.querySelectorAll(".hsc-model-category .hsc-category-item"),
    c = i.findIndex((function(t) {

        var n, o, a;
        return t.id   == =  e.id  ||  !!(null   == =  (a = null   == =  (o = null   == =  (n = t.categories)  ||  void 0   == =  n ? void 0 : n.map((function(e) {

            return e.id
        })))  ||  void 0   == =  o ? void 0 : o.join("-"))  ||  void 0   == =  a ? void 0 : a.match(e.id))
})),
l = null  ==  o ? void 0 : o.current;
if (-1  ! ==   c) {

    var d = s[c];
    null  ==  l  ||  l.scrollTo(0, null  ! ==   (r = null   == =  (n = d)  ||  void 0   == =  n ? void 0 : n.offsetTop)  &&  void 0  ! ==   r ? r : 0)
} else null  ==  l  ||  l.scrollTo(0, 0)
},
S = function(e, t) {

    return void 0   == =  t  &&  (t = []),
    e ? (e instanceof Array  ||  (e = [e]), e.forEach((function(e) {

        (null  ==  e ? void 0 : e.id)  &&  t.push(null  ==  e ? void 0 : e.id), (null  ==  e ? void 0 : e.children)  &&  S(e.children, t)
    })), t) : t
},
P = xa.getInstance().CatalogManager,
I = P  &&  P.eventsManager,
T = function(t, n, o, r) {

    var i,
    s;
    if ("aistyler"   == =  t.id) return I.openSparkImageList();
    var c = e.isActivity,
    l = null   == =  (i = xa.getInstance().EventTrackManager)  ||  void 0   == =  i ? void 0 : i.catalogLibTrack;
    l  &&  l("click_the_menu", {

        menuName: f,
        openCatalogType: 2
    }),
!t.children  &&  t.categories  &&  Object.assign(t, {

    children: t.categories
});
var d = t.notAllocated,
u = {

    searchInSelectedFolder: t.searchInSelectedFolder,
    categoriesIds: t.key  ||  t.id,
    poolIdData: t,
    notAllocated: d
};
if (t.key) {

    var p = t.key.toString().split("/"),
    h = p[p.length - 1];
    h  &&  (u.categoriesIds = h)
}
if ("default"  ! ==   t.poolType  ||  t.searchInSelectedFolder  ||  (u.categoriesIds = ""), c  &&  n) {

    var m = _e.getActivityPoolId(n),
    v = _e.getActivityPoolTagId(t);
    Object.assign(u, {

        poolId: m,
        attrPoolTagId: v
    })
}
var E = xa.getInstance().CatalogManager,
x = null  ==  E ? void 0 : E.categoryTypesIsColor(t);
if (x) {

    var y = _e.getDefaultSubCategory(t);
    y  &&  Object.assign(u, {

        categoriesIds: y.id
    }, {

    poolIdData: y
})
}
var A = _e.findCategoryById(null  ==  a ? void 0 : a.categories, u.categoriesIds  ||  "");
if ((null   == =  (s = e.config)  ||  void 0   == =  s ? void 0 : s.shopId)  &&  Object.assign(A, {

    shopId: e.config.shopId
}), (null  ==  E ? void 0 : E.categoryTypesIsColor(w))  ! ==   x  &&  C(Y({

selectedCategory: A
})), "myModelLibrary"  ! ==   (null  ==  b ? void 0 : b.id)  &&  "a12aa768-1d96-4a33-8cb5-4f308bf26115"  ! ==   (null  ==  _ ? void 0 : _.id)  &&  C(Y({

selectedCategory: A
})), o  ||  "package"   == =  (null  ==  t ? void 0 : t.poolType)) {

var P = null  ==  t ? void 0 : t.poolId,
T = null  ==  t ? void 0 : t.path,
M = null  ==  t ? void 0 : t.id,
F = T  &&  T.split("/")  ||  [],
k = [];
if (T  &&  F.length > 2) {

    k = S(t, []);
    var V = F[1]  ||  "",
    N = V  &&  (null  ==  a ? void 0 : a.categories.find((function(e) {

        return e.id  ==  V
    })));
N  &&  (P = N.poolId)
}
u.poolIdData.poolIds = [P],
Object.assign(u, {

    decoFolderIdList: k,
    poolType: "package",
    categoriesIds: M,
    text: r  ||  "",
    notAllocated: null  ==  t ? void 0 : t.notAllocated
})
}
g(u, x)
},
M = function(e, t) {

    void 0   == =  t  &&  (t = "firstpath");
    var n = [];
    return null  ==  e  ||  e.map((function(e) {

        var o, a, r = t + "/" + e.id,
        i = e.id ? String(e.id) : e.id,
        s = {

            key: i,
            title: e.name,
            id: i,
            name: e.name,
            icon: e.thumbnail,
            disabled: e.disableClick,
            poolId: e.poolId,
            poolIds: null   == =  (a = null   == =  (o = e.props)  ||  void 0   == =  o ? void 0 : o.search_pools)  ||  void 0   == =  a ? void 0 : a.split(", "),
            poolType: e.type,
            branchId: e.branchId,
            path: r,
            attributes: e.attributes,
            children: e.categories  &&  e.categories.length > 0 ? M(e.categories, r) : [],
            notAllocated: e.notAllocated,
            isRoot: e.isRoot
        };
    n.push(s)
})),
n
},
F = ie.Config.CATALOG_PANEL_SHOW_TYPE_ENUM.FlatCategory;
m ? (F = ie.Config.CATALOG_PANEL_SHOW_TYPE_ENUM.Tree, a.categories.map((function(e) {

    return Object.assign(e, {

        disableClick: !0
    })
}))) : "package"   == =  (null  ==  a ? void 0 : a.id) ? F = ie.Config.CATALOG_PANEL_SHOW_TYPE_ENUM.Tree : function(e) {

var t,
n;
_e.getCategoryNodeLevel(e)  >=  4  &&  (F = null   == =  (t = ie.Config)  ||  void 0   == =  t ? void 0 : t.CATALOG_PANEL_SHOW_TYPE_ENUM.Tree),
(h  ||  "tpzz"   == =  xa.getInstance().activeEnvironmentId  ||  "tpzz-cabinet"   == =  xa.getInstance().activeEnvironmentId)  &&  (F = null   == =  (n = ie.Config)  ||  void 0   == =  n ? void 0 : n.CATALOG_PANEL_SHOW_TYPE_ENUM.Tree)
}(a);
var k = s().createElement(s().Fragment, null);
F   == =  (null   == =  (t = ie.Config)  ||  void 0   == =  t ? void 0 : t.CATALOG_PANEL_SHOW_TYPE_ENUM.FlatCategory) ? k = s().createElement(tn, {

    data: a,
    onClick: T
}) : F   == =  (null   == =  (n = ie.Config)  ||  void 0   == =  n ? void 0 : n.CATALOG_PANEL_SHOW_TYPE_ENUM.Tree)  &&  (k = s().createElement(on, {

data: M(a.categories),
defaultExpandedKeys: r,
defaultSelectedKeys: c,
needGetCategories: m  ||  "package"   == =  (null  ==  a ? void 0 : a.id),
isActivity: m,
isCategoryPool: v,
isPackage: "package"   == =  (null  ==  a ? void 0 : a.id),
isExpandTree: E,
onClick: T
}));
var V = p()("hsc-catalog-tree-container", {

    "hsc-catalog-tree-container-hide": !u,
    "hsc-catalog-tree-shrink": x
});
return s().createElement("div", {

    className: V
}, s().createElement(d.OY, {

containerRef: function(e) {

    o.current = e
},
scrollYTip: !0,
className: "hsc-catalog-tree-scroll-area"
}, k))
},
rn = function(e) {

    function t(t) {

        var n = e.call(this, t)  ||  this;
        n.eventTrackManager = xa.getInstance().EventTrackManager,
        n.pageContainerRef = s().createRef(),
        n.headerContainerRef = s().createRef(),
        n.addCustomViewRef = s().createRef(),
        n.filterMap = n.props.filterMap  ||  new Map,
        n.searchProductsFlag = ga.COMMON,
        n.currentPageNum = 1,
        n.calcHeight = function() {

            return le.calcHeight("height", [n.pageContainerRef], [n.headerContainerRef])
        },
    n.changePageWidth = function(e) {

        var t,
        o = e ? 664 : 280;
        n.setState({

            pageWidth: o
        });
    var a = n.props.title,
    r = n.state.selectedCategory,
    i = null   == =  (t = xa.getInstance().EventTrackManager)  ||  void 0   == =  t ? void 0 : t.catalogLibTrack;
    i  &&  i("expand_catalog", {

        expandCatalogType: "main",
        categoryName: a  ||  (null  ==  r ? void 0 : r.name),
        isOpen: e,
        menuName: n.props.entryText
    })
},
n.cloneFilterMap = function(e) {

    void 0   == =  e  &&  (e = new Map);
    var t = new Map;
    return e.forEach((function(e, n) {

        t.set(n, e)
    })),
t
},
n.cacheRealConfig = function(e, t) {

    var o;
    n.currentPageNum = e,
    n.realConfig = t;
    var a = n.props.subMenuData,
    r = t.limit,
    i = void 0   == =  r ? 30 : r;
    a  &&  a.id  &&  we.setCacheSearchData(n.searchProductsFlag, {

        queryConfig: I(I({
        }, t), {

        offset: i * (e - 1)
    }),
filterMap: n.cloneFilterMap(n.filterMap)
}, a.id),
xa.getInstance().CatalogManager.addCustomView(e, null   == =  (o = n.addCustomViewRef)  ||  void 0   == =  o ? void 0 : o.current)
},
n.getAndSetData = function(e) {

    n.setState({

        currentConfig: e
    })
},
n.onSortItemSearch = function(e) {

    var t = e.sort,
    o = e.sortAssist,
    a = e.sortId,
    r = e.offset,
    i = Object.assign({
    }, n.realConfig, {

    sort: t,
    sortAssist: o,
    sortId: a,
    offset: r
});
n.getAndSetData(i)
},
n.handleBack = function() {

    var e,
    t,
    o = n.props,
    a = o.subMenuData,
    r = o.uncontrolled,
    i = o.switchSearchState;
    if (we.clearCacheSearchDataByKeys("search", null  ==  a ? void 0 : a.id), n.setSearchProductsFlag(ga.COMMON), r  &&  i  &&  i(!0), n.currentPageCacheData) {

        var s = n.currentPageCacheData,
        c = s.config,
        l = s.filterMap,
        d = s.currentPageNum,
        g = void 0   == =  d ? 1 : d,
        u = c.limit,
        p = Object.assign({
        }, c, {

        offset: (g - 1) * u
    }, {

    text: ""
});
n.filterMap = l,
n.currentPageNum = g,
n.toggleModelTreeShow(n.state.cacheShowTree),
n.getAndSetData(p)
}
null   == =  (t = null   == =  (e = n.eventTrackManager)  ||  void 0   == =  e ? void 0 : e.signalCatalogToLog)  ||  void 0   == =  t  ||  t.call(e, {

    logType: "search",
    targetType: "model",
    action: "end",
    area: "productPage",
    searchType: "text",
    text: n.state.currentConfig.text
})
},
n.getAllFirstLevelCategoriesId = function() {

    var e = [],
    t = n.props.subMenuData,
    o = void 0   == =  t ? {
    } : t,
a = null  ==  o ? void 0 : o.data;
return a  &&  a.length > 0  &&  a.map((function(t) {

    return e.push(t.id)
})),
e.join(", ")
},
n.showModelApplyWin = function() {

    var e = xa.getInstance().CatalogManager;
    null  ==  e  ||  e.eventsManager.showModelApplyPanel()
},
n.showAIModeler = function() {

    var e,
    t,
    n = xa.getInstance().CatalogManager;
    null   == =  (t = null   == =  (e = null  ==  n ? void 0 : n.eventsManager)  ||  void 0   == =  e ? void 0 : e.openAIModel)  ||  void 0   == =  t  ||  t.call(e)
},
n.getNoResultHint = function(e, t) {

    var a,
    r = n.state.currentNoResultHint,
    i = n.props.subMenuId,
    c = xa.getInstance().activeEnvironmentId,
    l = r,
    d = null   == =  (a = ie.UserInfo)  ||  void 0   == =  a ? void 0 : a.hideFeedback;
    return "default"   == =  c  &&  "modelLibrary"   == =  i  &&  (l = s().createElement("div", null, s().createElement("p", null, o.A.t("search.no_result_view_hint_1"), (null  ==  t ? void 0 : t.text) ? "「" + (null  ==  t ? void 0 : t.text) + "」" : null, o.A.t("search.no_result_view_hint_2")), !d  &&  (e   == =  ve.categorySearch ? s().createElement("p", null, o.A.t("search.no_result_view_hint_3"), s().createElement("span", {

        className: "noResultViewJumpTo",
        onClick: function() {

            return n.noResultCategorySearch(Object.assign({
            }, t, {

            categoriesIds: ""
        }))
}
}, o.A.t("search.no_result_view_hint_4"))) : s().createElement("p", null, "fp"   == =  ie.Config.TENANT ? s().createElement("span", {

onClick: n.showAIModeler,
dangerouslySetInnerHTML: {

    __html: o.A.t("generate_3d_models").replace("{
        ai
    }", "AI Modeler")
}
}) : s().createElement(s().Fragment, null, s().createElement(s().Fragment, null, o.A.t("search.try")), s().createElement("span", {

className: "noResultViewJumpTo",
onClick: n.showModelApplyWin
}, o.A.t("search.model_apply"))))))),
l  ||  ""
},
n.noResultCategorySearch = function(e) {

    var t,
    o;
    (null   == =  (t = n.props)  ||  void 0   == =  t ? void 0 : t.showSubMenuItemSelectedState)  &&  (null   == =  (o = n.props)  ||  void 0   == =  o  ||  o.showSubMenuItemSelectedState(!1)),
    n.setState({

        currentConfig: Object.assign({
        }, e),
    noNeedShowCategoryOption: !0,
    searchKey: null  ==  e ? void 0 : e.text,
    currentNoResultHint: n.getNoResultHint("", e)
})
},
n.handleSearchHeader = function(e, t, o) {

    if (e) {

        n.searchProductsFlag   == =  ga.COMMON  &&  (n.currentPageCacheData = {

            currentPageNum: n.currentPageNum,
            config: I({
            }, n.realConfig),
        filterMap: n.cloneFilterMap(n.filterMap),
        showTree: n.state.showTree
    }, n.setSearchProductsFlag(ga.SEARCH), n.filterMap.clear(), n.setState({

    cacheShowTree: n.state.showTree
}));
var a = n.props,
r = a.isActivity,
i = a.catalogData,
s = a.subMenuId,
c = a.switchSearchState,
l = n.state.currentConfig,
d = xa.getInstance().activeEnvironmentId,
g = n.state.selectedCategory,
u = "default"   == =  d,
p = s  &&  [B.agentEnterpriseModelLibrary,
    B.enterpriseModelLibrary].includes(B[s]),
h = {

    limit: 30,
    offset: 0,
    text: e,
    poolIdData: u  &&  !p  &&  i ? i : g,
    categoriesIds: (null  ==  t ? void 0 : t.id)  ||  ""
},
f = !1;
if (!t  &&  u  &&  "modelLibrary"   == =  s  &&  (f = !0), r  &&  Object.assign(h, {

    categoriesIds: (null  ==  l ? void 0 : l.categoriesIds)  ||  ""
}), null  ==  t ? void 0 : t.fromEnterpriseCatalog) {

var m = [];
we.getKeyVal("enterpriseModelLibrary").map((function(e) {

    var t, n = e  &&  (null  ==  e ? void 0 : e.categories)  &&  (null   == =  (t = null  ==  e ? void 0 : e.categories[0])  ||  void 0   == =  t ? void 0 : t.poolId);
    n  &&  m.push(n)
})),
Object.assign(h, {

    categoriesIds: null,
    poolIds: m,
    poolType: null,
    source: "customRender"
})
}
var v = Object.assign({
}, n.props.config, h);
n.setState({

    currentConfig: v,
    noNeedShowCategoryOption: f,
    currentNoResultHint: n.getNoResultHint(o, v)
}),
c  &&  c(!0)
}
},
n.searchProductsFromCatalogTreePanel = function(e, t) {

    var o,
    a,
    r,
    i = e.poolIdData;
    if (!t) {

        n.setState({

            searchPlaceHolder: i.name  ||  i.title,
            selectedCategory: i
        });
    var s = Object.assign({
    }, n.props.config, e, {

    offset: 0
});
n.filterMap.clear(),
!(null   == =  (o = xa.getInstance().getCategoryConfig(i  ||  {
}))  ||  void 0   == =  o ? void 0 : o.productListNode)  &&  n.getAndSetData(s)
}
var c = {

    index: 0,
    path: []
},
l = n.props,
d = l.subMenuData,
g = l.menuCatalogData;
(null  ==  d ? void 0 : d.data)  &&  le.getCategoriesById(i.id, d.data, c, null  ==  g ? void 0 : g.custAttr),
null   == =  (r = null   == =  (a = n.eventTrackManager)  ||  void 0   == =  a ? void 0 : a.signalCatalogToLog)  ||  void 0   == =  r  ||  r.call(a, {

    logType: "category",
    id: null  ==  d ? void 0 : d.id,
    categoryId: i.id,
    name: i.name,
    selectedPath: c
})
},
n.toggleModelTreeShow = function(e) {

    n.setState({

        showTree: e
    }),
!n.props.uncontrolled  &&  le.setCurrentExpandTree(n.props.subMenuData.id, e)
},
n.setSortId = function(e) {

    var t = n.state.currentConfig,
    o = le.getSortParam(e);
    n.setState({

        currentConfig: Object.assign(t, o)
    })
},
n.handleRefresh = function() {

    var e = n.props.handleRefresh;
    n.setState({

        expandedKeys: []
    });
var t = null  ==  e ? void 0 : e();
n.setState({

    currentConfig: t
})
},
n.setSearchProductsFlag = function(e) {

    n.searchProductsFlag = e,
    xa.getInstance().setSearchProductsFlag(e)
};
var a = t.config,
r = t.cacheConfig,
i = t.defaultExpandCatalogTree,
c = t.selectedCategory,
l = t.title,
d = t.defaultSelectedKeys,
g = t.defaultExpandedKeys,
u = t.inSearchState,
p = t.noNeedShowCategoryOption,
h = t.noResultHint;
return t.noResultIcon,
n.state = {

    searchPlaceHolder: l  ||  (null  ==  c ? void 0 : c.name),
    height: 0,
    pageWidth: 280,
    showTree: void 0   == =  i  ||  i,
    currentConfig: r  ||  a  ||  {

        limit: 30
    },
sortId: "",
selectedCategory: c,
selectedKeys: d  ||  [],
expandedKeys: g  ||  [],
searchKey: (null  ==  a ? void 0 : a.text)  ||  "",
inSearchState: u,
cacheShowTree: !0,
noNeedShowCategoryOption: p,
currentNoResultHint: h
},
Ae.getInstance().on(ge.expandTree, n.toggleModelTreeShow),
n
}
return P(t, e),
t.prototype.componentDidUpdate = function(e, t, n) {

    if (t.selectedCategory  ! ==   this.state.selectedCategory) {

        var o = xa.getInstance().getCategoryConfig(this.state.selectedCategory  ||  {
        })  ||  {
    };
this.setState({

    categoryConfig: o
})
}
},
t.prototype.componentDidMount = function() {

    xa.getInstance().setRecoverStatus(!1);
    var e = this.props.defaultExpandCatalogTree,
    t = void 0  ! ==   e  &&  e;
    this.toggleModelTreeShow(t)
},
t.prototype.componentWillUnmount = function() {

    Ae.getInstance().off(ge.expandTree, this.toggleModelTreeShow)
},
t.getDerivedStateFromProps = function(e, t) {

    var n,
    o,
    a = e.config,
    r = e.catalogData,
    i = e.title,
    s = e.selectedCategory,
    c = e.isEnterprise,
    l = e.inSearchState,
    d = e.noNeedShowCategoryOption,
    g = void 0  ! ==   d  &&  d,
    u = e.noResultHint,
    p = e.uncontrolled,
    h = e.defaultExpandCatalogTree,
    f = void 0  ! ==   h  &&  h,
    m = t.showTree,
    v = t.cacheShowTree;
    if ((null  ==  t ? void 0 : t.inSearchState)  ! ==   (null  ==  e ? void 0 : e.inSearchState)) {

        var E = v;
        l ? E = !1 : p  &&  void 0   == =  (null  ==  t ? void 0 : t.inSearchState)  &&  (E = f);
        var x = {

            showTree: E,
            inSearchState: l
        };
    if (null  ==  e ? void 0 : e.inSearchState) Object.assign(x, {

        currentConfig: null  ==  t ? void 0 : t.currentConfig
    });
else {

    var y = p  ||  (null  ==  s ? void 0 : s.id)   == =  (null   == =  (n = null  ==  t ? void 0 : t.selectedCategory)  ||  void 0   == =  n ? void 0 : n.id) ? Object.assign({
    }, null  ==  t ? void 0 : t.currentConfig, {

    text: ""
}) : Object.assign({
}, a, {

poolIdData: s
});
Object.assign(x, {

    currentConfig: y,
    noNeedShowCategoryOption: g,
    noResultHint: u
})
}
return x
}
return p ? null : (null  ==  s ? void 0 : s.id)  ! ==   (null   == =  (o = null  ==  t ? void 0 : t.selectedCategory)  ||  void 0   == =  o ? void 0 : o.id) ? (y = c ? Object.assign({
}, a, {

poolIdData: s
}) : a, {

searchPlaceHolder: i  ||  (null  ==  s ? void 0 : s.name),
showTree: !l  &&  m,
currentConfig: y,
selectedCategory: s,
inSearchState: l,
noNeedShowCategoryOption: g,
categoryConfig: xa.getInstance().getCategoryConfig(s  ||  {
})
}) : "customedRender"   == =  (null  ==  r ? void 0 : r.source) ? {

searchPlaceHolder: i  ||  (null  ==  s ? void 0 : s.name),
selectedCategory: s,
showTree: !l  &&  m,
inSearchState: l
} : null
},
t.prototype.shouldComponentUpdate = function(e) {

    var t,
    n = e.filterMap,
    o = e.selectedCategory;
    return (null  ==  o ? void 0 : o.id)  ! ==   (null   == =  (t = this.props.selectedCategory)  ||  void 0   == =  t ? void 0 : t.id)  &&  (this.filterMap = n  ||  new Map, this.setSearchProductsFlag(ga.COMMON)),
    !0
},
t.prototype.render = function() {

    var e,
    t = this.props,
    n = t.entryText,
    o = t.subMenuData,
    a = t.catalogData,
    r = t.showTreeControl,
    i = void 0   == =  r  ||  r,
    c = t.backIconType,
    l = t.showHeaderBack,
    d = void 0  ! ==   l  &&  l,
    g = t.setPageData,
    u = t.onItemClick,
    p = t.searchByPoolId,
    h = t.noResultIcon,
    f = t.searchData,
    m = t.buildProduct,
    v = t.processFilters,
    E = t.buildFiltersQueryParams,
    x = t.enableItemInfo,
    y = t.showPriceFilter,
    w = void 0   == =  y  ||  y,
    b = t.needModelApply,
    _ = void 0   == =  b  ||  b,
    C = t.enableFavIcon,
    A = t.showFavShopIcon,
    S = t.favShopData,
    P = t.headerBackData,
    T = void 0   == =  P ? {
    } : P,
M = t.showAutoSuggestCategory,
F = t.isEnterprise,
k = t.showSearchPicture,
V = t.showFilter,
N = void 0   == =  V  ||  V,
D = t.sortItems,
B = t.isActivity,
R = t.isCategoryPool,
L = t.isExpandTree,
U = t.source,
O = t.showBackIcon,
z = t.useDiyPlaceholder,
W = t.switchSearchState,
j = t.uncontrolled,
Q = t.inSearchState,
H = {
},
K = this.state,
G = K.searchPlaceHolder,
q = K.showTree,
Y = void 0  ! ==   q  &&  q,
X = K.pageWidth,
J = K.selectedCategory,
Z = K.selectedKeys,
$ = K.expandedKeys,
ee = K.searchKey,
te = K.noNeedShowCategoryOption,
ne = K.currentNoResultHint,
oe = K.categoryConfig,
ae = xa.getInstance(),
re = {
};
return "fp"   == =  ie.Config.TENANT  &&  "271362f5-7b8a-49c9-b925-b7c24e06dfc2"   == =  a.id  &&  (re = {

    tooltipContent: {

        icon: "hs_shuxingmianban_xiangqing",
        iconHover: "hs_shuxingmianban_xiangqinghover",
        tooltipTitle: "AI Fabric automatically simulates the curtain waving and fabric falling effect"
    }
}),
"enterpriseModelLibrary"   == =  (null  ==  o ? void 0 : o.id)  &&  "customedRender"   == =  U  &&  (H = {

    showRefreshIcon: !0,
    handleRefresh: this.handleRefresh
}),
s().createElement("div", {

    className: "hsc-product-page-container",
    ref: this.pageContainerRef
}, s().createElement("div", {

ref: this.headerContainerRef
}, s().createElement(De, I({

showAutoSuggestCategory: M,
isEnterprise: F,
subMenuId: null  ==  o ? void 0 : o.id,
entryText: n  ||  (null  ==  o ? void 0 : o.text),
categoryTitle: null  ==  a ? void 0 : a.name,
catalogData: a,
searchPlaceholder: (null   == =  (e = this.props)  ||  void 0   == =  e ? void 0 : e.searchPlaceHolder)  ||  G,
toggleModelTreeShow: this.toggleModelTreeShow,
showTreeControl: i,
onProductHeaderSearch: this.handleSearchHeader,
currentConfig: this.state.currentConfig,
sortItems: D,
onFilterSearch: this.onSortItemSearch,
showTree: Y,
showHeaderBack: d,
backIconType: c,
handleBack: this.handleBack,
setPageData: g,
showExpandBtn: !0,
changePageWidth: this.changePageWidth,
showSearchPicture: k,
showFavShopIcon: A,
favShopData: S,
isActivity: B,
selectedCategory: J,
renderCom: ae.getCustomizedCom(a, J),
searchKey: ee,
showBackIcon: O,
noNeedShowCategoryOption: te,
useDiyPlaceholder: z,
switchSearchState: W,
uncontrolled: j,
inSearchState: Q,
disabledSearch: null  ==  oe ? void 0 : oe.disabledSearch
}, H, T, re))), s().createElement("div", {

className: "product-page-content"
}, s().createElement(an, {

entryText: n  ||  (null  ==  o ? void 0 : o.text),
showTree: Y,
data: a,
defaultExpandedKeys: $,
defaultSelectedKeys: Z,
searchProducts: this.searchProductsFromCatalogTreePanel,
searchByPoolId: p,
isActivity: B,
isCategoryPool: R,
isExpandTree: L,
config: this.props.config
}), s().createElement(Jt, {

showFilter: N,
productConfig: this.state.currentConfig,
filterMap: this.filterMap,
title: (null  ==  a ? void 0 : a.name)  ||  (null  ==  a ? void 0 : a.poolName)  ||  (null  ==  J ? void 0 : J.name),
onItemClick: u,
pageWidth: X,
noResultHint: ne,
noResultIcon: h,
searchData: f,
buildProduct: m,
processFilters: v,
buildFiltersQueryParams: E,
enableItemInfo: x,
showPriceFilter: w,
needModelApply: _,
enableFavIcon: C,
calcHeight: this.calcHeight,
cacheRealConfig: this.cacheRealConfig,
setSortId: this.setSortId,
productListNode: null  ==  oe ? void 0 : oe.productListNode
})), s().createElement("div", {

className: "add-custom-view",
ref: this.addCustomViewRef
}))
},
t
}(s().Component),
sn = (0, l.connect)((function(e) {

    return {
    }
}), {

showSubMenuItemSelectedState: $
})(rn),
cn = function(e) {

    var t = e.data,
    n = e.selectedItem;
    t.displayName = t.displayName ? t.displayName : "000000";
    var o = {

        background: t.colorStyle ? t.colorStyle : "#000000",
        cursor: "pointer"
    },
a = n  &&  n.id   == =  t.id ? "selected" : "";
return s().createElement("div", {

    className: "color-small-item"
}, s().createElement("div", {

className: "content " + a
}, s().createElement("div", {

className: "color-content",
style: o,
onMouseDown: function(e) {

    return function(e, t) {

        var n, o = xa.getInstance().CatalogManager,
        a = o  &&  o.eventsManager,
        r = xa.getInstance().EventTrackManager;
        a  &&  a.handleItemClick(e, t), null   == =  (n = null  ==  r ? void 0 : r.signalCatalogToLog)  ||  void 0   == =  n  ||  n.call(r, {

            logType: "addProduct",
            targetType: "model",
            id: null  ==  t ? void 0 : t.id
        })
}(e, t)
}
}), s().createElement("div", {

className: "color-tooltip"
}, s().createElement("p", {

className: "color-name"
}, t.displayName), s().createElement("i", {

className: "color-tooltip-arrow"
}))))
},
ln = function(e) {

    var t = e.groupData,
    n = e.selectedBlockIndex,
    o = e.onClick,
    a = [];
    if (0  ! ==   t.length) {

        var r = 1 / t.length * 100;
        t.forEach((function(e, t) {

            var i = e.name,
            c = e.name,
            l = e.value,
            d = "colorBlock";
            e.class  &&  (d  +=  " " + e.class), t   == =  n  &&  (d  +=  " selected"), a.push(s().createElement("div", {

                key: i,
                className: d,
                "data-color": c,
                style: {

                    background: "#" + l,
                    height: r + "%",
                    cursor: "pointer"
                },
            onClick: function() {

                o  &&  o(t)
            }
    }, s().createElement("div", {

    className: "decoration"
})))
}))
}
return s().createElement("div", {

    className: "hsc-color-scrollbar"
}, a)
},
dn = function(e) {

    var t,
    n = e.categoryId,
    o = e.treeId,
    a = V((0, i.useState)({
    }), 2),
r = a[0],
c = a[1],
l = V((0, i.useState)(0), 2),
d = l[0],
g = l[1],
u = V((0, i.useState)(0), 2),
p = u[0],
h = u[1],
f = (0, i.useRef)(null),
m = (0, i.useRef)(),
v = (0, i.useRef)(),
E = xa.getInstance().CatalogManager,
x = (0, i.useRef)({

    products: [],
    groupData: []
}),
y = V((0, i.useState)(!0), 2),
w = y[0],
b = y[1],
_ = V((0, i.useState)({

    products: [],
    groupData: []
}), 2),
C = _[0],
A = _[1],
S = C.products,
P = C.groupData,
I = null   == =  (t = ie.Config)  ||  void 0   == =  t ? void 0 : t.DEFAULT_CATEGORY_TREE_ID;
(0, i.useEffect)((function() {

    m.current ? m.current = !1 : N()
}), [d]),
(0, i.useEffect)((function() {

    var e;
    w  ||  b(!0);
    var t = {

        offset: 0,
        limit: 3e3,
        sort: null   == =  (e = ie.Config)  ||  void 0   == =  e ? void 0 : e.CATALOG_API_SEARCH_MINI_PRODUCTS_SORTEDWAY,
        order: "asc",
        categoriesIds: n
    };
E.getWallPaintData(t).then((function(e) {

    setTimeout((function() {

        var n = T(t.categoriesIds, e.products);
        A({

            products: e.products,
            groupData: n
        }), x  &&  x.current  &&  (x.current = {

        products: e.products,
        groupData: n
    }), b(!1)
}), 100)
}))
}), [e.categoryId]),
(0, i.useEffect)((function() {

    return f  &&  f.current  &&  f.current.addEventListener("scroll", M(F, 200)),
    function() {

        f  &&  f.current  &&  f.current.removeEventListener("scroll", F)
    }
}), []);
var T = function(e, t) {

    var n = E.categoryColorMapping.get(o  ||  I).get(e);
    if (!n) return [];
    if ((n = JSON.parse(n))  &&  0   == =  Object.keys(n).length) return [];
    var a = [],
    r = new Set;
    return t.forEach((function(e) {

        var t = e.colorGroup;
        r.has(t)  ||  t  &&  n[t]  &&  (r.add(t), a.push({

            name: t,
            value: n[t]
        }))
})),
a
},
M = function(e, t) {

    var n = null;
    return function(o) {

        clearTimeout(n),
        n = setTimeout((function() {

            e(o)
        }), t)
}
},
F = function(e) {

    if (v.current) v.current = !1;
    else {

        var t = e.target.scrollTop,
        n = 8 * Math.floor(t / 32);
        if (x  &&  x.current) {

            var o = x.current.products,
            a = x.current.groupData,
            r = o.find((function(e, t) {

                return t   == =  n
            }));
        if (r) {

            var i = a[d];
            if (i  &&  i.name  ! ==   r.name) {

                var s = a.findIndex((function(e) {

                    return e.name   == =  r.colorGroup
                }));
            - 1  ! ==   s  &&  (m.current = !0, g(s))
        }
}
}
}
},
k = function(e) {

    c(e)
},
N = function() {

    f  &&  f.current  &&  f.current.scrollTo(0, p)
},
D = S.map((function(e) {

    return function(e, t) {

        return s().createElement(cn, {

            key: e,
            data: t,
            handleClickItem: k,
            selectedItem: r
        })
}(e.id, e)
}));
return s().createElement("div", {

    className: "hsc-color-list-view"
}, s().createElement(it, {

show: w
}), s().createElement("div", {

className: "hsc-color-list",
ref: f
}, D), !w  &&  (!D  ||  0   == =  D.length)  &&  s().createElement(rt, null), P  &&  P.length > 0  &&  s().createElement(ln, {

groupData: P,
selectedBlockIndex: d,
onClick: function(e) {

    if (e  ! ==   d) {

        var t = P[e].name,
        n = S.findIndex((function(e) {

            return e.colorGroup   == =  t
        })),
    o = 32 * Math.floor(n / 8);
    g(e), h(o), v.current = !0
}
}
}))
},
gn = function(e) {

    function t(t) {

        var n = e.call(this, t)  ||  this;
        n.eventTrackManager = xa.getInstance().EventTrackManager,
        n.pageContainerRef = s().createRef(),
        n.headerContainerRef = s().createRef(),
        n.addCustomViewRef = s().createRef(),
        n.searchProductsFlag = ga.COMMON,
        n.filterMap = n.props.filterMap  ||  new Map,
        n.calcHeight = function() {

            return le.calcHeight("height", [n.pageContainerRef], [n.headerContainerRef])
        },
    n.getAndSetData = function(e) {

        n.setState({

            currentConfig: e
        })
},
n.handleBack = function() {

    var e,
    t,
    o,
    a = n.props.subMenuData;
    we.clearCacheSearchDataByKeys("search", null  ==  a ? void 0 : a.id),
    n.setSearchProductsFlag(ga.COMMON),
    n.toggleModelTreeShow(null   == =  (e = null  ==  n ? void 0 : n.currentPageCacheData)  ||  void 0   == =  e ? void 0 : e.showTree),
    null   == =  (o = null   == =  (t = n.eventTrackManager)  ||  void 0   == =  t ? void 0 : t.signalCatalogToLog)  ||  void 0   == =  o  ||  o.call(t, {

        logType: "search",
        targetType: "model",
        action: "end",
        area: "productPage",
        searchType: "text",
        text: n.state.currentConfig.text
    })
},
n.handleSearchHeader = function(e, t, o) {

    if (e) {

        n.searchProductsFlag   == =  ga.COMMON  &&  (n.currentPageCacheData = {

            showTree: n.state.showTree
        }, n.setState({

        cacheShowTree: n.state.showTree
    })),
n.setSearchProductsFlag(ga.SEARCH);
var a = n.props,
r = a.catalogData,
i = a.subMenuId,
s = xa.getInstance().activeEnvironmentId,
c = n.state.selectedCategory,
l = {

    limit: 30,
    offset: 0,
    text: e,
    poolIdData: "default"   == =  s  &&  "enterpriseModelLibrary"  ! ==   i  &&  r ? r : c,
    categoriesIds: (null  ==  t ? void 0 : t.id)  ||  ""
},
d = Object.assign({
}, n.props.config, l);
n.getAndSetData(d),
n.filterMap.clear()
}
},
n.searchProductsFromCatalogTreePanel = function(e, t) {

    var o,
    a,
    r = e.poolIdData;
    n.setState({

        searchPlaceHolder: r.name  ||  r.title,
        selectedCategory: r
    }),
n.filterMap.clear();
var i = {

    index: 0,
    path: []
},
s = n.props.subMenuData;
(null  ==  s ? void 0 : s.data)  &&  le.getCategoriesById(r.id, s.data, i),
null   == =  (a = null   == =  (o = n.eventTrackManager)  ||  void 0   == =  o ? void 0 : o.signalCatalogToLog)  ||  void 0   == =  a  ||  a.call(o, {

    logType: "category",
    id: null  ==  s ? void 0 : s.id,
    categoryId: r.id,
    name: r.name,
    selectedPath: i
})
},
n.toggleModelTreeShow = function(e) {

    n.setState({

        showTree: e
    }),
le.setCurrentExpandTree(n.props.subMenuData.id, e)
},
n.setSearchProductsFlag = function(e) {

    n.searchProductsFlag = e,
    xa.getInstance().setSearchProductsFlag(e)
};
var o = t.config,
a = t.cacheConfig,
r = t.catalogData,
i = t.defaultExpandCatalogTree,
c = void 0   == =  i  ||  i,
l = t.selectedCategory,
d = t.title,
g = t.defaultSelectedKeys,
u = t.defaultExpandedKeys,
p = t.inSearchState;
return n.state = {

    searchPlaceHolder: d  ||  (null  ==  l ? void 0 : l.name),
    height: 0,
    pageWidth: 280,
    showTree: !p  &&  c,
    currentConfig: a  ||  o  ||  {

        limit: 30
    },
prevPropsConfig: o,
prevPropsCatalogData: r,
sortId: "",
selectedCategory: l,
selectedKeys: g  ||  [],
expandedKeys: u  ||  [],
searchKey: (null  ==  o ? void 0 : o.text)  ||  "",
inSearchState: p,
cacheShowTree: !0
},
Ae.getInstance().on(ge.expandTree, n.toggleModelTreeShow),
n
}
return P(t, e),
t.prototype.componentDidMount = function() {

    xa.getInstance().setRecoverStatus(!1);
    var e = this.props.defaultExpandCatalogTree,
    t = void 0  ! ==   e  &&  e;
    this.toggleModelTreeShow(t)
},
t.prototype.componentWillUnmount = function() {

    Ae.getInstance().off(ge.expandTree, this.toggleModelTreeShow)
},
t.getDerivedStateFromProps = function(e, t) {

    var n,
    o = e.config,
    a = e.catalogData,
    r = e.title,
    i = e.selectedCategory,
    s = e.isEnterprise,
    c = e.inSearchState,
    l = t.prevPropsConfig,
    d = t.prevPropsCatalogData,
    g = t.showTree,
    u = t.cacheShowTree;
    if ((null  ==  t ? void 0 : t.inSearchState)  ! ==   (null  ==  e ? void 0 : e.inSearchState)) {

        var p = {

            showTree: !c  &&  u,
            inSearchState: c
        };
    if (null  ==  e ? void 0 : e.inSearchState) Object.assign(p, {

        prevPropsConfig: o,
        currentConfig: null  ==  t ? void 0 : t.currentConfig
    });
else {

    var h = (null  ==  d ? void 0 : d.id)  ! ==   (null  ==  a ? void 0 : a.id) ? Object.assign({
    }, o, {

    poolIdData: i
}) : Object.assign({
}, null  ==  t ? void 0 : t.currentConfig, {

text: ""
});
Object.assign(p, {

    currentConfig: h
})
}
return p
}
return d  ! ==   a  ||  (null  ==  d ? void 0 : d.id)  ! ==   (null  ==  a ? void 0 : a.id)  ||  (null  ==  l ? void 0 : l.categoriesIds)  ! ==   (null  ==  o ? void 0 : o.categoriesIds)  ||  (null  ==  i ? void 0 : i.id)  ! ==   (null   == =  (n = null  ==  t ? void 0 : t.selectedCategory)  ||  void 0   == =  n ? void 0 : n.id)  &&  "haixunreverserender"   == =  (null  ==  a ? void 0 : a.source) ? (h = s ? Object.assign({
}, o, {

poolIdData: i
}) : o, {

searchPlaceHolder: r  ||  (null  ==  i ? void 0 : i.name),
showTree: !c  &&  g,
prevPropsConfig: o,
currentConfig: h,
prevPropsCatalogData: a,
selectedCategory: i,
inputText: r,
inSearchState: c
}) : null
},
t.prototype.shouldComponentUpdate = function(e) {

    var t = e.catalogData,
    n = e.config,
    o = void 0   == =  n ? {

        offset: 0,
        limit: 30
    } : n,
a = e.filterMap,
r = this.props,
i = r.config,
s = r.catalogData;
return s   == =  t  &&  (null  ==  s ? void 0 : s.id)   == =  (null  ==  t ? void 0 : t.id)  &&  (null  ==  i ? void 0 : i.categoriesIds)   == =  (null  ==  o ? void 0 : o.categoriesIds)  ||  (this.filterMap = a  ||  new Map, this.setSearchProductsFlag(ga.COMMON)),
!0
},
t.prototype.render = function() {

    var e,
    t = this.props,
    n = t.entryText,
    o = t.subMenuData,
    a = t.catalogData,
    r = t.showTreeControl,
    i = void 0   == =  r  ||  r,
    c = t.backIconType,
    l = t.showHeaderBack,
    d = void 0  ! ==   l  &&  l,
    g = t.setPageData,
    u = t.onItemClick,
    p = t.searchByPoolId,
    h = t.noResultHint,
    f = t.noResultIcon,
    m = t.buildProduct,
    v = t.processFilters,
    E = t.buildFiltersQueryParams,
    x = t.enableItemInfo,
    y = t.showPriceFilter,
    w = void 0   == =  y  ||  y,
    b = t.needModelApply,
    _ = void 0   == =  b  ||  b,
    C = t.favShopData,
    A = t.headerBackData,
    S = void 0   == =  A ? {
    } : A,
P = t.showAutoSuggestCategory,
T = t.isEnterprise,
M = t.showFilter,
F = void 0   == =  M  ||  M,
k = t.showBackIcon,
V = this.state,
N = V.searchPlaceHolder,
D = V.showTree,
B = void 0  ! ==   D  &&  D,
R = V.pageWidth,
L = V.selectedCategory,
U = V.selectedKeys,
O = V.expandedKeys,
z = V.searchKey,
W = xa.getInstance(),
j = {
};
return "fp"   == =  ie.Config.TENANT  &&  "271362f5-7b8a-49c9-b925-b7c24e06dfc2"   == =  a.id  &&  (j = {

    tooltipContent: {

        icon: "hs_shuxingmianban_xiangqing",
        iconHover: "hs_shuxingmianban_xiangqinghover",
        tooltipTitle: "AI Fabric automatically simulates the curtain waving and fabric falling effect"
    }
}),
s().createElement("div", {

    className: "hsc-product-page-container",
    ref: this.pageContainerRef
}, s().createElement("div", {

ref: this.headerContainerRef
}, s().createElement(De, I({

showAutoSuggestCategory: P,
isEnterprise: T,
subMenuId: null  ==  o ? void 0 : o.id,
entryText: n  ||  (null  ==  o ? void 0 : o.text),
categoryTitle: null  ==  a ? void 0 : a.name,
catalogData: a,
searchPlaceholder: N,
toggleModelTreeShow: this.toggleModelTreeShow,
showTreeControl: i,
onProductHeaderSearch: this.handleSearchHeader,
currentConfig: this.state.currentConfig,
showTree: B,
showHeaderBack: d,
backIconType: c,
handleBack: this.handleBack,
setPageData: g,
showExpandBtn: !1,
showSearchPicture: !1,
showFavShopIcon: !1,
favShopData: C,
selectedCategory: L,
renderCom: W.getCustomizedCom(a, L),
searchKey: z,
showBackIcon: k,
noNeedShowCategoryOption: !1
}, S, j))), s().createElement("div", {

className: "product-page-content"
}, s().createElement(an, {

entryText: n  ||  (null  ==  o ? void 0 : o.text),
showTree: B,
data: a,
defaultExpandedKeys: O,
defaultSelectedKeys: U,
searchProducts: this.searchProductsFromCatalogTreePanel,
searchByPoolId: p
}), this.searchProductsFlag   == =  ga.SEARCH ? s().createElement(Jt, {

showFilter: F,
productConfig: this.state.currentConfig,
title: (null  ==  a ? void 0 : a.name)  ||  (null  ==  a ? void 0 : a.poolName)  ||  (null  ==  L ? void 0 : L.name),
onItemClick: u,
pageWidth: R,
noResultHint: h,
noResultIcon: f,
searchData: void 0,
buildProduct: m,
processFilters: v,
buildFiltersQueryParams: E,
enableItemInfo: x,
showPriceFilter: w,
needModelApply: _,
enableFavIcon: !1,
calcHeight: this.calcHeight,
filterMap: this.filterMap
}) : s().createElement(dn, {

categoryId: (null  ==  L ? void 0 : L.id)  ||  (null  ==  o ? void 0 : o.id),
treeId: null   == =  (e = this.state.currentConfig)  ||  void 0   == =  e ? void 0 : e.treeId
})), s().createElement("div", {

className: "add-custom-view",
ref: this.addCustomViewRef
}))
},
t
}(s().Component),
un = function() {

    function e(e) {

        var t = this;
        this.getCache = function() {

            if (t.subMenuData  &&  t.subMenuData.id) {

                var e = t.subMenuData.id;
                return xa.getInstance().getRecoverStatus()  &&  (we.getCacheSearchData("search", t.subMenuData.id)  ||  we.getCacheSearchData("common", e))
            }
    },
this.props = e,
this.catalogManager = xa.getInstance().CatalogManager
}
return e.prototype.build = function() {

    return I(I({
    }, this.props), {

    config: this.config,
    searchData: this.searchData,
    showTreeControl: this.showTreeControl,
    sortItems: this.sortItems,
    showAutoSuggestCategory: this.showAutoSuggestCategory,
    isEnterprise: this.isEnterprise,
    showSearchPicture: this.showSearchPicture,
    defaultExpandCatalogTree: this.defaultExpandCatalogTree,
    filterMap: this.filterMap,
    cacheConfig: this.cacheConfig,
    subMenuData: this.subMenuData,
    searchPlaceHolder: this.searchPlaceHolder,
    useDiyPlaceholder: this.useDiyPlaceholder
})
},
Object.defineProperty(e.prototype, "subMenuData", {

    get: function() {

        var e = this.props,
        t = e.subMenuData,
        n = e.subMenuId;
        return t  ||  (n ? {

            id: n
        } : void 0)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "cacheConfig", {

    get: function() {

        var e = this.getCache();
        if (e  &&  e.queryConfig) return e.queryConfig
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "config", {

    get: function() {

        var e = this.props,
        t = e.config,
        n = e.searchByPoolId,
        o = e.selectedCategory;
        return Object.assign({
        }, t, {

        offset: 0,
        limit: 30,
        sort: "default",
        searchByPoolId: n,
        poolIdData: o,
        fromEnterpriseCatalog: null  ==  o ? void 0 : o.fromEnterpriseCatalog
    })
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "filterMap", {

    get: function() {

        var e = this.getCache();
        return e  &&  e.filterMap ? e.filterMap : new Map
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "searchData", {

    get: function() {

        var e, t, n = null   == =  (e = this.catalogManager)  ||  void 0   == =  e ? void 0 : e.dataManager,
        o = null  ==  n ? void 0 : n.searchProducts.bind(n),
        a = this.props.searchData,
        r = void 0   == =  a ? o : a;
        return this.isActivityPool ? null   == =  (t = null  ==  n ? void 0 : n.searchActivities)  ||  void 0   == =  t ? void 0 : t.bind(n) : r
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "showTreeControl", {

    get: function() {

        var e, t = this.props,
        n = t.catalogData,
        o = t.showTreeControl;
        return "boolean"  ==  typeof o ? o : (null   == =  (e = null  ==  n ? void 0 : n.categories)  ||  void 0   == =  e ? void 0 : e.length) > 0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "sortItems", {

    get: function() {

        var e = this.props;
        return e.selectedCategory, e.sortItems  ||  we.getSortItems({

            type: 1
        })
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "isActivityPool", {

    get: function() {

        return !!this.props.isActivity
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "isEnterprise", {

    get: function() {

        return !!this.props.isEnterprise
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "showAutoSuggestCategory", {

    get: function() {

        var e, t, n, o, a = this.props,
        r = a.catalogData,
        i = a.showAutoSuggestCategory;
        if ("boolean"  ==  typeof i) return i;
        if ((null   == =  (e = this.subMenuData)  ||  void 0   == =  e ? void 0 : e.id)   == =  B.modelLibrary) {

            if (xa.getInstance().getMenuData().find((function(e) {

                return e.id   == =  B.modelLibrary
            }))) {

            var s = null   == =  (n = null   == =  (t = this.subMenuData)  ||  void 0   == =  t ? void 0 : t.data)  ||  void 0   == =  n ? void 0 : n.find((function(e) {

                return e.id   == =  (null  ==  r ? void 0 : r.id)
            }));
        if (this.isActivityPool  ||  !s  ||  (null   == =  (o = null  ==  s ? void 0 : s.custAttr)  ||  void 0   == =  o ? void 0 : o.match("hidden_search_categorysuggest"))) return !1
    }
return !0
}
return !1
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "showSearchPicture", {

    get: function() {

        var e = this.props.showSearchPicture;
        return void 0  ! ==   e ? e : this.catalogManager.currentIsDefaultEnvironment()
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "defaultExpandCatalogTree", {

    get: function() {

        var e = this.props,
        t = e.defaultExpandCatalogTree,
        n = e.subMenuId;
        if (e.uncontrolled) return "boolean"  ==  typeof t  &&  t;
        var o = le.getCurrentExpandTree(n);
        return !!t  ||  (void 0  ! ==   o ? o : t)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "searchPlaceHolder", {

    get: function() {

        var e = this.props,
        t = e.catalogData,
        n = e.subMenuId;
        return e.placeholder  ||  (this.catalogManager.currentIsDefaultEnvironment()  &&  "modelLibrary"   == =  n  &&  "a12aa768-1d96-4a33-8cb5-4f308bf26115"  ! ==   (null  ==  t ? void 0 : t.id) ? "" + o.A.t("search.placeholder_1") + o.A.t("search.modelLibrary") + o.A.t("search.placeholder_2") : void 0)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "useDiyPlaceholder", {

    get: function() {

        var e = this.props,
        t = e.catalogData,
        n = e.subMenuId;
        return e.useDiyPlaceholder  ||  !(!this.catalogManager.currentIsDefaultEnvironment()  ||  "modelLibrary"  ! ==   n  ||  "a12aa768-1d96-4a33-8cb5-4f308bf26115"   == =  (null  ==  t ? void 0 : t.id))
    },
enumerable: !1,
configurable: !0
}),
e
}(),
pn = new Map,
hn = {

    showProductPage: !0,
    searchPictureOptions: {

        imgSearchUrl: "",
        smallImgSearchUrl: "",
        imgSearchLoc: [],
        imgWidth: 0,
        imgHeight: 0,
        allItems: !1,
        selectedSearchPictureCategoryId: ""
    }
},
fn = function(e) {

    var t,
    n = e.catalogData,
    o = e.uncontrolled,
    a = (0, l.useSelector)((function(e) {

        return e.selectMenu
    })),
r = (0, l.useDispatch)(),
c = a.selectedCategory,
d = a.menuCatalogData,
g = a.subMenuData,
u = V((0, i.useState)(hn), 2),
p = u[0],
h = u[1],
f = V((0, i.useState)(e.inSearchState  ||  !1), 2),
m = f[0],
v = f[1],
E = (0, l.useSelector)((function(e) {

    return e.resetMenuSelect.isSearchState
})),
x = xa.getInstance().CatalogManager.eventsManager.imageSearchPage;
(0, i.useEffect)((function() {

    e.inSearchState  ||  (v(E), !E  &&  r($(!1)))
}), [E]),
(0, i.useEffect)((function() {

    o  &&  w(!1)
}), [null  ==  d ? void 0 : d.id]),
(0, i.useEffect)((function() {

    pn.clear(), pn.set("sort", {

        id: "rank"
    })
}), [p.searchPictureOptions]),
(0, i.useEffect)((function() {

    h(Object.assign({
    }, hn))
}), [c.id]);
var y,
w = function(e) {

    r(J(e))
},
b = function(t) {

    var n = e.searchData;
    return "customedRender"   == =  (null  ==  d ? void 0 : d.source)  &&  function(e) {

        (null  ==  d ? void 0 : d.id)   == =  (null  ==  c ? void 0 : c.id) ? Object.assign(e, {

            poolIds: [],
            rootId: null  ==  d ? void 0 : d.rootId,
            searchByPoolId: !1
        }): Object.assign(e, {

        rootId: void 0,
        poolIdData: c,
        searchByPoolId: !0
    }),
e.searchText = e.text
}(t),
n
};
if (null   == =  (t = null  ==  c ? void 0 : c.categoryTypes)  ||  void 0   == =  t ? void 0 : t.includes(At.Color)) {

    var _ = (y = new un(e)).build();
    return s().createElement(gn, I({

        catalogData: n,
        defaultExpandCatalogTree: y.defaultExpandCatalogTree,
        setPageData: h,
        selectedCategory: c,
        inSearchState: m
    }, _))
}
return e.searchPictureOptions  &&  !e.showProductPage ? s().createElement(x, {

    onBack: e.headerBackClick ? e.headerBackClick : function() {

        return h({

            showProductPage: !0
        })
},
imgData: e.searchPictureOptions
}) : p.showProductPage ? (_ = (y = new un(e)).build(), "customedRender"   == =  (null  ==  d ? void 0 : d.source) ? s().createElement(sn, I({

setPageData: h
}, _, {

handleRefresh: function(t) {

    var n = e.config,
    o = Object.assign({
    }, n, {

    rootId: null  ==  d ? void 0 : d.rootId,
    poolIds: []
});
return r(Y({

    selectedCategory: d
})), o
},
searchData: b,
selectedCategory: I({
}, c),
inSearchState: m,
switchSearchState: w
})) : s().createElement(sn, I({

setPageData: h
}, _, {

searchData: b,
selectedCategory: c,
inSearchState: m,
subMenuData: g,
menuCatalogData: d,
switchSearchState: w
}))) : s().createElement(x, {

onBack: function() {

    return h({

        showProductPage: !0
    })
},
imgData: p.searchPictureOptions
})
};
! function(e) {

    e.Category = "category",
    e.Group = "group"
}(Kt  ||  (Kt = {
}));
var mn,
vn = function(e) {

    var t = e.hiddenClassify,
    n = e.subMenuId,
    a = e.category,
    r = e.getFavoriteProducts,
    i = e.jumpToProductPage,
    c = e.FavGroupContainer,
    l = a.categories,
    g = "fp"   == =  HSApp.Config.TENANT,
    u = function(e) {

        i({

            type: Kt.Category,
            item: e,
            config: {

                categoriesIds: [e.id]
            }
    })
};
return s().createElement(d.OY, {

    className: "hsc-favorite-page",
    scrollYTip: !0
}, s().createElement("div", {

className: "favorites-group my-search"
}, s().createElement(ke, {

placeholder: o.A.t("catalog.search_in_myfavorites"),
notNeedAutoSuggest: !0,
notNeedHotWords: !0,
handleSearch: function(e) {

    i({

        isSearchStatus: !0,
        config: {

            text: e,
            categoriesIds: void 0
        }
})
}
})), s().createElement("div", {

className: "favorites-group my-group"
}, c  &&  s().createElement(c, {

handleClick: function(e) {

    0   == =  (null  ==  e ? void 0 : e.whetherDefault) ? (xa.getInstance().CatalogManager.updateFavIdList(), setTimeout((function() {

        i({

            type: Kt.Group,
            item: e,
            config: {

                favoritesId: e.fid
            }
    })
}), 500)) : i({

type: Kt.Group,
item: e,
config: {

    favoritesId: e.fid
}
})
}
})), !t  &&  !g  &&  s().createElement("div", {

className: "favorites-group my-categories"
}, s().createElement("div", {

className: "favorites-group-title"
}, o.A.t("catalog.my_model_classify")), l  &&  l.map((function(e, t) {

return e.id, 0   == =  t ? s().createElement("div", {

    key: t,
    className: "category-item expand"
}, s().createElement("div", {

className: "category-item-title",
onClick: function() {

    return u(e)
}
}, s().createElement("img", {

src: e.thumbnail
}), s().createElement("label", null, e.name)), s().createElement(En, {

subMenuId: n,
category: e,
handleCategoryClick: u,
getFavoriteProducts: r
})) : s().createElement("div", {

key: t,
className: "category-item",
onClick: function() {

    return u(e)
}
}, s().createElement("div", {

className: "category-item-title"
}, s().createElement("img", {

src: e.thumbnail
}), s().createElement("label", null, e.name)))
}))))
},
En = function(e) {

    var t = e.subMenuId,
    n = e.category,
    o = e.getFavoriteProducts,
    a = e.handleCategoryClick,
    r = V((0, i.useState)(!0), 2),
    c = r[0],
    l = r[1],
    d = V((0, i.useState)([]), 2),
    g = d[0],
    u = d[1],
    p = function(e) {

        var t = [null  ==  e ? void 0 : e.id];
        o  &&  o({

            categoriesIds: t,
            offset: 0,
            limit: 1
        }).then((function(e) {

        var t = [];
        e  &&  e.facetResults  &&  e.facetResults.CategoryLevelTwoEnhance  &&  (t = e.facetResults.CategoryLevelTwoEnhance, l(!1), u(t))
    })).catch((function(e) {

    l(!0)
}))
};
(0, i.useEffect)((function() {

    p(n)
}), []);
var h = function(e) {

    e.subMenuId   == =  t  &&  p(n)
};
return (0, i.useEffect)((function() {

    return Ae.getInstance().on(ge.refreshPage, h),
    function() {

        Ae.getInstance().off(ge.refreshPage, h)
    }
}), []),
s().createElement("div", {

    className: "child-items"
}, c ? s().createElement("div", null) : s().createElement("div", {

className: "items"
}, g.map((function(e, t) {

var n = e.name;
return s().createElement("span", {

    key: t,
    className: "item",
    onClick: function() {

        return a(e)
    }
}, n)
}))))
};
! function(e) {

    e.designType = "1",
    e.cityType = "2"
}(mn  ||  (mn = {
}));
var xn,
yn = function(e) {

    var t = e.item,
    n = e.topicType,
    a = e.specialTopicModelClick,
    r = V((0, i.useState)(!1), 2),
    c = r[0],
    l = r[1],
    d = xa.getInstance().CatalogManager.eventsManager.FavTopicContainer;
    return s().createElement("div", {

        className: "fav-topic-wrapper",
        onMouseEnter: function() {

            l(!0)
        },
    onMouseLeave: function() {

        l(!1)
    }
}, s().createElement("img", {

className: "img-cover",
src: t.attributes.COVER,
onClick: function() {

    return function(e) {

        e.name;
        var t = Object.assign(e, {

            topicType: n
        });
    a(t)
}(t)
}
}), n   == =  mn.designType ? s().createElement(d, {

succeededTitle: o.A.t("catalog.catalog_model_topic_fav-popup-title"),
item: t,
isShowLabel: !1,
isHover: c,
isShowHover: !0,
className: "fav-topic-list-icon"
}) : null)
},
wn = function(e) {

    var t = e.jumpToTopicPage,
    n = V((0, i.useState)([]), 2),
    o = n[0],
    a = n[1],
    r = xa.getInstance().CatalogManager,
    c = r  &&  r.dataManager,
    l = r  &&  r.eventsManager,
    g = c  &&  c.getFavTopicList.bind(c),
    u = function(e) {

        t({

            item: e,
            favTopicList: o
        })
};
return (0, i.useEffect)((function() {

    g({

        favoritesType: 4,
        limit: 30,
        offset: 0
    }).then((function(e) {

    e  &&  e.result  &&  a(e.result)
})).catch((function(e) {
}))
}), []),
s().createElement(d.OY, {

    className: "fav-topic-container",
    onScrollY: function() {

        l.listenMouseEvent({

            type: "scroll"
        })
},
scrollYTip: !0
}, o ? o.map((function(e) {

return s().createElement(yn, {

    item: e,
    topicType: mn.designType,
    specialTopicModelClick: u
})
})) : null)
},
bn = "data:image/jpeg;
base64, /9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBUODAsLDBkSEw8VHhsgHx4bHR0hJTApISMtJB0dKjkqLTEzNjY2ICg7Pzo0PjA1NjP/2wBDAQkJCQwLDBgODhgzIh0iMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzP/wgARCABQAFADAREAAhEBAxEB/8QAGgABAAMAAwAAAAAAAAAAAAAAAAYHCAECBf/EABQBAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhADEAAAAL0AAAAAAAAAABXhUAALgLCABmUhgAJmaaABjElgAImbOABn09M5BweYaCABShdYAKULrABCSDncHQnBNgAAAAAAAAAAf//EADgQAAECBAMBCg8BAAAAAAAAAAIDBQABBBEGBxIhFBcgN0FVg6Sz0ggTFSMnMTJAQkaEobLDxPD/2gAIAQEAAT8A92zXxxWYRbKNFrMAr6wysZ2LQAxvuY5586oh3I33Mc8+dUQ7kb7mOefOqIdyN9zHPPnVEO5GU+N6zFzZWouhgdfRmN1AsOsC4OcT15Wx+uiG1GhTFAPyKGxsrHdxQb29Al6tedk05WvOdr8uyVpbZznDm2VjQ4rt7ggSFWhOyic7XlO1+TZO8tspyhsbKx3cUG9vQJerXnZNOVrzna/LslaW2c5w5tlY0OK7e4IEhVoTsonO15Ttfk2TvLbKcoydevJWP0ET2I1yZIH+Q8FzVqF3WrVq77oNcyVv69UynMvvGUfGgzdN2Jxm5xoPPQ9iEZR8aDN03YnGbnGg89D2IQ2K1CDrSLUl90AuBJW9eqRSmP34OduGWxod6R0pNaS7kSk1UfguNrlGXuV+JWDGtC7OKSAUtNr12W1FO6ZBGZGV+InzFla9NQIVSNTo8346QmGkBCMt8r8RMeLKN6dQQpUabX5vx0iM9QEEZhZX4lf8a1zs3JIHS1OjRdbSUrJiEZJYZbXd3q3Sr1qrthpzSR+C5XsfB8IL5d+o/VwfB8+Y/p/28HMzAx40ZkBpVACvozIkNfsnKfrGEkc70ABEP4yj05f7cUenL/bihVHO9cDRP+MYyzwMeC2ZcapQDr6wxJfR7ISlfSPu/wD/xAAUEQEAAAAAAAAAAAAAAAAAAABg/9oACAECAQE/AEn/xAAUEQEAAAAAAAAAAAAAAAAAAABg/9oACAEDAQE/AEn/2Q == ",
_n = "data:image/jpeg;
base64, /9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAoHBwkHBgoJCAkLCwoMDxkQDw4ODx4WFxIZJCAmJSMgIyIoLTkwKCo2KyIjMkQyNjs9QEBAJjBGS0U+Sjk/QD3/2wBDAQsLCw8NDx0QEB09KSMpPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT3/wgARCABkAGQDAREAAhEBAxEB/8QAGQABAQEBAQEAAAAAAAAAAAAAAAMCAQQH/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEAMQAAAA+ugAAAAAAEzZ0AHDoABEGS50HnNGT0AAiCpE4WJFyBcAAgWBg6TOmTJ6gARMmjB6CBkwbPUADJMsec9BwAHQAROGygInAC4BM85oyXNEC4InoOgmcNEgATNA9J0GCZowWIGwDB6DoBwHQAAAAAAAAAAf/8QAMxAAAgECBAMGBQIHAAAAAAAAAQIAAxESITFRBBMgEBQzQVJxIiM0kaGBsTBAU2Fi0fD/2gAIAQEAAT8A/jvWCPYiKwYXU3HQSBqZiG4gIOh6alVg+FBEolmvUjKaDXXNTFYMARoe2ouKuAfOd2G5iLg4gAeX+umsrc0MgvKdVi+FxGUMpU+c5NRdGhasgu2kpsXQE+cb6kS4HnLjvd/+0lxv01Ph4hTvCQuZNpzF9Q+8rn5WXnKXhrG+pEairufiz2hpUwbGpKlPl2sb36eJHwg7GVTjKDcfvHoKqkgm4ha/DgbG0p5IvsJUbDxAJ8oKgFYtbIwm5J3MqOHCgDTpqJjUiJQKsCxvaEXFp3c6YsoBYWhAOovMI2EwjSwmEbDoJAFzpDxIvkLzvP8Aj+YldWNiLE9tSqQ2FNZavvMNbeCo9NgH0PRxB+V+sVmAsHtMTf1f3jE3uTc7ynWLGzCxj1Vp667RKgFYs3nBVRtDHrKmWp/tKtVai2tY3lPw19h28R4X6xKSMgJGdpyE2ldAgXCLQHHxF10EQB+IbFna8rBmawp5DQgTA3pP2iUWYX095UR1zf7yn4a+w7aqlkIGsp1wqgMDlO8rsY7c9gFESmqCywPy6zG19Z3kej8zvI9H5neR6PzKlbmLa1s4nhr7DoKg5kAzAvpH2gAGgt22EsJYSw/kP//EABQRAQAAAAAAAAAAAAAAAAAAAHD/2gAIAQIBAT8AKf/EABQRAQAAAAAAAAAAAAAAAAAAAHD/2gAIAQMBAT8AKf/Z",
Cn = function(e) {

    var t = e.item,
    n = t.totalModels,
    o = t.logo,
    a = t.shopName,
    r = t.shopType,
    c = t.isEmpty,
    l = t.ownerId,
    g = t.active,
    u = t.brandName,
    p = e.item.top4Models,
    h = V((0, i.useState)(g), 2),
    f = h[0],
    m = h[1],
    v = "fp"   == =  ie.Config.TENANT;
    if ((0, i.useEffect)((function() {

        m(g)
    }), [g]), !c  &&  p  ||  (p = new Array(4).fill({

    thumbnail: ""
})), p  &&  p.length < 4) {

var E = p.length,
x = new Array(4 - E).fill({

    thumbnail: _n
});
p = p.concat(x)
}
var y = ResourceManager.getString("products_total").replace("{
    Number
}", n),
w = xa.getInstance().CatalogManager,
b = s().createElement("div", {

    className: "fav-icon",
    onClick: function(e) {

        e.stopPropagation(), m(!f), w.getFavPlugin().handleMerchantFav(l, f, "shopCard")
    }
}, !f  &&  s().createElement(ne, {

showType: "hs_mian_shoucang",
customStyle: {

    color: "#D4D7E1",
    fontSize: "18px"
},
clickColor: "#FFB739"
}), f  &&  s().createElement(ne, {

showType: "hs_mian_shoucang",
customStyle: {

    color: "#FFB739",
    fontSize: "18px"
}
}));
return s().createElement("div", {

    className: "hsc-shop-card",
    onClick: e.onClick
}, s().createElement("div", {

className: "business-info"
}, s().createElement(lt, {

src: o  ||  bn,
errorIcon: bn
}), v ? s().createElement("div", {

className: "description"
}, s().createElement("p", {

className: "name"
}, u  ||  ""), s().createElement("p", {

className: "source"
}, s().createElement("span", null, y))) : s().createElement("div", {

className: "description"
}, s().createElement("p", {

className: "name"
}, a), s().createElement("p", {

className: "source"
}, "[", "taobao"   == =  r ? ResourceManager.getString("taobao") : ResourceManager.getString("tmall"), "]", s().createElement("span", {

className: "count"
}, y))), v ? null : s().createElement(d.m_, {

title: ResourceManager.getString("catalog_fav_merchant"),
placement: "top",
color: "dark"
}, b)), s().createElement("div", {

className: "models"
}, p  &&  p.map((function(e, t) {

return s().createElement(lt, {

    key: t,
    src: e.thumbnail,
    errorIcon: _n
})
}))))
};
! function(e) {

    e.Material = "material",
    e.Model = "model"
}(xn  ||  (xn = {
}));
var An,
Sn = "f2ebc921-291a-42c6-be8d-e6f3019672fb",
Pn = [{

        id: xn.Material,
        values: [Sn + "_001e1123-52fb-42d4-a4fe-beffcfc6749f",
            Sn + "_c7caefaf-fc4d-4e40-960c-01445f43e949",
            Sn + "_0ead8cb5-9726-4e12-9b8b-7b577fafa503"],
        get name() {

            return o.A.t("catalog.material")
        }
},
{

    id: xn.Model,
    values: [Sn + "_001e1123-52fb-42d4-a4fe-beffc201084a"],
    get name() {

        return o.A.t("catalog.3d_model")
    }
}];
! function(e) {

    e.MainPage = "mainPage",
    e.MyMerchantPage = "myMerchantPage",
    e.MerchantProductPage = "merchantProductPage",
    e.FavoritePage = "favoritePage",
    e.FavoriteProductPage = "favoriteProductPage",
    e.FavoriteTopicPage = "favoriteTopicPage",
    e.MaterialPage = "materialPage",
    e.MaterialProductPage = "materialProductPage",
    e.MerchantGroupListPage = "merchantGroupListPage",
    e.MerchantGroupDetailPage = "merchantGroupDetailPage",
    e.RecentProductPage = "recentProductPage",
    e.SpecialTopicPage = "specialTopicPage",
    e.TopicPage = "TopicPage",
    e.AiModelerPage = "aiModelerPage",
    e.AiMaterialPage = "aiMaterialPage"
}(An  ||  (An = {
}));
var In = function(e) {

    var t = e.jumpToMerchantProductPage,
    n = e.fetchMyMerchantItems,
    o = e.merchantSearchFilter,
    a = 0;
    switch (null  ==  o ? void 0 : o.filterType) {

        case xn.Material:
        a = 2;
        break;
        case xn.Model:
        a = 3;
        break;
        default:
        a = 0
    }
var r = {

    favoritesId: "",
    offset: 0,
    limit: 20,
    exclude2DOr3D: a
},
c = V((0, i.useState)([]), 2),
l = c[0],
d = c[1],
g = V((0, i.useState)(0), 2),
u = g[0],
p = g[1],
h = V((0, i.useState)(!0), 2),
f = h[0],
m = h[1],
v = V((0, i.useState)(0), 2),
E = v[0],
x = v[1],
y = xa.getInstance().CatalogManager.getFavPlugin();
(0, i.useEffect)((function() {

    m(!0), n  &&  n(r, {

        v: "3.0"
    }).then((function(e) {

    if (e  &&  e.items) {

        var t = e.items,
        n = e.total;
        t.map((function(e) {

            e.active = !0
        })), x(b()), d(t  ||  []), p(n)
} else e  &&  0   == =  e.total  &&  (x(b()), d([]), p(0))
})).catch((function(e) {
})).finally((function() {

return m(!1)
}))
}), []),
(0, i.useEffect)((function() {

    f  ||  x(b())
}), [f]),
(0, i.useEffect)((function() {

    y.initMerchantFavIds()
}), []);
var w = (0, i.useRef)(null),
b = function() {

    var e;
    return "height",
    (e = w)  &&  e.current ? e.current.getBoundingClientRect().height : 0
};
return s().createElement("div", {

    className: "hsc-my-merchant-page",
    ref: w
}, s().createElement("div", {

className: "shop-list"
}, s().createElement(ct, {

isLoading: f,
requestLimit: 20,
items: l,
itemHeight: 154,
itemWidth: 255,
getData: function(e) {

    void 0   == =  e  &&  (e = 1);
    var t = Object.assign({
    }, r, {

    offset: 20 * (e - 1)
});
return n(t, {

    v: "3.0"
}).then((function(e) {

var t = e.items;
return t  &&  t.map((function(e) {

    e.active = !0
})), t
}))
},
changeHeight: function() {

    x(b())
},
containerHeight: E,
total: u,
needLog: !0
}, (function(e) {

return e.map((function(e) {

    var n = e.id;
    return s().createElement(Cn, {

        key: n,
        item: e,
        onClick: function() {

            t(e)
        }
})
}))
}))))
},
Tn = function(e) {

    var t = e.entryText,
    n = e.title,
    a = e.filters,
    r = e.catalogData,
    c = e.jumpToFavoriteProductPage,
    l = e.jumpToMerchantProductPage,
    g = e.jumpToTopicPage,
    u = e.className,
    p = void 0   == =  u ? "" : u,
    h = e.subMenuId,
    f = e.showMerchant,
    m = void 0   == =  f  ||  f,
    v = e.hiddenClassify,
    E = void 0  ! ==   v  &&  v,
    x = e.subMenuData,
    y = (void 0   == =  x ? {
    } : x).hiddenTabs,
w = V((0, i.useState)(An.FavoritePage), 2),
b = w[0],
_ = w[1],
C = function(e) {

    e.subMenuId   == =  h  &&  _(An.FavoritePage)
};
(0, i.useEffect)((function() {

    return Ae.getInstance().on(ge.refreshPage, C),
    function() {

        Ae.getInstance().off(ge.refreshPage, C)
    }
}), []);
var A = [{

        value: An.FavoritePage,
        label: o.A.t("catalog.model")
    },
{

    value: An.MyMerchantPage,
    label: o.A.t("catalog.merchant"),
    disable: !m  ||  "fp"   == =  ie.Config.TENANT
},
{

    value: An.FavoriteTopicPage,
    label: o.A.t("catalog.specialTopic"),
    disable: "fp"   == =  ie.Config.TENANT
}];
y  &&  y.length  &&  A.forEach((function(e) {

    (null  ==  y ? void 0 : y.includes(e.value))  &&  (e.disable = !0)
}));
var S = A.filter((function(e) {

    return !e.disable
})),
P = xa.getInstance().CatalogManager,
I = P  &&  P.dataManager,
T = P  &&  P.eventsManager,
M = I  &&  I.fetchMyMerchantItems.bind(I),
F = I  &&  I.getFavoriteProducts.bind(I),
k = T  &&  T.FavGroupContainer;
return s().createElement("div", {

    className: "hsc-main-page-container " + p
}, s().createElement(Ve, {

mainTitle: t,
secondTitle: n
}), S.length > 1  &&  s().createElement("div", {

className: "page-tabs"
}, s().createElement(d.tU, {

tabs: S,
defaultValue: b,
onChange: function(e, t) {

    _(t)
}
})), b   == =  An.FavoritePage  &&  s().createElement(vn, {

hiddenClassify: E,
subMenuId: h,
category: r,
jumpToProductPage: c,
FavGroupContainer: k,
getFavoriteProducts: F
}), b   == =  An.MyMerchantPage  &&  s().createElement(In, {

jumpToMerchantProductPage: l,
fetchMyMerchantItems: M,
merchantSearchFilter: null  ==  a ? void 0 : a.merchantSearchFilter
}), b   == =  An.FavoriteTopicPage  &&  s().createElement(wn, {

jumpToTopicPage: g
}))
},
Mn = function(e) {

    var t = e.data,
    n = e.onCatalogClick,
    a = e.changeHeight,
    r = e.defaultId,
    c = V((0, i.useState)(r  ||  "all"), 2),
    l = c[0],
    d = c[1],
    g = V((0, i.useState)(!1), 2),
    u = g[0],
    p = g[1],
    h = V((0, i.useState)(!1), 2),
    f = h[0],
    m = h[1],
    v = (0, i.useRef)();
    (0, i.useEffect)((function() {

        if (v  &&  v.current) {

            var e = v.current;
            e  &&  e.clientHeight < e.scrollHeight  &&  p(!0)
        }
}), [v  &&  v.current, t]);
var E = [];
if (t) {

    var x = {

        id: "all",
        name: o.A.t("catalog.all")
    };
t.length  &&  (t.find((function(e) {

    return e.id   == =  x.id
}))  ||  t.unshift(x), t.forEach((function(e) {

var t = l   == =  e.id,
o = s().createElement("div", {

    key: e.id,
    className: "category-filter-item " + (t ? "selected" : ""),
    onClick: function() {

        ! function(e) {

            d(e.id), n(e.id)
        }(e)
}
}, e.name);
E.push(o)
})))
}
return (0, i.useEffect)((function() {

    null  ==  a  ||  a()
}), [f]),
s().createElement("div", {

    className: "hsc-catalog-filter " + (f ? " expandMoreStyle" : ""),
    ref: v
}, s().createElement("div", {

className: "hsc-catalog-filter-content"
}, E), u  &&  s().createElement("p", {

className: "see-more-mask",
onClick: function() {

    m(!f)
}
}, s().createElement("i", {

className: "arrow-divider"
}), s().createElement(ne, {

showType: "hs_xiao_shijiantou_xia",
customClass: "arrow",
customStyle: {

    fontSize: "8px",
    color: "#1c1c1c"
}
})))
},
Fn = function(e) {

    var t,
    n,
    a = e.pageHeight,
    r = e.type,
    c = e.className,
    l = e.item,
    g = e.config,
    u = e.jumpBack,
    p = e.modelSearchFilter,
    h = e.queryProducts,
    f = e.productBuilder,
    m = e.enableItemInfo,
    v = void 0   == =  m  ||  m,
    E = e.suffixHeight,
    x = e.favContainer,
    y = e.isSearchStatus,
    w = e.entryText,
    b = e.title,
    _ = e.categories,
    C = e.isShowMgt,
    A = void 0   == =  C  ||  C,
    S = e.isShowExpandBtn,
    P = void 0  ! ==   S  &&  S,
    T = e.isExpand,
    M = void 0  ! ==   T  &&  T,
    F = e.expandWidth,
    k = e.onItemClick,
    N = (0, i.useRef)(l  ||  {
    }),
D = Object.assign({
}, g, {

offset: 0,
limit: 30,
envType: (null  ==  p ? void 0 : p.envType)  ||  xa.getInstance().activeEnvironmentId,
excludeCategoryIdList: null  ==  p ? void 0 : p.excludeCategoryIdList,
hasCommission: 0
});
if ((null  ==  p ? void 0 : p.categoriesIds)  &&  Object.assign(D, {

    categoriesIds: null  ==  p ? void 0 : p.categoriesIds
}), (null  ==  p ? void 0 : p.sceneType)  &&  Object.assign(D, {

sceneType: null  ==  p ? void 0 : p.sceneType
}), "function"  ==  typeof(null  ==  p ? void 0 : p.customFilterParamsFn)) {

var B = (null  ==  p ? void 0 : p.customFilterParamsFn(_  ||  []))  ||  {
};
Object.assign(D, B)
}
var R = V((0, i.useState)(D), 2),
L = R[0],
U = R[1],
O = V((0, i.useState)({

    isProductManagerMode: !1,
    managerProductListId: []
}), 2),
z = O[0],
W = O[1],
j = z.isProductManagerMode,
Q = z.managerProductListId,
H = xa.getInstance().CatalogManager,
K = H  &&  H.dataManager,
G = K  &&  K.getFavoriteProducts.bind(K),
q = K  &&  K.requestAllGroupItems.bind(K),
Y = H.eventsManager.FavContainer,
X = V((0, i.useState)(), 2),
J = X[0],
Z = X[1];
(0, i.useEffect)((function() {

    r   == =  Kt.Group  &&  u  &&  q  &&  q().then((function(e) {

        var t = {

            fid: void 0,
            name: o.A.t("catalog.all"),
            type: 2,
            whetherDefault: 0
        };
    e.unshift(t), Z(e)
}))
}), [l]);
var $ = V((0, i.useState)(0), 2),
ee = $[0],
te = $[1],
re = V((0, i.useState)({

    isLoading: !0,
    filters: [],
    items: [],
    total: 0,
    stylerMember: !1,
    productFilters: []
}), 2),
se = re[0],
ce = re[1],
de = V((0, i.useState)(), 2),
ge = de[0],
ue = de[1],
pe = se.isLoading,
he = se.filters,
fe = se.items,
me = se.total,
ve = se.stylerMember;
(0, i.useEffect)((function() {

    Fe(D)
}), [l, g]);
var Ee = V((0, i.useState)(M), 2),
xe = Ee[0],
ye = Ee[1];
(0, i.useEffect)((function() {

    ye(M)
}), [M]);
var be = V((0, i.useState)(new Map), 2),
_e = be[0],
Ce = be[1],
Ae = (0, i.useRef)(null),
Se = (0, i.useRef)(null),
Pe = (0, i.useRef)(null),
Ie = function() {

    te(Te())
},
Te = function() {

    return le.calcHeight("height", [Ae], [Se])
},
Me = function(e) {

    var t = e.facetResults;
    return t  &&  t.CategoryLevelTwoEnhance ? t.CategoryLevelTwoEnhance : []
},
Fe = function(e, t) {

    void 0   == =  e  &&  (e = {
    }),
ce((function(e) {

    return I(I({
    }, e), {

    isLoading: !0
})
})),
W((function(e) {

    return I(I({
    }, e), {

    managerProductListId: []
})
}));
var n = Object.assign({
}, L, e);
return xa.getInstance().CatalogManager.getIndependentMode()  &&  (n = Object.assign(n, {

    categoryRank: ""
})),
De(n).then((function(e) {

    var n;
    if (t) {

        var o = t.reduce((function(t, n) {

            return t[n] = e[n], t
        }), {
    });
ce((function(e) {

    return I(I(I({
    }, e), {

    isLoading: !1
}), o)
}))
} else {

var a = e.filters,
r = e.items,
i = e.total,
s = e.stylerMember;
ce({

    isLoading: !1,
    filters: a,
    items: r,
    total: i,
    stylerMember: void 0  ! ==   s  &&  s,
    productFilters: (null   == =  (n = null  ==  e ? void 0 : e.facetResults)  ||  void 0   == =  n ? void 0 : n.attributeIds)  ||  []
})
}
Ie()
}))
},
Ne = function(e, t) {

    if (t  &&  50   == =  Q.length) d.QB.info("" + o.A.t("product.batch_action_limit_tip"));
    else {

        if (t) Q.includes(e)  ||  Q.push(e);
        else {

            var n = Q.findIndex((function(t) {

                return t   == =  e
            }));
        - 1  ! ==   n  &&  Q.splice(n, 1)
    }
W((function(e) {

    return I(I({
    }, e), {

    managerProductListId: Q.slice(0)
})
}))
}
},
De = function(e) {

    return U(e),
    we.getProducts(e, h  ||  G, f, Me)
},
Be = null   == =  (t = xa.getInstance())  ||  void 0   == =  t ? void 0 : t.CatalogManager,
Re = (null   == =  (n = null  ==  ie ? void 0 : ie.UserInfo)  ||  void 0   == =  n ? void 0 : n.hasRate)  &&  (null  ==  Be ? void 0 : Be.currentIsDefaultEnvironment()),
Le = A  &&  N.current.name  ! ==   o.A.t("catalog.all")  &&  r   == =  Kt.Group,
Ue = xe ? F  ||  664 : 280;
return s().createElement("div", {

    className: "hsc-my-product-page " + c,
    style: {

        height: a,
        width: Ue
    },
ref: Ae
}, s().createElement("div", {

ref: Se
}, s().createElement("div", {

className: "my-product-header-content"
}, y  &&  w  &&  s().createElement(Ve, {

mainTitle: w,
secondTitle: b
}), !y  &&  !j  &&  u  &&  s().createElement(ae, {

title: N.current.name,
onBack: u,
dropdownOptions: J,
onDropdownChange: function(e) {

    var t = e.fid;
    N.current = e, 0   == =  (null  ==  e ? void 0 : e.whetherDefault) ? (xa.getInstance().CatalogManager.updateFavIdList(), setTimeout((function() {

        Fe({

            favoritesId: t,
            offset: 0
        })
}), 500)) : Fe({

favoritesId: t,
offset: 0
})
},
showManagement: Le
}), s().createElement("div", {

className: "header-right-content"
}, !y  &&  !j  &&  Le  &&  s().createElement(oe, {

customClass: "manage-btn",
customStyle: {

    fontSize: "20px"
},
iconOnclick: function() {

    W((function(e) {

        return I(I({
        }, e), {

        isProductManagerMode: !0
    })
}))
},
showType: "hs_huahuxing_shezhi",
background: {

    width: "30px",
    height: "30px",
    borderRadius: "30px",
    background: "#efefef"
}
}), j  &&  s().createElement("div", {

className: "fav-product-manager"
}, s().createElement("div", {

className: "fav-cancel",
onClick: function() {

    W({

        isProductManagerMode: !1,
        managerProductListId: []
    })
}
}, s().createElement(oe, {

showType: "hs_xiao_shanchu",
customStyle: {

    fontSize: "16px"
},
background: {

    width: "30px",
    height: "30px",
    background: "#f5f5f5",
    borderRadius: "15px"
}
})), s().createElement("div", {

className: "product-management-actions" + (0   == =  Q.length ? " disable" : "")
}, s().createElement(Y, {

seekId: Q[0],
isBatchMove: !0,
idList: Q,
handleMove: function() {

    setTimeout((function() {

        Fe({

            offset: 0,
            pageNum: 1
        })
}), 500)
}
}, (function(e, t) {

return s().createElement("div", {

    onClick: e,
    className: "fav-move"
}, s().createElement(ne, {

showType: "hs_xiao_shijiantou_yidong",
customStyle: {

    fontSize: "14px"
}
}), s().createElement("span", null, o.A.t("product.move")))
})), s().createElement("div", {

onClick: function() {

    0  ! ==   Q.length  &&  d.aF.basic({

        title: o.A.t("product.delete_fav"),
        content: o.A.t("product.delete_fav_content"),
        okButtonContent: o.A.t("search.confirm"),
        cancelButtonContent: o.A.t("search.cancel"),
        enableCheckbox: !1,
        onOk: function() {

            var e = {

                sourceFavoritesId: N.current.fid,
                type: 2,
                sourceIdList: Q
            };
        K.batchCancelFav(e).then((function(e) {

            setTimeout((function() {

                Fe({

                    offset: 0,
                    pageNum: 1
                })
        }), 500)
}))
}
})
},
className: "fav-delete"
}, s().createElement(ne, {

showType: "hs_mian_shanchu",
customStyle: {

    fontSize: "14px"
}
}), s().createElement("span", null, o.A.t("search.delete"))))), P  &&  s().createElement(oe, {

customClass: "expand-btn",
customStyle: {

    fontSize: "20px"
},
iconOnclick: function() {

    xa.getInstance().CatalogManager.eventsManager.expandProductPage(!xe), ye(!xe)
},
showType: xe ? "hs_xian_suoxiao" : "hs_xian_zhankai",
background: {

    width: "30px",
    height: "30px",
    borderRadius: "30px",
    background: "#efefef"
}
}))), s().createElement("div", null, y  &&  s().createElement(s().Fragment, null, s().createElement(ke, {

placeholder: o.A.t("catalog.search_in_myfavorites"),
isInSearchState: !0,
notNeedAutoSuggest: !0,
notNeedHotWords: !0,
handleSearch: function(e) {

    return Fe({

        text: e
    })
},
backIconType: ie.Config.SEARCH_BACK_ICON_TYPE.Back,
defaultSearchKey: g.text,
handleBack: u
}))), (null  ==  p ? void 0 : p.hiddenCategoryFilter) ? "" : s().createElement(Mn, {

changeHeight: Ie,
data: he,
defaultId: ge,
onCatalogClick: function(e) {

    var t = se.filters;
    if (t.length) {

        var n = t.slice(1).map((function(e) {

            return null  ==  e ? void 0 : e.id
        })).filter((function(e) {

        return e
    })),
o = g.categoriesIds,
a = "all"   == =  e ? void 0   == =  o ? n : o : [e];
ue(e), Fe({

    categoriesIds: a,
    offset: 0
}, ["items", "total"])
}
}
}), Re  &&  s().createElement(tt, {

filterSource: {

    attributes: se.productFilters
},
isExpand: !0,
onFilterSearch: function(e) {

    Fe({

        attributeIds: null  ==  e ? void 0 : e.attributeIds,
        offset: 0
    }, ["items", "total"])
},
title: b,
filterMap: _e,
buildFiltersQueryParams: function(e) {

    return Ce(e),
    function(e) {

        var t = {
        },
    n = [];
    return e.forEach((function(e, t) {

        e  &&  ("modelSize"   == =  t ? Object.keys(e).forEach((function(t) {

            n.push(t + "_" + (null  ==  e ? void 0 : e[t]))
        })) : n.push(t + "_" + e.id))
})), t.attributeIds = n.join(", "), t.trackFilters = JSON.stringify({
}), t
}(e)
}
})), s().createElement("div", {

className: "hsc-model-container",
style: {

    height: "inherit",
    width: Ue
},
ref: Pe
}, s().createElement(ct, {

isLoading: pe,
requestLimit: 30,
items: fe,
getData: function(e) {

    void 0   == =  e  &&  (e = 1);
    var t = 30 * (e - 1),
    n = Object.assign({
    }, L, {

    offset: t,
    limit: 30,
    pageNum: e
});
return De(n).then((function(e) {

    return e.items
}))
},
containerHeight: ee,
changeHeight: Ie,
total: me,
noResultHint: o.A.t("search.default_add_to_fav"),
suffixHeight: E,
needLog: !0
}, (function(e) {

return e.map((function(e) {

    var t = e.uuid,
    n = e.id,
    o = Q.includes(n);
    return s().createElement(Xt, {

        key: t,
        item: e,
        isMyCategory: !0,
        enableItemInfo: v,
        favContainer: x,
        showCheckbox: j,
        isChecked: o,
        handleCheckBoxChange: Ne,
        stylerMember: ve,
        onItemClick: k
    })
}))
}))))
},
kn = function(e) {

    var t = e.className,
    n = e.item,
    o = e.jumpBack,
    a = e.handleAfterFav,
    r = xa.getInstance().CatalogManager,
    c = V((0, i.useState)(void 0), 2),
    l = c[0],
    d = c[1];
    (0, i.useEffect)((function() {

        u()
    }), []);
var g = function(e) {

    return r.dataManager.searchProducts(e)
},
u = function() {

    var e = {

        shopIds: n.ownerId,
        type: 0
    };
r.dataManager.getMerchantCatalog({

    data: e
}).then((function(e) {

var t = {

    categoriesIds: e.items[0].id,
    shopId: n.ownerId,
    offset: 0,
    limit: 30
},
i = r.getFavPlugin().getAllMerchantFavIds(),
s = {

    headerBackData: {

        onHeaderBack: o,
        backTitle: n.shopName
    },
title: e  &&  e.items  &&  e.items[0] ? e.items[0].name : "",
showHeaderBack: !0,
config: t,
defaultExpandCatalogTree: !0,
isExpandTree: !0,
searchData: g,
catalogData: {

    categories: e.items
},
subMenuId: "myModelLibrary",
showFavShopIcon: "fp"  ! ==   HSApp.Config.TENANT,
favShopData: {

    isShopCollected: i.includes(n.ownerId),
    ownerId: n.ownerId,
    handleAfterFav: a
},
uncontrolled: !0
};
d(s)
}))
};
return l ? s().createElement(fn, I({

    style: "hide"   == =  t ? {

        display: "none"
    } : {
}
}, l)) : s().createElement("div", {

className: "hsc-my-merchant-product-page-empty"
}, s().createElement(it, {

show: !l
}))
},
Vn = function(e) {

    function t(t) {

        var n = e.call(this, t)  ||  this;
        n.pageMap = new Map,
        n.className = "",
        n.gotoPage = function(e, t) {

            n.pageMap.set(e, t);
            var o = n.state.currentPageKey;
            return n.setState({

                currentPageKey: e
            }),
        {

            fromPage: o,
            toPage: e
        }
},
n.backtoPage = function() {

    var e = N(n.pageMap);
    e.pop();
    var t = new Map(e);
    n.pageMap = t;
    var o = N(n.pageMap.keys()),
    a = o[o.length - 1],
    r = n.state.currentPageKey;
    return n.setState({

        currentPageKey: a
    }),
{

    fromPage: r,
    toPage: a
}
},
n.getCurrentPageList = function() {

    var e,
    t,
    o = n.props.intialPageKey;
    0   == =  n.pageMap.size  &&  n.pageMap.set(o, n.getFirstPageContent());
    var a = n.state.currentPageKey,
    r = [];
    try {

        for (var i = k(n.pageMap.entries()), c = i.next(); !c.done; c = i.next()) {

            var l = V(c.value, 2),
            d = l[0],
            g = l[1],
            u = d   == =  a;
            r.push(s().createElement("div", {

                className: n.className,
                "data-key": d,
                key: d,
                style: {

                    display: u ? "block" : "none",
                    height: "100%"
                }
        }, g))
}
} catch (t) {

e = {

    error: t
}
} finally {

try {

    c  &&  !c.done  &&  (t = i.return)  &&  t.call(i)
} finally {

if (e) throw e.error
}
}
return r
};
var o = t.intialPageKey;
return n.state = {

    currentPageKey: o
},
n.backtoPage = n.backtoPage.bind(n),
n.gotoPage = n.gotoPage.bind(n),
n.getCurrentPageList = n.getCurrentPageList.bind(n),
n
}
return P(t, e),
t.prototype.render = function() {

    return this.getCurrentPageList()
},
t
}(s().Component),
Nn = function(e) {

    var t = e.pageHeight;
    e.type;
    var n = e.className,
    a = e.item,
    r = e.favTopicList,
    c = e.config,
    l = e.jumpBack,
    g = e.modelSearchFilter,
    u = e.productBuilder,
    p = e.enableItemInfo,
    h = e.suffixHeight,
    f = e.favContainer,
    m = e.categories,
    v = (0, i.useRef)(a  ||  {
    }),
E = Object.assign({
}, c, {

offset: 0,
limit: 30,
envType: (null  ==  g ? void 0 : g.envType)  ||  xa.getInstance().activeEnvironmentId,
excludeCategoryIdList: null  ==  g ? void 0 : g.excludeCategoryIdList,
hasCommission: 0
});
if ((null  ==  g ? void 0 : g.categoryId)  &&  Object.assign(E, {

    categoryId: null  ==  g ? void 0 : g.categoryId
}), "function"  ==  typeof(null  ==  g ? void 0 : g.customFilterParamsFn)) {

var x = (null  ==  g ? void 0 : g.customFilterParamsFn(m  ||  []))  ||  {
};
Object.assign(E, x)
}
var y = V((0, i.useState)(E), 2);
y[0];
var w = y[1],
b = V((0, i.useState)({

    isProductManagerMode: !1,
    managerProductListId: []
}), 2),
_ = b[0],
C = b[1],
A = _.isProductManagerMode,
S = _.managerProductListId,
P = V((0, i.useState)([]), 2);
P[0];
var T = P[1],
M = V((0, i.useState)(void 0), 2),
F = M[0];
M[1];
var k = xa.getInstance().CatalogManager,
N = k  &&  k.dataManager,
D = k.eventsManager.FavContainer,
B = V((0, i.useState)(0), 2),
R = B[0],
L = B[1],
U = V((0, i.useState)({

    isLoading: !0,
    categoryFacets: [],
    items: [],
    total: 0
}), 2),
O = U[0],
z = U[1],
W = V((0, i.useState)(), 2),
j = W[0],
Q = W[1],
H = O.isLoading,
K = O.categoryFacets,
G = O.items,
q = O.total;
(0, i.useEffect)((function() {

    te(E)
}), [a, c]);
var Y = (0, i.useRef)(null),
X = (0, i.useRef)(null),
J = (0, i.useRef)(null),
Z = function() {

    L($())
},
$ = function() {

    return le.calcHeight("height", [Y], [X])
},
ee = function(e) {

    var t = e.facetResults;
    return t  &&  t.CategoryLevelTwoEnhance ? t.CategoryLevelTwoEnhance : []
},
te = function(e, t) {

    void 0   == =  e  &&  (e = {
    }),
z((function(e) {

    return I(I({
    }, e), {

    isLoading: !0
})
})),
C((function(e) {

    return I(I({
    }, e), {

    managerProductListId: []
})
})),
T((function(e) {

    return I(I({
    }, e), {

    categoryFacets: []
})
}));
var n = v  &&  v.current  &&  v.current.poolId,
o = Object.assign({
}, e, {

poolId: n
}, F);
return ce(o).then((function(e) {

    if (t) {

        var n = t.reduce((function(t, n) {

            return t[n] = e[n], t
        }), {
    });
z((function(e) {

    return I(I(I({
    }, e), {

    isLoading: !1
}), n)
}))
} else {

var o = e.categoryFacets,
a = e.items,
r = e.total;
(null  ==  O ? void 0 : O.categoryFacets)  &&  (null  ==  O ? void 0 : O.categoryFacets.length) > 0 ? z((function(e) {

    return I(I({
    }, e), {

    isLoading: !1,
    items: a,
    total: r
})
})) : z({

isLoading: !1,
categoryFacets: o,
items: a,
total: r
})
}
Z()
}))
},
re = function() {

    C({

        isProductManagerMode: !1,
        managerProductListId: []
    })
},
ie = function(e, t) {

    if (t  &&  50   == =  S.length) d.QB.info("" + o.A.t("product.batch_action_limit_tip"));
    else {

        if (t) S.includes(e)  ||  S.push(e);
        else {

            var n = S.findIndex((function(t) {

                return t   == =  e
            }));
        - 1  ! ==   n  &&  S.splice(n, 1)
    }
C((function(e) {

    return I(I({
    }, e), {

    managerProductListId: S.slice(0)
})
}))
}
},
se = function(e) {

    return N.searchModelTopics(e)
},
ce = function(e) {

    var t = {

        poolId: a  &&  a.poolId,
        categoryId: "",
        offset: 0,
        limit: 30,
        disableAgg: !1
    },
n = e ? Object.assign(t, e) : t;
return w(n),
we.getProducts(n, se, u, ee)
},
de = xa.getInstance().CatalogManager,
ge = de  &&  de.eventsManager,
ue = ge  &&  ge.FavTopicContainer;
return s().createElement("div", {

    className: "hsc-my-product-page " + n,
    style: {

        height: t
    },
ref: Y
}, s().createElement("div", {

ref: X
}, s().createElement("div", {

className: "my-product-fav-topic-header-wrapper"
}, A ? s().createElement("div", {

className: "fav-product-manager"
}, s().createElement("div", {

className: "fav-cancel",
onClick: re
}, s().createElement(oe, {

showType: "hs_xiao_shanchu",
customStyle: {

    fontSize: "16px"
},
background: {

    width: "30px",
    height: "30px",
    background: "#f5f5f5",
    borderRadius: "15px"
}
})), s().createElement("div", {

className: "management-actions" + (0   == =  S.length ? " disable" : "")
}, s().createElement(D, {

seekId: S[0],
isBatchMove: !0,
isTopicBatchMove: !0,
idList: S,
handleMove: function() {

    re();
    var e = "all"   == =  j ? void 0 : j;
    setTimeout((function() {

        te({

            offset: 0,
            pageNum: 1,
            categoryId: e
        })
}), 500)
}
}, (function(e, t) {

return s().createElement("div", {

    onClick: e,
    className: "fav-move"
}, s().createElement(ne, {

showType: "hs_xiao_shijiantou_yidong",
customStyle: {

    fontSize: "14px"
}
}), s().createElement("span", null, " ", o.A.t("catalog.catalog_fav_group_topic_batch_move")))
})))) : s().createElement("div", {

className: "my-product-fav-topic-header"
}, l  &&  s().createElement(ae, {

title: v.current.name,
onBack: l,
dropdownOptions: r,
onDropdownChange: function(e) {

    var t = e.poolId,
    n = void 0   == =  t ? "" : t;
    v.current = e, te({

        poolId: n,
        offset: 0
    })
},
showManagement: !0,
className: "my-product-fav-topic-header-back"
}), s().createElement("div", {

className: "my-product-fav-topic-header-manage"
}, s().createElement("div", {

className: "fav-product-manager-header-label",
onClick: function() {

    C((function(e) {

        return I(I({
        }, e), {

        isProductManagerMode: !0
    })
}))
}
}, s().createElement(ne, {

showType: "hs_huahuxing_shezhi",
customStyle: {

    fontSize: "14px"
}
}), o.A.t("product.management")), s().createElement(ue, {

item: v.current,
className: "my-product-fav-icon-wrapper",
isTopicBarchMove: !0,
succeededTitle: o.A.t("catalog.catalog_model_topic_fav-popup-title")
})))), (null  ==  g ? void 0 : g.hiddenCategoryFilter) ? "" : s().createElement(Mn, {

changeHeight: Z,
data: K,
defaultId: j,
onCatalogClick: function(e) {

    if (O.categoryFacets.length) {

        var t = "all"   == =  e ? void 0 : e;
        Q(e), te({

            categoryId: t,
            offset: 0
        }, ["items", "total"])
}
}
})), s().createElement("div", {

className: "hsc-model-container",
style: {

    height: "inherit"
},
ref: J
}, s().createElement(ct, {

isLoading: H,
requestLimit: 30,
items: G,
getData: function(e) {

    void 0   == =  e  &&  (e = 1);
    var t = 30 * (e - 1),
    n = v  &&  v.current  &&  v.current.poolId,
    o = Object.assign({
    }, {

    offset: t,
    limit: 30,
    pageNum: e,
    poolId: n
});
return ce(o).then((function(e) {

    return e.items
}))
},
containerHeight: R,
changeHeight: Z,
total: q,
noResultHint: o.A.t("search.default_add_to_fav"),
suffixHeight: h,
needLog: !0
}, (function(e) {

return e.map((function(e) {

    var t = e.uuid,
    n = e.id,
    o = S.includes(n);
    return s().createElement(Xt, {

        key: t,
        item: e,
        isMyCategory: !0,
        enableItemInfo: p,
        favContainer: f,
        showCheckbox: A,
        isChecked: o,
        handleCheckBoxChange: ie
    })
}))
}))))
},
Dn = function(e) {

    function t(t) {

        var n = e.call(this, t)  ||  this;
        return n.merchantItem = {
        },
    n.className = "hsc-my-product-page-container",
    n.topicItem = {
    },
n.getFirstPageContent = function() {

    var e = n.props,
    t = e.entryText,
    o = e.title,
    a = e.hiddenClassify,
    r = e.filters,
    i = e.subMenuId,
    c = e.showMerchant,
    l = void 0   == =  c  ||  c,
    d = e.catalogData,
    g = e.subMenuData;
    return s().createElement(Tn, {

        subMenuData: g,
        hiddenClassify: a,
        entryText: t,
        title: o,
        filters: r,
        catalogData: d,
        jumpToFavoriteProductPage: n.jumpToFavoriteProductPage,
        jumpToMerchantProductPage: n.jumpToMerchantProductPage,
        jumpToTopicPage: n.jumpToTopicPage,
        subMenuId: i,
        showMerchant: l
    })
},
n.jumpToFavoriteProductPage = function(e) {

    var t = n.props,
    o = t.entryText,
    a = t.title,
    r = t.filters,
    i = t.enableItemInfo,
    c = (n.props[An.FavoriteProductPage]  ||  {
    }).productBuilder;
n.gotoPage(An.FavoriteProductPage, s().createElement(Fn, I({
}, e, {

entryText: o,
title: a,
modelSearchFilter: null  ==  r ? void 0 : r.modelSearchFilter,
productBuilder: c,
enableItemInfo: i,
jumpBack: n.backtoPage,
isShowExpandBtn: !0
})))
},
n.handleAfterFav = function(e, t) {

    var o = n.merchantItem;
    Object.assign(o, {

        active: t
    }),
n.jumpToMerchantProductPage(o)
},
n.jumpToMerchantProductPage = function(e) {

    void 0   == =  e  &&  (e = {
    }),
n.merchantItem = e,
n.gotoPage(An.MyMerchantPage, s().createElement(kn, {

    item: e,
    jumpBack: n.backtoPage,
    handleAfterFav: n.handleAfterFav
}))
},
n.jumpToTopicPage = function(e) {

    void 0   == =  e  &&  (e = {
    }),
n.topicItem = e,
n.gotoPage(An.TopicPage, s().createElement(Nn, I({
}, e, {

jumpBack: n.backtoPage
})))
},
n.jumpToFavoriteProductPage = n.jumpToFavoriteProductPage.bind(n),
n.handleAfterFav = n.handleAfterFav.bind(n),
n.jumpToMerchantProductPage = n.jumpToMerchantProductPage.bind(n),
n
}
return P(t, e),
t
}(Vn),
Bn = function(e) {

    var t = e.entryText,
    n = e.title,
    a = e.pageHeight,
    r = e.categories,
    c = e.className,
    l = e.filters,
    d = e.queryProducts,
    g = e.productBuilder,
    u = e.enableFavIcon,
    p = e.enableItemInfo,
    h = e.suffixHeight,
    f = e.favContainer,
    m = e.isShowSuffix,
    v = void 0   == =  m  ||  m,
    E = e.onItemClick,
    x = null  ==  l ? void 0 : l.modelSearchFilter,
    y = Pn.find((function(e) {

        return e.id   == =  (null  ==  x ? void 0 : x.filterType)
    })),
w = (null  ==  y ? void 0 : y.values)  ||  [],
b = (null  ==  x ? void 0 : x.limit)  ||  30,
_ = (0, i.useRef)({

    offset: 0,
    limit: b,
    envType: (null  ==  x ? void 0 : x.envType)  ||  xa.getInstance().activeEnvironmentId,
    attributeList: w,
    excludeCategoryIdList: null  ==  x ? void 0 : x.excludeCategoryIdList
}),
C = xa.getInstance().CatalogManager,
A = C  &&  C.dataManager,
S = A  &&  A.getRecentProducts.bind(A);
if ((null  ==  x ? void 0 : x.categoriesIds)  &&  Object.assign(_.current, {

    categoriesIds: null  ==  x ? void 0 : x.categoriesIds
}), (null  ==  x ? void 0 : x.sceneType)  &&  Object.assign(_.current, {

sceneType: null  ==  x ? void 0 : x.sceneType
}), "function"  ==  typeof(null  ==  x ? void 0 : x.customFilterParamsFn)) {

var P = (null  ==  x ? void 0 : x.customFilterParamsFn(r  ||  []))  ||  {
};
Object.assign(_.current, P)
}
var T = V((0, i.useState)(0), 2),
M = T[0],
F = T[1],
k = V((0, i.useState)({

    isLoading: !0,
    items: [],
    total: 0,
    stylerMember: !1
}), 2),
N = k[0],
D = k[1],
B = N.isLoading,
R = N.items,
L = N.total,
U = N.stylerMember;
(0, i.useEffect)((function() {

    D((function(e) {

        return I(I({
        }, e), {

        isLoading: !0
    })
})), K().then((function(e) {

var t = e.items,
n = e.total,
o = e.stylerMember;
D({

    isLoading: !1,
    items: t,
    total: n,
    stylerMember: void 0  ! ==   o  &&  o
}), F(Q())
}))
}), [l]);
var O = (0, i.useRef)(null),
z = (0, i.useRef)(null),
W = (0, i.useRef)(null),
j = (0, i.useRef)(null),
Q = function() {

    return le.calcHeight("height", [O], [W, z])
},
H = function(e) {

    var t = e.facetResults;
    return t  &&  t.CategoryLevelTwoEnhance ? t.CategoryLevelTwoEnhance : []
},
K = function(e) {

    return void 0   == =  e  &&  (e = _.current),
    _.current = e,
    xa.getInstance().CatalogManager.getIndependentMode()  &&  (e.categoryRank = ""),
    we.getProducts(e, d  ||  S, g, H)
},
G = v ? s().createElement("div", {

    className: "hsc-model-apply-view"
}, s().createElement("div", {

className: "hsc-catalog-divider-left"
}), s().createElement("span", {

className: "no-relative-model-text"
}, o.A.t("search.upper_limit_tip")), s().createElement("div", {

className: "hsc-catalog-divider-right"
})) : null;
return s().createElement("div", {

    className: "hsc-recent-product-page " + c,
    style: {

        height: a
    },
ref: O
}, t  &&  s().createElement("div", {

ref: z
}, s().createElement(Ve, {

mainTitle: t,
secondTitle: n
})), !(null  ==  x ? void 0 : x.filterType)  &&  s().createElement("div", {

ref: W
}, s().createElement(Mn, {

changeHeight: Q,
data: Pn,
onCatalogClick: function(e) {

    var t = Pn.find((function(t) {

        return t.id   == =  e
    }));
D((function(e) {

    return I(I({
    }, e), {

    isLoading: !0
})
})), K(I(I({
}, _.current), {

attributeList: null  ==  t ? void 0 : t.values,
offset: 0
})).then((function(e) {

var t = e.items,
n = e.total,
o = e.stylerMember;
D({

    isLoading: !1,
    items: t,
    total: n,
    stylerMember: void 0  ! ==   o  &&  o
}), F(Q())
}))
}
})), s().createElement("div", {

className: "hsc-model-container",
style: {

    height: "inherit"
},
ref: j
}, s().createElement(ct, {

isLoading: B,
requestLimit: b,
items: R,
getData: function(e) {

    void 0   == =  e  &&  (e = 1);
    var t = b * (e - 1);
    return K(I(I({
    }, _.current), {

    offset: t,
    limit: b,
    pageNum: e
})).then((function(e) {

return e.items
}))
},
changeHeight: function() {

    F(Q())
},
containerHeight: M,
total: L,
noResultHint: o.A.t("catalog.leftPanel_recent_no_results"),
suffixHeight: h,
needLog: !0,
suffixDom: G
}, (function(e) {

return e.map((function(e) {

    var t = e.uuid;
    return s().createElement(Xt, {

        key: t,
        item: e,
        isMyCategory: !0,
        enableFavIcon: u,
        enableItemInfo: p,
        favContainer: f,
        stylerMember: U,
        onItemClick: E
    })
}))
}))))
},
Rn = function(e) {

    var t,
    n,
    a,
    r = xa.getInstance().CatalogManager,
    c = e.catalogData,
    l = e.jumpToProductPage,
    d = e.entryText,
    g = e.title,
    u = e.jumpToMGListPage,
    p = c.categories,
    h = xa.getInstance().CatalogManager,
    f = h  &&  h.dataManager,
    m = h  &&  h.eventsManager,
    v = f  &&  f.getUploadUrl  &&  f.getUploadUrl(),
    E = f  &&  f.getCustomizedProducts.bind(f),
    x = f  &&  f.getUploadBenefit  &&  f.getUploadBenefit.bind(f),
    y = V((0, i.useState)({

        limit2D: 1 / 0,
        limit3D: 1 / 0
    }), 2),
w = y[0],
b = y[1],
_ = w.limit2D,
C = w.limit3D,
A = function() {

    x().then((function(e) {

        var t = e.result,
        n = t.limit2D,
        o = void 0   == =  n ? 1 / 0 : n,
        a = t.limit3D;
        b({

            limit2D: o,
            limit3D: void 0   == =  a ? 1 / 0 : a
        })
}))
},
S = V((0, i.useState)(0), 2),
P = S[0],
I = S[1],
T = V((0, i.useState)(0), 2),
M = T[0],
F = T[1],
k = (0, i.useRef)({
}),
N = V((0, i.useState)(""), 2),
D = N[0],
B = N[1];
(0, i.useEffect)((function() {

    k.current  &&  k.current.scrollWidth > k.current.offsetWidth  &&  B("multiline"), A(), E({

        offset: 0,
        limit: 1,
        category: "b2eed62d-0cd8-3d90-8516-3fef86d9bec1",
        text: "",
        processStatus: 1,
        excludeAiGenerateModel: 1
    }).then((function(e) {

    var t, n = e.total;
    I(n  ||  0), null   == =  (t = null  ==  h ? void 0 : h.eventsManager)  ||  void 0   == =  t  ||  t.listenMouseEvent({

        type: "uploaditem"
    }, {

    type: "3D"
})
})), E({

offset: 0,
limit: 1,
category: "8124f3fd-7f7a-3085-aad6-3763f66b3563",
text: "",
processStatus: 1
}).then((function(e) {

var t = e.total;
F(t)
}))
}), []);
var R = "fp"   == =  ie.Config.TENANT  &&  isFinite(_)  &&  M  >=  _,
L = "fp"   == =  ie.Config.TENANT  &&  isFinite(C)  &&  P  >=  C,
U = le.getQueryStrings(),
O = ["ihomeDecoration",
    "enterprise",
    "ihomeStore",
    "ihomeFactory",
    "ihomeXmerchant"].includes(U.env),
z = "ea"   == =  ie.Config.VERSION  &&  !O  ||  (null   == =  (t = ie.UserInfo)  ||  void 0   == =  t ? void 0 : t.hidePersonModel);
ie.Config.VERSION;
var W = [At.UploadModel2D,
    At.UploadModel3D],
j = null   == =  (n = null   == =  adskUser  ||  void 0   == =  adskUser ? void 0 : adskUser.memberInfo)  ||  void 0   == =  n ? void 0 : n.memberType,
Q = 2   == =  j  ||  3   == =  j,
H = function(e) {

    2   == =  j ? m.showMarketModal("render_master_refill_package", "mymodels_upload_limited", {

        onClose: A
    }) : 3   == =  j ? m.showMarketModal("refill_package", "mymodels_upload_limited", {

    onClose: A
}) : m.showMarketModal("render", "mymodels_upload_limited", {

onClose: A
}),
K(e)
},
K = function(e) {

    var t,
    n = null   == =  (t = xa.getInstance().EventTrackManager)  ||  void 0   == =  t ? void 0 : t.catalogLibTrack;
    n  &&  n("benefits_event", {

        from: "materialpage",
        area: e
    })
},
G = null   == =  (a = null   == =  adskUser  ||  void 0   == =  adskUser ? void 0 : adskUser.checkBenefit("whiteLabel", "hidePriceFunction"))  ||  void 0   == =  a ? void 0 : a.useful;
return s().createElement("div", {

    className: "hsc-material-page"
}, d  &&  s().createElement("div", {

className: "header " + (Q ? "refill" : "") + " " + D
}, s().createElement(Ve, {

mainTitle: d,
secondTitle: g
}), "fp"   == =  ie.Config.TENANT  &&  !G  &&  (Q ? s().createElement("div", {

ref: k,
className: "refill-package",
onClick: function() {

    return H("header_refill")
}
}, s().createElement("img", {

className: "img",
src: "data:image/svg+xml, %3c%3fxml version='1.0' standalone='no'%3f%3e%3c!DOCTYPE svg PUBLIC '-//W3C//DTD SVG 1.1//EN' 'http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd'%3e%3csvg t='1718681912837' class='icon' viewBox='0 0 1024 1024' version='1.1' xmlns='http://www.w3.org/2000/svg' p-id='8346' xmlns:xlink='http://www.w3.org/1999/xlink' width='200' height='200'%3e%3cpath d='M96.8704 260.1984l418.4064 201.0112v502.5792l-418.4064-201.0624z' fill='%23A2EAF5' p-id='8347'%3e%3c/path%3e%3cpath d='M933.632 260.1984l-418.3552 201.0112v502.5792l418.3552-201.0624z' fill='black' p-id='8348'%3e%3c/path%3e%3cpath d='M90.368 263.7824l424.9088 197.4272 418.3552-201.0112-418.3552-199.9872z' fill='%232DAABC' p-id='8349'%3e%3c/path%3e%3c/svg%3e"
}), s().createElement("span", {

className: "text"
}, o.A.t("booster_title1")), s().createElement(ne, {

showType: "hs_xian_go",
customStyle: {

    fontSize: "12px"
}
})) : s().createElement("div", {

className: "membership-flag",
onClick: function() {

    return H("header_membership")
}
}, s().createElement(ne, {

showType: "hs_zhanshi_renderingmembership_black",
customStyle: {

    color: "#1C1C1C",
    fontSize: "13px"
}
})))), !z  &&  s().createElement("div", {

className: "my-upload-btn-container"
}, s().createElement("div", {

className: "upload-btn",
onClick: function() {

    if (R  &&  L) return H("upload_2d/3d");
    var e = v  &&  v.upload;
    e  &&  window.open(e, "_blank")
}
}, s().createElement(ne, {

showType: "hs_xian_tianjia",
customClass: "icon",
customStyle: {

    fontSize: "16px"
}
}), s().createElement("span", {

className: "upload-text"
}, o.A.t("catalog.upload_material")))), s().createElement("div", {

className: "category-items"
}, p  &&  p.map((function(e) {

var t = e.name,
n = e.thumbnail,
a = e.categoryTypes;
return z  &&  (null  ==  W ? void 0 : W.some((function(e) {

    return null  ==  a ? void 0 : a.includes(e)
}))) ? s().createElement(s().Fragment, null) : s().createElement("div", {

className: "category-item",
id: (null  ==  a ? void 0 : a.includes(At.UploadModel3D)) ? "catalog-upload-3dModel" : "",
onClick: function() {

    return function(e) {

        var t, n, o;
        (null  ==  r ? void 0 : r.isMaterialEntryAccessible(e))  &&  ((null   == =  (t = e.categoryTypes)  ||  void 0   == =  t ? void 0 : t.includes(At.MyMerchantGroup)) ? u(e) : (null   == =  (n = e.categoryTypes)  ||  void 0   == =  n ? void 0 : n.includes(At.UploadModel3D)) ? l(e, (function() {

            if (L) return H("upload_3d");
            window.open(v.upload3D, "_blank")
        })) : (null   == =  (o = e.categoryTypes)  ||  void 0   == =  o ? void 0 : o.includes(At.UploadModel2D)) ? l(e, (function() {

        if (R) return H("upload_2d");
        window.open(v.upload2D, "_blank")
    })) : l(e))
}(e)
}
}, s().createElement("img", {

className: "category-image",
src: n
}), "fp"   == =  ie.Config.TENANT  &&  s().createElement(s().Fragment, null, (null  ==  a ? void 0 : a.includes(At.UploadModel3D))  &&  s().createElement("div", {

className: "data " + (Q ? "refill" : "")
}, s().createElement("div", {

className: "number"
}, P, " / ", isFinite(C) ? C : o.A.t("qty_unlimited"))), (null  ==  a ? void 0 : a.includes(At.UploadModel2D))  &&  s().createElement("div", {

className: "data " + (Q ? "refill" : "")
}, s().createElement("div", {

className: "number"
}, M, " / ", isFinite(_) ? _ : o.A.t("qty_unlimited")))), s().createElement("label", {

className: "text"
}, t))
}))))
},
Ln = function(e) {

    var t = e.className,
    n = e.category,
    a = void 0   == =  n ? {
    } : n,
r = e.jumpBack,
c = e.pageHeight,
l = e.config,
g = e.onItemClick,
u = e.handleUpload,
p = e.hideFilters,
h = a.id,
f = a.name,
m = a.categoryTypes,
v = (0, i.useRef)({
}),
E = V((0, i.useState)(0), 2),
x = E[0],
y = E[1],
w = V((0, i.useState)({

    isLoading: !0,
    items: [],
    total: 0,
    filters: [],
    originFilters: []
}), 2),
b = w[0],
_ = w[1],
C = xa.getInstance().CatalogManager,
A = C  &&  C.dataManager,
S = C  &&  C.eventsManager,
P = A  &&  A.getCustomizedProducts.bind(A),
T = A  &&  A.getUploadUrl  &&  A.getUploadUrl(),
M = function(e) {

    window.open(e, "_blank")
},
F = [{

        type: At.UploadModel3D,
        title: o.A.t("catalog.upload_model"),
        jumpFunc: function() {

            (null  ==  S ? void 0 : S.handleClickUpoladMenu)  &&  (null  ==  S  ||  S.handleClickUpoladMenu({

                type: "upload"
            })),
        u ? u() : M(T  &&  T.upload3D)
    }
},
{

    type: At.UploadModel2D,
    title: o.A.t("catalog.upload_texture"),
    jumpFunc: function() {

        u ? u() : M(T  &&  T.upload2D)
    }
},
{

    type: At.MyTile,
    title: o.A.t("catalog.upload_tile"),
    jumpFunc: function() {

        C.eventsManager.showUploadPinhuaPopup()
    }
}],
k = "",
N = !1,
D = function() {
};
F.map((function(e) {

    var t = e.type,
    n = e.title,
    o = e.jumpFunc;
    (null  ==  m ? void 0 : m.includes(t))  &&  (N = !0, k = n, D = o)
}));
var B = V((0, i.useState)(!1), 2),
R = B[0],
L = B[1],
U = function(e) {

    if (e  &&  (null  ==  e ? void 0 : e.isDeleteProductItem)) {

        var t = we.getKeyVal("infiniteLoader");
        O.current = null  ==  t ? void 0 : t.scrollTop
    }
e  &&  (null  ==  e ? void 0 : e.showRefreshIcon)  &&  L(!0),
J().finally((function() {

    L(!1)
}))
},
O = (0, i.useRef)(0);
(0, i.useEffect)((function() {

    return Ae.getInstance().on(ge.refreshMaterialProductPage, U),
    function() {

        Ae.getInstance().off(ge.refreshMaterialProductPage, U)
    }
}), []);
var z = b.isLoading,
W = b.items,
j = b.total,
Q = b.originFilters,
H = b.filters;
(0, i.useEffect)((function() {

    we.clearKeyVal("infiniteLoader"), v.current = {
    }, me.current.clear(), Ee.current = {
}, J()
}), [h, l]);
var K = (0, i.useRef)(null),
G = (0, i.useRef)(null),
q = (0, i.useRef)(null),
Y = function() {

    y(X())
},
X = function() {

    return le.calcHeight("height", [K], [G])
},
J = function(e) {

    return _((function(e) {

        return I(I({
        }, e), {

        isLoading: !0
    })
})),
$().then((function(t) {

    var n = t.items,
    o = t.total,
    a = t.attributes;
    _(e ? function(e) {

        return I(I({
        }, e), {

        items: n,
        total: o,
        filters: a,
        isLoading: !1
    })
} : function(e) {

return I(I({
}, e), {

items: n,
total: o,
originFilters: a,
filters: a,
isLoading: !1
})
}), Y()
}))
},
Z = function(e) {

    return e.isUserUpload = !0,
    we.defaultProductBuilder(e)
},
$ = function(e) {

    var t;
    void 0   == =  e  &&  (e = 1);
    var n = null   == =  (t = adskUser.checkBenefit("whiteLabel", "tilelookAgentCustomization"))  ||  void 0   == =  t ? void 0 : t.useful,
    o = I(I({

        offset: 30 * (e - 1),
        limit: 30,
        category: h,
        processStatus: 1,
        source: n ? "tilelook" : void 0
    }, l), v.current);
return we.getProducts(o, P, Z)
},
ee = function(e) {

    return e ? e.includes(At.MyTile) ? o.A.t("noResult.plugin_catalog_diytiles_noresult") : e.includes(At.MyMaterial) ? o.A.t("noResult.plugin_catalog_diypictures_noresult") : e.includes(At.MyDIY) ? o.A.t("noResult.plugin_catalog_diyceilings_noresult") : e.includes(At.MyCeiling) ? o.A.t("noResult.plugin_catalog_diy_noresult") : e.includes(At.MyFeatureWall) ? o.A.t("noResult.plugin_catalog_diyfeaturewalls_noresult") : e.includes(At.MyFixedFurniture) ? o.A.t("noResult.plugin_catalog_diyfixedfurnitures_noresult") : e.includes(At.MyPersonalizedModel) ? o.A.t("noResult.plugin_catalog_diypersonalizedmodels_noresult") : e.includes(At.MyFloor) ? o.A.t("noResult.plugin_catalog_diyfloors_noresult") : e.includes(At.MyFurniture) ? o.A.t("noResult.plugin_catalog_diyfurnitures_noresult") : e.includes(At.UploadModel)  ||  e.includes(At.UploadModel2D)  ||  e.includes(At.UploadModel3D) ? o.A.t("noResult.plugin_catalog_uploadmodels_noresult") : e.includes(At.MyGroup) ? o.A.t("noResult.plugin_catalog_mygroups_noresult") : void 0 : o.A.t("noResult.leftPanel_category_listview_default")
}(m),
te = function(e) {

    v.current = {

        text: e
    },
me.current.clear(),
Ee.current = {
},
J(),
(null  ==  S ? void 0 : S.handleClickUpoladMenu)  &&  (null  ==  S  ||  S.handleClickUpoladMenu({

    type: "search"
}))
},
re = function() {

    if ((null  ==  m ? void 0 : m.includes(At.UploadModel3D))  ||  (null  ==  m ? void 0 : m.includes(At.UploadModel2D))) return !0
},
se = "refresh_my_upload_page",
ce = localStorage.getItem(se),
de = (0, i.useRef)(null),
ue = s().createElement("div", {

    className: "refresh-container",
    onClick: function() {

        return U({

            showRefreshIcon: !0
        })
}
}, R ? s().createElement("div", {

className: "refresh-icon"
}, s().createElement("img", {

src: "data:image/gif;
base64, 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"
})) : s().createElement(oe, {

showType: "hs_icon_chongshi",
customStyle: {

    fontSize: "20px"
},
background: {

    width: "30px",
    height: "30px",
    borderRadius: "50%",
    background: "#eeeeee"
}
})),
pe = V((0, i.useState)(!1), 2),
he = pe[0],
fe = pe[1],
me = (0, i.useRef)(new Map),
ve = (0, i.useRef)(null),
Ee = (0, i.useRef)({
});
return s().createElement("div", {

    className: "hsc-my-product-page " + t,
    style: {

        height: c
    },
ref: K
}, s().createElement("div", {

ref: G,
className: "my-material-product-page-box"
}, s().createElement("div", {

className: "my-material-product-page-header"
}, r  &&  s().createElement(ae, {

title: f,
onBack: r,
rightContent: re() ? ce ? ue : s().createElement(d.m_, {

    overlayClassName: "my-upload-tool-tip",
    placement: "right",
    trigger: "new",
    title: s().createElement("div", {

        className: "tool-tip-area"
    }, s().createElement("div", {

    className: "tool-tip-title"
}, o.A.t("catalog_my_upload_refresh")), s().createElement(ne, {

showType: "hs_xian_guanbi",
iconOnclick: function() {

    var e;
    localStorage.setItem(se, "shown"), null   == =  (e = null  ==  de ? void 0 : de.current)  ||  void 0   == =  e  ||  e.close()
},
customStyle: {

    fontSize: "14px",
    color: "rgba(255, 255, 255, 0.6)"
}
})),
ref: de,
getPopupContainer: function() {

    return null  ==  G ? void 0 : G.current
}
}, ue) : s().createElement(s().Fragment, null)
}), N  &&  s().createElement("div", {

className: "my-upload-btn-container"
}, s().createElement("div", {

className: "upload-btn",
onClick: D
}, s().createElement(ne, {

customClass: "icon",
showType: "hs_xian_tianjia",
customStyle: {

    fontSize: "16px"
}
}), s().createElement("span", {

className: "upload-text"
}, k)))), re()  &&  s().createElement("div", {

className: "material my-search"
}, s().createElement(ke, {

backIconType: v.current.text  &&  ie.Config.SEARCH_BACK_ICON_TYPE.Back,
handleBack: function() {

    te("")
},
placeholder: f ? "在“" + f + "”中搜索" : "搜索",
isInSearchState: !!v.current.text,
notNeedHotWords: !0,
handleSearch: te
}), !p  &&  Q  &&  0  ! ==   Q.length  &&  s().createElement("div", {

className: "more-filter-container",
ref: ve
}, s().createElement("div", {

className: "more-filters",
onClick: function() {

    fe(!0)
}
}, s().createElement(oe, {

showType: "hs_mian_shaixuan",
customStyle: {

    fontSize: "16px",
    color: "#000"
},
background: {

    width: "24px",
    height: "20px",
    borderRadius: "50%",
    background: "#F5F5F5"
}
}), s().createElement("div", {

className: "text"
}, o.A.t("catalog.filters"))), he  &&  s().createElement(Xe, {

closeExpandPanel: function(e) {

    return fe(!1)
},
items: H,
onExpandPanelFilterClick: function(e, t) {

    e ? t ? me.current.set(e, t) : me.current.delete(e) : me.current.clear();
    var n = [],
    o = {
    };
delete v.current.minWidth, delete v.current.minHeight, delete v.current.maxWidth, delete v.current.maxHeight, me.current.forEach((function(e, t) {

    "modelSize"   == =  t ? Object.assign(o, e) : e.selectedItem  &&  "brandsAndSeries"   == =  t ? (n.push(t + "_" + e.id), n.push("attr-brand-serie_" + e.selectedItem.id)) : n.push(t + "_" + e.id)
})), Object.assign(v.current, I({

attributeIds: n
}, o)), v.current, J(!0)
},
originFilters: Q,
filterContainerRef: ve,
filterMap: me.current,
modelSizeCacheRef: Ee,
hideHeader: !0
})))), s().createElement("div", {

className: "hsc-model-container",
style: {

    height: "inherit",
    marginTop: "5px"
},
ref: q
}, s().createElement(ct, {

isLoading: z,
requestLimit: 30,
items: W,
getData: function(e) {

    return void 0   == =  e  &&  (e = 1), $(e).then((function(e) {

        return e.items
    }))
},
containerHeight: x,
changeHeight: Y,
total: j,
noResultHint: ee,
needLog: !0,
scrollTop: O.current,
fixPosition: !0,
itemHeight: 172
}, (function(e) {

return e.map((function(e) {

    var t = e.uuid;
    return s().createElement(Xt, {

        key: t,
        item: e,
        isMyCategory: !0,
        enableReportIcon: !1,
        needRenderText: !0,
        enableItemInfo: !0,
        onItemClick: g
    })
}))
}))))
},
Un = function(e) {

    var t = e.data,
    n = e.jumpBack,
    a = t.groupName,
    r = t.modelList,
    c = t.isModelComplete,
    l = (0, i.useRef)(null),
    d = (0, i.useRef)(null),
    g = V((0, i.useState)(0), 2),
    u = g[0],
    p = g[1];
    (0, i.useEffect)((function() {

        p(le.calcHeight("height", [l], [d]))
    }), []);
var h = xa.getInstance().CatalogManager,
f = null  ==  h ? void 0 : h.dataManager,
m = f.productBuilder.bind(f),
v = f.getMerchantModelList.bind(f),
E = function(e) {

    return v({

        itemId: null  ==  e ? void 0 : e.itemId
    })
},
x = f.getModelPriceById.bind(f),
y = function(e) {

    return x({

        itemId: null  ==  e ? void 0 : e.itemId
    })
};
return s().createElement("div", {

    ref: l,
    className: "hsc-merchant-group-detail-page"
}, s().createElement("div", {

ref: d
}, s().createElement(ae, {

title: a,
onBack: n
})), r  &&  r.length > 0 ? s().createElement("div", {

className: "product-list",
style: {

    height: u + "px"
}
}, r.map((function(e) {

var t = m(e);
return s().createElement(Xt, {

    item: t,
    getRelatedProductsById: E,
    getModelPriceById: y
})
})), !c  &&  s().createElement("div", {

className: "inComplete-tips"
}, o.A.t("noResult.merchant_group_list_inComplete"))) : s().createElement(rt, {

hint: o.A.t("noResult.merchant_group_no_model")
}))
},
On = function(e) {

    var t = e.data,
    n = e.onClick,
    o = t.groupName,
    a = t.thumbnail,
    r = t.itemCount;
    return s().createElement("div", {

        className: "hsc-merchant-group-card",
        onClick: function() {

            n(t)
        }
}, s().createElement("div", {

className: "logo-container"
}, s().createElement("img", {

className: "logo-img",
src: a  ||  "data:image/png;
base64, iVBORw0KGgoAAAANSUhEUgAAALAAAACwBAMAAABdmfltAAAAGFBMVEXz8/Xh4ePq6uzo6Orv7/Hx8fPl5efs7O6qdXyKAAAFaklEQVRo3u2aT5vSMBDGu9DaK+FPuVJW3StFxWtZWb0WdR+vdHHxCu4++vXdJpS3TdKkJOVk34O6mPxIp5OZyWSdVq1atWrV6r+Ve5M4F1FE+hch+4RchvyKXIh8RTKNmwevCdWscfCSMMUqx7l+V1Q9NwoJU18x5kDKGtbztqM+VA7xCKegDjglZJDS0Um1R/KqYYvb7Mk6dPSmakxHAMc67A9qiJ7zGQ/YBNhdEKre0dKbhsB/8mGzoxkHCvDDNFeoA3dJrn3uzrNqMP7rSgnOUaeFuvBPW3CYc/f4nqQ5cPA6f5OwRROm+JiUfh43AV5jAJwqsQeLA1LMNwQjdUx42wwbAHcxHPODxB7sC5uYBrntzZ0xGP7Vk26ZYP6cWIAdQshIusmxcGNwsNvttjGeoaTgjSE4ErJdxCcKM3CI+fDAkmZm4APCZq6ntATumYHXWBj0/ffCCowHF1OS9+U6tQJ7KRYGFRe+OQ8M8upFVQHCNwZjH/eVkQf/9FaZslLh7v4+qVG7DeqBu4RXX+d0VcFvUgJHRNBM43RJLTARNdQkkn2FM+6LYE/kIkcqVyaC4+oV643cqSjargRwqADr4z3AQnTz07PAHt6BAJbFYyjS+Fsqfwdra3Ak3yFLczB2SCAHBxZgLI3XwRYMv/r+96jnI3hQBnvXNLt+yhLwBGBtqeWWQ0AogJd0AT7L4DowpiFTMWKIaQhCm9OwiQqMiN6jJAjrKYDZuGX+UAowdsiIkqCY/jgWwKNTbt8AXKnj1gOWPmhqC84HeKUATsFDGzAzbsCcYvDuRQtmS2IFxg5hs2FzirEA45SDgM8yA123MRhJCBuQTfA48HtWgaxWIQP/XK0AVh1GWFKFzV0OLBfAlTUPfUTYnII3dmC2OMQGZhTfDowdwkotRKUMPNOCx/ryjdHhBMUY7PLrRMGiL9+Y9yIqZeBJxdmkF2KHas8Mt9TQyNufiuBOKfE/JHkh8KtWexPfj7NJIw1ZrDBqCtzlml4hfrYR3Ik/UydWVLhTwJvGsVZUdkof3m8uuBMO68dWZ+y0atWqprzV36Ke7xrifj3FesT7JrjfiKhBA2SfyDSsYbwp002sCH+iJiruJxivMj92DeqVP3UGh6RC8Tkv5bEiwwTvimJtv5Gi9SYoSKSdv5/8t6WySyRMEYRaUHOR0YEtahpvLPOJvXzyRHVnGWyZ2ebT6UKanfHMwuP2FAXF+9LOlVRALt6S/nMUEEPRnhvl9QOE2bJqcC8+RK+yGalvWKB+1feeUCpzCgGu0TDNrxOgrhE4EM4N2A3m4EhmCqpHO3AqeXl8ePGeIhF8u9jNYyVYdDdu+/mpeIrxWHh+ozYFeSO/204QalB6gpspVYPJdnrSNd/MDiUBZEkgFVhUcEpoXUkacokxuP8tDzuhJOYtLcBOyozsy9IQsQGzIEL/IoPn2wjxn1knuPny1gSctyXDY1niRbDFOveRgxrc59L0Q/ZZ8R5hf/JCLIZ6jKsBO+7v0y/rzKd37DPWrfAxMzoZGQfCpQbMqQDu5pZ1V0vab3rRl0JfwwDMQnB+99KVp3HvPHCIl5ffWIQVJVt6Npj1+Oif8Fxoj+lnglmgrgKj/XA2mDZQAU45cGIMzohDgJf8/jEFB/TVA+wudgVt96ZgphhgXlbgvmMDDqvBmwuBg8QWPJCDHx0LsPxiLIJHGYAVF2M4c1qAr8Qax8XvnVqAu8VKCLCeYwv2UQkVK6oZwGpJwUjl2/k0PxXuEL3swAci0cCxAKtO3yNzMJSqTt5XevDYqb/kEVfTKrUBSmflvupErD/QQ0+qFtK9Rup+d963eengrBKnVatWrVq1aqXWP8iOl88u+fuZAAAAAElFTkSuQmCC"
}), s().createElement("div", {

className: "img-background"
})), s().createElement("div", {

className: "merchant-group-name"
}, o), s().createElement("div", {

className: "merchant-number"
}, "共" + r + "件单品"))
},
zn = function(e) {

    var t = e.category,
    n = e.jumpBack,
    a = e.jumpToDetailPage,
    r = V((0, i.useState)({

        items: [],
        isLoading: !1,
        total: 0
    }), 2),
c = r[0],
l = r[1],
d = c.items,
g = c.isLoading,
u = c.total,
p = {

    pageNum: 1,
    pageSize: 20
},
h = (0, i.useRef)(p);
(0, i.useEffect)((function() {

    E(), C()
}), []);
var f = xa.getInstance().CatalogManager,
m = null  ==  f ? void 0 : f.dataManager,
v = function(e) {

    return void 0   == =  e  &&  (e = p),
    h.current = e,
    null  ==  m ? void 0 : m.getMerchantGroupList(e)
},
E = function(e) {

    return void 0   == =  e  &&  (e = p),
    l((function(e) {

        return I(I({
        }, e), {

        isLoading: !0
    })
})),
v(e).then((function(e) {

    var t = e.items,
    n = e.total;
    if (!(t  &&  t instanceof Array)) return Promise.reject("can not get item ");
    l({

        items: t,
        total: n,
        isLoading: !1
    })
})).catch((function(e) {

l((function(e) {

    return I(I({
    }, e), {

    isLoading: !1
})
}))
}))
},
x = (0, i.useRef)(null),
y = (0, i.useRef)(null),
w = V((0, i.useState)(0), 2),
b = w[0],
_ = w[1],
C = function() {

    _(le.calcHeight("height", [x], [y]))
};
return s().createElement("div", {

    ref: x,
    className: "hsc-merchant-group-list-page"
}, s().createElement("div", {

ref: y
}, s().createElement(ae, {

title: t.name,
onBack: n
})), s().createElement(ct, {

changeHeight: C,
requestLimit: 20,
isLoading: g,
items: d,
total: u,
getData: function(e) {

    return void 0   == =  e  &&  (e = 1), v(I(I({
    }, h.current), {

    pageNum: e
})).then((function(e) {

return e.items
}))
},
containerHeight: b,
itemWidth: 132,
itemHeight: 160,
noResultHint: o.A.t("noResult.no_merchant_group_list")
}, (function(e) {

return e.map((function(e) {

    var t = e.groupId;
    return s().createElement(On, {

        key: t,
        data: e,
        onClick: a
    })
}))
})))
},
Wn = function(e) {

    function t(t) {

        var n = e.call(this, t)  ||  this;
        return n.className = "hsc-material-page-container",
        n.getFirstPageContent = function() {

            return s().createElement(Rn, I({
            }, n.props, {

            jumpToProductPage: n.jumpToMaterialProductPage,
            jumpToMGListPage: n.jumpToMGListPage
        }))
},
n.jumpToMaterialProductPage = function(e, t) {

    n.gotoPage(An.MaterialProductPage, s().createElement(Ln, {

        jumpBack: n.backtoPage,
        category: e,
        handleUpload: t,
        config: {

            excludeAiGenerateModel: 1
        }
}))
},
n.jumpToMGListPage = function(e) {

    n.gotoPage(An.MerchantGroupListPage, s().createElement(zn, {

        jumpBack: n.backtoPage,
        jumpToDetailPage: n.jumpToMGDetailPage,
        category: e
    }))
},
n.jumpToMGDetailPage = function(e) {

    n.gotoPage(An.MerchantGroupDetailPage, s().createElement(Un, {

        jumpBack: n.backtoPage,
        data: e
    }))
},
n.jumpToMaterialProductPage = n.jumpToMaterialProductPage.bind(n),
n.jumpToMGListPage = n.jumpToMGListPage.bind(n),
n.jumpToMGDetailPage = n.jumpToMGDetailPage.bind(n),
n
}
return P(t, e),
t
}(Vn),
jn = function(e) {

    var t = e.subMenuData,
    n = e.isSelected,
    a = e.onHeaderClick,
    r = t.text,
    c = t.icon,
    l = V((0, i.useState)({

        trigger: null,
        title: ""
    }), 2),
g = l[0],
u = l[1],
h = V((0, i.useState)(function(e) {

    if (e.newRedDot  &&  !e.configControlRedDot) {

        var t = e.id + "_red_dot";
        return "show"  ! ==   localStorage.getItem(t)
    }
return !1
}(t)), 2),
f = h[0],
m = h[1],
v = (0, i.useRef)(null),
E = "fp"   == =  ie.Config.TENANT,
x = V((0, i.useState)(0), 2),
y = x[0],
w = x[1],
b = {

    fontSize: "28px"
};
n  &&  Object.assign(b, {

    color: "#FFFFFF"
});
var _ = (0, i.useRef)(null),
C = function() {

    var e;
    u({

        trigger: null,
        title: ""
    }),
null   == =  (e = null  ==  _ ? void 0 : _.current)  ||  void 0   == =  e  ||  e.close()
},
A = function(e) {

    return s().createElement("div", {

        className: "tool-tip-area"
    }, s().createElement("div", {

    className: "tool-tip-title"
}, e), s().createElement(ne, {

showType: "hs_xian_guanbi",
iconOnclick: C,
customStyle: {

    fontSize: "14px",
    color: "rgba(255, 255, 255, 0.3)"
}
}))
},
S = function(e) {

    if (t.newRedDot  &&  !t.configControlRedDot) {

        var n = t.id + "_red_dot";
        "show"  ! ==   localStorage.getItem(n)  &&  (f  &&  m(!1), localStorage.setItem(n, "show"))
    }! function(e, t, n) {

    if (e.configControlRedDot) {

        var o = e.id + "_red_dot_publish_time",
        a = localStorage.getItem(o);
        (!a  ||  parseInt(a) < t)  &&  (localStorage.setItem(o, String(t)), m(!1))
    }
}(t, y),
a(e),
we.setKeyVal("selectedCatalogMenu", t.id)
},
P = function(e) {

    var n,
    o = e.title,
    a = e.menuId;
    if (!e.isShow) return u({

        trigger: null,
        title: ""
    }),
void(null   == =  (n = null  ==  _ ? void 0 : _.current)  ||  void 0   == =  n  ||  n.close());
a  &&  t.id   == =  a  &&  u({

    trigger: "new",
    title: A(o)
})
};
return (0, i.useEffect)((function() {

    return t.configControlRedDot  &&  xa.getInstance().CatalogManager.getFunctionUpdateTip({

        codeList: [t.configControlRedDot]
    }).then((function(e) {

    var n, o = null   == =  (n = null  ==  e ? void 0 : e[t.configControlRedDot])  ||  void 0   == =  n ? void 0 : n.publishTime;
    o  &&  (m(function(e, t) {

        var n = e + "_red_dot_publish_time",
        o = localStorage.getItem(n);
        return !o  ||  parseInt(o) < t
    }(t.id, o)), w(o))
})), Ae.getInstance().on(ge.showMenuToolTip, P),
function() {

    Ae.getInstance().off(ge.showMenuToolTip, P)
}
}), []),
s().createElement("div", {

    className: p()({

        "hsc-menu-content": !0,
        "menu-selected": n,
        "hsc-menu-content-fp": E,
        "hsc-menu-content-ezhome": !E
    }),
onClick: function(e) {

    return S(e)
},
ref: v
}, s().createElement(d.m_, {

ref: _,
overlayClassName: "menu-tool-tip",
placement: "right",
trigger: g.trigger,
title: g.title,
getPopupContainer: function() {

    return v.current
}
}, s().createElement("div", {

className: "menu-icon"
}, s().createElement(ne, {

showType: c,
customStyle: b,
clickColor: "#FFFFFF"
}))), s().createElement("div", {

className: "menu-name"
}, o.A.t(r)), f  &&  s().createElement("div", {

className: "new-red-dot"
}))
},
Qn = function(e) {

    var t = e.item,
    n = e.onClick;
    return s().createElement("div", {

        className: "hsc-flat-item",
        onClick: function() {

            n(t)
        }
}, s().createElement("div", {

className: "name"
}, t.name))
},
Hn = function(e) {

    var t,
    n = e.data,
    o = e.needArrow,
    a = e.arrowTop,
    r = e.searchProducts,
    c = e.onMouseEnter,
    l = e.onMouseLeave;
    if ((0, i.useEffect)((function() {

        if (o  &&  a) {

            var e = document.getElementsByClassName("catalog-panel-arrow");
            e  &&  e[0]  &&  (e[0].style.top = a + "px")
        }
}), [a]), !n  ||  !n.categories  ||  0   == =  n.categories.length) return null;
var g,
u = function(e) {

    !e.children  &&  e.categories  &&  Object.assign(e, {

        children: e.categories
    }),
r(e)
},
p = function(e, t) {

    void 0   == =  t  &&  (t = "firstpath");
    var n = [];
    return e.map((function(e) {

        var o = t + "/" + e.id,
        a = e.id ? String(e.id) : e.id,
        r = {

            key: a,
            title: e.name,
            id: a,
            name: e.name,
            icon: e.thumbnail,
            disabled: e.disableClick,
            poolId: e.poolId,
            path: o,
            poolType: e.type,
            attributes: e.attributes,
            children: e.categories  &&  e.categories.length > 0 ? p(e.categories, o) : []
        };
    n.push(r)
})),
n
},
h = ie.Config.CATALOG_PANEL_SHOW_TYPE_ENUM.FlatCategory;
g = n,
_e.getCategoryNodeLevel(g)  >=  4  &&  (h = ie.Config.CATALOG_PANEL_SHOW_TYPE_ENUM.Tree);
var f = s().createElement(s().Fragment, null);
h   == =  ie.Config.CATALOG_PANEL_SHOW_TYPE_ENUM.FlatCategory ? f = s().createElement(tn, {

    data: n,
    onClick: u
}) : h   == =  ie.Config.CATALOG_PANEL_SHOW_TYPE_ENUM.Tree ? f = s().createElement(on, {

data: function(e, t) {

    return t ? le.buildAllTreeData(e) : p(e)
}(n.categories, null   == =  (t = null  ==  e ? void 0 : e.data)  ||  void 0   == =  t ? void 0 : t.fromEnterpriseCatalog),
onClick: u,
type: "panel"
}) : h   == =  ie.Config.CATALOG_PANEL_SHOW_TYPE_ENUM.Flat  &&  (f = n.categories  &&  n.categories.map((function(e) {

return s().createElement(Qn, {

    item: e,
    onClick: u
})
})));
var m = "fp"   == =  ie.Config.TENANT ? "hsc-catalog-panel-scroll-fp" : "hsc-catalog-panel-scroll-ezhome";
return s().createElement(d.OY, {

    className: "hsc-catalog-panel-scroll " + m,
    scrollYTip: !0,
    onMouseEnter: c,
    onMouseLeave: l
}, s().createElement("div", {

className: "hsc-catalog-panel-container",
id: "catalog-panel-container"
}, o  &&  s().createElement("div", {

className: "catalog-panel-arrow"
}, s().createElement("img", {

src: "data:image/svg+xml, %3c%3fxml version='1.0' encoding='UTF-8'%3f%3e%3csvg width='7px' height='18px' viewBox='0 0 7 18' version='1.1' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink'%3e %3ctitle%3e%e5%bd%a2%e7%8a%b6%e7%bb%93%e5%90%88%3c/title%3e %3cg id='%e7%bb%88%e7%a8%bf' stroke='none' stroke-width='1' fill='none' fill-rule='evenodd'%3e %3cpath d='M0.757772044%2c10.9930915 L6.98613514%2c18 L6.98613514%2c18 L6.98613514%2c0 L0.757772044%2c7.00690848 C-0.252590681%2c8.14356655 -0.252590681%2c9.85643345 0.757772044%2c10.9930915 Z' id='%e5%bd%a2%e7%8a%b6%e7%bb%93%e5%90%88' fill='white'%3e%3c/path%3e %3c/g%3e%3c/svg%3e"
})), f))
},
Kn = function(e) {

    var t = e.data,
    n = e.index,
    o = e.selectIndex,
    a = e.onItemClick,
    r = e.onMouseEnter,
    c = e.onMouseLeave,
    l = t.cornerIcon,
    g = void 0   == =  l ? {
    } : l,
u = t.dot,
h = g.checkMenuStatus,
f = !h  ||  h(),
m = (0, i.useRef)(null),
v = V((0, i.useState)({

    trigger: null,
    title: ""
}), 2),
E = v[0],
x = v[1],
y = (0, i.useRef)(null),
w = (0, i.useRef)(null),
b = function(e) {

    var n,
    o = e.title,
    a = e.menuId;
    if (!e.isShow) return x({

        trigger: null,
        title: ""
    }),
void(null   == =  (n = null  ==  y ? void 0 : y.current)  ||  void 0   == =  n  ||  n.close());
t.id   == =  a  &&  x({

    trigger: "new",
    title: C(o)
})
};
(0, i.useEffect)((function() {

    return Ae.getInstance().on(ge.showMenuToolTip, b),
    function() {

        Ae.getInstance().off(ge.showMenuToolTip, b)
    }
}), []);
var _ = function() {

    var e;
    x({

        trigger: null,
        title: ""
    }),
localStorage.setItem("homepage_move_tip", "shown"),
null   == =  (e = null  ==  y ? void 0 : y.current)  ||  void 0   == =  e  ||  e.close()
},
C = function(e) {

    return s().createElement("div", {

        className: "tool-tip-area"
    }, s().createElement("div", {

    className: "tool-tip-title"
}, e), s().createElement(ne, {

showType: "hs_xian_guanbi",
iconOnclick: _,
customStyle: {

    fontSize: "14px",
    color: "rgba(255, 255, 255, 0.3)"
}
}))
},
A = V((0, i.useState)(!1), 2),
S = A[0],
P = A[1];
(0, i.useEffect)((function() {

    var e, t;
    m.current  &&  w.current  &&  (null   == =  (e = m.current)  ||  void 0   == =  e ? void 0 : e.clientWidth) > (null   == =  (t = w.current)  ||  void 0   == =  t ? void 0 : t.clientWidth)  &&  P(!0)
}), [t.name]);
var I = "sub-item-dot-" + t.id + "-" + ((null  ==  u ? void 0 : u.id)  ||  ""),
T = V((0, i.useState)((function() {

    return !!localStorage.getItem(I)
})), 2),
M = T[0],
F = T[1];
return s().createElement("div", {

    ref: w,
    className: "hsc-menu-item-container"
}, s().createElement(d.m_, {

ref: y,
overlayClassName: "category-tool-tip",
placement: "right",
trigger: E.trigger,
title: E.title,
getPopupContainer: function() {

    return w  &&  w.current
}
}, s().createElement("div", {

className: p()({

    "submenu-item": !0,
    selected: n   == =  o,
    "submenu-item-scroll": S
}),
onClick: function(e) {

    u  &&  (localStorage.setItem(I, "true"), F(!0)), a(e, n, t)
},
onMouseEnter: function() {

    return r(!0, n, m)
},
onMouseLeave: function() {

    return c()
},
key: t.id,
ref: m
}, t.name)), g.src  &&  f  &&  s().createElement("img", {

className: "corner-icon-in-menu",
src: g.src,
style: g.style
}), !!u  &&  !M  &&  s().createElement("div", {

className: "submenu-item-hot",
style: (null  ==  u ? void 0 : u.style)  ||  {
}
}))
},
Gn = function(e) {

    var t,
    n = e.selectIndex,
    o = e.onItemClick,
    a = e.data,
    r = e.subMenuData,
    c = e.onClick,
    l = e.disableCategoryPanel,
    d = V((0, i.useState)(0), 2),
    g = d[0],
    u = d[1],
    p = V((0, i.useState)(!1), 2),
    h = p[0],
    f = p[1],
    m = V((0, i.useState)(205), 2),
    v = m[0],
    E = m[1],
    x = le.getCurrentExpandTree(r.id),
    y = function(e, n, o) {

        if (o  &&  o.current) {

            var a = o.current.getBoundingClientRect().top;
            E(a)
        }
    clearTimeout(t),
    u(n);
    var i = (null  ==  r ? void 0 : r.data)  &&  (null  ==  r ? void 0 : r.data[n]);
    i  &&  "a12aa768-1d96-4a33-8cb5-4f308bf26115"   == =  (null  ==  i ? void 0 : i.id) ? f(!1) : f(e)
},
w = function() {

    t = setTimeout((function() {

        f(!1)
    }), 200)
},
b = function(e, t, a) {

    var i = function() {

        var n,
        a = null   == =  (n = xa.getInstance().EventTrackManager)  ||  void 0   == =  n ? void 0 : n.catalogLibTrack;
        a  &&  a("click_the_menu", {

            menuName: r.text,
            openCatalogType: 0
        }),
    o(e, t),
    f(!1)
};
(null  ==  a ? void 0 : a.beforeClickActive)  &&  t  ! ==   n ? null  ==  a  ||  a.beforeClickActive(i) : i()
};
return s().createElement("div", {

    className: "hsc-menu-items-content"
}, a  &&  a.map((function(e, t) {

return s().createElement(Kn, {

    key: e.id,
    data: e,
    index: t,
    selectIndex: n,
    onMouseEnter: y,
    onMouseLeave: w,
    onItemClick: b
})
})), !l  &&  h  &&  (n  ! ==   g  ||  !x)  &&  s().createElement(Hn, {

data: a[g],
needArrow: !0,
arrowTop: v,
searchProducts: function(e) {

    var t, n = null   == =  (t = xa.getInstance().EventTrackManager)  ||  void 0   == =  t ? void 0 : t.catalogLibTrack;
    n  &&  n("click_the_menu", {

        menuName: r.text,
        openCatalogType: 1
    }), f(!1), c(e, g)
},
onMouseEnter: function() {

    clearTimeout(t), t = null
},
onMouseLeave: w
}))
},
qn = function(e) {

    var t = (0, l.useDispatch)(),
    n = e.index,
    a = e.subMenuData,
    r = e.isSelected,
    c = e.wrapClassName,
    d = void 0   == =  c ? "" : c,
    g = a.selectCategoryIndex,
    u = a.data,
    h = a.filters,
    f = a.params,
    m = a.disableCategoryPanel,
    v = a.checkMenuStatus,
    E = a.disableGetCategoryTree,
    x = a.id,
    y = xa.getInstance(),
    w = y.CatalogManager,
    b = null  ==  w ? void 0 : w.eventsManager,
    _ = y.EventTrackManager,
    C = V((0, i.useState)(v  &&  v()), 2),
    A = C[0],
    S = C[1],
    P = V((0, i.useState)(g  ||  0), 2),
    M = P[0],
    F = P[1],
    k = V((0, i.useState)(!0), 2),
    D = k[0],
    R = k[1],
    U = V((0, i.useState)(u), 2),
    O = U[0],
    z = U[1],
    W = V((0, i.useState)(O[M]), 2),
    j = W[0],
    Q = W[1],
    H = V((0, i.useState)(!1), 2),
    K = H[0],
    G = H[1],
    q = (0, i.useRef)(),
    X = (0, i.useRef)(!1),
    Z = (0, l.useSelector)((function(e) {

        return e.resetMenuSelect.isSearchState
    })),
$ = (0, l.useSelector)((function(e) {

    var t;
    return null   == =  (t = e.showSubMenuItemSelectedState)  ||  void 0   == =  t ? void 0 : t.selectedState
}));
(0, i.useEffect)((function() {

    Z ? w.currentIsDefaultEnvironment()  &&  "modelLibrary"   == =  (null  ==  a ? void 0 : a.id)  &&  r  &&  R(!!$) : R(!0)
}), [Z, $]),
(0, i.useEffect)((function() {

    return Ae.getInstance().on(ge.showSubMenuItemSelectedState, ee),
    function() {

        Ae.getInstance().off(ge.showSubMenuItemSelectedState, ee)
    }
}), []);
var ee = function(e) {

    R(e)
},
te = function(o) {

    var i;
    if (w.updateFavIdList(), y.curExpandModel) {

        var s = a.data[M];
        w.onHeaderClick({

            menuData: a,
            selectIndex: M
        }),
    o  &&  (null  ==  b  ||  b.listenMouseEvent(o, {

        subMenu: a,
        selectCategory: s
    })),
w.eventsManager.expandProductPage(!1);
var c = {

    index: 0,
    path: []
};
a.data  &&  le.getCategoriesById(a.id, a.data, c),
null   == =  (i = null  ==  _ ? void 0 : _.signalCatalogToLog)  ||  void 0   == =  i  ||  i.call(_, {

    logType: "category",
    subMenuData: a,
    categoryId: a.id,
    name: a.text,
    selectedPath: c
}),
Ae.getInstance().trigger(ge.refreshPage, {

    subMenuId: a.id
}),
a.data.length  <=  0  ||  (r ? (oe(o, 0), t(J(!1))) : (me(), e.onHeaderClick(n)), X.current = !0)
}
},
oe = function(e, t, n, o, r) {

    var i;
    void 0   == =  n  &&  (n = O),
    void 0   == =  o  &&  (o = !0),
    null  ==  e  ||  e.stopPropagation(),
    o  &&  me(),
    X.current = !1,
    we.clearCacheSearchDataByKeys("search", a.id),
    F(t);
    var s = n[t];
    if (s) {

        e  &&  (null  ==  b  ||  b.listenMouseEvent(e, {

            selectCategory: s
        }));
    var c = {

        index: 0,
        path: []
    };
!("enterpriseModelLibrary"   == =  (null  ==  a ? void 0 : a.id))  &&  a.data  &&  le.getCategoriesById(s.id, a.data, c),
o  &&  (null   == =  (i = null  ==  _ ? void 0 : _.signalCatalogToLog)  ||  void 0   == =  i  ||  i.call(_, {

    logType: "category",
    subMenuData: a,
    categoryId: s.id,
    name: s.name,
    selectedPath: c
})),
y.updateMenuData(Object.assign(a, {

    selectCategoryId: null  ==  s ? void 0 : s.id,
    selectCategoryIndex: t,
    value: r
})),
Q(Object.assign({
}, s))
}
},
ae = function() {

    G(!1)
},
re = (0, i.useRef)({
}),
se = V((0, i.useState)(re.current.refreshNum), 2),
ce = se[0],
de = se[1];
(0, i.useEffect)((function() {

    if (r) {

        var e = Object.assign({
        }, j);
    t(Y(I({

        subMenuData: a,
        menuCatalogData: O[M],
        defaultExpandCatalogTree: _e.isActivityPool(j),
        selectedCategory: e
    }, re.current))), 0   == =  M  &&  (re.current = {

    poolId: void 0
}), X.current  ||  t(J(!1))
}! function() {

var e;
"modelLibrary"   == =  (null  ==  a ? void 0 : a.id)  &&  (null  ==  a ? void 0 : a.isSelected)  &&  "a12aa768-1d96-4a33-8cb5-4f308bf26115"   == =  (null  ==  j ? void 0 : j.id)  &&  (null   == =  (e = null  ==  _ ? void 0 : _.signalCatalogToUserTrackLogger)  ||  void 0   == =  e  ||  e.call(_, {

    activeSection: "catalog",
    activeSectionName: "公共库-推荐",
    description: "点击目录：公共库-推荐",
    clicksRatio: {

        id: "HomeML",
        name: "目录：公共库-推荐"
    },
actionType: "catalog.model.homepage"
}))
}()
}), [r, j, O.length, ce]),
(0, i.useEffect)((function() {

    var e, t;
    w.currentIsDefaultEnvironment()  ||  (ue(), (null   == =  (e = null  ==  ie ? void 0 : ie.UserInfo)  ||  void 0   == =  e ? void 0 : e.isEnterprise)  &&  ("customedRender"   == =  (null   == =  (t = null  ==  u ? void 0 : u[0])  ||  void 0   == =  t ? void 0 : t.source) ? pe() : he())), Ae.getInstance().on(ge.getCategoryTree, (function(e) {

        var t, n, o = a.id,
        r = a.data;
        (null  ==  e ? void 0 : e.menuId)  &&  e.menuId  ! ==   o  ||  ((null  ==  e ? void 0 : e.data) ? fe(null  ==  e ? void 0 : e.data) : (ue(), (null   == =  (t = null  ==  ie ? void 0 : ie.UserInfo)  ||  void 0   == =  t ? void 0 : t.isEnterprise)  &&  ("customedRender"   == =  (null   == =  (n = null  ==  r ? void 0 : r[0])  ||  void 0   == =  n ? void 0 : n.source) ? pe() : he())))
    }))
}), []);
var ue = function() {

    f  &&  f.treeId  &&  !E  &&  (null  ==  w  ||  w.getCategoryTree(f, (null  ==  h ? void 0 : h.categoryTreeFilter)  ||  h).then((function(e) {

        if ("modelLibrary"   == =  a.id) {

            var t = ["f54458f8-4ad6-4450-a55e-93880350a9f8", "d2e946e1-f88d-49e9-aa33-8aca57929222", "863b75b9-e55d-4aa2-ab4c-44fe4b8b7288"];
            e = e.filter((function(e) {

                return -1   == =  (null  ==  t ? void 0 : t.indexOf(null  ==  e ? void 0 : e.id))
            }))
    }
fe(e)
}))),
v  &&  S(v())
},
pe = function() {

    var e;
    null   == =  (e = null  ==  w ? void 0 : w.dataManager)  ||  void 0   == =  e  ||  e.getCustomedRenderEnterPrisePoolList({

        type: "default"
    }).then((function(e) {

    var t = e.result,
    n = [{

            id: null  ==  t ? void 0 : t.type,
            categories: t.categories,
            disableClick: !0,
            poolId: null  ==  t ? void 0 : t.poolId,
            poolName: t.name,
            rootId: t.id,
            fromEnterpriseCatalog: !0,
            source: "customedRender"
        }];
fe(n), we.setKeyVal("enterpriseModelLibrary", n)
}))
},
he = function() {

    var e;
    if ("enterpriseModelLibrary"   == =  a.id) return "fp"  ! ==   ie.Config.TENANT ? null   == =  (e = null  ==  w ? void 0 : w.dataManager)  ||  void 0   == =  e ? void 0 : e.getEnterpriseList().then((function(e) {

        var t, n, o, a, r = null  ==  e ? void 0 : e.result,
        i = r  &&  (null   == =  (t = r[0])  ||  void 0   == =  t ? void 0 : t.poolId),
        s = r  &&  (null   == =  (n = r[0])  ||  void 0   == =  n ? void 0 : n.name),
        c = [];
        null   == =  (o = null  ==  w ? void 0 : w.dataManager)  ||  void 0   == =  o  ||  o.getEnterpriseFolderList().then((function(e) {

            var t = null  ==  e ? void 0 : e.result;
            if (a = t.find((function(e) {

                return "hardcover_params_backdrop"   == =  e.type
            })), Array.isArray(t)) return c = t  ||  [], t.map((function(e) {

            if ("hardcover_params_backdrop"  ! ==   (null  ==  e ? void 0 : e.type)) {

                var t = Object.assign({

                    type: null  ==  e ? void 0 : e.type
                }, {

                poolId: i,
                sceneType: "",
                envType: xa.getInstance().activeEnvironmentId
            });
        return w.dataManager.getEnterpriseFolders(t)
    }
}))
})).then((function(e) {

if (Array.isArray(e)) return Promise.all(e).then((function(e) {

    return e.map((function(e) {

        return e  &&  e.result  &&  e.result[0]
    })).filter((function(e) {

    return e
}))
}))
})).then((function(e) {

var t = e.map((function(e) {

    var t = c.find((function(t) {

        return (null  ==  t ? void 0 : t.type)   == =  (null  ==  e ? void 0 : e.type)
    }));
if ((null  ==  t ? void 0 : t.type)  &&  (null  ==  t ? void 0 : t.type.includes("hardcover_params_backdrop"))) {

    var n = {

        name: null  ==  t ? void 0 : t.name,
        id: null  ==  t ? void 0 : t.type,
        categories: e.categories
    };
return {

    name: null  ==  a ? void 0 : a.name,
    id: null  ==  a ? void 0 : a.type,
    categories: [n],
    disableClick: !0,
    poolId: (null  ==  e ? void 0 : e.poolId)  ||  i,
    poolName: s,
    fromEnterpriseCatalog: !0
}
}
return {

    name: null  ==  t ? void 0 : t.name,
    id: null  ==  t ? void 0 : t.type,
    categories: e.categories,
    disableClick: !0,
    poolId: (null  ==  e ? void 0 : e.poolId)  ||  i,
    poolName: s,
    fromEnterpriseCatalog: !0
}
}));
fe(t), we.setKeyVal("enterpriseModelLibrary", t)
}))
})) : null  ==  w ? void 0 : w.dataManager.getTeamBrandList({

data: {

    offset: 0,
    limit: 10
}
}).then((function(e) {

var t;
e.data, (null   == =  (t = null  ==  e ? void 0 : e.data)  ||  void 0   == =  t ? void 0 : t.length) > 0  &&  fe(N(a.data, [{

        id: L.teamBrandPage,
        name: o.A.t("product.brand")
    }]))
})).catch((function(e) {
}))
},
fe = function(e) {

    Array.isArray(e)  &&  e.length > 0  &&  (Object.assign(a, {

        data: e
    }), z(a.data), oe(void 0, a.selectCategoryIndex  ||  0, a.data, !1))
};
(0, i.useEffect)((function() {

    if (r  &&  q) {

        var e = q.current;
        e  &&  e.clientHeight < e.scrollHeight  &&  G(!0)
    }
}), [r, O]),
(0, i.useEffect)((function() {

    return q  &&  q.current  &&  q.current.addEventListener("scroll", ae),
    function() {

        return q.current.removeEventListener("scroll", ae)
    }
}), []),
(0, i.useEffect)((function() {

    "cabinet_style"   == =  a.id  &&  Ae.getInstance().on(ge.refreshCabinetStyleCatalog, (function(e) {

        F(e.selectedIndex), Q(e.selectedCategory)
    })), Ae.getInstance().on(ge.showPageById, (function(o) {

    Ae.getInstance().trigger(ge.showPage, {

        isShow: !0
    });
var r = o.categoryId;
o.config;
var i = o.menuId;
o.isOpenCategory;
var s = o.custAttr,
c = T(o, ["categoryId", "config", "menuId", "isOpenCategory", "custAttr"]);
re.current = c;
var l = a.data;
if (!(i  ! ==   a.id  ||  l.length  <=  0)) {

    var d = {

        index: 0,
        path: []
    };
if (le.getCategoriesById(r, l, d, s), d.index > -1  &&  y.updateMenuData(Object.assign(a, {

    selectCategoryId: l[d.index].id,
    selectCategoryIndex: d.index
})), e.onHeaderClick(n), null  ==  b  ||  b.listenMouseEvent({

type: "click"
}, {

subMenu: a,
selectCategory: a.data[n]
}), de(null  ==  c ? void 0 : c.refreshNum), "enterpriseModelLibrary"  ! ==   i) {

F(d.index);
var g = d.path.pop();
Q(g), t(Y({

    selectedCategory: Object.assign({
    }, g)
}))
}
}
})), Ae.getInstance().on(ge.showEnterprisePageById, (function(e) {

var t = e.index,
n = e.enterpriseData,
o = e.menuId;
if (a.id   == =  o) {

    var r = a.data,
    i = void 0   == =  r ? [] : r;
    y.updateMenuData(Object.assign(a, {

        selectCategoryId: i[t].id,
        selectCategoryIndex: t
    })), F(t), Q(n), y.updateMenuData(Object.assign(a, {

    selectCategoryId: null  ==  n ? void 0 : n.id,
    selectCategoryIndex: t
}))
}
}))
}), []);
var me = function() {

    Ae.getInstance().trigger(ge.showPage, {

        isShow: !0
    })
},
ve = w.submenuItemsLimit ? 28 * w.submenuItemsLimit + 10 : 290,
Ee = "fp"   == =  ie.Config.TENANT ? "hsc-sub-menu-container-fp" : "hsc-sub-menu-container-global";
return Ee = Ee + " " + d,
s().createElement("div", {

    className: p()(x, "hsc-sub-menu-container " + Ee, {

        "hsc-sub-menu-hide": A
    })
}, (0, i.useMemo)((function() {

return s().createElement(jn, {

    subMenuData: a,
    isSelected: r,
    onHeaderClick: te
})
}), [r]), s().createElement("div", {

className: r  &&  O.length > 1 ? "sub-menu" : "sub-menu sub-menu-hide"
}, s().createElement("div", {

className: "pre-sub-menu-divider"
}), s().createElement("div", {

className: "sub-menu-items",
ref: q,
style: {

    maxHeight: ve
}
}, s().createElement(Gn, {

data: O,
subMenuData: a,
onItemClick: oe,
selectIndex: D ? M : -1,
onClick: function(e, t) {

    var n, o, r, i, s;
    null  ==  b  ||  b.listenMouseEvent({

        type: "click"
    }, {

    selectCategory: e
}), X.current = !1;
var c = {

    index: 0,
    path: []
};
a.data  &&  le.getCategoriesById(e.id, a.data, c), null   == =  (n = null  ==  _ ? void 0 : _.signalCatalogToLog)  ||  void 0   == =  n  ||  n.call(_, {

    logType: "category",
    subMenuData: a,
    categoryId: e.id,
    name: e.name,
    selectedPath: c
});
var l = (null  ==  a ? void 0 : a.id)   == =  B.modelLibrary  &&  (null   == =  (r = null   == =  (o = null  ==  a ? void 0 : a.data)  ||  void 0   == =  o ? void 0 : o[t])  ||  void 0   == =  r ? void 0 : r.id) ? null   == =  (s = null   == =  (i = null  ==  a ? void 0 : a.data)  ||  void 0   == =  i ? void 0 : i[t])  ||  void 0   == =  s ? void 0 : s.id : e.id;
y.updateMenuData(Object.assign(a, {

    selectCategoryId: l,
    selectCategoryIndex: t
})), F(t);
var d = _e.getDefaultSubCategory(e);
Q(d  ||  e)
},
disableCategoryPanel: m
})), K  &&  s().createElement("div", {

className: "load-more-mask"
}, s().createElement(ne, {

showType: "hs_xiao_shuangjiantou_xia",
customClass: "arrow",
customStyle: {

    fontSize: "12px"
}
})), s().createElement("div", {

className: "sub-menu-divider"
})))
},
Yn = function(e) {

    var t,
    n,
    o = e.menuData,
    a = void 0   == =  o ? [] : o,
    r = xa.getInstance();
    n = a.findIndex((function(e) {

        return !0   == =  e.isSelected
    }))  ||  0;
var c = V((0, i.useState)(n), 2),
l = c[0],
d = c[1],
g = V((0, i.useState)(r.curEditModel), 2),
u = g[0],
p = g[1],
h = function(e) {

    d(e)
};
(0, i.useEffect)((function() {

    r.updateMenuSelected(l)
}), [l]);
var f = function(e) {

    var t = e.model;
    p(t)
};
(0, i.useEffect)((function() {

    return Ae.getInstance().on(ge.editModel, f),
    function() {

        Ae.getInstance().off(ge.editModel, f)
    }
}), []);
var m = "",
v = "",
E = "fp"   == =  ie.Config.TENANT ? "hsc-menu-container-fp" : "hsc-menu-container-ezhome";
return u   == =  he.READONLY  &&  (v = "hsc-menu-container-readonly", m = "hsc-menu-readonly-model"),
s().createElement("div", {

    className: "hsc-menu-container " + E + " " + (1   == =  a.length  &&  (null   == =  (t = a[0].data)  ||  void 0   == =  t ? void 0 : t.length)  <=  1 ? "hide" : "")
}, s().createElement("div", {

className: v
}, a.map((function(e, t) {

var n = l   == =  t;
e.isSelected = n;
var o = n  &&  r.curExpandModel ? "" : m;
return (0, i.useMemo)((function() {

    return s().createElement(qn, {

        wrapClassName: o,
        isSelected: n,
        subMenuData: e,
        index: t,
        onHeaderClick: h,
        key: e.id
    })
}), [n, m])
}))))
};
document.documentElement.clientWidth  ||  document.body.clientWidth;
var Xn = function(e) {

    var t = e.isPageVisible,
    n = e.showDrawer;
    return (0, l.useDispatch)(),
    s().createElement("div", {

        className: "hsc-btn-content",
        onClick: function() {

            return n()
        }
}, s().createElement(ne, {

customStyle: {

    fontSize: "10px"
},
showType: t ? "hs_xiao_shijiantou_zuo" : "hs_xiao_shijiantou_you"
}))
},
Jn = !0,
Zn = function(e) {

    var t,
    n = xa.getInstance(),
    o = n.CatalogManager,
    a = o.getLayoutMgrClass  &&  o.getLayoutMgrClass()  ||  "",
    r = V((0, i.useState)(!1), 2),
    c = r[0],
    d = r[1],
    g = V((0, i.useState)(!0), 2),
    u = g[0],
    h = g[1];
    Jn = u;
    var f,
    m = (0, l.useSelector)((function(e) {

        return e.pageContainer.show
    })),
v = (0, l.useSelector)((function(e) {

    return e.selectMenu
})),
E = v.subMenuData,
x = v.menuCatalogData,
y = v.selectedCategory,
w = v.customConfig,
b = v.defaultExpandCatalogTree,
_ = T(v, ["subMenuData", "menuCatalogData", "selectedCategory", "customConfig", "defaultExpandCatalogTree"]),
C = [s().createElement("div", {

        className: "page-list"
    }, s().createElement(it, null))],
A = x  &&  x.id;
if (y  &&  y.id) {

    var S = I({

        subMenuData: E,
        selectedCategory: y,
        hiddenClassify: E.hiddenClassify,
        subMenuId: E.id,
        entryText: E.text,
        title: y.name,
        catalogData: x,
        categoryTypes: y.categoryTypes,
        defaultExpandCatalogTree: b,
        filters: E.filters,
        config: I({

            categoriesIds: y.id  ||  y.key  ||  y.poolId,
            treeId: null   == =  (t = null  ==  E ? void 0 : E.params)  ||  void 0   == =  t ? void 0 : t.treeId
        }, w),
    subMenuDataList: E.data,
    custAttr: y.custAttr,
    currentCatalog: y,
    menuCatalogId: A
}, _);
y.shopId  &&  S.config  &&  Object.assign(S.config, {

    shopId: y.shopId
}),
f = y.id  ||  y.key  ||  y.poolId;
var P = function(e) {

    var t = e.id;
    return e.selectCategoryId   == =  L.teamBrandPage ? L.teamBrandPage : (null  ==  e ? void 0 : e.isShrink) ? "tpzz-catalog_shrink" : t
}(E);
C = n.getShowPageContents(f, P, S, null  ==  _ ? void 0 : _.refreshNum)
}
var M = function() {

    k(!1, !0)
},
F = function(e) {

    var t = e.isShow;
    k(t, !t)
};
(0, i.useEffect)((function() {

    return Ae.getInstance().on(ge.showPage, F), Ae.getInstance().on(ge.closePageContainer, M),
    function() {

        Ae.getInstance().off(ge.showPage, F), Ae.getInstance().off(ge.closePageContainer, M)
    }
}), []),
(0, i.useEffect)((function() {

    k(m, !m)
}), [m]);
var k = function(e, t) {

    var n;
    e  !=  Jn  &&  (null   == =  (n = null  ==  o ? void 0 : o.eventsManager)  ||  void 0   == =  n  ||  n.closeCatalogClick(e), h(e), d(t))
},
N = n.curExpandModel,
D = u  &&  N,
B = !c  ||  !N;
return s().createElement("div", {

    className: p()("hsc-page-content " + a, {

        "page-open": D,
        "page-close": !D
    }),
onMouseEnter: function() {

    d(!0)
},
onMouseLeave: function() {

    u  &&  d(!1)
}
}, s().useMemo((function() {

return C
}), [f, A, x, null  ==  _ ? void 0 : _.refreshNum]), s().createElement("div", {

className: p()("hsc-expand-area", {

    hide: B,
    isShrink: null  ==  E ? void 0 : E.isShrink
})
}, s().createElement(Xn, {

isPageVisible: u,
showDrawer: function() {

    var e, t = !u;
    k(t, c), t  &&  (null  ==  E ? void 0 : E.isShrink)  &&  Ae.getInstance().trigger(ge.setPageVisible, {

        isPageVisible: !0
    });
var n = t ? "展开" : "收起",
o = xa.getInstance().EventTrackManager;
null   == =  (e = null  ==  o ? void 0 : o.signalCatalogToUserTrackLogger)  ||  void 0   == =  e  ||  e.call(o, {

    activeSection: "catalog",
    activeSectionName: n + "目录面板",
    description: n + "目录面板",
    clicksRatio: {

        id: n,
        name: n
    },
actionType: "catalog.panel.expand"
})
}
})))
},
$n = function(e) {

    var t,
    n = e.menuData,
    o = e.forwardRef;
    (0, l.useDispatch)()((t = {
    }, {

    type: O.RESET_MENU_ITEM,
    data: t
}));
var a = xa.getInstance().CatalogManager;
return (0, i.useEffect)((function() {

    (null  ==  a ? void 0 : a.renderEndCatalog)  &&  a.renderEndCatalog()
}), []),
s().createElement("div", {

    className: "hsc-catalog-container",
    ref: o
}, s().createElement(Yn, {

menuData: n
}), s().createElement(Zn, null))
};
(0, i.forwardRef)((function(e, t) {

    return s().createElement($n, I({
    }, e, {

    forwardRef: t
}))
}));
var eo,
to = function(e) {

    var t = (0, l.useDispatch)(),
    n = e.productConfig,
    o = e.showFilter,
    a = void 0   == =  o  ||  o;
    (0, i.useEffect)((function() {

        h(n)
    }), [n]);
var r = V((0, i.useState)({

    isLoading: !0,
    filterSource: {

        attributes: [],
        premiumSearch: {
        }
},
items: [],
total: 0,
height: 0,
stylerMember: !1
}), 2),
s = r[0],
c = r[1],
d = (0, i.useRef)(),
g = function() {

    var t = e.calcHeight,
    n = e.showFilter,
    o = t();
    return o  -=  n ? le.getRefRect(d, "height") : 10
},
u = (0, i.useRef)(n),
p = function(t) {

    var n = e.searchData,
    o = e.buildProduct,
    a = e.processFilters;
    u.current = t;
    var r = null  ==  n ? void 0 : n(t);
    return we.getProducts(t, r, o, a)
},
h = function(n) {

    var o = e.productConfig,
    a = Object.assign(n, {

        sort: null  ==  o ? void 0 : o.sort
    });
return c((function(e) {

    return I(I({
    }, e), {

    isLoading: !0
})
})),
p(a).then((function(o) {

    var a = o.items,
    r = void 0   == =  a ? [] : a,
    i = o.total,
    l = o.sortId,
    d = o.stylerMember,
    u = void 0  ! ==   d  &&  d,
    p = e.setSortId,
    h = s.height;
    r.length > 0  &&  0   == =  h  &&  (h = g()), c({

        isLoading: !1,
        filterSource: o,
        items: r,
        total: i,
        height: h,
        stylerMember: u
    }), t(Z(u)), "default"   == =  (null  ==  n ? void 0 : n.sort)  &&  l  &&  p(l)
})).catch((function(e) {

c((function(e) {

    return I(I({
    }, e), {

    isLoading: !1
})
}))
}))
},
f = e.filterMap,
m = e.title,
v = e.pageWidth,
E = e.buildFiltersQueryParams,
x = e.enableItemInfo,
y = e.showPriceFilter,
w = e.needModelApply,
b = e.noResultHint,
_ = e.noResultIcon,
C = e.onItemClick,
A = e.enableFavIcon,
S = u.current,
P = S.offset,
T = void 0   == =  P ? 0 : P,
M = S.limit,
F = void 0   == =  M ? 30 : M,
k = T / F + 1,
N = s.isLoading,
D = s.filterSource,
B = s.items,
R = s.total,
L = s.height,
U = s.stylerMember;
return React.createElement("div", {

    className: "hsc-model-container",
    style: {

        width: v + "px"
    }
}, D  &&  a  &&  React.createElement(tt, {

filterSource: D,
isExpand: 664   == =  v,
ref: d,
onFilterSearch: function(e) {

    var t = Object.assign({
    }, u.current, e);
h(t)
},
filterMap: f,
title: m,
buildFiltersQueryParams: E,
showPriceFilter: y
}), React.createElement(ct, {

pageNum: k,
isLoading: N,
requestLimit: F,
items: B,
itemHeight: x ? 172 : 128,
getData: function(e) {

    void 0   == =  e  &&  (e = 1);
    var t = u.current.limit,
    n = (void 0   == =  t ? 30 : t) * (e - 1),
    o = Object.assign({
    }, u.current, {

    offset: n
});
return p(o).then((function(e) {

    return e.items
}))
},
containerHeight: L,
changeHeight: function() {

    var e = g();
    c((function(t) {

        return I(I({
        }, t), {

        height: e
    })
}))
},
total: R,
needModelApply: w,
cacheCurrentPageNum: function(t) {

    (0, e.cacheRealConfig)(t, u.current)
},
needPatchItemInfo: !0,
noResultHint: b,
noResultIcon: _,
className: a ? "" : "hsc-infinite-loader-customedrender"
}, (function(e) {

return e.map((function(e) {

    var t = e.uuid;
    return React.createElement(Xt, {

        key: t,
        item: e,
        onItemClick: C,
        currentConfig: u.current,
        enableItemInfo: x,
        enableFavIcon: A,
        stylerMember: U
    })
}))
})))
},
no = function(e) {

    function t(t) {

        var n = e.call(this, t)  ||  this;
        n.eventTrackManager = xa.getInstance().EventTrackManager,
        n.pageContainerRef = s().createRef(),
        n.headerContainerRef = s().createRef(),
        n.addCustomViewRef = s().createRef(),
        n.filterMap = n.props.filterMap  ||  new Map,
        n.searchProductsFlag = "common",
        n.currentPageNum = 1,
        n.calcHeight = function() {

            return le.calcHeight("height", [n.pageContainerRef], [n.headerContainerRef])
        },
    n.changePageWidth = function(e) {

        var t,
        o = e ? 664 : 280;
        n.setState({

            pageWidth: o
        });
    var a = n.props.title,
    r = n.state.selectedCategory,
    i = null   == =  (t = xa.getInstance().EventTrackManager)  ||  void 0   == =  t ? void 0 : t.catalogLibTrack;
    i  &&  i("expand_catalog", {

        expandCatalogType: "main",
        categoryName: a  ||  (null  ==  r ? void 0 : r.name),
        isOpen: e,
        menuName: n.props.entryText
    })
},
n.cloneFilterMap = function(e) {

    void 0   == =  e  &&  (e = new Map);
    var t = new Map;
    return e.forEach((function(e, n) {

        t.set(n, e)
    })),
t
},
n.cacheRealConfig = function(e, t) {

    var o;
    n.currentPageNum = e,
    n.realConfig = t;
    var a = n.props.subMenuData,
    r = t.limit,
    i = void 0   == =  r ? 30 : r;
    a  &&  a.id  &&  we.setCacheSearchData(n.searchProductsFlag, {

        queryConfig: I(I({
        }, t), {

        offset: i * (e - 1)
    }),
filterMap: n.cloneFilterMap(n.filterMap)
}, a.id),
xa.getInstance().CatalogManager.addCustomView(e, null   == =  (o = n.addCustomViewRef)  ||  void 0   == =  o ? void 0 : o.current)
},
n.getAndSetData = function(e) {

    n.setState({

        currentConfig: e
    })
},
n.onSortItemSearch = function(e) {

    var t = Object.assign({
    }, n.realConfig, e);
n.getAndSetData(t)
},
n.handleBack = function() {

    var e,
    t,
    o = n.props.subMenuData;
    if (we.clearCacheSearchDataByKeys("search", null  ==  o ? void 0 : o.id), n.searchProductsFlag = "common", n.currentPageCacheData) {

        var a = n.currentPageCacheData,
        r = a.config,
        i = a.filterMap,
        s = a.showTree,
        c = a.currentPageNum,
        l = void 0   == =  c ? 1 : c,
        d = r.limit,
        g = Object.assign({
        }, r, {

        offset: (l - 1) * d
    }, {

    text: ""
});
n.filterMap = i,
n.currentPageNum = l,
n.toggleModelTreeShow(s),
n.getAndSetData(g)
}
null   == =  (t = null   == =  (e = n.eventTrackManager)  ||  void 0   == =  e ? void 0 : e.signalCatalogToLog)  ||  void 0   == =  t  ||  t.call(e, {

    logType: "search",
    targetType: "model",
    action: "end",
    area: "productPage",
    searchType: "text",
    text: n.state.currentConfig.text
})
},
n.searchProductsByKeys = function(e, t, o) {

    if (e) {

        "common"   == =  n.searchProductsFlag  &&  (n.currentPageCacheData = {

            currentPageNum: n.currentPageNum,
            config: I({
            }, n.realConfig),
        filterMap: n.cloneFilterMap(n.filterMap),
        showTree: n.state.showTree
    });
var a = n.props,
r = a.isActivity,
i = a.catalogData,
s = a.subMenuId,
c = n.state.currentConfig,
l = xa.getInstance().activeEnvironmentId,
d = n.state.selectedCategory,
g = {

    limit: 30,
    offset: 0,
    text: e,
    poolIdData: "default"   == =  l  &&  "enterpriseModelLibrary"  ! ==   s  &&  i ? i : d,
    categoriesIds: (null  ==  t ? void 0 : t.id)  ||  ""
};
if (r  &&  Object.assign(g, {

    categoriesIds: (null  ==  c ? void 0 : c.categoriesIds)  ||  ""
}), null  ==  t ? void 0 : t.fromEnterpriseCatalog) {

var u = [];
we.getKeyVal("enterpriseModelLibrary").map((function(e) {

    var t, n = e  &&  (null  ==  e ? void 0 : e.categories)  &&  (null   == =  (t = null  ==  e ? void 0 : e.categories[0])  ||  void 0   == =  t ? void 0 : t.poolId);
    n  &&  u.push(n)
})),
Object.assign(g, {

    categoriesIds: null,
    poolIds: u,
    poolType: null,
    source: "customRender"
})
}
var p = Object.assign({
}, n.props.config, g);
n.setState({

    currentConfig: p
})
}
},
n.searchProductsFromCatalogTreePanel = function(e, t) {

    var o,
    a,
    r = e.poolIdData;
    if (!t) {

        n.setState({

            searchPlaceHolder: r.name  ||  r.title,
            selectedCategory: r
        });
    var i = Object.assign({
    }, n.props.config, e, {

    offset: 0
});
n.filterMap.clear(),
n.getAndSetData(i)
}
var s = {

    index: 0,
    path: []
},
c = n.props.subMenuData;
(null  ==  c ? void 0 : c.data)  &&  le.getCategoriesById(r.id, c.data, s),
null   == =  (a = null   == =  (o = n.eventTrackManager)  ||  void 0   == =  o ? void 0 : o.signalCatalogToLog)  ||  void 0   == =  a  ||  a.call(o, {

    logType: "category",
    id: null  ==  c ? void 0 : c.id,
    categoryId: r.id,
    name: r.name,
    selectedPath: s
})
},
n.toggleModelTreeShow = function(e) {

    n.setState({

        showTree: e
    }),
le.setCurrentExpandTree(n.props.subMenuData.id, e)
},
n.setSortId = function(e) {

    var t = n.state.currentConfig,
    o = le.getSortParam(e);
    n.setState({

        currentConfig: Object.assign(t, o)
    })
},
n.handleRefresh = function() {

    var e = n.props.handleRefresh;
    n.setState({

        expandedKeys: []
    });
var t = null  ==  e ? void 0 : e();
n.setState({

    currentConfig: t
})
};
var o = t.config,
a = t.cacheConfig,
r = t.catalogData,
i = t.defaultExpandCatalogTree,
c = t.selectedCategory,
l = t.title,
d = t.defaultSelectedKeys,
g = t.defaultExpandedKeys;
return n.state = {

    searchPlaceHolder: l  ||  (null  ==  c ? void 0 : c.name),
    height: 0,
    pageWidth: 280,
    showTree: i,
    currentConfig: a  ||  o  ||  {

        limit: 30
    },
prevPropsConfig: o,
prevPropsCatalogData: r,
sortId: "",
selectedCategory: c,
selectedKeys: d  ||  [],
expandedKeys: g  ||  []
},
Ae.getInstance().on(ge.expandTree, n.toggleModelTreeShow),
n
}
return P(t, e),
t.prototype.componentDidMount = function() {

    xa.getInstance().setRecoverStatus(!1);
    var e = this.props.defaultExpandCatalogTree,
    t = void 0  ! ==   e  &&  e;
    this.toggleModelTreeShow(t)
},
t.prototype.componentWillUnmount = function() {

    Ae.getInstance().off(ge.expandTree, this.toggleModelTreeShow)
},
t.getDerivedStateFromProps = function(e, t) {

    var n,
    o = e.config,
    a = e.catalogData,
    r = e.defaultExpandCatalogTree,
    i = e.title,
    s = e.selectedCategory,
    c = e.isEnterprise,
    l = t.prevPropsConfig,
    d = t.prevPropsCatalogData,
    g = "package"   == =  (null  ==  s ? void 0 : s.poolType)  ||  "package"   == =  (null  ==  s ? void 0 : s.type)  ||  "package"   == =  (null  ==  s ? void 0 : s.id);
    if (d  ! ==   a  ||  (null  ==  d ? void 0 : d.id)  ! ==   (null  ==  a ? void 0 : a.id)  ||  (null  ==  l ? void 0 : l.categoriesIds)  ! ==   (null  ==  o ? void 0 : o.categoriesIds)  ||  (null  ==  s ? void 0 : s.id)  ! ==   (null   == =  (n = null  ==  t ? void 0 : t.selectedCategory)  ||  void 0   == =  n ? void 0 : n.id)  &&  c  &&  !g) {

        var u = c ? Object.assign({
        }, o, {

        poolIdData: s
    }) : o;
return {

    searchPlaceHolder: i  ||  (null  ==  s ? void 0 : s.name),
    showTree: r,
    prevPropsConfig: o,
    currentConfig: u,
    prevPropsCatalogData: a,
    selectedCategory: s
}
}
return "customedRender"   == =  (null  ==  a ? void 0 : a.source) ? {

    searchPlaceHolder: i  ||  (null  ==  s ? void 0 : s.name),
    prevPropsConfig: o,
    prevPropsCatalogData: a,
    selectedCategory: s
} : null
},
t.prototype.shouldComponentUpdate = function(e) {

    var t = e.catalogData,
    n = e.config,
    o = void 0   == =  n ? {

        offset: 0,
        limit: 30
    } : n,
a = e.filterMap,
r = this.props,
i = r.config,
s = r.catalogData;
return s   == =  t  &&  (null  ==  s ? void 0 : s.id)   == =  (null  ==  t ? void 0 : t.id)  &&  (null  ==  i ? void 0 : i.categoriesIds)   == =  (null  ==  o ? void 0 : o.categoriesIds)  ||  (this.filterMap = a  ||  new Map, this.searchProductsFlag = "common"),
!0
},
t.prototype.render = function() {

    var e = this.props,
    t = e.entryText,
    n = e.title,
    o = e.subMenuData,
    a = e.catalogData,
    r = e.showTreeControl,
    i = void 0   == =  r  ||  r,
    c = e.backIconType,
    l = e.showHeaderBack,
    d = void 0  ! ==   l  &&  l,
    g = e.setPageData,
    u = e.onItemClick,
    p = e.searchByPoolId,
    h = e.noResultHint,
    f = e.noResultIcon,
    m = e.searchData,
    v = e.buildProduct,
    E = e.processFilters,
    x = e.buildFiltersQueryParams,
    y = e.enableItemInfo,
    w = e.showPriceFilter,
    b = void 0   == =  w  ||  w,
    _ = e.needModelApply,
    C = void 0   == =  _  ||  _,
    A = e.enableFavIcon,
    S = e.showFavShopIcon,
    P = e.favShopData,
    T = e.headerBackData,
    M = void 0   == =  T ? {
    } : T,
F = e.showAutoSuggestCategory,
k = e.isEnterprise,
V = e.showSearchPicture,
N = e.showFilter,
D = void 0   == =  N  ||  N,
B = e.sortItems,
R = e.isActivity,
L = e.isCategoryPool,
U = e.isExpandTree,
O = e.source,
z = {
},
W = this.state,
j = W.searchPlaceHolder,
Q = W.showTree,
H = void 0  ! ==   Q  &&  Q,
K = W.pageWidth,
G = W.selectedCategory,
q = W.selectedKeys,
Y = W.expandedKeys,
X = xa.getInstance(),
J = {
};
return "fp"   == =  ie.Config.TENANT  &&  "271362f5-7b8a-49c9-b925-b7c24e06dfc2"   == =  a.id  &&  (J = {

    tooltipContent: {

        icon: "hs_shuxingmianban_xiangqing",
        iconHover: "hs_shuxingmianban_xiangqinghover",
        tooltipTitle: "AI Fabric automatically simulates the curtain waving and fabric falling effect"
    }
}),
"enterpriseModelLibrary"   == =  (null  ==  o ? void 0 : o.id)  &&  "customedRender"   == =  O  &&  (z = {

    showRefreshIcon: !0,
    handleRefresh: this.handleRefresh
}),
s().createElement("div", {

    className: "hsc-product-page-container",
    ref: this.pageContainerRef
}, s().createElement("div", {

ref: this.headerContainerRef
}, s().createElement(De, I({

showAutoSuggestCategory: F,
isEnterprise: k,
subMenuId: null  ==  o ? void 0 : o.id,
entryText: t  ||  (null  ==  o ? void 0 : o.text),
categoryTitle: null  ==  a ? void 0 : a.name,
catalogData: a,
searchPlaceholder: j,
toggleModelTreeShow: this.toggleModelTreeShow,
showTreeControl: i,
onProductHeaderSearch: this.searchProductsByKeys,
currentConfig: this.state.currentConfig,
sortItems: B,
onFilterSearch: this.onSortItemSearch,
showTree: H,
showHeaderBack: d,
backIconType: c,
handleBack: this.handleBack,
setPageData: g,
showExpandBtn: !0,
changePageWidth: this.changePageWidth,
showSearchPicture: V,
showFavShopIcon: S,
favShopData: P,
isActivity: R,
selectedCategory: G,
renderCom: X.getCustomizedCom(a, G)
}, z, M, J))), s().createElement("div", {

className: "product-page-content"
}, s().createElement(an, {

entryText: t  ||  (null  ==  o ? void 0 : o.text),
showTree: H,
data: a,
defaultExpandedKeys: Y,
defaultSelectedKeys: q,
searchProducts: this.searchProductsFromCatalogTreePanel,
searchByPoolId: p,
isActivity: R,
isCategoryPool: L,
isExpandTree: U
}), s().createElement(to, {

showFilter: D,
productConfig: this.state.currentConfig,
filterMap: this.filterMap,
title: n  ||  (null  ==  G ? void 0 : G.name),
onItemClick: u,
pageWidth: K,
noResultHint: h,
noResultIcon: f,
searchData: m,
buildProduct: v,
processFilters: E,
buildFiltersQueryParams: x,
enableItemInfo: y,
showPriceFilter: b,
needModelApply: C,
enableFavIcon: A,
calcHeight: this.calcHeight,
cacheRealConfig: this.cacheRealConfig,
setSortId: this.setSortId
})), s().createElement("div", {

className: "add-custom-view",
ref: this.addCustomViewRef
}))
},
t
}(s().Component),
oo = function(e) {

    var t = e.categoryOption,
    n = e.inputText,
    a = e.onSearch;
    return s().createElement("div", {

        className: "hsc-auto-suggest"
    }, s().createElement(d.OY, null, function() {

    if (t) return s().createElement(Ce, null, null  ==  t ? void 0 : t.map((function(e, t) {

        var r = e.name,
        i = void 0   == =  r ? "" : r;
        return s().createElement("p", {

            className: "category-option",
            onMouseDown: function() {

                return function(e) {

                    var t = e.poolIds,
                    o = e.poolType,
                    r = e.notAllocated,
                    i = e.decoFolderIdList,
                    s = e.categoriesIds,
                    c = e.searchInSelectedFolder,
                    l = e.isSearchCategoryOption,
                    d = e.name;
                    a({

                        text: n,
                        poolIds: t,
                        poolType: o,
                        isSearchCategoryOption: l,
                        notAllocated: r,
                        decoFolderIdList: i,
                        categoriesIds: s,
                        searchInSelectedFolder: c,
                        name: d
                    })
            }(e)
    }
}, s().createElement("p", null, o.A.t("search.in"), s().createElement("span", {

className: "category-name"
}, " ", i, " "), o.A.t("search.category_search_modelLibrary")), 0   == =  t  &&  s().createElement("p", {

className: "category-option-icon"
}, "⏎"))
})))
}()))
},
ao = function() {

    function e(e) {

        this.props = e,
        this.defaultParams = [fe.BackBtn,
            fe.Input,
            fe.SearchPic,
            fe.AutoSuggest,
            fe.AutoSuggestCategoryRecommend,
            fe.AutoSuggestCategorySearch,
            fe.AutoSuggestSearchHistory,
            fe.SearchHistory,
            fe.SearchHistoryHotword,
            fe.SearchHistoryList]
    }
return e.prototype.build = function() {

    return I({

        searchBoxParams: this.searchBoxParams
    }, this.props)
},
Object.defineProperty(e.prototype, "searchBoxParams", {

    get: function() {

        var e, t = this.props.excludeSearchBox,
        n = [];
        return null   == =  (e = this.defaultParams)  ||  void 0   == =  e  ||  e.forEach((function(e) {

            (null  ==  t ? void 0 : t.includes(e))  ||  n.push(e)
        })), n
},
enumerable: !1,
configurable: !0
}),
e
}();
! function(e) {

    e.SHOW_SEARCHHISTORY = "showSearchHistory",
    e.SHOW_AUTOSUGGEST = "showAutoSuggest",
    e.NULL = "null"
}(eo  ||  (eo = {
}));
var ro,
io = [{

        id: "enterKey",
        name: "目录-回车搜索"
    },
{

    id: "searchClick",
    name: "目录-点击搜索"
},
{

    id: "searchInAll",
    name: "目录-公共库搜索"
},
{

    id: "searchInCategory",
    name: "目录-类目搜索"
},
{

    id: "searchAutoSuggest",
    name: "目录-自动推荐"
},
{

    id: "searchHistory",
    name: "目录-历史搜索"
}],
so = function(e) {

    var t = e.onSearchHistory,
    n = e.onSearch,
    a = e.onSearchAllInHeader,
    r = e.placeholder,
    c = new ao(e).searchBoxParams,
    l = (0, i.useRef)(null),
    d = (0, i.useRef)(null),
    g = V((0, i.useState)([]), 2),
    u = g[0],
    p = g[1],
    h = V((0, i.useState)(eo.NULL), 2),
    f = h[0],
    m = h[1],
    E = V((0, i.useState)(""), 2),
    x = E[0],
    y = E[1];
    (0, i.useEffect)((function() {

        return Ae.getInstance().on(ge.clearSearchInputText, b),
        function() {

            Ae.getInstance().off(ge.clearSearchInputText, b)
        }
}), []),
(0, i.useEffect)((function() {

    c.includes(fe.SearchHistory)  &&  ((c.includes(fe.SearchHistoryHotword)  ||  c.includes(fe.AutoSuggestSearchHistory))  &&  (c.includes(fe.SearchHistoryHotword)  &&  C(), S()), c.includes(fe.AutoSuggest)  &&  f   == =  eo.SHOW_AUTOSUGGEST  &&  A())
}), [f]);
var w,
b = function() {

    y("")
},
_ = function() {

    var e;
    y("");
    var t = xa.getInstance().EventTrackManager;
    null   == =  (e = null  ==  t ? void 0 : t.signalCatalogToUserTrackLogger)  ||  void 0   == =  e  ||  e.call(t, {

        activeSection: "catalog",
        activeSectionName: "清空输入框搜索词",
        description: "清空输入框搜索词",
        actionType: "catalog.search.clear"
    })
},
C = function() {

    xa.getInstance().CatalogManager.dataManager.getSearchHotWords().then((function(e) {

        if (e) {

            var t = e.hotSearchWords;
            p(t)
        }
}))
},
A = function() {

    var e;
    if (l) {

        var t = document.getElementsByClassName("hsc-auto-suggest"),
        n = null   == =  (e = null  ==  l ? void 0 : l.current)  ||  void 0   == =  e ? void 0 : e.getBoundingClientRect();
        t  &&  t[0]  &&  n  &&  (t[0].style.width = (null  ==  n ? void 0 : n.width) + "px")
    }
},
S = function() {

    var e,
    t;
    if (l) {

        var n = document.getElementsByClassName("hsc-search-history"),
        o = document.getElementsByClassName("history-name"),
        a = null   == =  (t = null   == =  (e = null  ==  d ? void 0 : d.current)  ||  void 0   == =  e ? void 0 : e.input)  ||  void 0   == =  t ? void 0 : t.getBoundingClientRect(),
        r = null  ==  l ? void 0 : l.current;
        if (r  &&  n  &&  n[0]) {

            var i = n[0];
            i.style.left = (null  ==  r ? void 0 : r.offsetLeft) + "px",
            i.style.top = (null  ==  r ? void 0 : r.offsetTop) + 40 + "px",
            i.style.width = (null  ==  r ? void 0 : r.offsetWidth) + "px",
            Array.from(o)  &&  Array.from(o).forEach((function(e) {

                a  &&  (null  ==  a ? void 0 : a.width)  &&  (e.style.width = (null  ==  a ? void 0 : a.width) - 10 + "px")
            }))
    }
}
},
P = function(e) {

    y(e),
    m(e ? eo.SHOW_AUTOSUGGEST : eo.SHOW_SEARCHHISTORY)
},
I = function(e) {

    var n,
    o;
    null   == =  (o = null   == =  (n = null  ==  d ? void 0 : d.current)  ||  void 0   == =  n ? void 0 : n.input)  ||  void 0   == =  o  ||  o.blur(),
    m(eo.NULL),
    y(e),
    t(e),
    le.addToSearchBoxHistoryList(e),
    k(io[5])
},
M = function() {

    le.clearSearchBoxHistoryList()
},
F = function(e) {

    var t,
    o;
    null   == =  (o = null   == =  (t = null  ==  d ? void 0 : d.current)  ||  void 0   == =  t ? void 0 : t.input)  ||  void 0   == =  o  ||  o.blur(),
    m(eo.NULL);
    var a = e.name,
    r = T(e, ["name"]);
    n(r),
    k({

        id: io[4].id,
        name: a
    })
},
k = function(e) {

    var t,
    n = xa.getInstance().EventTrackManager;
    null   == =  (t = null  ==  n ? void 0 : n.signalCatalogToUserTrackLogger)  ||  void 0   == =  t  ||  t.call(n, {

        activeSection: "catalog",
        activeSectionName: "搜索",
        description: e.name,
        clicksRatio: {

            id: e.id,
            name: e.name
        },
    actionType: "catalog.model.search"
})
},
N = function(e) {

    var t,
    n;
    null   == =  (n = null   == =  (t = null  ==  d ? void 0 : d.current)  ||  void 0   == =  t ? void 0 : t.input)  ||  void 0   == =  n  ||  n.blur(),
    m(eo.NULL),
    a(e),
    le.addToSearchBoxHistoryList(e)
};
return s().createElement("div", {

    className: "hsc-search-box"
}, s().createElement("div", {

className: "hsc-search-bar"
}, s().createElement("div", {

className: "hsc-search-area",
ref: l
}, (w = r ? "" + o.A.t("search.placeholder_1") + r + o.A.t("search.placeholder_2") : o.A.t("search.placeholder"), s().createElement(v.default, {

className: "search-input-group",
ref: d,
allowClear: !0,
placeholder: w,
value: x,
onChange: function(e) {

    var t;
    P(null   == =  (t = null  ==  e ? void 0 : e.target)  ||  void 0   == =  t ? void 0 : t.value)
},
onFocus: function(e) {

    var t;
    ! function(e) {

        var t;
        P(e);
        var n = xa.getInstance().EventTrackManager;
        null   == =  (t = null  ==  n ? void 0 : n.signalCatalogToUserTrackLogger)  ||  void 0   == =  t  ||  t.call(n, {

            activeSection: "catalog",
            activeSectionName: "激活搜索框",
            description: "激活搜索框",
            actionType: "catalog.search.focus"
        })
}(null   == =  (t = null  ==  e ? void 0 : e.target)  ||  void 0   == =  t ? void 0 : t.value)
},
onBlur: function() {

    setTimeout((function() {

        m(eo.NULL)
    }))
},
onPressEnter: function(e) {

    var t, n;
    return n = null   == =  (t = null  ==  e ? void 0 : e.target)  ||  void 0   == =  t ? void 0 : t.value, N(n), void k(io[0])
}
})), function() {

if (c.includes(fe.AutoSuggest)  &&  ""  ! ==   x) return f   == =  eo.SHOW_AUTOSUGGEST ? s().createElement(oo, {

    categoryOption: null  ==  e ? void 0 : e.autoSuggestData,
    inputText: x,
    onSearch: F
}) : null
}(), function() {

if (x) return s().createElement("div", {

    className: "clear-icon",
    onClick: _
}, s().createElement(ne, {

showType: "hs_xiao_shanchu",
customStyle: {

    fontSize: "10px"
}
}))
}(), s().createElement(ne, {

showType: "hs_xian_sousuo",
hoverColor: "#396efe",
customClass: "search-icon",
customStyle: {

    color: "#9B9FAB",
    fontSize: "16px"
},
iconOnclick: function() {

    return N(x), void k(io[1])
}
})), function() {

if (c.includes(fe.SearchHistory)  &&  f   == =  eo.SHOW_SEARCHHISTORY) {

    var e = [],
    t = le.getSearchBoxHistoryList();
    return c.includes(fe.SearchHistoryList)  &&  t.length  &&  e.push(s().createElement(Ce, {

        compact: !0,
        title: o.A.t("search.recent_search"),
        data: t,
        clearItemsFn: M,
        bottomLine: !0,
        onClick: I
    })), c.includes(fe.SearchHistoryHotword)  &&  e.push(s().createElement(Ce, {

    compact: !0,
    title: o.A.t("search.hot_search"),
    data: u,
    onClick: I
})), s().createElement("div", {

className: "hsc-search-history"
}, e)
}
}()))
},
co = function(e) {

    var t = (0, l.useDispatch)(),
    n = e.entryText,
    a = void 0   == =  n ? "" : n,
    r = e.searchPlaceholder,
    c = void 0   == =  r ? "" : r,
    g = e.toggleModelTreeShow,
    u = e.sortItems,
    p = e.onFilterSearch,
    h = e.currentConfig,
    f = e.onHeaderBack,
    m = e.showTree,
    v = void 0  ! ==   m  &&  m,
    E = e.changePageWidth,
    x = e.favShopData,
    y = e.tooltipContent,
    w = e.renderCom,
    b = void 0   == =  w ? null : w,
    _ = e.handleRefresh,
    C = e.autoSuggestData,
    A = e.headerParams,
    S = e.catalogData,
    P = e.onSearch,
    I = e.onSearchHistory,
    T = e.onSearchAllInHeader,
    M = e.toggleSearchState,
    F = e.excludeSearchBox,
    k = null  ==  S ? void 0 : S.name,
    N = V((0, i.useState)(!1), 2),
    D = N[0],
    R = N[1],
    L = V((0, i.useState)(c), 2),
    U = L[0],
    O = L[1],
    z = V((0, i.useState)(x  &&  x.isShopCollected), 2),
    W = z[0],
    j = z[1],
    Q = (0, l.useSelector)((function(e) {

        return e.resetMenuSelect.isSearchState
    })),
H = xa.getInstance().CatalogManager,
K = (0, l.useSelector)((function(e) {

    return e.selectMenu
})).subMenuData;
(0, i.useEffect)((function() {

    (null  ==  K ? void 0 : K.id)   == =  B.enterpriseModelLibrary ? O(o.A.t("search.enterprise")) : O(c)
}), [c]),
(0, i.useEffect)((function() {

    Q  ||  R(!1)
}), [Q]);
var G = {

    fontSize: v ? "16px" : "20px"
},
q = V((0, i.useState)(!1), 2),
Y = q[0],
X = q[1],
Z = function() {

    H.eventsManager.expandProductPage(!Y),
    X(!Y),
    E  &&  E(!Y)
},
$ = function() {

    j(!W);
    var e = x  ||  {
    },
t = e.ownerId,
n = e.handleAfterFav;
n  &&  n(t, !W),
H.getFavPlugin().handleMerchantFav(t, W, "productHeader")
},
ee = function() {

    var e;
    t(J(!1)),
    R(!1),
    M(!1),
    f  &&  f();
    var n = xa.getInstance().EventTrackManager;
    null   == =  (e = null  ==  n ? void 0 : n.signalCatalogToUserTrackLogger)  ||  void 0   == =  e  ||  e.call(n, {

        activeSection: "catalog",
        activeSectionName: "退出搜索页面",
        description: "退出搜索页面",
        actionType: "catalog.search.end"
    })
},
te = function(e) {

    _  &&  _(e)
},
ae = function() {

    M(v);
    var e = xa.getInstance(),
    t = e.activeEnvironmentId,
    n = e.EventTrackManager,
    o = null  ==  n ? void 0 : n.catalogLibTrack;
    o  &&  o("efficient_mode_entry_click_event", {

        IF_env: t,
        isOpen: v,
        menuName: a
    })
};
return s().createElement("div", {

    className: "hsc-product-header"
}, s().createElement("div", {

className: "page-header-top"
}, function() {

if (A.includes(me.Title)) return s().createElement(Ve, {

    mainTitle: o.A.t(a),
    secondTitle: o.A.t(k).length > 0  &&  !D ? o.A.t(k) : "",
    tooltipContent: y
})
}(), function() {

if (A.includes(me.FavShopIcon)) return s().createElement("div", {

    className: "shop-fav-icon",
    onClick: $
}, s().createElement(ne, {

showType: "hs_mian_shoucang",
customStyle: {

    color: W ? "#FFB739" : "#D4D7E1",
    fontSize: "18px"
},
clickColor: "#FFB739",
hoverColor: W ? "#FFB739" : "#60646f"
}))
}(), function() {

if (A.includes(me.RefreshIcon)) return s().createElement("div", {

    className: "shop-fav-icon",
    onClick: te
}, s().createElement(ne, {

showType: "hs_line_gengxin",
customStyle: {

    fontSize: "18px"
},
clickColor: "#FFB739",
hoverColor: "#60646f"
}))
}(), function() {

if (b) return s().createElement("div", {

    className: "customized-com"
}, b)
}(), function() {

if (A.includes(me.ExpandBtn)) return s().createElement(oe, {

    customClass: "expand-btn",
    customStyle: {

        fontSize: "20px"
    },
iconOnclick: Z,
showType: Y ? "hs_xian_suoxiao" : "hs_xian_zhankai",
background: {

    width: "30px",
    height: "30px",
    borderRadius: "30px",
    background: "#efefef"
}
})
}()), s().createElement("div", {

className: "product-header-block"
}, function() {

if (A.includes(me.TreeControl)  &&  !D) return A.includes(me.ShowTree) ? s().createElement("div", {

    className: "show-tree expand-tree",
    onClick: ae
}, s().createElement(ne, {

showType: v ? "hs_xian_guanbimulu" : "hs_xian_zhankaimulu",
customStyle: G
}), v ? s().createElement("span", {

className: "desc"
}, o.A.t("catalog.fold")) : "") : s().createElement(d.m_, {

title: o.A.t("catalog.efficient_mode"),
placement: "top",
color: "dark"
}, s().createElement("div", {

className: "show-tree",
onClick: ae
}, s().createElement(oe, {

showType: "hs_xian_zhankaimulu",
customStyle: G,
background: {

    width: "30px",
    height: "30px",
    borderRadius: "30px",
    background: "#efefef"
}
})))
}(), s().createElement("div", {

className: "search-area"
}, function() {

if (A.includes("BackBtn")  &&  D) return s().createElement("span", {

    className: "search-back-icon",
    onClick: ee
}, s().createElement(oe, {

showType: "hs_xian_guanbi",
mouseDownColor: "#396efe",
mouseUpColor: "#1c1c1c",
background: {

    width: "30px",
    height: "30px",
    borderRadius: "30px",
    background: "#efefef"
}
}))
}(), s().createElement("div", {

className: "search-box-control"
}, s().createElement(so, {

autoSuggestData: C,
onSearch: function(e) {

    t(J(!0)), R(!0), M(!0), P(e)
},
isInSearchState: D,
onSearchHistory: function(e) {

    t(J(!0)), R(!0), I(e), M(!0)
},
toggleModelTreeShow: g,
onSearchAllInHeader: function(e) {

    t(J(!0)), T(e), R(!0), M(!0)
},
excludeSearchBox: F,
placeholder: U
})), function() {

if (A.includes(me.SortItems)) return s().createElement(be, {

    items: u,
    onFilterSearch: p,
    currentConfig: h,
    categoryTitle: k,
    searchContext: h.text ? "text" : "category"
})
}())))
},
lo = function(e) {

    var t = (0, l.useDispatch)(),
    n = e.productConfig,
    o = e.showFilter,
    a = void 0   == =  o  ||  o;
    (0, i.useEffect)((function() {

        n  &&  h(n)
    }), [n]);
var r = V((0, i.useState)({

    isLoading: !0,
    filterSource: {

        attributes: [],
        premiumSearch: {
        }
},
items: [],
total: 0,
height: 0,
stylerMember: !1
}), 2),
s = r[0],
c = r[1],
d = (0, i.useRef)(),
g = function() {

    var t = e.calcHeight,
    n = e.showFilter,
    o = t();
    return o  -=  n ? le.getRefRect(d, "height") : 10
},
u = (0, i.useRef)(n),
p = function(t) {

    var n = e.searchData,
    o = e.buildProduct,
    a = e.processFilters;
    u.current = t;
    var r = null  ==  n ? void 0 : n(t);
    return we.getProducts(t, r, o, a)
},
h = function(n) {

    var o = e.productConfig,
    a = Object.assign(n, {

        sort: null  ==  o ? void 0 : o.sort
    });
return c((function(e) {

    return I(I({
    }, e), {

    isLoading: !0
})
})),
p(a).then((function(o) {

    var a = o.items,
    r = void 0   == =  a ? [] : a,
    i = o.total,
    l = o.sortId,
    d = o.stylerMember,
    u = void 0  ! ==   d  &&  d,
    p = e.setSortId,
    h = s.height;
    r.length > 0  &&  0   == =  h  &&  (h = g()), c({

        isLoading: !1,
        filterSource: o,
        items: r,
        total: i,
        height: h,
        stylerMember: u
    }), t(Z(u)), "default"   == =  (null  ==  n ? void 0 : n.sort)  &&  l  &&  p(l)
})).catch((function(e) {

c((function(e) {

    return I(I({
    }, e), {

    isLoading: !1
})
}))
}))
},
f = e.filterMap,
m = e.title,
v = e.pageWidth,
E = e.buildFiltersQueryParams,
x = e.enableItemInfo,
y = e.showPriceFilter,
w = e.needModelApply,
b = e.noResultHint,
_ = e.noResultIcon,
C = e.onItemClick,
A = e.enableFavIcon,
S = u.current,
P = S.offset,
T = void 0   == =  P ? 0 : P,
M = S.limit,
F = void 0   == =  M ? 30 : M,
k = T / F + 1,
N = s.isLoading,
D = s.filterSource,
B = s.items,
R = s.total,
L = s.height,
U = s.stylerMember;
return React.createElement("div", {

    className: "hsc-model-container",
    style: {

        width: v + "px"
    }
}, D  &&  a  &&  React.createElement(tt, {

filterSource: D,
isExpand: 664   == =  v,
ref: d,
onFilterSearch: function(e) {

    var t = Object.assign({
    }, u.current, e);
h(t)
},
filterMap: f,
title: m,
buildFiltersQueryParams: E,
showPriceFilter: y
}), React.createElement(ct, {

pageNum: k,
isLoading: N,
requestLimit: F,
items: B,
itemHeight: x ? 172 : 128,
getData: function(e) {

    void 0   == =  e  &&  (e = 1);
    var t = u.current.limit,
    n = (void 0   == =  t ? 30 : t) * (e - 1),
    o = Object.assign({
    }, u.current, {

    offset: n
});
return p(o).then((function(e) {

    return e.items
}))
},
containerHeight: L,
changeHeight: function() {

    var e = g();
    c((function(t) {

        return I(I({
        }, t), {

        height: e
    })
}))
},
total: R,
needModelApply: w,
cacheCurrentPageNum: function(t) {

    (0, e.cacheRealConfig)(t, u.current)
},
needPatchItemInfo: !0,
noResultHint: b,
noResultIcon: _,
className: a ? "" : "hsc-infinite-loader-customedrender"
}, (function(e) {

return e.map((function(e) {

    var t = e.uuid;
    return React.createElement(Xt, {

        key: t,
        item: e,
        onItemClick: C,
        currentConfig: u.current,
        enableItemInfo: x,
        enableFavIcon: A,
        stylerMember: U
    })
}))
})))
},
go = function(e) {

    var t = e.defaultExpandedKeys,
    n = e.defaultSelectedKeys,
    a = e.defaultOpenKeys,
    r = e.onClick,
    c = e.getAsyncTreeData,
    l = e.isAsyncTree,
    g = V((0, i.useState)(e.data), 2),
    u = g[0],
    p = g[1],
    h = V((0, i.useState)(!1), 2),
    f = h[0],
    m = h[1],
    v = V((0, i.useState)(t), 2),
    E = v[0],
    x = v[1],
    y = V((0, i.useState)(n), 2),
    w = y[0],
    b = y[1],
    C = V((0, i.useState)(a), 2),
    A = C[0],
    S = C[1];
    (0, i.useEffect)((function() {

        var o = e.data;
        le.loopTreeNodeIcon(o, le.getSwitcherFakeIcon), p(o), x(t), b(n), S(a), m(!1)
    }), [e.data]);
var P = function(e, t) {

    var n = [];
    if (t.expanded) n = E.concat(t.node.key);
    else {

        var o = E.findIndex((function(e) {

            return e   == =  t.node.key
        }));
    E.splice(o, 1),
    n = E.slice(0)
}
x(n)
},
I = function(e, t) {

    var n = e.key,
    o = void 0   == =  n ? "" : n,
    a = [];
    A.includes(o) ? a = le.delFromArr(A, o)  ||  [] : l ? c(e, t  ||  w) : a = le.addToArr(A, o)  ||  [],
    S(a.slice())
},
T = function(e, t) {

    var n = t.node,
    o = n.poolIds,
    a = void 0   == =  o ? [] : o,
    i = n.poolType,
    s = void 0   == =  i ? "" : i,
    c = n.notAllocated,
    l = n.decoFolderIdList,
    d = n.categoriesIds,
    g = n.searchInSelectedFolder,
    u = n.key,
    p = n.name,
    h = g ? u : e[0];
    if (!w.includes(h)) {

        if (!E.includes(h)) {

            var f = le.addToArr(E, h)  ||  [];
            x(f)
        }
    b([h]),
    r({

        poolIds: a,
        poolType: s,
        notAllocated: c,
        decoFolderIdList: l,
        categoriesIds: d,
        searchInSelectedFolder: g,
        name: p
    })
}
};
return s().createElement("div", {

    className: "hsc-model-tree"
}, s().createElement("div", null, u  &&  u.map((function(e) {

var t = e.key,
o = void 0   == =  t ? "" : t,
a = e.thumbnail,
i = void 0   == =  a ? "" : a,
c = e.title,
l = void 0   == =  c ? "" : c,
g = e.children,
u = void 0   == =  g ? [] : g,
p = e.searchInSelectedFolder,
h = void 0  ! ==   p  &&  p  ||  !w.includes(o) ? "" : " active",
f = A.includes(o),
m = i ? " has-thumbnail-style" : "";
return s().createElement("div", {

    className: "hsc-model-tree-menu-item"
}, s().createElement("div", {

className: "menu-title" + h,
onClick: function() {

    return function(e) {

        var t = e.poolIds,
        n = void 0   == =  t ? [] : t,
        o = e.poolType,
        a = void 0   == =  o ? "" : o,
        i = e.key,
        s = e.notAllocated,
        c = e.categoriesIds,
        l = e.name;
        if (I(e, [i]), !A.includes(i)) {

            var d = le.addToArr(A, i)  ||  [];
            S(d)
        }
    b([i]), r({

        poolIds: n,
        poolType: a,
        notAllocated: s,
        categoriesIds: c,
        name: l
    })
}(e)
}
}, e.thumbnail  &&  s().createElement("img", {

src: i
}), s().createElement("div", {

className: "menu-label"
}, s().createElement(d.jZ, null, l))), s().createElement(ne, {

showType: "hs_xiao_shijiantou_xia",
customStyle: {

    fontSize: "10px"
},
customClass: "tree-menu-item-arrow" + (f ? " up-arrow" : ""),
iconOnclick: function() {

    return I(e)
}
}), f  &&  s().createElement("div", {

className: m
}, s().createElement(_.default, {

treeData: u,
onExpand: P,
onSelect: T,
expandedKeys: E,
selectedKeys: w,
defaultSelectedKeys: n,
blockNode: !0
})))
}))), s().createElement("div", {

className: "expand-tree",
onClick: function() {

    var e, t = !f;
    if (t) {

        var n = le.getAllKeys(u);
        x(n);
        var o = le.getAllIds(u);
        S(o)
    } else x([]), S([]);
m(t);
var a = t ? "展开" : "收起",
r = xa.getInstance().EventTrackManager;
null   == =  (e = null  ==  r ? void 0 : r.signalCatalogToUserTrackLogger)  ||  void 0   == =  e  ||  e.call(r, {

    activeSection: "catalog",
    activeSectionName: a + "全部分组",
    description: a + "全部分组",
    clicksRatio: {

        id: a,
        name: a
    },
actionType: "catalog.folder.expand"
})
}
}, s().createElement("span", {

className: "expand-content"
}, s().createElement(ne, {

showType: f ? "hs_mian_quanbushouqi" : "hs_mian_quanbuzhankai",
customStyle: {

    fontSize: "16px"
}
}), f ? o.A.t("catalog.foldAll") : o.A.t("catalog.expandAll"))))
};
! function(e) {

    e.FLAT = "flat",
    e.ASYNC_TREE = "asyncTree",
    e.SYNC_TREE = "syncTree"
}(ro  ||  (ro = {
}));
var uo,
po = function(e) {

    var t = (0, i.useRef)(),
    n = e.data,
    o = e.defaultExpandedKeys,
    a = e.defaultSelectedKeys,
    r = e.defaultOpenKeys,
    c = e.showTree,
    g = e.handleSearch,
    u = e.isAsyncTree,
    p = e.getAsyncTreeData,
    h = (0, l.useSelector)((function(e) {

        return e.selectMenu
    })).selectedCategory,
f = V((0, i.useState)(o), 2),
m = f[0],
v = f[1],
E = V((0, i.useState)(a), 2),
x = E[0],
y = E[1],
w = V((0, i.useState)(r), 2),
b = w[0],
_ = w[1],
C = V((0, i.useState)(n), 2),
A = C[0],
S = C[1];
(0, i.useEffect)((function() {

    v(o)
}), [o]),
(0, i.useEffect)((function() {

    _(r)
}), [r]),
(0, i.useEffect)((function() {

    (null  ==  t ? void 0 : t.current)  &&  P(h), y(a)
}), [a]),
(0, i.useEffect)((function() {

    S(null  ==  e ? void 0 : e.data)
}), [null  ==  e ? void 0 : e.data]);
var P = function(e) {

    var o,
    a,
    r,
    i = null  ! ==   (o = null  ==  n ? void 0 : n.categories)  &&  void 0  ! ==   o ? o : [],
    s = document.querySelectorAll(".hsc-model-category .hsc-category-item"),
    c = i.findIndex((function(t) {

        var n, o, a;
        return t.id   == =  e.id  ||  !!(null   == =  (a = null   == =  (o = null   == =  (n = t.categories)  ||  void 0   == =  n ? void 0 : n.map((function(e) {

            return e.id
        })))  ||  void 0   == =  o ? void 0 : o.join("-"))  ||  void 0   == =  a ? void 0 : a.match(e.id))
})),
l = null  ==  t ? void 0 : t.current;
if (-1  ! ==   c) {

    var d = s[c];
    null  ==  l  ||  l.scrollTo(0, null  ! ==   (r = null   == =  (a = d)  ||  void 0   == =  a ? void 0 : a.offsetTop)  &&  void 0  ! ==   r ? r : 0)
} else null  ==  l  ||  l.scrollTo(0, 0)
};
return s().createElement("div", {

    className: "hsc-catalog-tree-container " + (c ? "" : " hsc-catalog-tree-container-hide")
}, s().createElement(d.OY, {

containerRef: function(e) {

    t.current = e
},
scrollYTip: !0,
className: "hsc-catalog-tree-scroll-area"
}, s().createElement(go, {

data: A,
defaultExpandedKeys: m,
defaultSelectedKeys: x,
defaultOpenKeys: b,
onClick: g,
getAsyncTreeData: function(e, t) {

    var n = e.id,
    o = void 0   == =  n ? "" : n,
    a = e.key,
    r = void 0   == =  a ? "" : a;
    r  &&  _([r]), t  &&  y(t), p(e).then((function(n) {

        var a;
        if (n  &&  (null  ==  n ? void 0 : n.result)  &&  (null   == =  (a = null  ==  n ? void 0 : n.result)  ||  void 0   == =  a ? void 0 : a.length) > 0) {

            var i = null  ==  n ? void 0 : n.result[0],
            s = le.buildTreeData(null  ==  i ? void 0 : i.categories, "firstpath/" + (null  ==  e ? void 0 : e.key), e);
            if (!A) return;
            A.forEach((function(e) {

                e.id   == =  o  &&  (e.children = s, e.categories = s)
            })), S(A.slice());
        var c = m;
        - 1   == =  (null  ==  m ? void 0 : m.indexOf(r))  &&  (c.push(r), v(c.slice())), r  &&  _([r]), t  &&  y(t)
    }
}))
},
isAsyncTree: u
})))
},
ho = function(e) {

    function t(t) {

        var n = e.call(this, t)  ||  this;
        n.eventTrackManager = xa.getInstance().EventTrackManager,
        n.pageContainerRef = s().createRef(),
        n.headerContainerRef = s().createRef(),
        n.addCustomViewRef = s().createRef(),
        n.searchProductsFlag = "common",
        n.currentPageNum = 1,
        n.calcHeight = function() {

            return le.calcHeight("height", [n.pageContainerRef], [n.headerContainerRef])
        },
    n.changePageWidth = function(e) {

        var t,
        o = e ? 664 : 280;
        n.setState({

            pageWidth: o
        });
    var a = n.props.title,
    r = n.state.selectedCategory,
    i = null   == =  (t = xa.getInstance().EventTrackManager)  ||  void 0   == =  t ? void 0 : t.catalogLibTrack;
    i  &&  i("expand_catalog", {

        expandCatalogType: "main",
        categoryName: a  ||  (null  ==  r ? void 0 : r.name),
        isOpen: e,
        menuName: n.props.entryText
    })
},
n.cacheRealConfig = function(e, t) {

    var o;
    n.currentPageNum = e;
    var a = n.props.catalogData,
    r = n.state.isInSearchState;
    a  &&  a.id  &&  !r  &&  we.setCacheSearchData(n.searchProductsFlag, I(I({
    }, t), {

    offset: 30 * (e - 1)
}), a.id, "queryConfig"),
xa.getInstance().CatalogManager.addCustomView(e, null   == =  (o = n.addCustomViewRef)  ||  void 0   == =  o ? void 0 : o.current)
},
n.getAndSetData = function(e) {

    var t = Object.assign({
    }, e);
n.setState({

    currentConfig: t
})
},
n.onSortItemSearch = function(e) {

    var t = n.state.currentConfig,
    o = Object.assign({
    }, t, {

    sort: null  ==  e ? void 0 : e.sort,
    sortId: null  ==  e ? void 0 : e.sortId
});
n.setState({

    currentConfig: o
})
},
n.searchProductsFromCatalogTreePanel = function(e, t) {

    var o,
    a,
    r = e.poolIdData;
    if (!t) {

        n.setState({

            searchPlaceHolder: r.name  ||  r.title,
            selectedCategory: r
        });
    var i = Object.assign({
    }, n.props.config, e, {

    offset: 0
});
n.getAndSetData(i)
}
var s = {

    index: 0,
    path: []
},
c = n.props.subMenuData;
(null  ==  c ? void 0 : c.data)  &&  le.getCategoriesById(r.id, c.data, s),
null   == =  (a = null   == =  (o = n.eventTrackManager)  ||  void 0   == =  o ? void 0 : o.signalCatalogToLog)  ||  void 0   == =  a  ||  a.call(o, {

    logType: "category",
    id: null  ==  c ? void 0 : c.id,
    categoryId: r.id,
    name: r.name,
    selectedPath: s
})
},
n.toggleModelTreeShow = function(e) {

    n.setState({

        showTree: e
    }),
le.setCurrentExpandTree(n.props.subMenuData.id, e)
},
n.setSortId = function(e) {

    var t = n.state.currentConfig,
    o = le.getSortParam(e);
    n.setState({

        currentConfig: Object.assign({
        }, t, o)
})
},
n.handleRefresh = function() {

    var e = n.props.handleRefresh,
    t = null  ==  e ? void 0 : e();
    n.setState({

        currentConfig: Object.assign({
        }, t)
})
},
n.onSearchHeader = function(e) {

    var t = (0, n.props.searchConfig)(e);
    n.setState({

        currentConfig: Object.assign({
        }, t),
    showTree: !1
})
},
n.onSearchAllInHeader = function(e) {

    var t = (0, n.props.onSearchBoxAll)(e);
    n.setState({

        currentConfig: Object.assign({
        }, t),
    showTree: !1
})
},
n.onSearchHistoryFunc = function(e) {

    var t = n.props.onSearchHistory,
    o = Object.assign({
    }, n.state.currentConfig, t, {

    text: e
});
n.setState({

    currentConfig: o
})
},
n.onSearchTree = function(e) {

    if (e) {

        var t = n.props,
        o = t.searchConfig,
        a = t.catalogData,
        r = t.autoSuggestData,
        i = n.state.isInSearchState,
        s = o(e),
        c = Object.assign({
        }, s);
    i  ||  (we.setCacheSearchData("common", c, a.id, "queryConfig"), we.setCacheSearchData("common", new Map, a.id, "filterMap")),
    Ae.getInstance().trigger(ge.clearSearchInputText, {
    }),
n.setState({

    currentConfig: c,
    currentAutoSuggestData: N(r, [e])
})
}
},
n.handleHeaderBack = function() {

    var e,
    t,
    o = n.props,
    a = o.subMenuData,
    r = o.catalogData;
    we.clearCacheSearchDataByKeys("search", null  ==  a ? void 0 : a.id),
    n.searchProductsFlag = "common";
    var i = we.getCacheSearchData("common", null  ==  r ? void 0 : r.id);
    if ((null  ==  i ? void 0 : i.filterMap)  ||  new Map, null  ==  i ? void 0 : i.queryConfig) {

        var s = Object.assign({
        }, null  ==  i ? void 0 : i.queryConfig, {

        offset: 0
    }, {

    text: ""
});
n.currentPageNum = 1,
n.setState({

    currentConfig: s
})
}
Ae.getInstance().trigger(ge.clearSearchInputText, {
}),
null   == =  (t = null   == =  (e = n.eventTrackManager)  ||  void 0   == =  e ? void 0 : e.signalCatalogToLog)  ||  void 0   == =  t  ||  t.call(e, {

    logType: "search",
    targetType: "model",
    action: "end",
    area: "productPage",
    searchType: "text",
    text: n.state.currentConfig.text
})
};
var o = t.defaultExpandCatalogTree,
a = t.selectedCategory,
r = t.title,
i = t.autoSuggestData,
c = t.defaultSelectedKeys,
l = void 0   == =  c ? [] : c,
d = t.defaultExpandedKeys,
g = void 0   == =  d ? [] : d,
u = t.defaultOpenKeys,
p = void 0   == =  u ? [] : u;
return n.state = {

    searchPlaceHolder: r  ||  (null  ==  a ? void 0 : a.name),
    height: 0,
    pageWidth: 280,
    showTree: o,
    currentConfig: {
    },
selectedCategory: a,
treeData: [],
isInSearchState: !1,
currentAutoSuggestData: i  ||  [],
defaultSelectedKeys: l,
defaultExpandedKeys: g,
defaultOpenKeys: p
},
Ae.getInstance().on(ge.expandTree, n.toggleModelTreeShow),
n
}
return P(t, e),
t.prototype.componentDidMount = function() {

    xa.getInstance().setRecoverStatus(!1);
    var e = this.props.defaultExpandCatalogTree,
    t = void 0  ! ==   e  &&  e;
    this.toggleModelTreeShow(t)
},
t.prototype.componentWillUnmount = function() {

    Ae.getInstance().off(ge.expandTree, this.toggleModelTreeShow)
},
t.getDerivedStateFromProps = function(e, t) {

    var n,
    o,
    a = e.treeData,
    r = void 0   == =  a ? [] : a,
    i = e.searchConfig,
    s = e.catalogData,
    c = e.showTree,
    l = e.autoSuggestData,
    d = e.defaultSelectedKeys,
    g = void 0   == =  d ? [] : d,
    u = e.defaultExpandedKeys,
    p = void 0   == =  u ? [] : u,
    h = e.selectedCategory,
    f = e.defaultOpenKeys;
    if (!w().isEqual(r, null  ==  t ? void 0 : t.treeData)  ||  !t.showTree  &&  (null  ==  h ? void 0 : h.poolIds)  &&  (null  ==  h ? void 0 : h.poolIds)  ! ==   (null   == =  (n = null  ==  t ? void 0 : t.selectedCategory)  ||  void 0   == =  n ? void 0 : n.poolIds)) {

        var m,
        v = {
        };
    if ((null  ==  h ? void 0 : h.fromEnterpriseCatalog) ? "hardcover_params_backdrop_product"   == =  (null  ==  (v = null  ==  r ? void 0 : r[0]) ? void 0 : v.key)  &&  (v = null   == =  (o = null  ==  v ? void 0 : v.children)  ||  void 0   == =  o ? void 0 : o[0]) : v = h, !v) return null;
    var E = v.poolId,
    x = void 0   == =  E ? "" : E,
    y = v.poolType,
    b = i(m = {

        poolIds: [x],
        poolType: void 0   == =  y ? "" : y
    });
return we.setCacheSearchData("common", {

    queryConfig: b,
    filterMap: new Map,
    currentPageNum: 1,
    showTree: c  ||  !1
}, s.id),
Ae.getInstance().trigger(ge.clearSearchInputText, {
}),
{

    treeData: r,
    currentConfig: Object.assign({
    }, i(m)),
currentAutoSuggestData: l,
defaultSelectedKeys: g,
defaultExpandedKeys: p,
defaultOpenKeys: f,
selectedCategory: v
}
}
return null
},
t.prototype.toggleSearchState = function(e) {

    this.setState({

        isInSearchState: e
    }),
this.toggleModelTreeShow(!e)
},
t.prototype.getFilterMap = function() {

    var e = this.props.catalogData,
    t = this.state.isInSearchState,
    n = we.getCacheSearchData(this.searchProductsFlag, null  ==  e ? void 0 : e.id);
    return t ? new Map : (null  ==  n ? void 0 : n.filterMap)  ||  new Map
},
t.prototype.render = function() {

    var e = this.props,
    t = e.entryText,
    n = e.catalogData,
    o = e.onItemClick,
    a = e.noResultHint,
    r = e.noResultIcon,
    i = e.searchData,
    c = e.buildProduct,
    l = e.processFilters,
    d = e.buildFiltersQueryParams,
    g = e.enableItemInfo,
    u = e.showPriceFilter,
    p = void 0   == =  u  ||  u,
    h = e.needModelApply,
    f = void 0   == =  h  ||  h,
    m = e.showFilter,
    v = void 0   == =  m  ||  m,
    E = e.headerParams,
    x = e.sortItems,
    y = e.isAsyncTree,
    w = e.treeConfig,
    b = e.excludeSearchBox,
    _ = this.state,
    C = _.showTree,
    A = void 0  ! ==   C  &&  C,
    S = _.pageWidth,
    P = _.selectedCategory,
    I = _.treeData,
    T = _.currentConfig,
    M = _.currentAutoSuggestData,
    F = _.defaultSelectedKeys,
    k = _.defaultExpandedKeys,
    V = _.defaultOpenKeys,
    N = this.getFilterMap();
    return s().createElement("div", {

        className: "hsc-product-page-container",
        ref: this.pageContainerRef
    }, s().createElement("div", {

    ref: this.headerContainerRef
}, s().createElement(co, {

showTree: A,
headerParams: E,
autoSuggestData: M,
entryText: t,
catalogData: n,
toggleSearchState: this.toggleSearchState.bind(this),
toggleModelTreeShow: this.toggleModelTreeShow,
currentConfig: T,
sortItems: x,
onFilterSearch: this.onSortItemSearch,
changePageWidth: this.changePageWidth,
onHeaderBack: this.handleHeaderBack.bind(this),
onSearch: this.onSearchHeader,
onSearchHistory: this.onSearchHistoryFunc,
onSearchAllInHeader: this.onSearchAllInHeader.bind(this),
excludeSearchBox: b
})), s().createElement("div", {

className: "product-page-content"
}, s().createElement(po, {

showTree: A,
data: I,
getAsyncTreeData: null  ==  w ? void 0 : w.getAsyncTreeData,
defaultExpandedKeys: k,
defaultSelectedKeys: F,
defaultOpenKeys: V,
handleSearch: this.onSearchTree,
isAsyncTree: y
}), s().createElement(lo, {

showFilter: v,
productConfig: T,
filterMap: N,
title: null  ==  P ? void 0 : P.name,
onItemClick: o,
pageWidth: S,
noResultHint: a,
noResultIcon: r,
searchData: i,
buildProduct: c,
processFilters: l,
buildFiltersQueryParams: d,
enableItemInfo: g,
showPriceFilter: p,
needModelApply: f,
calcHeight: this.calcHeight,
cacheRealConfig: this.cacheRealConfig.bind(this),
setSortId: this.setSortId
})), s().createElement("div", {

className: "add-custom-view",
ref: this.addCustomViewRef
}))
},
t
}(s().Component),
fo = function(e) {

    function t(t) {

        var n = e.call(this, t)  ||  this,
        o = t.searchPictureOptions,
        a = o.imgWidth ? o.imgWidth : 0,
        r = o.imgHeight ? o.imgHeight : 0;
        return n.state = {

            src: o.imgSearchUrl  ||  "",
            imgWidth: a,
            imgHeight: r,
            showSearchPicturePopup: !1,
            smallImgSearchUrl: o.smallImgSearchUrl ? o.smallImgSearchUrl : "",
            selectedSearchPictureCategoryId: o.selectedSearchPictureCategoryId,
            searchPictureCategoriesIds: t.searchPictureCategoriesIds
        },
    n.cropLocData = o.imgSearchLoc ? o.imgSearchLoc : [0,
        0,
        0,
        0],
    n.hasContent = t.hasContent  ||  !1,
    n.cropImage = n.cropImage.bind(n),
    n.closeSearchPicturePopup = n.closeSearchPicturePopup.bind(n),
    n.openSearchPicturePopup = n.openSearchPicturePopup.bind(n),
    n.loopItem = n.loopItem.bind(n),
    n.showModelApplyWin = n.showModelApplyWin.bind(n),
    n
}
return P(t, e),
t.prototype.UNSAFE_componentWillReceiveProps = function(e) {

    this.hasContent = e.hasContent;
    var t = e.searchPictureOptions,
    n = e.searchPictureCategoriesIds;
    this.cropLocData = t.imgSearchLoc ? t.imgSearchLoc : [0,
        0,
        0,
        0],
    this.setState({

        src: t.imgSearchUrl,
        smallImgSearchUrl: t.smallImgSearchUrl,
        imgWidth: t.imgWidth,
        imgHeight: t.imgHeight,
        selectedSearchPictureCategoryId: t.selectedSearchPictureCategoryId,
        showSearchPicturePopup: !1,
        searchPictureCategoriesIds: n
    })
},
t.prototype.cropImage = function() {

    var e,
    t = this;
    if (void 0  ! ==   this.cropper.getCroppedCanvas()) {

        var n = this.cropper.getCroppedCanvas().toDataURL(),
        o = this.cropper.getData();
        this.cropLocData = [Number.parseInt(o.x),
            Number.parseInt(o.y),
            Number.parseInt(o.x + o.width),
            Number.parseInt(o.y + o.height)],
        this.setState({

            smallImgSearchUrl: n,
            selectedSearchPictureCategoryId: ""
        }, (function() {

        t.searchPicture(t.cropLocData)
    })),
this.closeSearchPicturePopup();
var a = null   == =  (e = xa.getInstance().EventTrackManager)  ||  void 0   == =  e ? void 0 : e.catalogLibTrack;
a  &&  a("image_search_reframe_event")
}
},
t.prototype.handleCategoryClick = function(e) {

    var t;
    this.searchPicture(this.cropLocData, e),
    this.setState({

        selectedSearchPictureCategoryId: e.id,
        showSearchPicturePopup: !1
    });
var n = null   == =  (t = xa.getInstance().EventTrackManager)  ||  void 0   == =  t ? void 0 : t.catalogLibTrack;
n  &&  n("image_search_event", {

    sCategory: e.id
})
},
t.prototype.searchPicture = function(e, t) {

    void 0   == =  e  &&  (e = []);
    var n = {

        imgSearchUrl: this.state.src,
        imgSearchLoc: e,
        imgWidth: this.state.imgWidth,
        imgHeight: this.state.imgHeight,
        allItems: t  &&  t.allItems,
        smallImgSearchUrl: this.state.smallImgSearchUrl,
        selectedSearchPictureCategoryId: t  &&  t.id  ||  ""
    };
this.props.onSearchPictureClick(n, !t)
},
t.prototype.closeSearchPicturePopup = function() {

    this.setState({

        showSearchPicturePopup: !1
    })
},
t.prototype.openSearchPicturePopup = function() {

    this.cropper.setData({

        x: this.cropLocData[0],
        y: this.cropLocData[1],
        width: this.cropLocData[2] - this.cropLocData[0],
        height: this.cropLocData[3] - this.cropLocData[1]
    }),
this.setState({

    showSearchPicturePopup: !0
})
},
t.prototype.loopItem = function(e, t) {

    if (e) {

        var n = e.id   == =  this.state.selectedSearchPictureCategoryId;
        return this.state.selectedSearchPictureCategoryId  ||  1  ! ==   t  ||  (n = !0),
        s().createElement(mo, {

            handleCategoryClick: this.handleCategoryClick.bind(this),
            selected: n,
            key: e.id,
            keyName: e.name,
            category: e
        })
}
},
t.prototype.showModelApplyWin = function() {

    var e = xa.getInstance().CatalogManager;
    e  &&  e.eventsManager.showModelApplyPanel()
},
t.prototype.render = function() {

    var e = this,
    t = this.state.showSearchPicturePopup ? " search-picture-popup-show" : " hide",
    n = this.state.showSearchPicturePopup ? "screenshot screenshotSelect" : "screenshot";
    return s().createElement("div", {

        className: "image-search"
    }, s().createElement("div", {

    className: "search-content"
}, s().createElement("div", {

className: "left"
}, s().createElement(C.default, {

style: {

    height: 117,
    width: 174
},
preview: ".img-preview",
guides: !1,
src: this.state.smallImgSearchUrl,
minContainerWidth: 174,
minContainerHeight: 117,
modal: !1,
autoCrop: !0,
center: !1,
highlight: !1,
background: !1,
viewMode: 1,
scalable: !1,
zoomable: !1,
zoomOnTouch: !1,
className: "search-picture-small-cropper"
}), s().createElement("div", {

className: "cover"
}), s().createElement("div", {

className: n,
onClick: this.openSearchPicturePopup
}, s().createElement(ne, {

showType: "hs_mian_shoudongkuangxuan",
customClass: "screen-shot-icon"
}), s().createElement("span", {

className: "txt"
}, o.A.t("search.manual_selection")))), s().createElement("div", {

className: "right"
}, s().createElement("div", {

className: "image-category-tree"
}, s().createElement("ul", {

ref: "category-tree",
className: "image-category-items"
}, this.state.searchPictureCategoriesIds.map((function(t, n) {

return e.loopItem(t, n)
})))))), !this.hasContent  &&  s().createElement("div", {

className: "no-relative-container"
}, s().createElement("div", {

className: "no-relative-model"
}, s().createElement("div", {

className: "no-result-tips"
}, s().createElement("span", {

className: "no-relative-model-text"
}, o.A.t("search.no_relative_model"), s().createElement("span", {

className: "model-apply-tip",
onClick: this.showModelApplyWin
}, " ", o.A.t("search.model_apply"), " "), s().createElement("span", {

className: "no-relative-model-text no-relative-model-text-ba"
}, o.A.t("search.ba")))))), s().createElement("div", {

className: "search-picture-popup" + t
}, s().createElement("div", {

className: "search-picture-cropper-container"
}, s().createElement(C.default, {

style: {

    height: 200,
    width: 314,
    borderRadius: "10px"
},
preview: ".img-preview",
guides: !0,
src: this.state.src,
ref: function(t) {

    e.cropper = t
},
minContainerWidth: 314,
minContainerHeight: 200,
minCropBoxWidth: 40,
minCropBoxHeight: 40,
viewMode: 1,
scalable: !1,
zoomable: !1,
zoomOnTouch: !1,
className: "search-picture-cropper"
})), s().createElement("div", {

className: "search-picture-tip"
}, o.A.t("search.select_area_need_to_be_identified")), s().createElement("div", {

className: "search-picture-buttons"
}, s().createElement("button", {

className: "search-picture-button search-picture-cancel",
onClick: this.closeSearchPicturePopup
}, o.A.t("search.cancel")), s().createElement("button", {

className: "search-picture-button search-picture-confirm",
onClick: this.cropImage
}, o.A.t("search.confirm")))))
},
t
}(i.Component),
mo = function(e) {

    function t(t) {

        var n = e.call(this, t)  ||  this;
        return n.state = {

            isHovering: !1
        },
    n.handleMouseOver = n.handleMouseOver.bind(n),
    n.handleMouseOut = n.handleMouseOut.bind(n),
    n
}
return P(t, e),
t.prototype.handleMouseOver = function() {

    this.setState({

        isHovering: !0
    })
},
t.prototype.handleMouseOut = function() {

    this.setState({

        isHovering: !1
    })
},
t.prototype.render = function() {

    var e = this.props.keyName,
    t = this.props.selected ? " selected-item" : "";
    return s().createElement("li", {

        className: "image-category-filter-item ",
        title: e
    }, s().createElement("div", {

    className: "mouse-handle",
    onClick: this.props.handleCategoryClick.bind(null, this.props.category),
    onMouseOver: this.handleMouseOver,
    onMouseOut: this.handleMouseOut
}, s().createElement("div", {

className: "image-category-name " + t
}, e)))
},
t
}(s().Component),
vo = "all-items-id",
Eo = function(e) {

    var t = V((0, i.useState)(!0), 2),
    n = t[0],
    a = t[1],
    r = V((0, i.useState)(e.searchPictureOptions), 2),
    c = r[0],
    d = r[1],
    g = V((0, i.useState)(!0), 2),
    u = g[0],
    p = g[1],
    h = V((0, i.useState)([]), 2),
    f = h[0],
    m = h[1],
    v = function(e, t) {

        p(t),
        d(e)
    };
(0, i.useEffect)((function() {

    m([]), v(e.searchPictureOptions, !0)
}), [e.searchPictureOptions]),
(0, i.useEffect)((function() {

    var e, t = xa.getInstance().EventTrackManager;
    return null   == =  (e = null  ==  t ? void 0 : t.signalCatalogToLog)  ||  void 0   == =  e  ||  e.call(t, {

        logType: "search",
        targetType: "model",
        action: "start",
        searchType: "image"
    }),
function() {

    var e;
    null   == =  (e = null  ==  t ? void 0 : t.signalCatalogToLog)  ||  void 0   == =  e  ||  e.call(t, {

        logType: "search",
        targetType: "model",
        action: "end",
        searchType: "image"
    })
}
}), []),
(0, i.useEffect)((function() {

    F((function(e) {

        return I(I({
        }, e), {

        isLoading: !0
    })
})), _.pageNum = 1, _.offset = 0, _.attributeIds = "", E(_, !0).then((function(e) {

var t, n, o = e.filters,
r = e.items,
i = e.total;
F({

    isLoading: !1,
    filters: o,
    items: r,
    total: i
}), a(e.hasContent), setTimeout((function() {

K()
})), u  &&  m((n = [], (t = e.categoryFacets)  &&  t.length > 0  &&  ((n = Object.assign([], t)).some((function(e) {

return e.id   == =  vo
}))  ||  n.unshift({

id: vo,
name: "全部类目",
allItems: !0
}), n = n.length > 4 ? n.slice(0, 4) : n), n)), p(!0)
}))
}), [c]);
var E = function(e, t) {

    var n = c.selectedSearchPictureCategoryId;
    !n  &&  t ? n = "" : !c.selectedSearchPictureCategoryId  &&  f[1] ? n = f[1].id  ||  "" : c.selectedSearchPictureCategoryId   == =  vo  &&  (n = "");
    var o = {

        limit: 30,
        imageUrl: c.imgSearchUrl,
        bbox: c.imgSearchLoc,
        text: "",
        allItems: c.allItems  ||  !1,
        categoriesIds: n  ||  "",
        imageSearch: !0
    },
a = Object.assign(_, e, o),
r = xa.getInstance().CatalogManager,
i = r  &&  r.dataManager,
s = i  &&  i.searchImageProducts.bind(i);
return we.getProducts(a, s, C)
},
x = (0, l.useSelector)((function(e) {

    return e.pageContainer.style
})),
y = e.title,
w = e.categoryTypes,
b = e.config,
_ = void 0   == =  b ? {

    offset: 0,
    pageNum: 1,
    limit: 30
} : b,
C = e.buildProduct,
A = e.filterMap,
S = e.setPageData,
P = e.onItemClick,
T = V((0, i.useState)({

    isLoading: !0,
    filters: {

        outerFilters: [],
        restFilters: []
    },
items: [],
total: 0
}), 2),
M = T[0],
F = T[1],
k = M.isLoading,
N = M.filters,
D = M.items,
B = M.total,
R = we.getSortItems(w),
L = (0, i.useRef)(null),
U = (0, i.useRef)(null),
O = (0, i.useRef)(null),
z = (0, i.useRef)(null),
W = V((0, i.useState)(0), 2),
j = W[0],
Q = W[1],
H = function(e, t) {

    return e  &&  e.current ? e.current.getBoundingClientRect()[t] : 0
},
K = function() {

    Q(G())
},
G = function() {

    var e = H(L, "height"),
    t = H(U, "height"),
    n = H(O, "height");
    return e - H(z, "height") - t - n
},
q = function(e) {

    return F((function(e) {

        return I(I({
        }, e), {

        isLoading: !0
    })
})),
_.pageNum = 1,
_.offset = 0,
E(e).then((function(e) {

    var t = e.filters,
    n = e.items,
    o = e.total;
    F({

        isLoading: !1,
        filters: t,
        items: n,
        total: o
    }), K()
}))
};
return s().createElement("div", {

    className: "hsc-search-picture-page-container",
    ref: L
}, s().createElement("div", {

className: "search-picture-header-container",
ref: U
}, s().createElement(ke, {

placeholder: o.A.t("search.please_input"),
useDiyPlaceholder: !0,
handleSearch: function(e) {

    return F((function(e) {

        return I(I({
        }, e), {

        isLoading: !0
    })
})), E({

pageNum: 1,
offset: 0,
text: e
}).then((function(e) {

var t = e.filters,
n = e.items,
o = e.total;
F({

    isLoading: !1,
    filters: t,
    items: n,
    total: o
}), K()
}))
},
showSearchPicture: !0,
backIconType: ie.Config.SEARCH_BACK_ICON_TYPE.Back,
setPageData: S,
handleBack: function() {

    var t = e.headerBackClick;
    t ? t() : S  &&  S({

        showProductPage: !0
    })
}
}), s().createElement(be, {

items: R,
onFilterSearch: q,
currentConfig: _
})), s().createElement("div", {

className: "product-page-content"
}, s().createElement("div", {

className: "hsc-model-container",
style: x
}, s().createElement("div", {

ref: O
}, s().createElement(fo, {

onSearchPictureClick: function(e, t) {

    A.clear(), v(e, t)
},
searchPictureCategoriesIds: f,
hasContent: n,
searchPictureOptions: c
})), N  &&  s().createElement(tt, {

filters: N,
ref: z,
onFilterSearch: q,
filterMap: A,
title: y
}), s().createElement(ct, {

isLoading: k,
requestLimit: 30,
items: D,
getData: function(e) {

    void 0   == =  e  &&  (e = 1);
    var t = 30 * (e - 1);
    return E(I(I({
    }, _), {

    offset: t,
    limit: 30,
    pageNum: e
})).then((function(e) {

return e.items
}))
},
containerHeight: j,
changeHeight: K,
total: B,
needModelApply: !0
}, (function(e) {

return e.map((function(e) {

    var t = e.uuid;
    return s().createElement(Xt, {

        key: t,
        item: e,
        onItemClick: P,
        currentConfig: _
    })
}))
})))))
};
! function(e) {

    e.ACTIVITY = "activity",
    e.COMMISSION = "commission",
    e.MODELLIBRARY = "modelLibrary",
    e.ENTERPRISE_PACKAGE = "package",
    e.ENTERPRISE = "enterprise"
}(uo  ||  (uo = {
}));
var xo,
yo,
wo = {

    offset: 0,
    limit: 30,
    sort: "uploadTime"
},
bo = function() {

    function e(e) {

        var t;
        this.menuData = xa.getInstance().getMenuData(),
        this.props = e,
        this.catalogManager = xa.getInstance().CatalogManager;
        var n = null   == =  (t = this.catalogManager)  ||  void 0   == =  t ? void 0 : t.dataManager;
        this.getSortItems = null  ==  n ? void 0 : n.getSortItems.bind(n)
    }
return e.prototype.build = function() {

    var e;
    return I(I({
    }, this.props), {

    searchData: this.searchData,
    sortItems: null   == =  (e = this.getSortItems)  ||  void 0   == =  e ? void 0 : e.call(this, {

        type: 3
    }),
subMenuData: this.subMenuData,
pageType: this.pageType,
showSearchPicture: this.showSearchPicture,
treeData: this.treeData,
treeConfig: this.treeConfig,
excludeSearchBox: this.excludeSearchBox,
autoSuggestData: this.autoSuggestData,
headerParams: this.headerParams,
headerBackData: this.headerBackData,
headerTooltipData: this.headerTooltipData,
searchConfig: this.searchConfig,
onSearchBoxAll: this.onSearchBoxAll,
isAsyncTree: this.isAsyncTree,
onSearchHistory: this.onSearchHistory,
enableItemInfo: this.enableItemInfo,
defaultExpandedKeys: this.defaultExpandedKeys,
defaultSelectedKeys: this.defaultSelectedKeys,
defaultOpenKeys: this.defaultOpenKeys
})
},
Object.defineProperty(e.prototype, "productPageData", {

    get: function() {

        var e, t = {

            type: 3
        };
    this.props.catalogData.id   == =  (null  ==  uo ? void 0 : uo.ENTERPRISE_PACKAGE)  &&  (t.type = 1);
    var n = null   == =  (e = this.getSortItems)  ||  void 0   == =  e ? void 0 : e.call(this, t);
    return {

        package: {

            searchConfig: this.handleSearchPackage,
            onSearchBoxAll: this.handleSearchBoxAllEnterprise,
            autoSuggestData: this.getEnterpriseAutoSuggestData([null  ==  uo ? void 0 : uo.ENTERPRISE_PACKAGE]),
            excludeHeaderParams: [me.FavShopIcon, me.RefreshIcon],
            excludeSearchBox: [fe.SearchHistoryHotword],
            showSearchPicture: !1,
            categoryTreeConfig: {

                getAsyncTreeData: this.getAsyncTreeDataPackage
            },
        modelApply: !1,
        enableFavIcon: !1,
        catagoryData: this.menuData.find((function(e) {

            return e.id   == =  B.enterpriseModelLibrary
        })),
    isAsyncTree: !0,
    enableItemInfo: !0,
    sortItems: n
},
enterprise: {

    searchConfig: this.handleSearchEnterprise,
    onSearchBoxAll: this.handleSearchBoxAllEnterprise,
    showSearchPicture: !1,
    autoSuggestData: this.getEnterpriseAutoSuggestData([null  ==  uo ? void 0 : uo.ENTERPRISE_PACKAGE]),
    excludeHeaderParams: [me.FavShopIcon, me.RefreshIcon],
    excludeSearchBox: [fe.SearchHistoryHotword],
    catagoryData: this.menuData.find((function(e) {

        return e.id   == =  B.enterpriseModelLibrary
    })),
modelApply: !1,
enableFavIcon: !1,
enableItemInfo: !0,
sortItems: n,
excludeInAutosuggest: []
}
}
},
enumerable: !1,
configurable: !0
}),
e.prototype.handleSearchActivity = function() {
},
e.prototype.getAsyncTreeDataActivity = function() {
},
e.prototype.handleSearchPackage = function(e) {

    var t,
    n = e.poolIds,
    o = void 0   == =  n ? [] : n,
    a = e.poolType,
    r = void 0   == =  a ? "" : a,
    i = e.notAllocated,
    s = void 0  ! ==   i  &&  i,
    c = e.decoFolderIdList,
    l = void 0   == =  c ? [] : c,
    d = e.categoriesIds,
    g = void 0   == =  d ? "" : d,
    u = e.searchInSelectedFolder,
    p = void 0  ! ==   u  &&  u,
    h = e.text,
    f = void 0   == =  h ? "" : h;
    return t = e.isSearchCategoryOption ? {

        poolIds: o,
        poolType: r,
        notAllocated: s,
        categoriesIds: g,
        searchInSelectedFolder: p,
        searchByPoolId: !0,
        text: f
    } : {

    poolIds: o,
    poolType: r,
    notAllocated: s,
    decoFolderIdList: l,
    categoriesIds: g,
    searchByPoolId: !0,
    searchInSelectedFolder: p,
    text: f
},
Object.assign({

    offset: 0,
    limit: 30,
    sort: "uploadTime"
}, t)
},
e.prototype.getAsyncTreeDataPackage = function(e) {

    var t,
    n = e.branchId;
    if (!n) return Promise.resolve(!1);
    var o = null   == =  (t = xa.getInstance().CatalogManager)  ||  void 0   == =  t ? void 0 : t.dataManager;
    return null  ==  o ? void 0 : o.getModelEnterprisePackageList({

        branchId: n
    })
},
e.prototype.handleSearchCommission = function() {
},
e.prototype.getTreeDataCommission = function() {
},
e.prototype.handleSearch = function() {
},
e.prototype.handleSearchEnterprise = function(e) {

    var t = e.poolIds,
    n = e.poolType,
    o = e.notAllocated,
    a = e.categoriesIds,
    r = e.searchInSelectedFolder,
    i = e.text,
    s = void 0   == =  i ? "" : i;
    return Object.assign({

        offset: 0,
        limit: 30,
        sort: "uploadTime"
    }, {

    poolIds: t,
    poolType: n,
    notAllocated: o,
    categoriesIds: a,
    searchInSelectedFolder: r,
    searchByPoolId: !0,
    text: s
})
},
Object.defineProperty(e.prototype, "subMenuData", {

    get: function() {

        var e = this.props,
        t = e.subMenuData,
        n = e.subMenuId;
        return t  ||  (n ? {

            id: n
        } : void 0)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "searchData", {

    get: function() {

        var e, t = null   == =  (e = this.catalogManager)  ||  void 0   == =  e ? void 0 : e.dataManager,
        n = null  ==  t ? void 0 : t.searchProducts.bind(t),
        o = this.props.searchData;
        return void 0   == =  o ? n : o
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "showTreeControl", {

    get: function() {

        var e, t = this.props.catalogData;
        return (null   == =  (e = null  ==  t ? void 0 : t.categories)  ||  void 0   == =  e ? void 0 : e.length) > 0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "sortItems", {

    get: function() {

        var e, t = this.props;
        return t.selectedCategory, t.sortItems, null   == =  (e = this.productPageData["" + this.pageType])  ||  void 0   == =  e ? void 0 : e.sortItems
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "defaultExpandCatalogTree", {

    get: function() {

        var e = this.props,
        t = e.defaultExpandCatalogTree,
        n = e.subMenuId,
        o = e.isExpendTree,
        a = le.getCurrentExpandTree(n);
        return !!o  ||  (void 0  ! ==   a ? a : t)
    },
enumerable: !1,
configurable: !0
}),
e.prototype.getTreeData = function() {

    var e,
    t,
    n = this.props.catalogData,
    o = (null   == =  (e = this.productPageData["" + this.pageType])  ||  void 0   == =  e ? void 0 : e.catagoryData)  ||  {
    },
a = null   == =  (t = null  ==  o ? void 0 : o.data)  ||  void 0   == =  t ? void 0 : t.find((function(e) {

    return e.id   == =  (null  ==  n ? void 0 : n.id)
}));
return le.buildAllTreeData(null  ==  a ? void 0 : a.categories)
},
Object.defineProperty(e.prototype, "treeData", {

    get: function() {

        return this.getTreeData()
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "treeConfig", {

    get: function() {

        return {

            showTreeControl: !0,
            defaultExpandCatalogTree: this.defaultExpandCatalogTree,
            getAsyncTreeData: this.getAsyncTreeData
        }
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "pageType", {

    get: function() {

        var e = this.props,
        t = e.isActivity,
        n = e.isCategoryPool;
        e.pageType;
        var o = e.isEnterprise,
        a = this.props.catalogData;
        return "package"   == =  (null  ==  a ? void 0 : a.id)  &&  o ? uo.ENTERPRISE_PACKAGE : o ? uo.ENTERPRISE : t ? uo.ACTIVITY : n ? uo.COMMISSION : uo.MODELLIBRARY
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "getAsyncTreeData", {

    get: function() {

        var e, t;
        return this.props.getAsyncTreeData  ||  (null   == =  (t = null   == =  (e = this.productPageData["" + this.pageType])  ||  void 0   == =  e ? void 0 : e.categoryTreeConfig)  ||  void 0   == =  t ? void 0 : t.getAsyncTreeData)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "excludeSearchBox", {

    get: function() {

        var e;
        return this.props.excludeSearchBox  ||  (null   == =  (e = this.productPageData["" + this.pageType])  ||  void 0   == =  e ? void 0 : e.excludeSearchBox)  ||  []
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "showSearchPicture", {

    get: function() {

        var e;
        return this.props.showSearchPicture  ||  (null   == =  (e = this.productPageData["" + this.pageType])  ||  void 0   == =  e ? void 0 : e.showSearchPicture)  ||  !1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "autoSuggestData", {

    get: function() {

        var e;
        return this.props.autoSuggestData  ||  (null   == =  (e = this.productPageData["" + this.pageType])  ||  void 0   == =  e ? void 0 : e.autoSuggestData)  ||  []
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "searchConfig", {

    get: function() {

        var e;
        return this.props.searchConfig  ||  (null   == =  (e = this.productPageData["" + this.pageType])  ||  void 0   == =  e ? void 0 : e.searchConfig)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "onSearchBoxAll", {

    get: function() {

        var e;
        return this.props.onSearchBoxAll  ||  (null   == =  (e = this.productPageData["" + this.pageType])  ||  void 0   == =  e ? void 0 : e.onSearchBoxAll)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "isAsyncTree", {

    get: function() {

        var e;
        return this.props.isAsyncTree  ||  (null   == =  (e = this.productPageData["" + this.pageType])  ||  void 0   == =  e ? void 0 : e.isAsyncTree)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "enableItemInfo", {

    get: function() {

        var e;
        return this.props.enableItemInfo  ||  (null   == =  (e = this.productPageData["" + this.pageType])  ||  void 0   == =  e ? void 0 : e.enableItemInfo)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "onSearchHistory", {

    get: function() {

        var e, t, n = xa.getInstance().getMenuData().find((function(e) {

            return e.id   == =  B.enterpriseModelLibrary
        })),
    o = n.data,
    a = void 0   == =  o ? [] : o;
    n.text;
    var r = (null   == =  (t = null   == =  (e = this.productPageData)  ||  void 0   == =  e ? void 0 : e.enterprise)  ||  void 0   == =  t ? void 0 : t.excludeInAutosuggest)  ||  [],
    i = [];
    return a.forEach((function(e) {

        var t, n = e.id,
        o = void 0   == =  n ? "" : n;
        e.name;
        var a = e.poolId,
        s = void 0   == =  a ? "" : a,
        c = e.children,
        l = void 0   == =  c ? [] : c;
        if (null  ==  r ? void 0 : r.includes(o))
        if ("hardcover_params_backdrop"   == =  o) l.forEach((function(e) {

            var t;
            if (e) {

                var n = e.children,
                o = void 0   == =  n ? [] : n,
                a = (null  ==  o ? void 0 : o.length) > 0  &&  (null   == =  (t = o[0])  ||  void 0   == =  t ? void 0 : t.poolId);
                i.push(a)
            }
    }));
else {

    var d = (null  ==  l ? void 0 : l.length) > 0  &&  (null   == =  (t = l[0])  ||  void 0   == =  t ? void 0 : t.poolId)  ||  "";
    d  &&  i.push(d)
}
else i.push(s)
})), Object.assign(wo, {

poolIds: i,
poolType: "",
searchByPoolId: !0
})
},
enumerable: !1,
configurable: !0
}),
e.prototype.handleSearchBoxAllEnterprise = function(e) {

    var t = le.getAllEnterprisePoolIds();
    return Object.assign({

        offset: 0,
        limit: 30,
        sort: "uploadTime"
    }, {

    poolIds: t,
    poolType: "",
    text: e,
    searchByPoolId: !0
})
},
e.prototype.getEnterpriseAutoSuggestData = function(e) {

    var t = xa.getInstance().getMenuData().find((function(e) {

        return e.id   == =  B.enterpriseModelLibrary
    })),
n = t.data,
o = void 0   == =  n ? [] : n,
a = t.text,
r = void 0   == =  a ? "" : a,
i = le.getAllEnterprisePoolIds(),
s = [];
return o.forEach((function(t) {

    var n = t.id,
    o = void 0   == =  n ? "" : n,
    a = t.name,
    r = void 0   == =  a ? "" : a,
    i = t.poolId,
    c = void 0   == =  i ? "" : i;
    t.notAllocated, (null  ==  e ? void 0 : e.includes(o))  ||  s.push({

        name: r,
        poolIds: [c],
        poolType: o,
        isSearchCategoryOption: !0
    })
})),
N([{

        name: r,
        poolIds: i,
        poolType: "",
        isSearchCategoryOption: !0
    }], s)
},
e.prototype.getModelLibraryAutoSuggestData = function() {

    return [{

            text: xa.getInstance().getMenuData().find((function(e) {

                return e.id   == =  B.modelLibrary
            })).text,
        onClick: function() {
        }
}].concat([])
},
Object.defineProperty(e.prototype, "headerParams", {

    get: function() {

        var e, t = [me.BackBtn, me.ExpandBtn, me.FavShopIcon, me.RefreshIcon, me.ShowTree, me.SortItems, me.Title, me.TreeControl],
        n = [],
        o = (null   == =  (e = this.productPageData["" + this.pageType])  ||  void 0   == =  e ? void 0 : e.excludeHeaderParams)  ||  [];
        return (null  ==  o ? void 0 : o.length) > 0  &&  t.forEach((function(e, t) {

            o.includes(e)  &&  n.push(t)
        })), n.length > 0  &&  n.map((function(e) {

        delete t[e]
    })), t = t.filter(Boolean)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "headerTooltipData", {

    get: function() {

        var e = this.props.catalogData,
        t = {
        };
    return "fp"   == =  ie.Config.TENANT  &&  "271362f5-7b8a-49c9-b925-b7c24e06dfc2"   == =  e.id  &&  (t = {

        tooltipContent: {

            icon: "hs_shuxingmianban_xiangqing",
            iconHover: "hs_shuxingmianban_xiangqinghover",
            tooltipTitle: "AI Fabric automatically simulates the curtain waving and fabric falling effect"
        }
}), t
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "headerBackData", {

    get: function() {

        return {

            fromMerchantLandingPage: !1,
            backTitle: "",
            dropdownOptions: []
        }
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "defaultExpandedKeys", {

    get: function() {

        var e = (0, l.useSelector)((function(e) {

            return e.selectMenu
        })).selectedCategory;
    if (!e) return [];
    var t = this.props.isEnterprise,
    n = e.fromEnterpriseCatalog,
    o = e.type;
    return !t  ||  n  &&  o   == =  uo.ENTERPRISE_PACKAGE ? [] : (null  ==  e ? void 0 : e.needExpendKeys)  ||  []
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "defaultSelectedKeys", {

    get: function() {

        var e = (0, l.useSelector)((function(e) {

            return e.selectMenu
        })).selectedCategory;
    if (!e) return [];
    var t = this.props.isEnterprise,
    n = e.fromEnterpriseCatalog,
    o = e.type,
    a = e.key,
    r = e.id;
    return t  &&  !n ? o   == =  uo.ENTERPRISE_PACKAGE ? String(r)  &&  [String(r)] : a ? [a] : [] : []
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "defaultOpenKeys", {

    get: function() {

        var e = (0, l.useSelector)((function(e) {

            return e.selectMenu
        })).selectedCategory;
    if (!e) return [];
    var t = this.props.isEnterprise,
    n = e.fromEnterpriseCatalog,
    o = e.type,
    a = e.rootId;
    return e.id, !t  ||  n  &&  o   == =  uo.ENTERPRISE_PACKAGE ? [] : a ? [a] : []
},
enumerable: !1,
configurable: !0
}),
e
}(),
_o = new Map,
Co = {

    showProductPage: !0,
    searchPictureOptions: {

        imgSearchUrl: "",
        smallImgSearchUrl: "",
        imgSearchLoc: [],
        imgWidth: 0,
        imgHeight: 0,
        allItems: !1,
        selectedSearchPictureCategoryId: ""
    }
},
Ao = function(e) {

    e.catalogData,
    e.subMenuData;
    var t = e.config,
    n = (0, l.useSelector)((function(e) {

        return e.selectMenu
    })),
o = V((0, i.useState)(t), 2),
a = o[0];
o[1];
var r = (0, l.useDispatch)(),
c = n.selectedCategory,
d = n.menuCatalogData,
g = V((0, i.useState)(Co), 2),
u = g[0],
p = g[1];
(0, i.useEffect)((function() {

    _o.clear(), _o.set("sort", {

        id: "rank"
    })
}), [u.searchPictureOptions]),
(0, i.useEffect)((function() {

    p(Object.assign({
    }, Co))
}), [c.id]);
var h = function(t) {

    var n = e.searchData;
    return "customedRender"   == =  (null  ==  d ? void 0 : d.source)  &&  function(e) {

        (null  ==  d ? void 0 : d.id)   == =  (null  ==  c ? void 0 : c.id) ? Object.assign(e, {

            poolIds: [],
            rootId: null  ==  d ? void 0 : d.rootId,
            searchByPoolId: !1
        }): Object.assign(e, {

        rootId: void 0,
        poolIdData: c,
        searchByPoolId: !0
    }),
e.searchText = e.text
}(t),
n
};
if (e.searchPictureOptions  &&  !e.showProductPage) return s().createElement(Eo, I({
}, e, {

setPageData: p,
filterMap: _o,
headerBackClick: e.headerBackClick,
searchPictureOptions: e.searchPictureOptions
}));
if (u.showProductPage) {

    var f = new bo(e).build();
    return "customedRender"   == =  (null  ==  d ? void 0 : d.source) ? s().createElement(no, I({

        setPageData: p
    }, f, {

    handleRefresh: function(t) {

        var n = e.config,
        o = Object.assign({
        }, n, {

        rootId: null  ==  d ? void 0 : d.rootId,
        poolIds: []
    });
return r(Y({

    selectedCategory: d
})), o
},
searchData: h,
config: a,
selectedCategory: I({
}, c)
})) : (null  ==  e ? void 0 : e.isEnterprise) ? (f = Object.assign(f, {

catalogData: d,
selectedCategory: c
}), s().createElement(ho, I({

setPageData: p
}, f, {

searchData: h
}))) : s().createElement(no, I({

setPageData: p
}, f, {

searchData: h,
selectedCategory: c
}))
}
return s().createElement(Eo, I({
}, e, {

setPageData: p,
filterMap: _o,
searchPictureOptions: u.searchPictureOptions
}))
},
So = function(e) {

    var t = e.filters,
    n = e.catalogData,
    a = e.selectCategoryId,
    r = e.refreshNum,
    c = xa.getInstance().CatalogManager,
    l = V((0, i.useState)(void 0), 2),
    d = l[0],
    g = l[1],
    u = le.getQueryStrings(),
    p = parseInt(u.decoPackageId),
    h = "ihomeDecoration"   == =  u.env,
    f = n.source,
    m = n.id,
    v = n.fromEnterpriseCatalog;
    (0, i.useEffect)((function() {

        "fp"   == =  ie.Config.TENANT ? (a  &&  g(void 0), x()) : "customedRender"   == =  f ? b() : v ? _() : C()
    }), [m, r]);
var E = xa.getInstance().activeEnvironmentId,
x = function() {

    Promise.all([c.dataManager.getEnterpriseFolders({

            type: "3D"
        }), c.dataManager.getEnterpriseFolders({

        type: "2D"
    }), c.dataManager.getEnterpriseFolders({

    type: "ai"
}), c.dataManager.getEnterpriseFolders({

type: "aimaterial"
})]).then((function(e) {

var t, n, r, i, s, c, l, d = null   == =  (t = e[0])  ||  void 0   == =  t ? void 0 : t.result[0],
u = null   == =  (n = e[1])  ||  void 0   == =  n ? void 0 : n.result[0],
p = null   == =  (r = e[2])  ||  void 0   == =  r ? void 0 : r.result[0],
h = null   == =  (i = e[3])  ||  void 0   == =  i ? void 0 : i.result[0],
f = N([{

        categories: [],
        domain: "enterprise",
        gmtCreate: d.gmtCreate,
        gmtModified: d.gmtModified,
        id: d.id,
        name: d.name,
        parentId: 0,
        poolId: d.id,
        type: d.type
    }], d.categories  ||  []),
m = N([{

        categories: [],
        domain: "enterprise",
        gmtCreate: u.gmtCreate,
        gmtModified: u.gmtModified,
        id: u.id,
        name: u.name,
        parentId: 0,
        poolId: u.id,
        type: u.type
    }], u.categories  ||  []),
v = N([{

        categories: [],
        domain: "enterprise",
        gmtCreate: p.gmtCreate,
        gmtModified: p.gmtModified,
        id: p.id,
        name: p.name,
        parentId: 0,
        poolId: p.id,
        type: p.type
    }], p.categories  ||  []),
x = N([{

        categories: [],
        domain: "enterprise",
        gmtCreate: h.gmtCreate,
        gmtModified: h.gmtModified,
        id: h.id,
        name: h.name,
        parentId: 0,
        poolId: h.id,
        type: h.type
    }], h.categories  ||  []),
y = null  ==  d ? void 0 : d.id,
w = null   == =  adskUser  ||  void 0   == =  adskUser ? void 0 : adskUser.getBenefitMeta("whiteLabel", "customTeamModelLibrary"),
b = null   == =  (s = null   == =  adskUser  ||  void 0   == =  adskUser ? void 0 : adskUser.checkBenefit("whiteLabel", "tilelookAgentCustomization"))  ||  void 0   == =  s ? void 0 : s.useful,
_ = [{

        name: o.A.t("catalog.enterprise_model"),
        id: "enterprise_model",
        props: {

            search_pools: "" + d.id
        },
    isRoot: !0,
    categories: f,
    hide: null   == =  (c = null  ==  w ? void 0 : w["3D"])  ||  void 0   == =  c ? void 0 : c.hide
}, {

name: o.A.t("catalog.enterprise_material"),
id: "enterprise_material",
props: {

    search_pools: "" + u.id
},
isRoot: !0,
categories: m,
hide: (null   == =  (l = null  ==  w ? void 0 : w["2D"])  ||  void 0   == =  l ? void 0 : l.hide)  ||  (null   == =  adskUser  ||  void 0   == =  adskUser ? void 0 : adskUser.agentId)  &&  b
}, {

name: "AI Modeler",
id: "aimodeler",
props: {

    search_pools: "" + p.id
},
isRoot: !0,
categories: v,
hide: null   == =  adskUser  ||  void 0   == =  adskUser ? void 0 : adskUser.agentId
}, {

name: "AI Texturer",
id: "aimaterial",
props: {

    search_pools: "" + h.id
},
isRoot: !0,
categories: x,
hide: null   == =  adskUser  ||  void 0   == =  adskUser ? void 0 : adskUser.agentId
}, {

name: "AI Styler",
id: "aistyler",
hide: "default"  ! ==   E  ||  (null   == =  adskUser  ||  void 0   == =  adskUser ? void 0 : adskUser.agentId)
}, {

name: "AI MoodBoard",
id: "aimoodboard",
hide: "default"  ! ==   E  ||  (null   == =  adskUser  ||  void 0   == =  adskUser ? void 0 : adskUser.agentId)
}].filter((function(e) {

return !e.hide
})),
C = {

    config: {

        poolIds: "aimodeler"   == =  a ? [p.id] : [y],
        poolType: "aimodeler"   == =  a ? "ai" : "",
        offset: 0,
        limit: 30,
        tenant: "fp",
        auditStatusList: [0, 1, 2],
        lang: "en_US",
        sort: "rank",
        order: "desc",
        envType: E
    },
entryText: o.A.t("entry.enterprise"),
title: "",
catalogData: {

    categories: _
},
defaultExpandCatalogTree: !0,
defaultExpandedKeys: [a],
defaultSelectedKeys: [a],
searchData: function(e) {

    var t;
    return e.all = e.all  ||  1   == =  (null   == =  (t = e.poolIds)  ||  void 0   == =  t ? void 0 : t.length)  &&  e.poolIds[0]   == =  y  &&  !e.poolType, S(e)
},
searchByPoolId: !0,
subMenuId: "enterpriseModelLibrary",
buildFiltersQueryParams: We,
showPriceFilter: !1,
showSearchPicture: !1
};
g(C)
}))
},
y = null  ==  t ? void 0 : t.sceneType,
w = {

    id: "sort",
    name: "",
    values: [{

            name: o.A.t("catalog.sort_ent_create"),
            id: "uploadTime"
        },
    {

        name: o.A.t("catalog.sort_ent_modified"),
        id: "modifiedTime"
    },
{

    name: o.A.t("catalog.sort_ent_addtime"),
    id: "addTime"
}]
},
b = function() {

    var e,
    t = n.id;
    if (n.rootId) {

        var a = {

            config: {

                poolIds: [],
                poolType: "locatedCategory?.type",
                offset: 0,
                limit: 30,
                tenant: "ezhome",
                status: 1,
                lang: "zh_CN",
                treeId: null   == =  (e = ie.Config)  ||  void 0   == =  e ? void 0 : e.DEFAULT_CATEGORY_TREE_ID,
                sort: "uploadTime",
                order: "desc",
                rootId: t,
                envType: xa.getInstance().activeEnvironmentId
            },
        title: o.A.t("entry.enterprise"),
        entryText: o.A.t("entry.customed_render_enterprise"),
        catalogData: n,
        defaultExpandedKeys: h  &&  (p ? ["package"] : ["default"]),
        defaultExpandCatalogTree: !0,
        searchData: A,
        searchByPoolId: !0,
        subMenuId: "enterpriseModelLibrary",
        buildFiltersQueryParams: We,
        showPriceFilter: !1,
        enableItemInfo: !0,
        enableFavIcon: !1,
        showFilter: !1,
        needModelApply: !1,
        showSearchPicture: !1,
        sortItems: w,
        source: f
    };
g(a)
}
},
_ = function() {

    var e = n.id;
    n.poolId;
    var t = {

        entryText: o.A.t("entry.enterprise"),
        catalogData: n,
        defaultExpandedKeys: ["default"],
        defaultSelectedKeys: n  &&  [e],
        defaultExpandCatalogTree: !0,
        subMenuId: "enterpriseModelLibrary",
        buildFiltersQueryParams: We,
        source: f,
        isEnterprise: !0,
        selectedCategory: n,
        searchData: function(e) {

            return S(e)
        }
};
g(t)
},
C = function() {

    var e;
    return null   == =  (e = null  ==  c ? void 0 : c.dataManager)  ||  void 0   == =  e ? void 0 : e.getEnterpriseList().then((function(e) {

        var t, n, a, r, i = null  ==  e ? void 0 : e.result,
        s = i  &&  (null   == =  (t = i[0])  ||  void 0   == =  t ? void 0 : t.poolId),
        l = i  &&  (null   == =  (n = i[0])  ||  void 0   == =  n ? void 0 : n.name),
        d = [];
        null   == =  (a = null  ==  c ? void 0 : c.dataManager)  ||  void 0   == =  a  ||  a.getEnterpriseFolderList().then((function(e) {

            var t = null  ==  e ? void 0 : e.result;
            if (t = t  &&  (null  ==  t ? void 0 : t.filter((function(e) {

                var t = e.type,
                n = void 0   == =  t ? "" : t;
                return !(null  ==  n ? void 0 : n.includes("hardcover_params_backdrop"))
            }))), r = t.find((function(e) {

            return "hardcover_params_backdrop"   == =  e.type
        })), Array.isArray(t)) return d = t  ||  [], t.map((function(e) {

        if ("hardcover_params_backdrop"  ! ==   (null  ==  e ? void 0 : e.type)) {

            var t = Object.assign({

                type: null  ==  e ? void 0 : e.type
            }, {

            poolId: s,
            sceneType: y,
            envType: xa.getInstance().activeEnvironmentId
        });
    return c.dataManager.getEnterpriseFolders(t)
}
}))
})).then((function(e) {

if (Array.isArray(e)) return Promise.all(e).then((function(e) {

    return e.map((function(e) {

        return e  &&  e.result  &&  e.result[0]
    })).filter((function(e) {

    return e
}))
}))
})).then((function(e) {

var t, n, a = e.find((function(e) {

    return "default"   == =  e.type
})),
i = e.find((function(e) {

    return "package"   == =  e.type
})),
c = e.map((function(e) {

    var t = d.find((function(t) {

        return (null  ==  t ? void 0 : t.type)   == =  (null  ==  e ? void 0 : e.type)
    }));
if ((null  ==  t ? void 0 : t.type)  &&  (null  ==  t ? void 0 : t.type.includes("hardcover_params_backdrop"))) {

    var n = {

        name: null  ==  t ? void 0 : t.name,
        id: null  ==  t ? void 0 : t.type,
        categories: e.categories
    };
return {

    name: null  ==  r ? void 0 : r.name,
    id: null  ==  r ? void 0 : r.type,
    categories: [n],
    disableClick: !0
}
}
return {

    name: null  ==  t ? void 0 : t.name,
    id: null  ==  t ? void 0 : t.type,
    categories: e.categories,
    disableClick: !0
}
})),
u = a,
m = null   == =  (t = null  ==  i ? void 0 : i.categories)  ||  void 0   == =  t ? void 0 : t.find((function(e) {

    return e.id   == =  p
})),
v = h  &&  (p ? m : u),
E = [];
v  &&  (le.alignCategoriesToChilren(v), le.getPoolIdList(v, E));
var x = {

    config: {

        poolIds: E.length  &&  E  ||  [s],
        poolType: null  ==  v ? void 0 : v.type,
        offset: 0,
        limit: 30,
        tenant: "ezhome",
        status: 1,
        lang: "zh_CN",
        treeId: null   == =  (n = ie.Config)  ||  void 0   == =  n ? void 0 : n.DEFAULT_CATEGORY_TREE_ID,
        sort: "uploadTime",
        order: "desc",
        envType: xa.getInstance().activeEnvironmentId
    },
entryText: o.A.t("entry.enterprise"),
title: (null  ==  v ? void 0 : v.name)  ||  l,
catalogData: {

    categories: c
},
defaultExpandedKeys: h  &&  (p ? ["package"] : ["default"]),
defaultSelectedKeys: v  &&  [v.id],
defaultExpandCatalogTree: !0,
searchData: S,
searchByPoolId: !0,
subMenuId: "enterpriseModelLibrary",
buildFiltersQueryParams: We,
showPriceFilter: !1,
enableItemInfo: !0,
showSearchPicture: !1,
sortItems: w,
source: f
};
g(x)
}))
}))
},
A = function(e) {

    var t;
    return null   == =  (t = null  ==  c ? void 0 : c.dataManager)  ||  void 0   == =  t ? void 0 : t.getCustomedRenderEnterPriseModelSearch(e)
},
S = function(e) {

    var t;
    return null   == =  (t = null  ==  c ? void 0 : c.dataManager)  ||  void 0   == =  t ? void 0 : t.enterpriseProductsSearch(e)
};
return d ? v ? s().createElement(Ao, I({
}, d)) : s().createElement(fn, I({
}, d)) : s().createElement("div", {

className: "hsc-enterprise-page-container"
}, s().createElement(it, {

show: !d
}))
},
Po = function() {

    var e,
    t = xa.getInstance().CatalogManager,
    n = V((0, i.useState)(void 0), 2),
    a = n[0],
    r = n[1];
    (0, i.useEffect)((function() {

        l()
    }), []);
var c = [{

        name: o.A.t("catalog.enterprise_model"),
        id: "enterprise_model",
        key: "3D"
    },
{

    name: o.A.t("catalog.enterprise_material"),
    id: "enterprise_material",
    key: "2D",
    hide: null   == =  (e = adskUser.checkBenefit("whiteLabel", "tilelookAgentCustomization"))  ||  void 0   == =  e ? void 0 : e.useful
}].filter((function(e) {

return !e.hide
})),
l = function() {

    return M(void 0, void 0, void 0, (function() {

        var e, n, o, a, i;
        return F(this, (function(s) {

            switch (s.label) {

                case 0:
                return [4, M(void 0, void 0, void 0, (function() {

                        var e, n;
                        return F(this, (function(o) {

                            switch (o.label) {

                                case 0:
                                return e = c.map((function(e) {

                                    return e.key
                                })), [4, t.dataManager.getAgentEnterpriseFolders({

                                    types: e
                                }).then((function(e) {

                                return e.result
                            }))];
                    case 1:
                    return null  ==  (n = o.sent())  ||  n.map((function(e) {

                        var t = e.type,
                        n = e.poolTrees,
                        o = (null  ==  n ? void 0 : n[0])  ||  {
                        },
                    a = o.id,
                    r = o.categories,
                    i = T(o, ["id", "categories"]),
                    s = N([I(I({

                            categories: [],
                            domain: "enterprise",
                            parentId: 0
                        }, i), {

                        poolId: a,
                        id: a
                    })], r  ||  []),
            l = c.find((function(e) {

                return e.key   == =  t
            }));
        l  &&  (l.props = {

            search_pools: String(a)
        }, l.isRoot = !0, l.categories = s)
})), [2, c]
}
}))
}))];
case 1:
return e = s.sent(), n = null  ==  e ? void 0 : e.find((function(e) {

    return "enterprise_model"   == =  e.id
})), o = null   == =  (i = null  ==  n ? void 0 : n.categories)  ||  void 0   == =  i ? void 0 : i[0], a = {

config: {

    poolIds: [null  ==  o ? void 0 : o.id],
    poolType: "",
    offset: 0,
    limit: 30,
    tenant: "fp",
    status: 1,
    lang: "en_US",
    sort: "rank",
    order: "desc",
    envType: xa.getInstance().activeEnvironmentId
},
entryText: adskUser.agentTeamName,
title: "",
catalogData: {

    categories: e
},
defaultExpandCatalogTree: !0,
searchData: function(e) {

    var n;
    return e.all = e.all  ||  1   == =  (null   == =  (n = e.poolIds)  ||  void 0   == =  n ? void 0 : n.length)  &&  e.poolIds[0]   == =  (null  ==  o ? void 0 : o.id)  &&  !e.poolType, e.searchRelatedGroupId = adskUser.agentTeamId, t.dataManager.enterpriseProductsSearch(e)
},
searchByPoolId: !0,
subMenuId: "agentEnterpriseModelLibrary",
buildFiltersQueryParams: We,
showPriceFilter: !1,
showSearchPicture: !1
}, r(a), [2]
}
}))
}))
};
return a ? s().createElement(fn, I({
}, a)) : s().createElement(it, null)
},
Io = A.default.Group,
To = function(e) {

    var t = e.item,
    n = e.onSubmit,
    o = e.needRefresh,
    a = t.id,
    r = t.values,
    c = (0, i.useRef)({
    }),
l = function(e, t) {

    c.current[e] = t;
    var o = Object.values(c.current).flat();
    n(a, o)
};
return (0, i.useEffect)((function() {

    o  &&  (c.current = {
    })
}), [o]),
s().createElement("div", {

    className: "hsc-check-list"
}, null  ==  r ? void 0 : r.map((function(e) {

return s().createElement(Mo, {

    data: e,
    onSubmit: l,
    needRefresh: o
})
})))
},
Mo = function(e) {

    var t = e.data,
    n = e.onSubmit,
    o = e.needRefresh,
    a = t.id,
    r = t.name,
    c = t.children,
    l = null  ==  c ? void 0 : c.map((function(e) {

        return {

            label: e.name,
            value: e.id
        }
})),
d = (null  ==  c ? void 0 : c.map((function(e) {

    return e.id
})))  ||  [],
g = V((0, i.useState)([]), 2),
u = g[0],
p = g[1],
h = d.length   == =  u.length,
f = u.length > 0  &&  u.length < d.length;
return (0, i.useEffect)((function() {

    o  &&  p([])
}), [o]),
s().createElement("div", {

    className: "check-container"
}, d.length > 0 ? s().createElement(s().Fragment, null, s().createElement(A.default, {

indeterminate: f,
onChange: function(e) {

    var o = e.target.checked ? d : [];
    p(o), n(a, d.length   == =  o.length ? [t.id] : o)
},
checked: h,
className: "check-all-checkbox"
}, r), s().createElement(Io, {

options: l,
value: u,
onChange: function(e) {

    p(e), n(a, d.length   == =  e.length ? [t.id] : e)
},
className: "check-group-checkbox"
})) : s().createElement(A.default, {

checked: u.includes(a),
onChange: function(e) {

    var t = e.target.checked ? [a] : [];
    p(t), n(a, t)
},
className: "check-container-checkbox"
}, r))
},
Fo = A.default.Group,
ko = function(e) {

    var t = e.item,
    n = e.onSubmit,
    o = e.needRefresh,
    a = t.values,
    r = (0, i.useRef)({
    }),
c = (0, i.useRef)({
});
(0, i.useEffect)((function() {

    o  &&  (r.current = {
    }, c.current = {
})
}), [o]);
var l = V((0, i.useState)(a  ||  []), 2),
d = l[0],
g = l[1],
u = function(e, t, o) {

    r.current[e] = t;
    var a = Object.values(r.current).flat();
    n("brandsIds", a, o)
},
p = function(e, t) {

    c.current[e] = t;
    var o = Object.values(c.current).flat();
    n("attr-brand-serie", o)
},
h = (0, i.useCallback)(w().throttle((function(e) {

    var t = e.target.value,
    n = (null  ==  a ? void 0 : a.filter((function(e) {

        return function(e, t) {

            var n, o;
            return !!t  &&  -1  ! ==   (null   == =  (o = null   == =  (n = t.value)  ||  void 0   == =  n ? void 0 : n.toUpperCase())  ||  void 0   == =  o ? void 0 : o.indexOf(e.toUpperCase()))
        }(t, {

        value: e.name
    })
})))  ||  [];
g(n)
}), 300), [a]);
return s().createElement("div", {

    className: "hsc-brand-check-list"
}, s().createElement("input", {

type: "text",
onChange: h,
className: "hsc-brand-check-list-input"
}), s().createElement("div", {

className: "hsc-check-list"
}, null  ==  d ? void 0 : d.map((function(e) {

return s().createElement(Vo, {

    data: e,
    handleBrandsSubmit: u,
    handleSeriesSubmit: p,
    needRefresh: o
})
}))))
},
Vo = function(e) {

    var t = e.data,
    n = e.handleBrandsSubmit,
    o = e.handleSeriesSubmit,
    a = e.needRefresh,
    r = t.id,
    c = t.name,
    l = t.children,
    g = null  ==  l ? void 0 : l.map((function(e) {

        return {

            label: s().createElement(d.jZ, null, e.name),
            value: e.id
        }
})),
u = (null  ==  l ? void 0 : l.map((function(e) {

    return e.id
})))  ||  [],
p = V((0, i.useState)([]), 2),
h = p[0],
f = p[1];
(0, i.useEffect)((function() {

    a  &&  (f([]), E(!1))
}), [a]);
var m = V((0, i.useState)(!1), 2),
v = m[0],
E = m[1];
return s().createElement("div", {

    className: "check-container"
}, s().createElement(A.default, {

checked: v,
onChange: function(e) {

    E(e.target.checked), e.target.checked ? n(r, [r]) : (f([]), n(r, [], !0), o(r, []))
},
className: "check-container-checkbox"
}, s().createElement(d.jZ, null, c)), u.length > 0  &&  v  &&  s().createElement(Fo, {

options: g,
value: h,
onChange: function(e) {

    f(e), o(r, e)
},
className: "check-group-checkbox"
}))
};
! function(e) {

    e.size = "modelSize",
    e.color = "colorBlock",
    e.image = "attr-t-se",
    e.brand = "brandsIds"
}(yo  ||  (yo = {
}));
var No,
Do = function(e) {

    var t = e.data,
    n = e.onSubmit,
    a = e.style,
    r = void 0   == =  a ? {
    } : a,
c = (0, i.useRef)(new Map),
l = function(e, t, o) {

    void 0   == =  o  &&  (o = !1),
    u(!1),
    c.current.set(e, t);
    var a = function(e) {

        var t = {
        },
    n = [];
    return e.forEach((function(e, o) {

        "modelSize"   == =  o ? Object.assign(t, e) : e instanceof Array  &&  e.forEach((function(e) {

            n.push(o + "_" + e)
        }))
})),
t.attributeIds = n,
t
}(c.current);
!o  &&  n(a)
},
d = V((0, i.useState)(!1), 2),
g = d[0],
u = d[1];
return s().createElement("div", {

    className: "filter-tree-container",
    style: r
}, c.current.size > 0  &&  s().createElement("div", {

className: "clear-all-filter",
onClick: function() {

    u(!0), c.current.clear(), n({

        attributeIds: void 0,
        minWidth: void 0,
        maxWidth: void 0,
        minHeight: void 0,
        maxHeight: void 0
    })
}
}, " ", o.A.t("catalog.clear_all")), null  ==  t ? void 0 : t.map((function(e) {

var t = e.id,
n = Lo[t]  ||  Ro;
return s().createElement(n, {

    item: e,
    onSubmit: l,
    needRefresh: g
})
})))
},
Bo = function(e) {

    var t = e.item,
    n = e.children,
    o = t.name,
    a = V(s().useState(!0), 2),
    r = a[0],
    i = a[1];
    return s().createElement(s().Fragment, null, s().createElement("div", {

        className: "filter-tree-title",
        onClick: function() {

            i(!r)
        }
}, o, s().createElement("div", {

className: "filter-tree-title-icon"
}, s().createElement(d.qG, {

showType: "hs_xiao_shijiantou_xia",
customStyle: {

    fontSize: "10px"
},
customClass: "tree-menu-item-arrow" + (r ? " up-arrow" : "")
}))), s().createElement("div", {

className: "filter-tree-content " + (r ? "hidden" : "")
}, n))
},
Ro = function(e) {

    var t = e.item,
    n = e.onSubmit,
    o = e.needRefresh;
    return s().createElement(Bo, {

        item: t
    }, s().createElement(To, {

    item: t,
    onSubmit: n,
    needRefresh: o
}))
},
Lo = ((xo = {
})[yo.size] = function(e) {

var t = e.item,
n = e.onSubmit,
o = e.needRefresh,
a = t.values,
r = (0, i.useRef)(null);
return s().createElement(Bo, {

    item: t
}, s().createElement(Ke, {

data: a.map((function(e) {

    var t, n = e.id,
    o = e.name,
    a = e.min,
    r = void 0   == =  a ? 0 : a,
    i = e.max,
    s = void 0   == =  i ? 100 : i;
    return {

        id: n,
        name: o,
        min: r,
        max: s,
        value: [r, s],
        defaultValue: [r, s],
        unit: "cm",
        marks: (t = {
        }, t[r] = "", t[s] = "", t)
}
})),
onSubmitSliderData: function(e) {

    n(t.id, e)
},
cacheRef: r,
hideResetBtn: !0,
needRefresh: o
}))
}, xo[yo.color] = function(e) {

var t = e.item,
n = e.onSubmit,
o = e.needRefresh,
a = t.values;
return s().createElement(Bo, {

    item: t
}, s().createElement(Ue, {

colorList: a,
onItemClick: function(e) {

    n(t.id, e)
},
needRefresh: o
}))
}, xo[yo.image] = function(e) {

var t = e.item,
n = e.onSubmit,
o = e.needRefresh,
a = t.values;
return s().createElement(Bo, {

    item: t
}, s().createElement(Ye, {

data: a,
onSubmit: function(e) {

    n(t.id, e)
},
needRefresh: o
}))
}, xo[yo.brand] = function(e) {

var t = e.item,
n = e.onSubmit,
o = e.needRefresh;
return s().createElement(Bo, {

    item: t
}, s().createElement(ko, {

item: t,
onSubmit: n,
needRefresh: o
}))
}, xo),
Uo = function(e) {

    var t = e.entryText,
    n = e.title,
    a = {

        id: "sort",
        name: "",
        values: [{

                name: o.A.t("product.default"),
                id: "rank"
            },
        {

            name: o.A.t("product.new"),
            id: "approxCreationTime"
        }]
},
r = V((0, i.useState)("common"), 2),
c = r[0],
l = r[1],
g = (0, i.useRef)({
}),
u = function(e) {

    var t = {

        offset: 0,
        limit: 30,
        hideFilter: !0
    };
e ? (g.current = P.current, Object.assign(t, {

    text: e
})) : Object.assign(t, g.current),
x((function(e) {

    return I(I({
    }, e), {

    isLoading: !0
})
})),
A(t).then((function(e) {

    x((function(t) {

        return I(I({
        }, t), {

        items: e.items,
        total: e.total,
        isLoading: !1
    })
}))
})).then((function(t) {

l(e ? "text" : "common")
}))
},
p = V((0, i.useState)(!0), 2),
h = p[0],
f = p[1],
m = xa.getInstance().CatalogManager,
v = V((0, i.useState)({

    attributes: [],
    items: [],
    total: 0,
    isLoading: !1
}), 2),
E = v[0],
x = v[1],
y = E.attributes,
w = E.items,
b = E.total,
_ = E.isLoading;
(0, i.useEffect)((function() {

    C({

        offset: 0,
        limit: 30
    })
}), []);
var C = function(e) {

    return x((function(e) {

        return I(I({
        }, e), {

        isLoading: !0
    })
})),
A(e).then((function(e) {

    x(I(I({
    }, e), {

    isLoading: !1
})), N()
}))
},
A = function(e) {

    return P.current = e,
    we.getProducts(e, (function(e) {

        return m.dataManager.getAgentMaterialData(e)
    }))
},
S = function(e) {

    var t = Object.assign({
    }, P.current, e, {

    offset: 0,
    hideFilter: !0
});
return x((function(e) {

    return I(I({
    }, e), {

    isLoading: !0
})
})),
A(t).then((function(e) {

    x((function(t) {

        return I(I({
        }, t), {

        items: e.items,
        total: e.total,
        isLoading: !1
    })
}))
}))
},
P = (0, i.useRef)({

    offset: 0,
    limit: 30
}),
T = function() {

    return le.calcHeight("height", [L], [U]) - 24
},
M = V((0, i.useState)(T()), 2),
F = M[0],
k = M[1],
N = function() {

    var e = T();
    k(e)
},
D = V((0, i.useState)(280), 2),
B = D[0],
R = D[1],
L = (0, i.useRef)(),
U = (0, i.useRef)();
return s().createElement("div", {

    className: "hsc-agent-enterprise-material-page-container",
    ref: L
}, s().createElement("div", {

ref: U
}, s().createElement(De, {

entryText: t,
categoryTitle: n,
showExpandBtn: !0,
showTreeControl: !0,
showTree: h,
toggleModelTreeShow: f,
onProductHeaderSearch: u,
currentConfig: P,
sortItems: a,
changePageWidth: function(e) {

    R(e ? 664 : 280)
},
onFilterSearch: S,
handleBack: u,
searchPlaceholder: o.A.t("search.tilelook_agent_search_placeholder"),
useDiyPlaceholder: !0
})), s().createElement("div", {

className: "product-page-content"
}, h  &&  s().createElement(d.OY, null, s().createElement(Do, {

style: "common"   == =  c ? {

    display: "block"
} : {

display: "none"
},
data: y,
onSubmit: S
}), "text"   == =  c  &&  s().createElement(Do, {

key: P.current.text,
data: y,
onSubmit: S
})), s().createElement("div", {

className: "hsc-model-container",
style: {

    width: B + "px"
}
}, !_  &&  s().createElement("div", {

className: "items-total"
}, b, " ", o.A.t("catalog.results")), s().createElement(ct, {

isLoading: _,
requestLimit: 30,
items: w,
itemHeight: 128,
getData: function(e) {

    void 0   == =  e  &&  (e = 1);
    var t = 30 * (e - 1),
    n = Object.assign({
    }, P.current, {

    offset: t,
    hideFilter: !0
});
return A(n).then((function(e) {

    return e.items
}))
},
containerHeight: F,
changeHeight: N,
total: b,
needPatchItemInfo: !0
}, (function(e) {

return e.map((function(e) {

    var t = e.uuid;
    return s().createElement(Xt, {

        key: t,
        item: e,
        currentConfig: P.current
    })
}))
})))))
},
Oo = function(e) {

    var t = o.A.t("catalog.catalog_cascader_default_name"),
    n = e.data,
    a = e.selectedValue,
    r = void 0   == =  a ? [] : a,
    c = e.defaultDisplayName,
    l = void 0   == =  c ? t : c,
    g = e.setSearchConfig,
    u = V((0, i.useState)(l), 2),
    p = u[0],
    h = u[1],
    f = V((0, i.useState)(r), 2),
    m = f[0],
    v = f[1],
    E = V((0, i.useState)(!1), 2),
    x = E[0],
    y = E[1],
    w = (0, i.useRef)(null);
    (0, i.useEffect)((function() {

        h(l), v(r)
    }), [n, l]);
var b = function(e) {

    var t = [];
    return e.forEach((function(e) {

        var n, o, a = {

            label: e.name,
            value: e.id  ||  e.fid,
            children: [],
            pageType: e.pageType,
            categoryTypes: e.categoryTypes,
            attributes: e.attributes,
            categories: e.categories,
            poolType: e.type,
            disable: e.disable,
            poolId: e.poolId,
            poolIds: null   == =  (o = null   == =  (n = e.props)  ||  void 0   == =  n ? void 0 : n.search_pools)  ||  void 0   == =  o ? void 0 : o.split(", "),
            notAllocated: e.notAllocated,
            id: e.id  ||  e.fid,
            isRoot: e.isRoot
        };
    e.categories  &&  e.categories.length > 0 ? a.children = b(e.categories) : a.children = null, t.push(a)
})),
t
},
_ = b(n),
C = s().createElement(ne, {

    showType: "hs_xiao_danjiantou_you",
    customStyle: {

        fontSize: "10px",
        color: "#60646F"
    }
}),
A = x ? "popupVisible" : "";
return s().createElement("div", {

    className: "hsc-model-cascader"
}, s().createElement("div", {

className: "hsc-cascader-show-popover",
ref: w
}), s().createElement(d.o5, {

expandTrigger: "hover",
changeOnSelect: !0,
options: _,
onChange: function(e, t) {

    1   == =  t.length  &&  t[0].disable  ||  (h(t[t.length - 1].label), v(e), g(t))
},
getPopupContainer: function() {

    return w.current  ||  document.body
},
defaultValue: m,
expandIcon: C,
onPopupVisibleChange: function(e) {

    y(e)
}
}, s().createElement("div", {

className: "select-area " + A
}, s().createElement("div", {

className: "name-wrapper"
}, s().createElement(ne, {

showType: "hs_xian_leimuming",
customStyle: {

    fontSize: "16px"
}
}), s().createElement("span", {

className: "cascader-display-name"
}, s().createElement(d.jZ, null, p), " ")), s().createElement("span", {

className: "filter-suffix"
}))))
};
! function(e) {

    e.Common = "independentCommon",
    e.Search = "independentSearch"
}(No  ||  (No = {
}));
var zo,
Wo = "independent",
jo = No.Common,
Qo = void 0,
Ho = new Map,
Ko = {
},
Go = function(e) {

    var t = e.data,
    n = e.tabItem,
    a = e.config,
    r = void 0   == =  a ? {
    } : a,
c = e.searchData,
l = e.customCascaderClassName,
d = void 0   == =  l ? "" : l,
g = e.buildFiltersQueryParams,
u = e.showPriceFilter,
p = void 0   == =  u  ||  u,
h = e.isExpand,
f = e.sortItems,
m = e.notNeedHotWords,
v = void 0  ! ==   m  &&  m,
E = (0, i.useRef)(null),
x = (0, i.useRef)(null),
y = (0, i.useRef)(null),
w = xa.getInstance().CatalogManager,
b = t.query,
_ = void 0   == =  b ? {
} : b,
C = t.queryProducts,
A = void 0   == =  C ? c : C,
S = t.productBuilder,
P = t.processFilters,
M = t.searchByPoolId,
F = t.enableItemInfo,
k = t.cascaderSelectedValue,
N = void 0   == =  k ? [] : k,
D = t.needModelApply,
B = void 0   == =  D  ||  D,
L = t.enableFavIcon,
U = t.suffixHeight,
O = t.noResultHint,
z = t.favContainer,
W = t.showFilterContainer,
j = void 0   == =  W  ||  W,
Q = t.onItemClick,
H = t.modelSize,
K = V((0, i.useState)(void 0), 2),
G = K[0],
q = K[1],
Y = V((0, i.useState)(0), 2),
X = Y[0],
J = Y[1],
Z = V((0, i.useState)(!1), 2),
$ = Z[0],
ee = Z[1],
te = {

    isLoading: !0,
    filterSource: {

        attributes: [],
        premiumSearch: {
        }
},
items: [],
total: 0,
stylerMember: !1
},
oe = V((0, i.useState)(te), 2),
ae = oe[0],
re = oe[1],
se = V((0, i.useState)(n), 2),
ce = se[0],
de = se[1],
ge = (null  ==  n ? void 0 : n.data)  ||  [],
ue = V((0, i.useState)(N), 2),
pe = ue[0],
he = ue[1];
(0, i.useEffect)((function() {

    var e, t = (null  ==  Qo ? void 0 : Qo.length) > 0 ? Qo[(null  ==  Qo ? void 0 : Qo.length) - 1] : [];
    Fe((null  ==  t ? void 0 : t.name)  ||  (null  ==  t ? void 0 : t.label));
    var n = [];
    (null  ==  Qo ? void 0 : Qo.length) > 0 ? Qo.forEach((function(e) {

        n.push(null  ==  e ? void 0 : e.id)
    })) : (null   == =  (e = ge[0])  ||  void 0   == =  e ? void 0 : e.id)  &&  n.push(ge[0].id), he(n)
}), [Qo]);
var fe = ae.filterSource,
me = ae.items,
ve = ae.total,
Ee = ae.isLoading,
xe = ae.stylerMember,
ye = V((0, i.useState)(Ko), 2),
Ce = ye[0],
Ae = ye[1],
Se = pe.length,
Pe = Se > 0 ? Qo[Se - 1] : [];
!(null  ==  Pe ? void 0 : Pe.categoryTypes)  ||  null  ==  Pe  ||  Pe.categoryTypes;
var Ie = f  ||  we.getSortItems({

    type: 1
}),
Te = V((0, i.useState)((function() {

    return Pe.name  ||  Pe.label
})), 2),
Me = Te[0],
Fe = Te[1],
Ve = function(o, a) {

    var r = function(o) {

        var a,
        r = e.source,
        i = t.sceneType,
        s = void 0   == =  i ? "" : i;
        if (le.isParametricReplace(s) ? "material"  ! ==   s  &&  (null  ==  n ? void 0 : n.tabType)   == =  R.enterpriseTab  &&  Object.assign(o, {

            categoryIds: e.config.categoryIds  ||  []
        }) : 0  ! ==   (null  ==  Qo ? void 0 : Qo.length)  ||  (null  ==  o ? void 0 : o.categoriesIds)  ||  (Object.assign(o, {

        categoriesIds: null   == =  (a = ge[0])  ||  void 0   == =  a ? void 0 : a.id
    }), (null  ==  n ? void 0 : n.tabType)  ! ==   R.enterpriseTab  &&  Object.assign(o, {

    poolIdData: ge[0]
})), "customedRender"   == =  r) {

var c = o.poolIdData,
l = function(e) {

    if (!e) return {
    };
var t = {
},
n = e.categories,
o = T(e, ["categories"]);
return Object.assign(t, I({
}, o)),
n  &&  (t.children = [], n.forEach((function(e) {

    t.children.push(l(e))
}))),
t
},
d = l(c);
Object.assign(o, {

    poolIdData: d
})
}
return (null  ==  n ? void 0 : n.customziedType)  &&  Object.assign(o, {

    customziedType: null  ==  n ? void 0 : n.customziedType
}),
o
}(o);
return Ae(r),
we.getProducts(o, A, S, P, a)
};
(0, i.useEffect)((function() {

    return function() {

        var t, o, a, i = function() {

            var t, n;
            Qo = e.selectedCategory;
            var o = [];
            if (!Qo  ||  0   == =  (null  ==  Qo ? void 0 : Qo.length)) return "";
            Qo.forEach((function(e) {

                o.push(null  ==  e ? void 0 : e.id)
            }));
        var a = o.length;
        return n = a > 0 ? o[a - 1] : null   == =  (t = ge[0])  ||  void 0   == =  t ? void 0 : t.id, he(o), n
    }();
Ko = Object.assign({
}, {

offset: 0,
pageNum: 1,
limit: 30,
sort: null   == =  (o = null   == =  (t = null  ==  Ie ? void 0 : Ie.values)  ||  void 0   == =  t ? void 0 : t[0])  ||  void 0   == =  o ? void 0 : o.id,
treeId: null   == =  (a = null  ==  n ? void 0 : n.params)  ||  void 0   == =  a ? void 0 : a.treeId,
modelId: null  ==  _ ? void 0 : _.modelId,
searchByPoolId: M,
categoriesIds: i
}, r), M  &&  Object.assign(Ko, {

poolIdData: Qo.slice(-1)[0]  ||  ge[0]
})
}(), ee(!1), re(te), (null  ==  ce ? void 0 : ce.id)  ! ==   n  &&  (Fe((null  ==  Pe ? void 0 : Pe.name)  ||  (null  ==  Pe ? void 0 : Pe.label)), de(n)), Ve(Ko).then((function(e) {

var t, n = e.items,
o = void 0   == =  n ? [] : n,
a = e.total,
r = void 0   == =  a ? 0 : a,
i = e.stylerMember,
s = void 0  ! ==   i  &&  i,
c = e.categorySizeConfig;
null   == =  (t = null  ==  e ? void 0 : e.attributes)  ||  void 0   == =  t  ||  t.forEach((function(e) {

    "modelSize"   == =  (null  ==  e ? void 0 : e.id)  &&  (e.categorySizeConfig = c)
})), re({

isLoading: !1,
filterSource: e,
items: o,
total: r,
stylerMember: s
}), J(Be());
var l = Qo  &&  (null  ==  Qo ? void 0 : Qo.length) > 0  &&  Qo[Qo.length - 1]  ||  ge[0];
(null  ==  w ? void 0 : w.categoryTypesIsColor)  &&  w.categoryTypesIsColor(l) ? q(l) : q(null)
})),
function() {

    Qo = void 0, Ko = {
    }, null  ==  Ho  ||  Ho.clear(), we.clearCacheDataByKeys(jo, Wo)
}
}), [n]),
(0, i.useEffect)((function() {

    var e = document.querySelector(".recovery-modal"),
    t = document.querySelector(".hsc-catalog-independent-draggable .zoom-resize");
    G ? (e  &&  (e.style.display = "none"), t  &&  (t.style.display = "none")) : (e  &&  (e.style.display = "block"), t  &&  (t.style.display = "block"))
}), [G]);
var Ne = (0, i.useRef)(),
De = function(e, t) {

    void 0   == =  t  &&  (t = Ne.current);
    var n = Object.assign({
    }, Ko, e);
return "fp"   == =  ie.Config.TENANT  &&  (n = I(I({
}, n), {

modelId: void 0
})),
re((function(e) {

    return I(I({
    }, e), {

    isLoading: !0
})
})),
Ve(n, t).then((function(e) {

    var t, n = e.items,
    o = e.total,
    a = e.stylerMember,
    r = e.categorySizeConfig;
    null   == =  (t = null  ==  e ? void 0 : e.attributes)  ||  void 0   == =  t  ||  t.forEach((function(e) {

        "modelSize"   == =  (null  ==  e ? void 0 : e.id)  &&  (e.categorySizeConfig = r)
    })), re({

    isLoading: !1,
    filterSource: e,
    items: n,
    total: o,
    stylerMember: a
})
}))
},
Be = function() {

    return le.calcHeight("height", [E], [x, y])
},
Re = ((null  ==  Ce ? void 0 : Ce.offset)  ||  0) / 30 + 1;
return s().createElement("div", {

    className: "independent-default-page",
    ref: E
}, s().createElement("div", {

className: "independent-header-container",
ref: x
}, !$  &&  s().createElement("div", {

className: "header-content"
}, s().createElement("div", {

className: "left-header"
}, s().createElement(Oo, {

data: ge,
setSearchConfig: function(e) {

    var t = e[e.length - 1],
    n = _e.getDefaultSubCategory(t);
    if (jo = No.Common, null  ==  Ho  ||  Ho.clear(), (null  ==  w ? void 0 : w.categoryTypesIsColor)  &&  (w.categoryTypesIsColor(t)  ||  n  &&  w.categoryTypesIsColor(n))) q(n  ||  t);
    else {

        var o = {

            path: e
        };
    Ne.current = o, q(void 0);
    var a = {

        categoriesIds: null  ==  t ? void 0 : t.value,
        poolIdData: t,
        notAllocated: t.notAllocated
    };
De(a, o)
}
Qo = e
},
defaultDisplayName: Me,
selectedValue: pe,
customClassName: d
})), !G  &&  s().createElement("div", {

className: "right-header"
}, s().createElement(ne, {

customClass: "search-icon",
showType: "hs_xian_sousuo",
customStyle: {

    fontSize: "16px"
},
iconOnclick: function() {

    ee(!0)
}
}), s().createElement(be, {

items: Ie,
onFilterSearch: De,
currentConfig: Ce,
searchContext: "replace"
}))), $  &&  !G  &&  s().createElement(ke, {

handleSearch: function(e, t, o) {

    var a, r, i, s, c;
    jo = No.Search, null  ==  Ho  ||  Ho.clear();
    var l = {

        limit: 30,
        offset: 0,
        text: e
    };
if (Object.assign(l, {

    categoriesIds: t ? null  ==  t ? void 0 : t.id : ""
}), [R.enterpriseTab, R.agentEnterpriseTab].includes(null  ==  n ? void 0 : n.tabType)  &&  Qo  &&  (null  ==  Qo ? void 0 : Qo.length) > 0) {

var d;
"package"  ! ==   (null   == =  (a = Qo[0])  ||  void 0   == =  a ? void 0 : a.id) ? "fp"   == =  ie.Config.TENANT ? Object.assign(l, {

    poolIds: Ce.poolIds,
    all: 1   == =  Qo.length
}) : (d = (null   == =  (r = Qo[0])  ||  void 0   == =  r ? void 0 : r.poolId)  ||  "")  &&  Object.assign(l, {

poolIds: [d]
}): (d = (null  ==  Qo ? void 0 : Qo.length) > 0  &&  (null   == =  (i = Qo[(null  ==  Qo ? void 0 : Qo.length) - 1])  ||  void 0   == =  i ? void 0 : i.poolId)  ||  "")  &&  Object.assign(l, {

poolIds: [d],
decoFolderIdList: []
}), Object.assign(l, {

categoriesIds: null   == =  (s = Qo[0])  ||  void 0   == =  s ? void 0 : s.id,
poolType: null   == =  (c = Qo[0])  ||  void 0   == =  c ? void 0 : c.id
})
} else {

var g = function() {

    var e = [];
    return ge  &&  ge.length > 0  &&  ge.map((function(t) {

        return e.push(t.id)
    })), e.join(", ")
}();
Object.assign(l, {

    categoriesIds: g
})
}
De(l)
},
backIconType: $ ? "delete" : "",
placeholder: Qo.length > 0 ? "" + o.A.t("search.placeholder_local") + o.A.t("search.modelID") : "",
handleBack: function() {

    if (jo  ! ==   No.Common) {

        jo = No.Common, ee(!1), new Map;
        var e = we.getCacheSearchData(jo, Wo)  ||  {
        },
    t = e.filterMap,
    n = e.queryConfig;
    if (null  ==  Ho  ||  Ho.clear(), Ho = t, n  &&  (n.text = "", De(n)), Qo  &&  (null  ==  Qo ? void 0 : Qo.length) > 0) {

        var o = [];
        Qo.length > 0  &&  Qo.forEach((function(e) {

            o.push(null  ==  e ? void 0 : e.id)
        })), he(o)
}
} else ee(!1)
},
notNeedHotWords: v
})), s().createElement("div", {

className: "hsc-model-container"
}, j  &&  fe  &&  !G  &&  s().createElement(tt, {

filterSource: fe,
isExpand: h,
ref: y,
onFilterSearch: function(o) {

    var a = t.sceneType,
    r = void 0   == =  a ? "" : a;
    ["maxHeight", "maxLength", "maxWidth", "minHeight", "minLength", "minWidth"].forEach((function(e) {

        delete Ce[e]
    }));
var i = Object.assign({
}, Ce, o);
le.isParametricReplace(r)  &&  "material"  ! ==   r  &&  (null  ==  n ? void 0 : n.tabType)   == =  R.enterpriseTab  &&  Object.assign(i, {

    categoryIds: e.config.categoryIds  ||  []
}), De(i)
},
filterMap: Ho,
buildFiltersQueryParams: g,
showPriceFilter: p,
modelSize: H
}), G ? s().createElement(dn, {

categoryId: G.id  ||  G.value,
treeId: t.treeId
}) : s().createElement(ct, {

isLoading: Ee,
requestLimit: 30,
items: me,
itemHeight: F ? 172 : 128,
pageNum: Re,
getData: function(e) {

    void 0   == =  e  &&  (e = 1);
    var t = 30 * (e - 1),
    n = Object.assign({
    }, Ce, {

    offset: t,
    limit: 30,
    pageNum: e
});
return Ve(n, Ne.current).then((function(e) {

    var t, n = e.items,
    o = e.categorySizeConfig;
    return null   == =  (t = null  ==  e ? void 0 : e.attributes)  ||  void 0   == =  t  ||  t.forEach((function(e) {

        "modelSize"   == =  (null  ==  e ? void 0 : e.id)  &&  (e.categorySizeConfig = o)
    })), n
}))
},
cacheCurrentPageNum: function(e) {

    if (jo  ! ==   No.Search) {

        // Class: t
var t = function(e) {

            void 0   == =  e  &&  (e = new Map);
            var t = new Map;
            return null  ==  e  ||  e.forEach((function(e, n) {

                t.set(n, e)
            })), t
    }(Ho);
we.setCacheSearchData(jo, {

    queryConfig: Object.assign({
    }, Ce, {

    offset: 30 * (e - 1),
    pageNum: e
}),
filterMap: t
}, Wo)
}
},
changeHeight: function() {

    J(Be())
},
containerHeight: X,
total: ve,
needModelApply: B,
suffixHeight: U,
noResultHint: O
}, (function(e) {

return e.map((function(e) {

    var t = e.uuid;
    return s().createElement(Xt, {

        key: t,
        item: e,
        currentConfig: Ce,
        enableItemInfo: F,
        enableFavIcon: L,
        favContainer: z,
        stylerMember: xe,
        onItemClick: Q,
        filterAttributeIds: null  ==  Ce ? void 0 : Ce.trackFilters
    })
}))
}))))
},
qo = [],
Yo = [],
Xo = [],
Jo = function(e) {

    var t,
    n,
    a,
    r = e.tabItem,
    c = e.data,
    l = e.categories,
    g = e.isExpand,
    u = c.enableFavIcon,
    p = c.enableItemInfo,
    h = c.suffixHeight,
    f = c.favContainer,
    m = c.mydata,
    v = void 0   == =  m ? {
    } : m,
E = c.query,
x = c.onItemClick,
y = v.treeId,
w = void 0   == =  y ? "8eee1a97-d629-3fb3-bf28-e54b21bf0492" : y,
b = v.showFavGroup,
_ = void 0   == =  b  ||  b,
C = r.filters,
A = C.categoryTreeFilter,
S = C.modelSearchFilter,
P = V((0, i.useState)({

    currTabIndex: 0,
    pageHeight: 0,
    selectedItemArr: [],
    sort: "rank"
}), 2),
T = P[0],
M = P[1],
F = T.currTabIndex,
k = T.pageHeight,
D = T.selectedItemArr,
B = (0, i.useRef)(null),
R = (0, i.useRef)(null),
L = (0, i.useRef)(null),
U = xa.getInstance().CatalogManager,
O = null  ==  U ? void 0 : U.dataManager,
z = null  ==  U ? void 0 : U.eventsManager,
W = null   == =  (t = null  ==  U ? void 0 : U.getCategoryTree)  ||  void 0   == =  t ? void 0 : t.bind(U),
j = null  ==  O ? void 0 : O.requestAllGroupItems.bind(O);
(0, i.useEffect)((function() {

    return (null  ==  W ? void 0 : W({

        treeId: w
    }, A).then((function(e) {

    var t, n, a, r, i = [];
    return e.map((function(e) {

        if (e.categoryTypes.includes(At.MyFavorites)) {

            var s = {

                value: e.id,
                label: e.name,
                id: e.id,
                pageType: An.FavoriteProductPage
            };
        i.push(s), t = Object.assign({
        }, e, {

        categories: [{

                name: o.A.t("catalog.all")
            }],
    pageType: An.FavoriteProductPage
})
} else if (e.categoryTypes.includes(At.MyOwnProducts)) {

var c = {

    value: e.id,
    label: e.name,
    id: e.id,
    pageType: An.MaterialProductPage
};
i.push(c), n = Object.assign({
}, e, {

pageType: An.MaterialProductPage,
disable: !0
})
} else if (e.categoryTypes.includes(At.AiResult)) {

var l = {

    value: e.id,
    label: e.name,
    id: e.id,
    pageType: An.AiModelerPage
};
i.push(l), a = Object.assign({
}, e, {

pageType: An.AiModelerPage
})
} else if (e.categoryTypes.includes(At.MyRecent)) {

var d = {

    value: e.id,
    label: e.name,
    id: e.id,
    pageType: An.RecentProductPage
};
i.push(d), r = Object.assign({
}, e, {

pageType: An.RecentProductPage
})
}
})), {

menuData: [t, n, a, r].filter((function(e) {

    return e
})),
myPageTabs: i
}
})).catch((function(e) {
}))).then((function(e) {

var t = e.menuData,
n = e.myPageTabs;
Yo = n, Xo = (qo = t)[0].categories  ||  [];
var o = qo.find((function(e) {

    return e.pageType   == =  An.FavoriteProductPage
}));
o  &&  _ ? (null  ==  j ? void 0 : j().then((function(e) {

    return e
}))).then((function(e) {

var t;
(t = o.categories).push.apply(t, N(e)), Q()
})) : Q()
})),
function() {

    qo = [], Yo = [], Xo = []
}
}), []);
var Q = function() {

    M({

        currTabIndex: 0,
        pageHeight: le.calcHeight("height", [B], [R, L]),
        selectedItemArr: [Xo[0]],
        sort: "rank"
    })
},
H = null  ! ==   (n = Yo.length)  &&  void 0  ! ==   n ? n : 0,
K = {

    id: "sort",
    name: "",
    values: [{

            name: o.A.t("product.default"),
            id: "rank"
        },
    {

        name: o.A.t("product.creationTime"),
        id: "creationTime"
    }]
};
return s().createElement("div", {

    className: "hsc-independent-my-page",
    ref: B
}, s().createElement("div", {

className: "my-page-tabs",
ref: L
}, H > 0  &&  s().createElement(d.tU, {

size: "middle",
color: "light",
tabs: Yo,
pageSize: H > 3 ? 3 : H,
onChange: function(e) {

    return function(e) {

        var t;
        null  ==  z  ||  z.listenMouseEvent({

            type: "tabclick"
        }, {

        type: "secondary",
        tab: Yo[e]
    }), F  ! ==   e  &&  (Xo = null   == =  (t = qo[e])  ||  void 0   == =  t ? void 0 : t.categories, M((function(t) {

    return I(I({
    }, t), {

    currTabIndex: e,
    selectedItemArr: [Xo[0]]
})
})))
}(e)
}
})), s().createElement("div", {

className: "independent-header-container",
ref: R
}, s().createElement(Oo, {

data: Xo,
defaultDisplayName: null   == =  (a = Xo[0])  ||  void 0   == =  a ? void 0 : a.name,
selectedValue: [Xo[0]],
setSearchConfig: function(e) {

    M((function(t) {

        return I(I({
        }, t), {

        selectedItemArr: e
    })
}))
},
customClassName: "hsc-my-page-cascader"
}), s().createElement(be, {

items: K,
onFilterSearch: function(e) {

    M((function(t) {

        return I(I({
        }, t), {

        sort: null  ==  e ? void 0 : e.sortId
    })
}))
},
currentConfig: {

    sort: "rank"
},
searchContext: "replace"
})), function() {

var e;
if (Yo.length  <=  0) return s().createElement(it, null);
var t = null   == =  (e = Yo[F  ||  0])  ||  void 0   == =  e ? void 0 : e.pageType,
n = null  ==  D ? void 0 : D[(null  ==  D ? void 0 : D.length) - 1],
o = (null  ==  n ? void 0 : n.value)  ||  (null  ==  n ? void 0 : n.id),
a = null  ==  n ? void 0 : n.categoryTypes,
r = v[t]  ||  {
},
i = r.queryProducts,
c = r.productBuilder,
d = r.config,
m = void 0   == =  d ? {
} : d,
y = T.sort;
switch (t) {

    case An.MaterialProductPage:
    return s().createElement(Ln, {

        pageHeight: k,
        category: {

            id: o,
            categoryTypes: a
        },
    config: I({

        sort: "fp"   == =  ie.Config.TENANT ? void 0 : y,
        modelId: (null  ==  E ? void 0 : E.modelId)  ||  "",
        categoryRank: (null  ==  E ? void 0 : E.categoryId)  ||  "",
        excludeAiGenerateModel: 1
    }, m),
hideFilters: !0
});
case An.AiModelerPage:
return s().createElement(Ln, {

    pageHeight: k,
    category: {

        id: o,
        categoryTypes: a
    },
config: {

    sort: "fp"   == =  ie.Config.TENANT ? void 0 : y,
    modelId: (null  ==  E ? void 0 : E.modelId)  ||  "",
    categoryRank: (null  ==  E ? void 0 : E.categoryId)  ||  "",
    category: o
}
});
case An.RecentProductPage:
return s().createElement(Bn, {

    categories: l,
    pageHeight: k,
    filters: C,
    queryProducts: i,
    productBuilder: c,
    enableFavIcon: u,
    enableItemInfo: p,
    suffixHeight: h,
    favContainer: f,
    isShowSuffix: !1,
    onItemClick: x
});
default:
return s().createElement(Fn, {

    categories: l,
    pageHeight: k,
    type: Kt.Group,
    config: {

        favoritesId: o,
        sort: y,
        modelId: (null  ==  E ? void 0 : E.modelId)  ||  "",
        categoryRank: (null  ==  E ? void 0 : E.categoryId)  ||  ""
    },
modelSearchFilter: S,
queryProducts: i,
productBuilder: c,
enableItemInfo: p,
suffixHeight: h,
favContainer: f,
isShowMgt: !1,
isExpand: g,
expandWidth: 680,
onItemClick: x
})
}
}())
},
Zo = function(e) {

    var t,
    n = e.data,
    a = e.tabItem,
    r = void 0   == =  a ? {
    } : a,
c = e.isExpand,
l = (null   == =  (t = null  ==  n ? void 0 : n.agentEnterprisePage)  ||  void 0   == =  t ? void 0 : t.config)  ||  {
},
d = xa.getInstance().CatalogManager,
g = V((0, i.useState)(void 0), 2),
u = g[0],
p = g[1];
(0, i.useEffect)((function() {

    f()
}), []);
var h = [{

        name: o.A.t("catalog.enterprise_model"),
        id: "enterprise_model",
        key: "3D"
    },
{

    name: o.A.t("catalog.enterprise_material"),
    id: "enterprise_material",
    key: "2D"
}],
f = function() {

    return M(void 0, void 0, void 0, (function() {

        var e, t, o, a, i;
        return F(this, (function(s) {

            switch (s.label) {

                case 0:
                return [4, M(void 0, void 0, void 0, (function() {

                        return F(this, (function(e) {

                            switch (e.label) {

                                case 0:
                                return [4, d.dataManager.getAgentEnterpriseFolders({

                                        types: ["3D", "2D"]
                                    }).then((function(e) {

                                    return e.result
                                }))];
                        case 1:
                        return e.sent().map((function(e) {

                            var t = e.type,
                            n = e.poolTrees,
                            o = (null  ==  n ? void 0 : n[0])  ||  {
                            },
                        a = o.id,
                        r = o.categories,
                        i = T(o, ["id", "categories"]),
                        s = N([I(I({

                                categories: [],
                                domain: "enterprise",
                                parentId: 0
                            }, i), {

                            poolId: a,
                            id: a
                        })], r  ||  []),
                c = h.find((function(e) {

                    return e.key   == =  t
                }));
            c  &&  (c.props = {

                search_pools: String(a)
            }, c.isRoot = !0, c.categories = s)
    })), [2, h]
}
}))
}))];
case 1:
return e = s.sent(), t = null  ==  e ? void 0 : e.find((function(e) {

    return "enterprise_model"   == =  e.id
})), o = null   == =  (i = null  ==  t ? void 0 : t.categories)  ||  void 0   == =  i ? void 0 : i[0], a = {

config: I({

    poolIds: [null  ==  o ? void 0 : o.id],
    poolType: "",
    offset: 0,
    limit: 30,
    tenant: "fp",
    status: 1,
    lang: "en_US",
    sort: "rank",
    order: "desc",
    envType: xa.getInstance().activeEnvironmentId
}, l),
data: {

    searchByPoolId: !0,
    favContainer: null  ==  n ? void 0 : n.favContainer,
    enableItemInfo: !0
},
customCascaderClassName: "hsc-independent-enterprise-page-cascader",
tabItem: Object.assign({
}, r, {

data: e  ||  []
}),
searchData: function(e) {

    var t;
    return e.all = e.all  ||  1   == =  (null   == =  (t = e.poolIds)  ||  void 0   == =  t ? void 0 : t.length)  &&  e.poolIds[0]   == =  (null  ==  o ? void 0 : o.id)  &&  !e.poolType, e.searchRelatedGroupId = adskUser.agentTeamId, d.dataManager.enterpriseProductsSearch(e)
},
buildFiltersQueryParams: We,
showPriceFilter: !1,
selectedCategory: [e[0]],
isExpand: c
}, p(a), [2]
}
}))
}))
};
return u ? s().createElement(Go, I({
}, u)) : s().createElement(it, null)
};
! function(e) {

    e.BackdropCommon = "hardcover_params_backdrop_common",
    e.BackdropHide = "hardcover_params_backdrop_hide"
}(zo  ||  (zo = {
}));
var $o,
ea,
ta,
na,
oa = [At.SC_Baseboard,
    At.SC_Cornice,
    At.SC_Top_Rail,
    At.SC_Seam_Filler,
    At.SC_Pocket,
    At.SC_Mixpaint_WaterjetTiles],
aa = [At.SC_Baseboard,
    At.SC_Cornice,
    At.SC_Top_Rail,
    "3d"],
ra = function(e) {

    var t = e.data,
    n = e.tabItem,
    a = e.isExpand,
    r = t.query,
    c = void 0   == =  r ? {
    } : r,
l = t.source,
d = t.parentModelId,
g = t.eId,
u = t.onItemClick,
p = t.categoryIds,
h = xa.getInstance().CatalogManager,
f = V((0, i.useState)(void 0), 2),
m = f[0],
v = f[1],
E = "ihomeDecoration"   == =  le.getQueryStrings().env;
(0, i.useEffect)((function() {

    "fp"   == =  ie.Config.TENANT ? y() : x()
}), [t]);
var x = function() {

    var e;
    (null   == =  (e = null  ==  t ? void 0 : t.sceneType)  ||  void 0   == =  e ? void 0 : e.includes("backdrop_"))  &&  "enginePM"   == =  l ? T() : "customedRender"   == =  l ? A() : P()
},
y = function() {

    Promise.all([h.dataManager.getEnterpriseFolders({

            type: "3D"
        }), h.dataManager.getEnterpriseFolders({

        type: "2D"
    }), h.dataManager.getEnterpriseFolders({

    type: "ai"
}), h.dataManager.getEnterpriseFolders({

type: "aimaterial"
})]).then((function(e) {

var t, r, i, s, c, l, d = null   == =  (t = e[0])  ||  void 0   == =  t ? void 0 : t.result[0],
g = null   == =  (r = e[1])  ||  void 0   == =  r ? void 0 : r.result[0],
u = null   == =  (i = e[2])  ||  void 0   == =  i ? void 0 : i.result[0],
p = null   == =  (s = e[3])  ||  void 0   == =  s ? void 0 : s.result[0],
h = N([{

        categories: [],
        domain: "enterprise",
        gmtCreate: d.gmtCreate,
        gmtModified: d.gmtModified,
        id: d.id,
        name: d.name,
        parentId: 0,
        poolId: d.id,
        type: d.type
    }], d.categories  ||  []),
f = N([{

        categories: [],
        domain: "enterprise",
        gmtCreate: g.gmtCreate,
        gmtModified: g.gmtModified,
        id: g.id,
        name: g.name,
        parentId: 0,
        poolId: g.id,
        type: g.type
    }], g.categories  ||  []),
m = N([{

        categories: [],
        domain: "enterprise",
        gmtCreate: u.gmtCreate,
        gmtModified: u.gmtModified,
        id: u.id,
        name: u.name,
        parentId: 0,
        poolId: u.id,
        type: u.type
    }], u.categories  ||  []),
E = N([{

        categories: [],
        domain: "enterprise",
        gmtCreate: p.gmtCreate,
        gmtModified: p.gmtModified,
        id: p.id,
        name: p.name,
        parentId: 0,
        poolId: p.id,
        type: p.type
    }], p.categories  ||  []),
x = null  ==  d ? void 0 : d.id,
y = null   == =  adskUser  ||  void 0   == =  adskUser ? void 0 : adskUser.getBenefitMeta("whiteLabel", "customTeamModelLibrary"),
b = [{

        name: o.A.t("catalog.enterprise_model"),
        id: "enterprise_model",
        props: {

            search_pools: "" + d.id
        },
    isRoot: !0,
    categories: h,
    hide: null   == =  (c = null  ==  y ? void 0 : y["3D"])  ||  void 0   == =  c ? void 0 : c.hide
}, {

name: o.A.t("catalog.enterprise_material"),
id: "enterprise_material",
props: {

    search_pools: "" + g.id
},
isRoot: !0,
categories: f,
hide: null   == =  (l = null  ==  y ? void 0 : y["2D"])  ||  void 0   == =  l ? void 0 : l.hide
}, {

name: "AI Modeler",
id: "aimodeler",
props: {

    search_pools: "" + u.id
},
isRoot: !0,
categories: m,
hide: null   == =  adskUser  ||  void 0   == =  adskUser ? void 0 : adskUser.agentId
}, {

name: "AI Texturer",
id: "aimaterial",
props: {

    search_pools: "" + p.id
},
isRoot: !0,
categories: E,
hide: null   == =  adskUser  ||  void 0   == =  adskUser ? void 0 : adskUser.agentId
}].filter((function(e) {

return !e.hide
})),
_ = {

    config: {

        poolIds: [x],
        poolType: "",
        offset: 0,
        limit: 30,
        tenant: "fp",
        auditStatusList: [0, 1, 2],
        lang: "en_US",
        sort: "rank",
        order: "desc",
        envType: xa.getInstance().activeEnvironmentId,
        sceneType: w
    },
data: {

    searchByPoolId: !0,
    favContainer: e.favContainer,
    enableItemInfo: !0
},
customCascaderClassName: "hsc-independent-enterprise-page-cascader",
tabItem: Object.assign({
}, n, {

data: b  ||  []
}),
searchData: function(e) {

    var t;
    return e.all = e.all  ||  1   == =  (null   == =  (t = e.poolIds)  ||  void 0   == =  t ? void 0 : t.length)  &&  e.poolIds[0]   == =  x  &&  !e.poolType, M(e)
},
buildFiltersQueryParams: We,
showPriceFilter: !1,
selectedCategory: [b[0]],
isExpand: a
};
v(_)
}))
},
w = function() {

    var e = "";
    if (Object.keys(t).length) {

        if (null  ==  t ? void 0 : t.sceneType) return t.sceneType;
        if (t.optionFilters) {

            for (var n = 0, o = t.optionFilters.length; n < o; n++)
            if ((a = t.optionFilters[n]).categoryType   == =  At.Filter2D) {

                e = "2d";
                break
            }
    } else t.excludeType  &&  t.excludeType.includes("sc_2d")  &&  (e = "3d");
if (t.types)
for (n = 0, o = t.types.length; n < o; n++) {

    var a = t.types[n];
    if (oa.includes(a)) {

        e = a;
        break
    }
}
}
return e
}(),
b = null  ==  h ? void 0 : h.dataManager,
_ = (null  ==  b ? void 0 : b.getSortItems.bind(b))({

    type: 3
}),
C = function(e) {

    var t,
    n = I({

        poolIds: e.poolIds  ||  [],
        searchText: e.text,
        offset: e.offset,
        limit: e.limit,
        searchByPoolId: !0
    }, e);
return null   == =  (t = null  ==  h ? void 0 : h.dataManager)  ||  void 0   == =  t ? void 0 : t.getCustomedRenderEnterPriseModelSearch(n)
},
A = function() {

    var e;
    null   == =  (e = null  ==  h ? void 0 : h.dataManager)  ||  void 0   == =  e  ||  e.getCustomedRenderEnterPrisePoolList({

        type: "default"
    }).then((function(e) {

    var t, o = e.result,
    r = (null  ==  o ? void 0 : o.categories)  ||  [],
    i = {

        config: {

            rootId: o.poolId,
            poolType: "locatedCategory?.type",
            offset: 0,
            limit: 30,
            tenant: "ezhome",
            status: 1,
            lang: "zh_CN",
            treeId: null   == =  (t = ie.Config)  ||  void 0   == =  t ? void 0 : t.DEFAULT_CATEGORY_TREE_ID,
            sort: "uploadTime",
            order: "desc",
            envType: xa.getInstance().activeEnvironmentId
        },
    data: {

        searchByPoolId: !0,
        favContainer: e.favContainer,
        enableItemInfo: !0,
        showFilterContainer: !1,
        enableFavIcon: !1
    },
customCascaderClassName: "hsc-independent-enterprise-page-cascader",
tabItem: Object.assign({
}, n, {

data: r
}),
searchData: C,
buildFiltersQueryParams: We,
showPriceFilter: !1,
selectedCategory: [r[0]],
isExpand: a,
sortItems: {

    id: "sort",
    name: "",
    values: []
},
source: l
};
v(i)
}))
},
S = function() {

    return t.entFolderListSceneType  ||  (le.isParametricReplace(w) ? w : zo.BackdropHide)
},
P = function() {

    var o,
    r = t.uuid;
    null   == =  (o = null  ==  h ? void 0 : h.dataManager)  ||  void 0   == =  o  ||  o.getEnterpriseList().then((function(t) {

        var o, i, s = null  ==  t ? void 0 : t.result,
        l = s  &&  (null   == =  (o = s[0])  ||  void 0   == =  o ? void 0 : o.poolId),
        p = [],
        f = S();
        null   == =  (i = null  ==  h ? void 0 : h.dataManager)  ||  void 0   == =  i  ||  i.getEnterpriseFolderList({

            sceneType: f
        }).then((function(e) {

        var t = null  ==  e ? void 0 : e.result;
        if (Array.isArray(t)) return p = t  ||  [], t.map((function(e) {

            if ("hardcover_params_backdrop"  ! ==   (null  ==  e ? void 0 : e.type)) {

                var t = Object.assign({

                    type: null  ==  e ? void 0 : e.type
                }, {

                poolId: l,
                sceneType: w,
                envType: xa.getInstance().activeEnvironmentId,
                parentModelId: d  ||  "",
                eId: g  ||  ""
            });
        return h.dataManager.getEnterpriseFolders(t)
    }
}))
})).then((function(e) {

if (Array.isArray(e)) return Promise.all(e).then((function(e) {

    return e.map((function(e) {

        return e  &&  (null  ==  e ? void 0 : e.result)  &&  e.result[0] ? e.result[0] : {
        }
}))
}))
})).then((function(t) {

var o, i = (t = t.filter((function(e) {

    return e  &&  "{
    }"  ! ==   JSON.stringify(e)
}))).find((function(e) {

return "default"   == =  e.type
})),
s = t.map((function(e) {

    var t = p.find((function(t) {

        return (null  ==  t ? void 0 : t.type)   == =  (null  ==  e ? void 0 : e.type)
    }));
return {

    name: null  ==  t ? void 0 : t.name,
    id: null  ==  t ? void 0 : t.type,
    categories: (null  ==  e ? void 0 : e.categories)  ||  [],
    disableClick: !0,
    poolId: null  ==  e ? void 0 : e.poolId
}
}));
s = function(t) {

    var n, o, a, r, i = (null   == =  (n = null  ==  e ? void 0 : e.data)  ||  void 0   == =  n ? void 0 : n.sceneType)  ||  (null   == =  (r = null   == =  (a = null   == =  (o = null  ==  e ? void 0 : e.data)  ||  void 0   == =  o ? void 0 : o.mydata)  ||  void 0   == =  a ? void 0 : a.modelSearchFilter)  ||  void 0   == =  r ? void 0 : r.sceneType);
    return aa.includes(i) ? t.filter((function(e) {

        return "material"  ! ==   e.id
    })) : t
}(s);
var h = E  &&  i,
f = c.categoryId,
m = c.modelId,
x = void 0   == =  m ? "" : m,
y = function(e, t, n) {

    var o, a, r, i = [];
    e  &&  (le.alignCategoriesToChilren(e), le.getPoolIdList(e, i));
    var s = i.length  &&  i  ||  (t ? [t] : []);
    return w  &&  (s = (null   == =  (r = null   == =  (a = null   == =  (o = null  ==  n ? void 0 : n[0])  ||  void 0   == =  o ? void 0 : o.categories)  ||  void 0   == =  a ? void 0 : a[0])  ||  void 0   == =  r ? void 0 : r.poolId) ? [n[0].categories[0].poolId] : []), s
}(h, l, s),
b = le.isParametricReplace(w)  &&  "material"  ! ==   w  &&  f,
C = {

    config: {

        poolIds: y,
        poolType: null  ==  h ? void 0 : h.type,
        offset: 0,
        limit: 30,
        tenant: "ezhome",
        status: 1,
        lang: "zh_CN",
        treeId: null   == =  (o = ie.Config)  ||  void 0   == =  o ? void 0 : o.DEFAULT_CATEGORY_TREE_ID,
        order: "desc",
        envType: xa.getInstance().activeEnvironmentId,
        sceneType: w,
        modelId: x,
        parentModelId: d  ||  "",
        eId: g  ||  "",
        categoryRank: w ? "" : f  ||  "",
        categoryIds: b  &&  f ? [f] : [],
        bacCategoryFlag: !(!b  ||  !f)
    },
data: {

    searchByPoolId: !0,
    favContainer: t.favContainer,
    enableItemInfo: !0,
    onItemClick: u,
    sceneType: w
},
customCascaderClassName: "hsc-independent-enterprise-page-cascader",
tabItem: Object.assign({
}, n, {

data: s  ||  []
}),
searchData: M,
buildFiltersQueryParams: We,
showPriceFilter: !1,
selectedCategory: [s[0]],
isExpand: a,
sortItems: _,
onItemClick: u,
sceneType: w,
uuid: r,
notNeedHotWords: !0
};
v(C)
}))
}))
},
T = function() {

    var e,
    o;
    null   == =  (e = null  ==  h ? void 0 : h.dataManager)  ||  void 0   == =  e  ||  e.getBackdropEnterpriseList({

        sceneType: w,
        categoryId: null   == =  (o = null  ==  t ? void 0 : t.query)  ||  void 0   == =  o ? void 0 : o.categoryId
    }).then((function(e) {

    var t, o, r = e.folderList,
    i = void 0   == =  r ? [] : r;
    if (0  ! ==   i.length) {

        var s = {

            config: {

                poolIds: i  &&  (null   == =  (t = i[0])  ||  void 0   == =  t ? void 0 : t.poolId)  ||  [],
                poolType: "",
                offset: 0,
                limit: 30,
                tenant: "ezhome",
                status: 1,
                lang: "zh_CN",
                treeId: null   == =  (o = ie.Config)  ||  void 0   == =  o ? void 0 : o.DEFAULT_CATEGORY_TREE_ID,
                order: "desc",
                envType: xa.getInstance().activeEnvironmentId,
                sceneType: w,
                modelId: (null  ==  c ? void 0 : c.modelId)  ||  "",
                categoryIds: p  ||  [],
                parentModelId: d  ||  "",
                eId: g  ||  ""
            },
        data: {

            searchByPoolId: !0,
            favContainer: e.favContainer,
            enableItemInfo: !0,
            onItemClick: u
        },
    customCascaderClassName: "hsc-independent-enterprise-page-cascader",
    tabItem: Object.assign({
    }, n, {

    data: i  ||  []
}),
searchData: M,
buildFiltersQueryParams: We,
showPriceFilter: !1,
selectedCategory: [i[0]],
isExpand: a,
sortItems: _,
notNeedHotWords: !0
};
v(s)
}
}))
},
M = function(e) {

    var t;
    return null   == =  (t = null  ==  h ? void 0 : h.dataManager)  ||  void 0   == =  t ? void 0 : t.enterpriseProductsSearch(e)
};
return m ? s().createElement(Go, I({
}, m)) : s().createElement("div", {

className: "hsc-enterprise-page-container"
}, s().createElement(it, {

show: !m
}))
},
ia = {

    x: 0,
    y: 0
},
sa = function(e) {

    var t = e.data,
    n = e.selectedCategory,
    a = e.tabs,
    r = e.customPage,
    c = t.customTitle,
    g = t.onEnableCloseModal,
    u = t.addCustomView,
    p = t.customZIndex,
    h = void 0   == =  p ? 110 : p,
    f = t.packUpCatalogPage,
    m = void 0   == =  f  ||  f;
    t.sceneType;
    var v = t.unclosedAreaElements,
    E = void 0   == =  v ? [] : v,
    x = xa.getInstance().CatalogManager,
    y = (0, i.useRef)(null),
    w = (0, i.useRef)(null),
    b = x  &&  x.getIndependentPosition ? x.getIndependentPosition() : {

        x: 76,
        y: 52
    },
_ = null  ==  x ? void 0 : x.eventsManager,
C = document.documentElement.offsetHeight - b.y - 8;
ia.x = 0,
ia.y = 0;
var A = V((0, i.useState)(!1), 2),
S = A[0],
P = A[1],
T = "CATALOG_REPLACE_TAB_SELECT",
M = xa.getInstance().activeEnvironmentId,
F = function(e) {

    var t = a  &&  a.findIndex((function(t) {

        return t.value   == =  e
    }));
return t < 0 ? 0 : t
},
k = {

    className: "hsc-catalog-independent-draggable",
    initialWidth: 280,
    initialHeight: C,
    defaultPositionX: b.x,
    defaultPositionY: b.y,
    enableXScroll: !1,
    enableYScroll: !1,
    draggable: {

        onStart: function() {

            (null  ==  x ? void 0 : x.activeModalIndependent)  &&  x.activeModalIndependent()
        },
    onStop: function(e, t, n) {

        var o = {

            x: e.x,
            y: e.y
        };
    if ((null  ==  x ? void 0 : x.saveIndependentPosition)  &&  x.saveIndependentPosition(o), n) {

        var a = xa.getInstance(),
        r = a.activeEnvironmentId,
        i = a.EventTrackManager,
        s = null  ==  i ? void 0 : i.catalogLibTrack;
        s  &&  s("move_replace_panel_event", {

            IF_env: r
        })
}
}
},
titleSetting: {

    title: c  ||  o.A.t("independent.panelTitle"),
    extensionOptions: {

        maximize: {

            size: {

                default: {

                    setWidth: function() {

                        return 680
                    }
            }
    }
},
minimize: {

    size: {

        default: {

            setWidth: function() {

                return 280
            }
    }
}
}
},
enableCloseBtn: !0
},
onEnableClickCloseModal: function(e) {

    var t;
    if (!e  ||  !le.nearlyEquals(ia.x, e.clientX, 1)  ||  !le.nearlyEquals(ia.y, e.clientY, 1)) return !1;
    var n = [".hsc-catalog-independent-draggable",
        ".hsc-model-cascader-wrap",
        ".hsc-sort-item-overwarp",
        ".hsc-large-view-fixed",
        ".hsc-independent-large-view"];
    E.length > 0  &&  n.push.apply(n, N(E));
    var o = e.path  ||  (null   == =  (t = e.composedPath)  ||  void 0   == =  t ? void 0 : t.call(e))  ||  [],
    a = !n.map((function(e) {

        return document.querySelector(e)
    })).find((function(e) {

    return o.includes(e)
}));
return !!a  &&  (!g  ||  g(e))
},
onCloseModal: function(e) {

    (null  ==  x ? void 0 : x.closeIndependentPanel)  &&  x.closeIndependentPanel()
},
onExtensionClick: function(e) {

    var t;
    P(e);
    var n = null   == =  (t = xa.getInstance().EventTrackManager)  ||  void 0   == =  t ? void 0 : t.catalogLibTrack;
    n  &&  n("expand_catalog", {

        expandCatalogType: "replace",
        isOpen: e
    })
}
},
D = t.showModelRecovery,
B = void 0   == =  D  ||  D,
L = V((0, i.useState)((function() {

    if (!a  ||  0   == =  (null  ==  a ? void 0 : a.length)) return "";
    var e = localStorage.getItem(T)  ||  "",
    t = e ? JSON.parse(e) : {
    };
return t[M] ? t[M] : a[0].value
})), 2),
U = L[0],
O = L[1],
z = V((0, i.useState)(F(U)), 2),
W = z[0],
j = z[1],
Q = (0, l.useDispatch)(),
H = function(e) {

    ia.x = e.clientX,
    ia.y = e.clientY
};
(0, i.useEffect)((function() {

    return window.addEventListener("mousedown", H, !0), m  &&  Q(X(!1)),
    function() {

        window.removeEventListener("mousedown", H), m  &&  Q(X(!0))
    }
}), []),
(0, i.useEffect)((function() {

    $o = null  ==  _ ? void 0 : _.getMaterialMap(), x  &&  x.renderEndIndependent  &&  x.renderEndIndependent(y), x  &&  x.activeModalIndependent  &&  x.activeModalIndependent()
}), []),
(0, i.useEffect)((function() {

    u  &&  u(null  ==  w ? void 0 : w.current);
    var e = F(U);
    j(e)
}), [t]);
var K = document.querySelector(".hsc-catalog-independent-draggable .zoom-box .zoom-title"),
G = document.querySelector(".hsc-catalog-independent-draggable .hsc-independent-page-container .homestyler-tabs"),
q = C - ((null  ==  K ? void 0 : K.offsetHeight)  ||  55) - ((null  ==  G ? void 0 : G.offsetHeight)  ||  32);
return s().createElement(s().Fragment, null, s().createElement(d.vx, I({

    style: {

        zIndex: h
    }
}, k, {

ref: y
}), r  ||  s().createElement("div", {

className: "hsc-independent-page-container"
}, (null  ==  a ? void 0 : a.length) > 1  &&  s().createElement(d.tU, {

tabs: a,
pageSize: a.length > 3 ? 3 : a.length,
onChange: function(e) {

    return function(e) {

        j(e);
        var t = a[e].value  ||  a[0].value;
        O(t);
        var n = localStorage.getItem(T)  ||  "",
        o = n ? JSON.parse(n) : {
        };
    o[M] = t, localStorage.setItem(T, JSON.stringify(o)), null  ==  _  ||  _.listenMouseEvent({

        type: "tabclick"
    }, {

    type: "first",
    tab: a[e]
})
}(e)
},
defaultValue: U
}), s().createElement("div", {

className: "product-page-content",
style: {

    height: q
}
}, function(e) {

var o, r = a[e],
i = r  &&  r.tabType,
c = 0  !=  e  &&  r ? [] : n,
l = {

    data: t,
    tabItem: r,
    isExpand: S
};
switch (i) {

    case R.myTab:
    var d = (null   == =  (o = a[0])  ||  void 0   == =  o ? void 0 : o.data)  ||  [];
    return s().createElement(Jo, I({

        categories: d
    }, l));
case R.enterpriseTab:
return s().createElement(ra, I({
}, l));
case R.agentEnterpriseTab:
return s().createElement(Zo, I({
}, l));
default:
return s().createElement(Go, I({

    selectedCategory: c
}, l))
}
}(W)), B  &&  s().createElement("div", {

className: "recovery-modal",
onClick: function() {

    $o  &&  (null  ==  _  ||  _.recoverInitialModel($o))
}
}, s().createElement(ne, {

showType: "hs_toolbar_huanyuanmoxing"
}), s().createElement("span", {

className: "recovery-modal-tip"
}, o.A.t("catalog.recovery_modal"))), s().createElement("div", {

className: "hsc-custom-view",
ref: w
}))), s().createElement("div", {

className: "hsc-independent-large-view",
style: {

    zIndex: h
}
}))
},
ca = function(e) {

    var t = e.data,
    n = e.contentHeight,
    a = e.showFolder,
    r = void 0   == =  a  ||  a,
    c = (0, i.useRef)(null),
    l = t.enableItemInfo,
    d = t.needModelApply,
    g = void 0   == =  d  ||  d,
    u = t.enableFavIcon,
    p = t.suffixHeight,
    h = t.noResultHint,
    f = t.favContainer,
    m = t.contentData,
    v = t.searchBoxFunc,
    E = t.folderTreeList,
    x = void 0   == =  E ? [] : E,
    y = V((0, i.useState)(n - 70), 2),
    w = y[0],
    b = y[1],
    _ = V((0, i.useState)({

        isLoading: !0,
        filterSource: {

            attributes: [],
            premiumSearch: {
            }
    },
items: [],
total: 0,
offset: 0,
pageNum: 1
}), 2),
C = _[0],
A = _[1],
S = V((0, i.useState)({
}), 2),
P = S[0],
T = S[1],
M = V((0, i.useState)({

    folderId: "",
    isInFolder: !0
}), 2),
F = M[0],
k = M[1],
N = C.items,
D = void 0   == =  N ? [] : N,
B = C.offset,
R = C.isLoading,
L = C.total,
U = void 0   == =  L ? 0 : L;
(0, i.useEffect)((function() {

    A({

        isLoading: !1,
        filterSource: null  ==  m ? void 0 : m.items,
        items: null  ==  m ? void 0 : m.items,
        total: null  ==  m ? void 0 : m.total,
        offset: B,
        pageNum: z
    })
}), []);
var O = function(e, t) {

    void 0   == =  t  &&  (t = "firstpath");
    var n = [];
    return e.map((function(e) {

        var o, a, r = t + "/" + e.id,
        i = {

            key: e.id,
            title: e.name,
            id: e.id,
            name: e.name,
            icon: e.thumbnail,
            disabled: e.disableClick,
            poolId: e.poolId,
            poolIds: null   == =  (a = null   == =  (o = e.props)  ||  void 0   == =  o ? void 0 : o.search_pools)  ||  void 0   == =  a ? void 0 : a.split(", "),
            poolType: e.type,
            branchId: e.branchId,
            path: r,
            attributes: e.attributes,
            children: e.categories  &&  e.categories.length > 0 ? O(e.categories, r) : [],
            notAllocated: e.notAllocated,
            isInFolder: e.isInFolder
        };
    n.push(i)
})),
n
},
z = (B  ||  0) / 30 + 1;
return s().createElement("div", {

    className: "simply-independent-default-page",
    ref: c
}, s().createElement("div", null, (null  ==  t ? void 0 : t.isShowSearchBox)  &&  s().createElement(ke, {

showAutoSuggestCategory: !1,
useDiyPlaceholder: !0,
placeholder: o.A.t("independent.simply_independent_searchbox_placeholder"),
handleSearch: function(e) {

    var t = {

        limit: 30,
        offset: 0,
        text: e
    };
A((function(e) {

    return I(I({
    }, e), {

    isLoading: !0
})
})), T({
}), v  &&  v(t).then((function(e) {

A({

    isLoading: !1,
    filterSource: e  ||  [],
    items: (null  ==  e ? void 0 : e.items)  ||  [],
    total: (null  ==  e ? void 0 : e.total)  ||  0,
    offset: 0,
    pageNum: 1
})
}))
},
cleanupFunc: function() {

    A((function(e) {

        return I(I({
        }, e), {

        isLoading: !0
    })
})), T({
}), v  &&  v({

text: "",
offset: 0
}).then((function(e) {

A({

    isLoading: !1,
    filterSource: e,
    items: (null  ==  e ? void 0 : e.items)  ||  [],
    total: (null  ==  e ? void 0 : e.total)  ||  0,
    offset: 0,
    pageNum: 1
})
}))
}
})), s().createElement("div", {

className: "simply-independent-default-page-container"
}, r  &&  x.length > 0  &&  s().createElement(on, {

data: O(x),
onClick: function(e) {

    var t = e.id,
    n = void 0   == =  t ? "" : t,
    o = e.isInFolder;
    if (n) return k({

        folderId: n,
        isInFolder: o
    }), A((function(e) {

    return I(I({
    }, e), {

    isLoading: !0
})
})), v  &&  v({

folderId: n,
isInFolder: o
}).then((function(e) {

A({

    isLoading: !1,
    filterSource: e,
    items: (null  ==  e ? void 0 : e.items)  ||  0,
    total: (null  ==  e ? void 0 : e.total)  ||  0,
    offset: 0,
    pageNum: z
})
}))
},
selectedTreeNode: P
}), s().createElement("div", {

className: "hsc-model-container"
}, D.length > 0  &&  s().createElement(ct, {

isLoading: R,
requestLimit: 30,
items: D,
itemHeight: l ? 172 : 128,
getData: function(e) {

    void 0   == =  e  &&  (e = 1);
    var t = {

        text: "",
        offset: 30 * (e - 1)
    };
return t = Object.assign(t, F), v  &&  v(t).then((function(e) {

    return (null  ==  e ? void 0 : e.items)  ||  []
}))
},
changeHeight: function() {

    b(le.calcHeight("height", [c], []) - 70)
},
containerHeight: w,
total: U,
needModelApply: g,
suffixHeight: p,
noResultHint: h
}, (function(e) {

return e.map((function(e) {

    var t = e.id;
    return s().createElement(Xt, {

        key: t,
        item: e,
        enableItemInfo: !0,
        enableFavIcon: u,
        favContainer: f
    })
}))
})), 0  ==  D.length  &&  s().createElement(rt, {

hint: o.A.t("search.search_res_empty")
}))))
},
la = {

    x: 0,
    y: 0
},
da = function(e) {

    var t = e.data;
    e.selectedCategory;
    var n = e.tabs,
    a = e.customPage,
    r = t.customTitle,
    c = t.onEnableCloseModal,
    g = t.addCustomView,
    u = t.customZIndex,
    p = void 0   == =  u ? 110 : u,
    h = t.packUpCatalogPage,
    f = void 0   == =  h  ||  h;
    t.showFolder;
    var m = xa.getInstance().CatalogManager,
    v = (0, i.useRef)(null),
    E = (0, i.useRef)(null),
    x = m  &&  m.getIndependentPosition ? m.getIndependentPosition() : {

        x: 76,
        y: 52
    },
y = null  ==  m ? void 0 : m.eventsManager,
w = document.documentElement.offsetHeight - x.y - 8;
la.x = 0,
la.y = 0;
var b = V((0, i.useState)(!1), 2);
b[0];
var _ = b[1],
C = {

    className: "hsc-catalog-independent-draggable hsc-simplify-catalog-independent-draggable",
    initialWidth: 460,
    initialHeight: w,
    defaultPositionX: x.x,
    defaultPositionY: x.y,
    enableXScroll: !1,
    enableYScroll: !1,
    draggable: {

        onStart: function() {

            (null  ==  m ? void 0 : m.activeModalIndependent)  &&  m.activeModalIndependent()
        },
    onStop: function(e, t, n) {

        var o = {

            x: e.x,
            y: e.y
        };
    if ((null  ==  m ? void 0 : m.saveIndependentPosition)  &&  m.saveIndependentPosition(o), n) {

        var a = xa.getInstance(),
        r = a.activeEnvironmentId,
        i = a.EventTrackManager,
        s = null  ==  i ? void 0 : i.catalogLibTrack;
        s  &&  s("move_replace_panel_event", {

            IF_env: r
        })
}
}
},
titleSetting: {

    title: r  ||  o.A.t("independent.panelTitle"),
    enableCloseBtn: !0
},
onEnableClickCloseModal: function(e) {

    var t;
    if (!e  ||  !le.nearlyEquals(la.x, e.clientX, 1)  ||  !le.nearlyEquals(la.y, e.clientY, 1)) return !1;
    var n = document.querySelector(".hsc-catalog-independent-draggable"),
    o = document.querySelector(".hsc-model-cascader-wrap"),
    a = document.querySelector(".hsc-sort-item-overwarp"),
    r = document.querySelector(".hsc-large-view-fixed"),
    i = document.querySelector(".catalogFavListPanel"),
    s = document.querySelector(".propertybar-container"),
    l = document.querySelector(".hsc-independent-large-view"),
    d = e.path  ||  (null   == =  (t = e.composedPath)  ||  void 0   == =  t ? void 0 : t.call(e));
    return !(!d  ||  d.includes(n)  ||  d.includes(o)  ||  d.includes(r)  ||  d.includes(i)  ||  d.includes(a)  ||  d.includes(s)  ||  d.includes(l))  &&  (!c  ||  c(e))
},
onCloseModal: function(e) {

    (null  ==  m ? void 0 : m.closeIndependentPanel)  &&  m.closeIndependentPanel()
},
onToggle: function(e) {
},
onExtensionClick: function(e) {

    var t;
    _(e);
    var n = null   == =  (t = xa.getInstance().EventTrackManager)  ||  void 0   == =  t ? void 0 : t.catalogLibTrack;
    n  &&  n("expand_catalog", {

        expandCatalogType: "replace",
        isOpen: e
    })
}
},
A = t.showModelRecovery,
S = void 0   == =  A  ||  A,
P = V((0, i.useState)(0), 2),
T = P[0],
M = P[1],
F = (0, l.useDispatch)(),
k = function(e) {

    la.x = e.clientX,
    la.y = e.clientY
};
(0, i.useEffect)((function() {

    return window.addEventListener("mousedown", k), f  &&  F(X(!1)),
    function() {

        window.removeEventListener("mousedown", k), f  &&  F(X(!0))
    }
}), []),
(0, i.useEffect)((function() {

    ea = null  ==  y ? void 0 : y.getMaterialMap(), m  &&  m.renderEndIndependent  &&  m.renderEndIndependent(v), m  &&  m.activeModalIndependent  &&  m.activeModalIndependent()
}), []),
(0, i.useEffect)((function() {

    g  &&  g(null  ==  E ? void 0 : E.current), M(0)
}), [t]);
var N = w - 55;
return s().createElement(s().Fragment, null, s().createElement(d.vx, I({

    style: {

        zIndex: p
    }
}, C, {

ref: v
}), a  ||  s().createElement("div", {

className: "hsc-simplify-independent-page-container"
}, s().createElement("div", {

className: "product-page-content",
style: {

    height: N
}
}, function(e) {

var o = n[e];
return o  &&  o.tabType, s().createElement(ca, {

    data: t,
    isExpand: !1,
    contentHeight: N
})
}(T)), S  &&  s().createElement("div", {

className: "recovery-modal",
onClick: function() {

    ea  &&  (null  ==  y  ||  y.recoverInitialModel(ea))
}
}, s().createElement(ne, {

showType: "hs_toolbar_huanyuanmoxing"
}), s().createElement("span", {

className: "recovery-modal-tip"
}, o.A.t("catalog.recovery_modal"))), s().createElement("div", {

className: "hsc-custom-view",
ref: E
}))), s().createElement("div", {

className: "hsc-independent-large-view",
style: {

    zIndex: p
}
}))
};
! function(e) {

    e.EnterpriseModel = "enterprise-model",
    e.EnterpriseMaterial = "enterprise-material",
    e.ModelLibrary = "modelLibrary",
    e.MaterialLibrary = "materialLibrary"
}(ta  ||  (ta = {
})),
function(e) {

    e.BackdropCommon = "hardcover_params_backdrop_common",
    e.BackdropMaterial = "material"
}(na  ||  (na = {
}));
var ga,
ua = function(e) {

    var t = e.pageType,
    n = e.onProductClick,
    a = xa.getInstance().CatalogManager,
    r = V((0, i.useState)(void 0), 2),
    c = r[0],
    l = r[1],
    d = V((0, i.useState)(!0), 2);
    d[0];
    var g = d[1];
    (0, i.useEffect)((function() {

        t   == =  ta.EnterpriseModel ? E(ta.EnterpriseModel, na.BackdropCommon) : t   == =  ta.EnterpriseMaterial ? E(ta.EnterpriseMaterial, na.BackdropMaterial) : t   == =  ta.ModelLibrary ? m() : t   == =  ta.MaterialLibrary ? v() : m()
    }), [t]);
var u = {

    id: "sort",
    name: "",
    values: [{

            name: o.A.t("catalog.sort_ent_create"),
            id: "uploadTime"
        },
    {

        name: o.A.t("catalog.sort_ent_modified"),
        id: "modifiedTime"
    },
{

    name: o.A.t("catalog.sort_ent_addtime"),
    id: "addTime"
}]
},
p = function(e) {

    var t;
    return null   == =  (t = null  ==  a ? void 0 : a.dataManager)  ||  void 0   == =  t ? void 0 : t.enterpriseProductsSearch(e)
},
h = function(e) {

    var t;
    return null   == =  (t = null  ==  a ? void 0 : a.dataManager)  ||  void 0   == =  t ? void 0 : t.searchProducts(e)
},
f = function(e, t) {

    var o,
    a;
    if (0  ! ==   e.length) {

        var r = {

            config: {

                offset: 0,
                limit: 30,
                tenant: "ezhome",
                status: 1,
                lang: "zh_CN",
                treeId: null   == =  (o = ie.Config)  ||  void 0   == =  o ? void 0 : o.DEFAULT_CATEGORY_TREE_ID,
                sort: "uploadTime",
                order: "desc",
                envType: xa.getInstance().activeEnvironmentId,
                categoriesIds: e  &&  (null   == =  (a = e[0])  ||  void 0   == =  a ? void 0 : a.id)  ||  ""
            },
        entryText: t,
        title: t,
        catalogData: {

            categories: e
        },
    defaultSelectedKeys: "",
    defaultExpandCatalogTree: !0,
    searchData: h,
    searchByPoolId: !0,
    subMenuId: "enterpriseModelLibrary",
    buildFiltersQueryParams: We,
    showPriceFilter: !1,
    enableItemInfo: !0,
    showSearchPicture: !1,
    sortItems: u,
    onItemClick: n
};
l(r)
}
},
m = function() {

    null  ==  a  ||  a.getCategoryTree().then((function(e) {

        var t = ["61ddd840-db5b-3640-96f5-6f1b82aacbc3", "d3c40402-4bab-354d-975d-f27c10cfb8c8", "f54458f8-4ad6-4450-a55e-93880350a9f8", "d2e946e1-f88d-49e9-aa33-8aca57929222", "863b75b9-e55d-4aa2-ab4c-44fe4b8b7288", "a12aa768-1d96-4a33-8cb5-4f308bf26115"];
        e = e.filter((function(e) {

            if (-1   == =  (null  ==  t ? void 0 : t.indexOf(null  ==  e ? void 0 : e.id))) return {

                name: null  ==  e ? void 0 : e.name,
                id: null  ==  e ? void 0 : e.id,
                categories: e.categories,
                disableClick: !0
            }
    })), f(e, o.A.t("entry.modelLibrary")), g(!0)
}))
},
v = function() {

    a.dataManager.getCategoryTree({

        treeId: "ccce6647-a18b-4945-8268-263a51222841"
    }).then((function(e) {

    g(!1), f(e.categoryTree, o.A.t("entry.material"))
})).catch((function() {

g(!1)
}))
},
E = function(e, t) {

    var r;
    return null   == =  (r = null  ==  a ? void 0 : a.dataManager)  ||  void 0   == =  r ? void 0 : r.getEnterpriseList().then((function(r) {

        var i, s, c = null  ==  r ? void 0 : r.result,
        d = c  &&  (null   == =  (i = c[0])  ||  void 0   == =  i ? void 0 : i.poolId),
        g = [],
        h = "";
        null   == =  (s = null  ==  a ? void 0 : a.dataManager)  ||  void 0   == =  s  ||  s.getEnterpriseFolderList({

            sceneType: t
        }).then((function(t) {

        var n = null  ==  t ? void 0 : t.result;
        if (e   == =  ta.EnterpriseMaterial ? (n = n.filter((function(e) {

            return "material"   == =  (null  ==  e ? void 0 : e.type)
        })), h = o.A.t("entry.material")) : e   == =  ta.EnterpriseModel  &&  (n = n.filter((function(e) {

        return "material"  ! ==   (null  ==  e ? void 0 : e.type)
    })), h = o.A.t("entry.modelLibrary")), Array.isArray(n)) return g = n  ||  [], n.map((function(e) {

    if ("hardcover_params_backdrop"  ! ==   (null  ==  e ? void 0 : e.type)) {

        var t = Object.assign({

            type: null  ==  e ? void 0 : e.type
        }, {

        poolId: d,
        sceneType: "3d",
        envType: xa.getInstance().activeEnvironmentId
    });
return a.dataManager.getEnterpriseFolders(t)
}
}))
})).then((function(e) {

if (Array.isArray(e)) return Promise.all(e).then((function(e) {

    return e.map((function(e) {

        return e  &&  e.result  &&  e.result[0]
    })).filter((function(e) {

    return e
}))
}))
})).then((function(e) {

! function(e, t) {

    var o, a, r;
    if (0  ! ==   e.length) {

        var i = (null   == =  (o = e[0])  ||  void 0   == =  o ? void 0 : o.categories)  ||  [],
        s = {

            config: {

                poolIds: i  &&  [null   == =  (a = i[0])  ||  void 0   == =  a ? void 0 : a.poolId],
                poolType: null  ==  e ? void 0 : e.id,
                offset: 0,
                limit: 30,
                tenant: "ezhome",
                status: 1,
                lang: "zh_CN",
                treeId: null   == =  (r = ie.Config)  ||  void 0   == =  r ? void 0 : r.DEFAULT_CATEGORY_TREE_ID,
                sort: "uploadTime",
                order: "desc",
                envType: xa.getInstance().activeEnvironmentId
            },
        entryText: t,
        title: t,
        catalogData: {

            categories: e
        },
    defaultSelectedKeys: "",
    defaultExpandCatalogTree: !0,
    searchData: p,
    searchByPoolId: !0,
    subMenuId: "enterpriseModelLibrary",
    buildFiltersQueryParams: We,
    showPriceFilter: !1,
    enableItemInfo: !0,
    showSearchPicture: !1,
    sortItems: u,
    onItemClick: n
};
l(s)
}
}(e.map((function(e) {

var t = g.find((function(t) {

    return (null  ==  t ? void 0 : t.type)   == =  (null  ==  e ? void 0 : e.type)
}));
return {

    name: null  ==  t ? void 0 : t.name,
    id: null  ==  t ? void 0 : t.type,
    categories: e.categories,
    disableClick: !0
}
})), h)
}))
}))
};
return c ? s().createElement(fn, I({
}, c)) : s().createElement("div", {

className: "hsc-enterprise-page-container"
}, s().createElement(it, {

show: !c
}))
},
pa = "shrink_page_new_tooltip",
ha = function(e) {

    function t(t) {

        var n = e.call(this, t)  ||  this;
        n.eventTrackManager = xa.getInstance().EventTrackManager,
        n.pageContainerRef = s().createRef(),
        n.headerContainerRef = s().createRef(),
        n.addCustomViewRef = s().createRef(),
        n.filterMap = n.props.filterMap  ||  new Map,
        n.searchProductsFlag = ga.COMMON,
        n.currentPageNum = 1,
        n.calcHeight = function() {

            return le.calcHeight("height", [n.pageContainerRef], [n.headerContainerRef])
        },
    n.changePageWidth = function(e) {

        var t,
        o = e ? 664 : 280;
        n.setState({

            pageWidth: o
        });
    var a = n.props.title,
    r = n.state.selectedCategory,
    i = null   == =  (t = xa.getInstance().EventTrackManager)  ||  void 0   == =  t ? void 0 : t.catalogLibTrack;
    i  &&  i("expand_catalog", {

        expandCatalogType: "main",
        categoryName: a  ||  (null  ==  r ? void 0 : r.name),
        isOpen: e,
        menuName: n.props.entryText
    })
},
n.cloneFilterMap = function(e) {

    void 0   == =  e  &&  (e = new Map);
    var t = new Map;
    return e.forEach((function(e, n) {

        t.set(n, e)
    })),
t
},
n.cacheRealConfig = function(e, t) {

    var o;
    n.currentPageNum = e,
    n.realConfig = t;
    var a = n.props.subMenuData,
    r = t.limit,
    i = void 0   == =  r ? 30 : r;
    a  &&  a.id  &&  we.setCacheSearchData(n.searchProductsFlag, {

        queryConfig: I(I({
        }, t), {

        offset: i * (e - 1)
    }),
filterMap: n.cloneFilterMap(n.filterMap)
}, a.id),
xa.getInstance().CatalogManager.addCustomView(e, null   == =  (o = n.addCustomViewRef)  ||  void 0   == =  o ? void 0 : o.current)
},
n.getAndSetData = function(e) {

    n.setState({

        currentConfig: e
    })
},
n.onSortItemSearch = function(e) {

    var t = Object.assign({
    }, n.realConfig, e);
n.getAndSetData(t)
},
n.handleBack = function() {

    var e,
    t,
    o = n.props,
    a = o.subMenuData,
    r = o.uncontrolled,
    i = o.switchSearchState;
    if (we.clearCacheSearchDataByKeys("search", null  ==  a ? void 0 : a.id), n.setSearchProductsFlag(ga.COMMON), r  &&  i  &&  i(!0), n.currentPageCacheData) {

        var s = n.currentPageCacheData,
        c = s.config,
        l = s.filterMap,
        d = s.currentPageNum,
        g = void 0   == =  d ? 1 : d,
        u = c.limit,
        p = Object.assign({
        }, c, {

        offset: (g - 1) * u
    }, {

    text: ""
});
n.filterMap = l,
n.currentPageNum = g,
n.toggleModelTreeShow(n.state.cacheShowTree),
n.getAndSetData(p)
}
null   == =  (t = null   == =  (e = n.eventTrackManager)  ||  void 0   == =  e ? void 0 : e.signalCatalogToLog)  ||  void 0   == =  t  ||  t.call(e, {

    logType: "search",
    targetType: "model",
    action: "end",
    area: "productPage",
    searchType: "text",
    text: n.state.currentConfig.text
})
},
n.getAllFirstLevelCategoriesId = function() {

    var e = [],
    t = n.props.subMenuData,
    o = void 0   == =  t ? {
    } : t,
a = null  ==  o ? void 0 : o.data;
return a  &&  a.length > 0  &&  a.map((function(t) {

    return e.push(t.id)
})),
e.join(", ")
},
n.searchProductsByKeys = function(e, t, o) {

    if (e) {

        n.searchProductsFlag   == =  ga.COMMON  &&  (n.currentPageCacheData = {

            currentPageNum: n.currentPageNum,
            config: I({
            }, n.realConfig),
        filterMap: n.cloneFilterMap(n.filterMap),
        showTree: n.state.showTree
    }, n.setSearchProductsFlag(ga.SEARCH), n.filterMap.clear(), n.setState({

    cacheShowTree: n.state.showTree
}));
var a = n.props,
r = a.catalogData,
i = a.subMenuId,
s = a.switchSearchState,
c = xa.getInstance().activeEnvironmentId,
l = n.state.selectedCategory,
d = {

    limit: 30,
    offset: 0,
    text: e,
    poolIdData: "default"   == =  c  &&  "enterpriseModelLibrary"  ! ==   i  &&  r ? r : l,
    categoriesIds: (null  ==  t ? void 0 : t.id)  ||  ""
},
g = Object.assign({
}, n.props.config, d);
n.setState({

    currentConfig: g
}),
s  &&  s(!0)
}
},
n.searchProductsFromCatalogTreePanel = function(e, t) {

    var o,
    a,
    r,
    i = e.poolIdData;
    if (!t) {

        var s = 0   == =  (null   == =  (o = null  ==  i ? void 0 : i.children)  ||  void 0   == =  o ? void 0 : o.length);
        n.setState({

            searchPlaceHolder: i.name  ||  i.title,
            selectedCategory: i,
            isSideBtnWenbenVisible: !s,
            isPageShrink: !s  &&  n.state.isPageShrink
        });
    var c = Object.assign({
    }, n.props.config, e, {

    offset: 0
});
n.filterMap.clear(),
n.getAndSetData(c)
}
var l = {

    index: 0,
    path: []
},
d = n.props.subMenuData;
(null  ==  d ? void 0 : d.data)  &&  le.getCategoriesById(i.id, d.data, l),
null   == =  (r = null   == =  (a = n.eventTrackManager)  ||  void 0   == =  a ? void 0 : a.signalCatalogToLog)  ||  void 0   == =  r  ||  r.call(a, {

    logType: "category",
    id: null  ==  d ? void 0 : d.id,
    categoryId: i.id,
    name: i.name,
    selectedPath: l
})
},
n.toggleModelTreeShow = function(e) {

    n.setState({

        showTree: e
    }),
le.setCurrentExpandTree(n.props.subMenuData.id, e)
},
n.setSortId = function(e) {

    var t = n.state.currentConfig,
    o = le.getSortParam(e);
    n.setState({

        currentConfig: Object.assign(t, o)
    })
},
n.handleRefresh = function() {

    var e = n.props.handleRefresh;
    n.setState({

        expandedKeys: []
    });
var t = null  ==  e ? void 0 : e();
n.setState({

    currentConfig: t
})
},
n.setSearchProductsFlag = function(e) {

    n.searchProductsFlag = e,
    xa.getInstance().setSearchProductsFlag(e)
},
n.setPageVisible = function() {

    var e = n.state.isPageVisible;
    n.setState({

        isPageVisible: !e
    }),
Ae.getInstance().trigger(ge.showPage, {

    isShow: !e,
    source: "shrinkPage"
})
},
n.setPageShrink = function() {

    var e = n.state.isPageShrink;
    n.setState({

        isPageShrink: !e
    })
},
n.togglePageVisible = function(e) {

    e.isPageVisible  &&  n.setState({

        isPageVisible: !0
    })
},
n.closeToolTip = function() {

    var e;
    localStorage.setItem(pa, "shown"),
    null   == =  (e = n.tooltipRef)  ||  void 0   == =  e  ||  e.close()
},
n.tooltipCanRemove = function() {

    return s().createElement("div", {

        className: "tool-tip-area"
    }, s().createElement("div", {

    className: "tool-tip-title"
}, o.A.t("catalog.shrink_page_new_tooltip")), s().createElement(ne, {

showType: "hs_xian_guanbi",
iconOnclick: n.closeToolTip.bind(n),
customStyle: {

    fontSize: "14px",
    color: "rgba(255, 255, 255, 0.3)"
}
}))
},
n.getTooltipContainer = function(e) {

    return e  &&  e.parentNode
},
n.renderSideBtn = function() {

    var e = n.state,
    t = e.isPageVisible,
    o = e.isPageShrink,
    a = e.isSideBtnWenbenVisible,
    r = e.showTree,
    i = e.inSearchState,
    c = !t  ||  !r  ||  !a  ||  i,
    l = localStorage.getItem(pa);
    return s().createElement("div", {

        className: "container-expend-btn"
    }, !l  &&  s().createElement(d.m_, {

    getPopupContainer: n.getTooltipContainer,
    overlayClassName: c ? "shrink-page-tool-tip-hide" : "shrink-page-tool-tip",
    placement: "right",
    trigger: "new",
    title: n.tooltipCanRemove(),
    ref: function(e) {

        n.tooltipRef = e
    }
}, s().createElement("div", {

className: c ? "expend-btn-item-container-hide" : "expend-btn-item-container",
onClick: function() {

    return n.setPageShrink()
}
}, s().createElement("div", {

className: "expend-btn-item"
}, s().createElement(ne, {

customStyle: {

    fontSize: "10px"
},
showType: o ? "hs_xiao_lianglie1" : "hs_xiao_wenben"
})))), l  &&  s().createElement("div", {

className: c ? "expend-btn-item-container-hide" : "expend-btn-item-container",
onClick: function() {

    return n.setPageShrink()
}
}, s().createElement("div", {

className: "expend-btn-item"
}, s().createElement(ne, {

customStyle: {

    fontSize: "12px"
},
showType: o ? "hs_xiao_lianglie1" : "hs_xiao_wenben"
}))))
};
var a = t.config,
r = t.cacheConfig,
i = t.catalogData,
c = t.selectedCategory,
l = t.title,
g = t.defaultSelectedKeys,
u = t.defaultExpandedKeys,
p = t.inSearchState;
return n.state = {

    searchPlaceHolder: l  ||  (null  ==  c ? void 0 : c.name),
    height: 0,
    pageWidth: 280,
    showTree: !0,
    currentConfig: r  ||  a  ||  {

        limit: 30
    },
prevPropsConfig: a,
prevPropsCatalogData: i,
sortId: "",
selectedCategory: c,
selectedKeys: g  ||  [],
expandedKeys: u  ||  [],
searchKey: (null  ==  a ? void 0 : a.text)  ||  "",
isPageShrink: !0,
isPageVisible: !0,
isSideBtnWenbenVisible: !0,
inSearchState: p,
cacheShowTree: !0
},
Ae.getInstance().on(ge.setPageVisible, n.togglePageVisible),
n
}
return P(t, e),
t.prototype.componentDidMount = function() {

    xa.getInstance().setRecoverStatus(!1)
},
t.prototype.componentWillUnmount = function() {

    Ae.getInstance().off(ge.setPageVisible, this.togglePageVisible)
},
t.getDerivedStateFromProps = function(e, t) {

    var n,
    o,
    a = e.config,
    r = e.catalogData,
    i = e.title,
    s = e.selectedCategory,
    c = e.isEnterprise,
    l = e.inSearchState,
    d = t.prevPropsConfig,
    g = t.prevPropsCatalogData,
    u = t.isPageShrink,
    p = t.isSideBtnWenbenVisible,
    h = t.showTree,
    f = t.cacheShowTree;
    if (!0   == =  (null  ==  t ? void 0 : t.inSearchState)  &&  !1   == =  (null  ==  e ? void 0 : e.inSearchState)) return {

        inSearchState: l,
        showTree: !l  &&  (f  ! ==   h ? f : h),
        currentConfig: m = (null  ==  g ? void 0 : g.id)  ! ==   (null  ==  r ? void 0 : r.id) ? Object.assign({
        }, a, {

        poolIdData: s
    }) : Object.assign({
}, null  ==  t ? void 0 : t.currentConfig, {

text: ""
}),
isPageShrink: u,
isSideBtnWenbenVisible: p
};
if (!1   == =  (null  ==  t ? void 0 : t.inSearchState)  &&  !0   == =  (null  ==  e ? void 0 : e.inSearchState)) return {

    inSearchState: l,
    showTree: !l  &&  (f  ! ==   h ? f : h),
    prevPropsConfig: a,
    currentConfig: null  ==  t ? void 0 : t.currentConfig
};
if (g  ! ==   r  ||  (null  ==  g ? void 0 : g.id)  ! ==   (null  ==  r ? void 0 : r.id)  ||  (null  ==  d ? void 0 : d.categoriesIds)  ! ==   (null  ==  a ? void 0 : a.categoriesIds)  ||  (null  ==  s ? void 0 : s.id)  ! ==   (null   == =  (n = null  ==  t ? void 0 : t.selectedCategory)  ||  void 0   == =  n ? void 0 : n.id)  &&  "haixunreverserender"   == =  (null  ==  r ? void 0 : r.source)) {

    var m = c ? Object.assign({
    }, a, {

    poolIdData: s
}) : a,
v = !0,
E = !0;
return 0   == =  (null   == =  (o = null  ==  r ? void 0 : r.categories)  ||  void 0   == =  o ? void 0 : o.length) ? (v = !1, E = !1) : (null  ==  g ? void 0 : g.id)  ! ==   (null  ==  r ? void 0 : r.id) ? (v = u, E = !0) : (v = u, E = p),
{

    searchPlaceHolder: i  ||  (null  ==  s ? void 0 : s.name),
    showTree: !l  &&  h,
    prevPropsConfig: a,
    currentConfig: m,
    prevPropsCatalogData: r,
    selectedCategory: s,
    isInSearchStatus: !1,
    inputText: i,
    isPageShrink: v,
    isSideBtnWenbenVisible: E,
    inSearchState: l
}
}
return null
},
t.prototype.shouldComponentUpdate = function(e) {

    var t = e.catalogData,
    n = e.config,
    o = void 0   == =  n ? {

        offset: 0,
        limit: 30
    } : n,
a = e.filterMap,
r = this.props,
i = r.config,
s = r.catalogData;
return s   == =  t  &&  (null  ==  s ? void 0 : s.id)   == =  (null  ==  t ? void 0 : t.id)  &&  (null  ==  i ? void 0 : i.categoriesIds)   == =  (null  ==  o ? void 0 : o.categoriesIds)  ||  (this.filterMap = a  ||  new Map, this.setSearchProductsFlag(ga.COMMON)),
!0
},
t.prototype.render = function() {

    var e,
    t = this.props,
    n = t.entryText,
    o = t.subMenuData,
    a = t.catalogData,
    r = t.backIconType,
    i = t.showHeaderBack,
    c = void 0  ! ==   i  &&  i,
    l = t.setPageData,
    d = t.onItemClick,
    g = t.searchByPoolId,
    u = t.noResultHint,
    p = t.noResultIcon,
    h = t.searchData,
    f = t.buildProduct,
    m = t.processFilters,
    v = t.buildFiltersQueryParams,
    E = t.enableItemInfo,
    x = t.showPriceFilter,
    y = void 0   == =  x  ||  x,
    w = t.needModelApply,
    b = void 0   == =  w  ||  w,
    _ = t.enableFavIcon,
    C = t.showFavShopIcon,
    A = t.favShopData,
    S = t.headerBackData,
    P = void 0   == =  S ? {
    } : S,
T = t.showAutoSuggestCategory,
M = t.isEnterprise,
F = t.showSearchPicture,
k = t.showFilter,
V = void 0   == =  k  ||  k,
N = t.sortItems,
D = t.isActivity,
B = t.isCategoryPool,
R = t.isExpandTree,
L = t.source,
U = t.showBackIcon,
O = t.noNeedShowCategoryOption,
z = t.switchSearchState,
W = {
},
j = this.state,
Q = j.searchPlaceHolder,
H = j.showTree,
K = void 0   == =  H  ||  H,
G = j.pageWidth,
q = j.selectedCategory,
Y = j.selectedKeys,
X = j.expandedKeys,
J = j.searchKey,
Z = j.isPageShrink;
j.isPageVisible;
var $ = j.inSearchState,
ee = xa.getInstance(),
te = {
};
"fp"   == =  ie.Config.TENANT  &&  "271362f5-7b8a-49c9-b925-b7c24e06dfc2"   == =  a.id  &&  (te = {

    tooltipContent: {

        icon: "hs_shuxingmianban_xiangqing",
        iconHover: "hs_shuxingmianban_xiangqinghover",
        tooltipTitle: "AI Fabric automatically simulates the curtain waving and fabric falling effect"
    }
}),
"enterpriseModelLibrary"   == =  (null  ==  o ? void 0 : o.id)  &&  "customedRender"   == =  L  &&  (W = {

    showRefreshIcon: !0,
    handleRefresh: this.handleRefresh
});
var ne = !Z  ||  $,
oe = 0  ! ==   (null   == =  (e = null  ==  a ? void 0 : a.categories)  ||  void 0   == =  e ? void 0 : e.length)  &&  !Z;
return s().createElement("div", {

    className: "hsc-shrink-product-page-container",
    ref: this.pageContainerRef
}, s().createElement("div", null, s().createElement("div", {

ref: this.headerContainerRef
}, s().createElement(De, I({

inSearchState: $,
showAutoSuggestCategory: T,
isEnterprise: M,
subMenuId: null  ==  o ? void 0 : o.id,
entryText: n  ||  (null  ==  o ? void 0 : o.text),
categoryTitle: null  ==  a ? void 0 : a.name,
catalogData: a,
searchPlaceholder: Q,
toggleModelTreeShow: this.toggleModelTreeShow,
showTreeControl: oe,
onProductHeaderSearch: this.searchProductsByKeys,
currentConfig: this.state.currentConfig,
sortItems: N,
onFilterSearch: this.onSortItemSearch,
showTree: K,
showHeaderBack: c,
backIconType: r,
handleBack: this.handleBack,
setPageData: l,
showExpandBtn: !Z,
changePageWidth: this.changePageWidth,
showSearchPicture: F,
showFavShopIcon: C,
favShopData: A,
isActivity: D,
selectedCategory: q,
renderCom: ee.getCustomizedCom(a, q),
searchKey: J,
showBackIcon: U,
noNeedShowCategoryOption: O,
switchSearchState: z
}, W, P, te))), s().createElement("div", {

className: "product-page-content"
}, s().createElement(an, {

entryText: n  ||  (null  ==  o ? void 0 : o.text),
showTree: K,
data: a,
defaultExpandedKeys: X,
defaultSelectedKeys: Y,
searchProducts: this.searchProductsFromCatalogTreePanel,
searchByPoolId: g,
isActivity: D,
isCategoryPool: B,
isExpandTree: R,
isPageShrink: Z
}), ne  &&  s().createElement(Jt, {

showFilter: V,
productConfig: this.state.currentConfig,
filterMap: this.filterMap,
title: (null  ==  a ? void 0 : a.name)  ||  (null  ==  a ? void 0 : a.poolName)  ||  (null  ==  q ? void 0 : q.name),
onItemClick: d,
pageWidth: G,
noResultHint: u,
noResultIcon: p,
searchData: h,
buildProduct: f,
processFilters: m,
buildFiltersQueryParams: v,
enableItemInfo: E,
showPriceFilter: y,
needModelApply: b,
enableFavIcon: _,
calcHeight: this.calcHeight,
cacheRealConfig: this.cacheRealConfig,
setSortId: this.setSortId
})), s().createElement("div", {

className: "add-custom-view",
ref: this.addCustomViewRef
})), this.renderSideBtn())
},
t
}(s().Component),
fa = new Map,
ma = {

    showProductPage: !0,
    searchPictureOptions: {

        imgSearchUrl: "",
        smallImgSearchUrl: "",
        imgSearchLoc: [],
        imgWidth: 0,
        imgHeight: 0,
        allItems: !1,
        selectedSearchPictureCategoryId: ""
    }
},
va = function(e) {

    var t = e.uncontrolled,
    n = e.subMenuData,
    o = (0, l.useSelector)((function(e) {

        return e.selectMenu
    })),
a = (0, l.useDispatch)(),
r = o.selectedCategory,
c = o.menuCatalogData,
d = V((0, i.useState)(ma), 2),
g = d[0],
u = d[1],
p = V((0, i.useState)(e.inSearchState  ||  !1), 2),
h = p[0],
f = p[1],
m = (0, l.useSelector)((function(e) {

    return e.resetMenuSelect.isSearchState
}));
(0, i.useEffect)((function() {

    e.inSearchState  ||  (f(m), !m  &&  a($(!1)))
}), [m]),
(0, i.useEffect)((function() {

    t  &&  v(!1)
}), [null  ==  c ? void 0 : c.id]),
(0, i.useEffect)((function() {

    fa.clear(), fa.set("sort", {

        id: "rank"
    })
}), [g.searchPictureOptions]),
(0, i.useEffect)((function() {

    u(Object.assign({
    }, ma))
}), [r.id]);
var v = function(e) {

    a(J(e))
},
E = function(t) {

    var n = e.searchData;
    return "customedRender"   == =  (null  ==  c ? void 0 : c.source)  &&  function(e) {

        (null  ==  c ? void 0 : c.id)   == =  (null  ==  r ? void 0 : r.id) ? Object.assign(e, {

            poolIds: [],
            rootId: null  ==  c ? void 0 : c.rootId,
            searchByPoolId: !1
        }): Object.assign(e, {

        rootId: void 0,
        poolIdData: r,
        searchByPoolId: !0
    }),
e.searchText = e.text
}(t),
n
},
x = new un(e).build();
return "customedRender"   == =  (null  ==  c ? void 0 : c.source) ? s().createElement(ha, I({

    setPageData: u
}, x, {

handleRefresh: function(t) {

    var n = e.config,
    o = Object.assign({
    }, n, {

    rootId: null  ==  c ? void 0 : c.rootId,
    poolIds: []
});
return a(Y({

    selectedCategory: c
})), o
},
searchData: E,
selectedCategory: I({
}, r),
inSearchState: h,
switchSearchState: v,
subMenuData: n
})) : s().createElement(ha, I({

setPageData: u
}, x, {

searchData: E,
selectedCategory: r,
inSearchState: h,
switchSearchState: v,
subMenuData: n
}))
};
! function(e) {

    e.COMMON = "common",
    e.SEARCH = "search"
}(ga  ||  (ga = {
}));
var Ea = function() {

    function e() {

        var e = this;
        this.envCustomPageMap = new Map,
        this.envInternalPageMap = new Map,
        this.currentPageMap = new Map,
        this.currentInternalPageMap = new Map,
        this.showPageMap = new Map,
        this.envCustomProductItemMap = new Map,
        this.categoryConfigMap = new Map,
        this.productPageItem = null,
        this.menuData = [],
        this.recover = !1,
        this.cacheMenuDataMap = new Map,
        this.currentEnv = "default",
        this.eventTrackManager = null,
        this.recoverStatus = !1,
        this.independentMode = !1,
        this.editModel = he.EDIT,
        this.expandModel = !0,
        this.cacheSearchStatus = ga.COMMON,
        this.getPageById = function(t, n, a) {

            var r = e.currentPageMap.get(t);
            if (!r  &&  a  &&  a.custAttr) {

                var i = N(e.currentPageMap.keys()),
                c = a.custAttr.split(", "),
                l = le.getSameItem(i, c);
                r = e.currentPageMap.get(l)
            }
        if (r  ||  (r = e.currentPageMap.get(n)), r) return Object.assign(r.props, a),
        r;
        var d = new Map(N(e.getDefaultInternalPageMap(), e.currentInternalPageMap)),
        g = d.get(t);
        if (!g  &&  a  &&  a.custAttr  &&  (i = N(d.keys()), c = a.custAttr.split(", "), l = le.getSameItem(i, c), g = d.get(l)), g  ||  (g = d.get(n)), g) {

            var u = g.type,
            p = g.props;
            switch (u) {

                case D.MyFavoritePage:
                r = s().createElement(Dn, I({
                }, a, p));
            break;
            case D.MyMaterialPage:
            r = s().createElement(Wn, I({
            }, a, p));
        break;
        case D.MyRecentPage:
        r = s().createElement(Bn, I({
        }, a, p));
    break;
    case D.EnterprisePage:
    r = s().createElement(So, I({
    }, a, p));
break;
case D.AgentEnterprisePage:
r = s().createElement(Po, I({
}, a, p));
break;
case D.AgentEnterpriseMaterialPage:
r = s().createElement(Uo, I({
}, a, p));
break;
case D.ProductPage:
r = s().createElement(fn, I({
}, a, p));
break;
case D.ShrinkProductPage:
var h = {

    defaultExpandCatalogTree: !0,
    enableFavIcon: !0,
    searchByPoolId: !0,
    enableItemInfo: !0,
    needModelApply: !1,
    noResultHint: o.A.t("search.no_result_view_hint_1") + o.A.t("search.no_result_view_hint_2")
};
r = s().createElement(va, I({
}, a, h, p))
}
if (r) return r
}
return s().createElement(fn, I({
}, a))
}
}
return e.getInstance = function() {

    return e.instance  ||  (e.instance = new e),
    e.instance
},
e.prototype.init = function(e, t) {

    this.catalogManager = e,
    this.eventTrackManager = t
},
e.prototype.setCustomCatalogManager = function(e) {

    this.catalogManager = e
},
Object.defineProperty(e.prototype, "CatalogManager", {

    get: function() {

        return this.catalogManager  ||  {
        }
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "EventTrackManager", {

    get: function() {

        return this.eventTrackManager  ||  {
        }
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "activeEnvironmentId", {

    get: function() {

        return this.currentEnv
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(e.prototype, "needRecover", {

    get: function() {

        return this.recover
    },
enumerable: !1,
configurable: !0
}),
e.prototype.registerPageMap = function(e, t) {

    this.envCustomPageMap.set(e, t)
},
e.prototype.registerInternalPageMap = function(e, t) {

    this.envInternalPageMap.set(e, t)
},
e.prototype.getCategoryConfig = function(e) {

    return this.categoryConfigMap.get(e.id  ||  e.key)  ||  this.categoryConfigMap.get(e.type)
},
e.prototype.registerCategoryConfig = function(e, t) {

    this.categoryConfigMap.set(e, t)
},
e.prototype.getDefaultInternalPageMap = function() {

    var e = new Map;
    return e.set(L.myFavorites, {

        type: D.MyFavoritePage
    }),
e.set(L.myOwnProducts, {

    type: D.MyMaterialPage
}),
e.set(L.myRecent, {

    type: D.MyRecentPage
}),
e.set(B.enterpriseModelLibrary, {

    type: D.EnterprisePage
}),
e.set(B.agentEnterpriseModelLibrary, {

    type: D.AgentEnterprisePage
}),
e.set(B.agentEnterpriseMaterialLibrary, {

    type: D.AgentEnterpriseMaterialPage
}),
e.set(L.modelHomePage, {

    type: D.ModelHomePage
}),
e.set(L.modelHomePage, {

    type: D.ShrinkProductPage
}),
e.set("tpzz-catalog_shrink", {

    type: D.ShrinkProductPage
}),
e
},
e.prototype.showCatalog = function(e, t, n, o, a) {

    void 0   == =  n  &&  (n = this.currentEnv),
    void 0   == =  o  &&  (o = !1),
    this.recover  ||  we.clearCacheSearchData(),
    this.recover = o,
    this.setRecoverStatus(o),
    a ? (this.menuData = e, this.cacheMenuDataMap.set(n, e)) : this.menuData = o  &&  this.cacheMenuDataMap.get(n)  ||  e,
    this.currentPageMap = this.envCustomPageMap.get(n)  ||  new Map,
    this.currentInternalPageMap = this.envInternalPageMap.get(n)  ||  new Map,
    this.productPageItem = this.envCustomProductItemMap.get(n)  ||  new Map,
    this.currentEnv = n,
    this.showPageMap.clear();
    var i = this.catalogManager  &&  this.catalogManager.dataManager;
    if (i) {

        var c = i.searchProducts.bind(i),
        d = i.productBuilder.bind(i),
        g = i.processFilters.bind(i),
        u = i.getSortItems;
        we.setDefaultFunc({

            queryProducts: c,
            productBuilder: d,
            processFilters: g,
            getSortItems: u
        })
}
r().render(s().createElement(l.Provider, {

    store: G
}, s().createElement($n, {

menuData: this.menuData
})), t, (function() {

var e = (null  ==  t ? void 0 : t.parentNode)  ||  document.body,
n = document.createElement("div");
n.className = "hsc-large-view-fixed", e.appendChild(n)
}))
},
e.prototype.unmountComponent = function(e) {

    return r().unmountComponentAtNode(e)
},
e.prototype.showIndependentPanel = function(e, t, n, o, a) {

    t.isSimplify ? r().render(s().createElement(l.Provider, {

        store: G
    }, s().createElement(da, {

    tabs: e,
    data: t,
    selectedCategory: n,
    customPage: a
})), o) : r().render(s().createElement(l.Provider, {

store: G
}, s().createElement(sa, {

tabs: e,
data: t,
selectedCategory: n,
customPage: a
})), o),
this.isIndependentMode(!0)
},
e.prototype.showEnginePMPanel = function(e, t, n) {

    r().render(s().createElement(l.Provider, {

        store: G
    }, s().createElement(ua, {

    pageType: e,
    onProductClick: n
})), t)
},
e.prototype.getMenuData = function() {

    return this.menuData
},
e.prototype.getMenuDataById = function(e) {

    return this.menuData.find((function(t) {

        return t.id   == =  e
    }))
},
e.prototype.updateMenuSelected = function(e) {

    this.recover  &&  (this.menuData.forEach((function(t, n) {

        t.isSelected = n   == =  e
    })), this.cacheMenuDataMap.set(this.currentEnv, this.menuData))
},
e.prototype.updateMenuData = function(e) {

    this.recover  &&  (this.menuData = this.menuData.map((function(t) {

        return t.id   == =  e.id ? e : t
    })), this.cacheMenuDataMap.set(this.currentEnv, this.menuData))
},
e.prototype.getShowPageContents = function(e, t, n, o) {

    var a = this.getPageById(e, t, n);
    this.showPageMap.set(t, a);
    var r = [];
    return this.showPageMap.forEach((function(e, n) {

        r.push(s().createElement("div", {

            key: n + " " + o,
            className: "page-list",
            style: {

                display: n   == =  t ? "block" : "none"
            }
    }, e))
})),
r
},
e.prototype.setProductItem = function(e, t) {

    this.envCustomProductItemMap.set(e, t)
},
e.prototype.getProductItem = function() {

    return this.productPageItem
},
e.prototype.getPageByType = function(e, t) {

    return void 0   == =  e  &&  (e = D.ProductPage),
    e   == =  D.MyProductPage ? s().createElement(Dn, I({
    }, t)) : s().createElement(fn, I({
}, t))
},
e.prototype.getCustomizedCom = function(e, t) {

    var n,
    o;
    return null   == =  (o = (n = this.catalogManager).getCustomizedCom)  ||  void 0   == =  o ? void 0 : o.call(n, e, t)
},
e.prototype.setRecoverStatus = function(e) {

    this.recoverStatus = e
},
e.prototype.getRecoverStatus = function() {

    return this.recoverStatus
},
e.prototype.isIndependentMode = function(e) {

    this.independentMode = e
},
e.prototype.getIndependentMode = function() {

    return this.independentMode
},
e.prototype.setEditModel = function(e) {

    this.editModel = e
},
Object.defineProperty(e.prototype, "curEditModel", {

    get: function() {

        return this.editModel
    },
enumerable: !1,
configurable: !0
}),
e.prototype.setExpandModel = function(e) {

    this.expandModel = e
},
Object.defineProperty(e.prototype, "curExpandModel", {

    get: function() {

        return this.expandModel
    },
enumerable: !1,
configurable: !0
}),
e.prototype.setSearchProductsFlag = function(e) {

    this.cacheSearchStatus = e
},
e.prototype.getSearchProductsFlag = function() {

    return this.cacheSearchStatus
},
e
}(),
xa = Ea,
ya = {

    zh_CN: {

        translation: {

            app: {

                title: "目录 Lib"
            },
        entry: {

            drawRoom: "画户型",
            modelLibrary: "模型库",
            merchant: "商家库",
            enterprise: "企业库",
            customed_render_enterprise: "企业库",
            my: "我的",
            material: "材质库"
        },
    search: {

        placeholder: "全部",
        placeholder_1: "在「",
        placeholder_2: "」中搜索",
        placeholder_local: "搜索当前类目",
        picture: "上传图片搜模型",
        setting_ok: "确定",
        delete: "删除",
        in: "在",
        category_search: "类目中搜索",
        category_search_modelLibrary: "中搜索",
        manual_selection: "手动框选",
        no_relative_model: "抱歉! 暂未找到与图片相关的模型, 以下为热门推荐, 或试试",
        hot_recommend_and_try: "以下为热门推荐, 或试试",
        model_apply_tip: "没有搜到想要的？",
        model_apply_tip_1: "没有搜到想要的?",
        model_apply_tip_2: "没有搜到模型",
        try: "试试",
        model_apply: "模型申请",
        ba: "吧",
        select_area_need_to_be_identified: "请框选图中需要识别的区域",
        confirm: "确认",
        cancel: "取消",
        please_input: "请输入",
        modelID: "/模型ID",
        hot_search: "热门搜索",
        recent_search: "最近搜索",
        filter_suggest: "筛选推荐",
        search_suggest: "搜索词推荐",
        search_suggest_count_1: "约",
        search_suggest_count_2: "个",
        category_suggest: "类目推荐",
        upper_limit_tip: "仅展示最近的100个素材",
        default_add_to_fav: "开始添加产品到您的收藏夹。",
        search_res_empty: "搜索结果为空",
        enterprise: "企业库",
        empty: "无",
        modelLibrary: "公共库",
        no_result_view_hint_1: "没有找到",
        no_result_view_hint_2: "相关结果",
        no_result_view_hint_3: "试试在",
        no_result_view_hint_4: "公共库中搜索",
        tilelook_agent_search_placeholder: "搜索品牌、系列或产品名称"
    },
product: {

    brand: "品牌",
    price: "价格",
    size: "尺寸",
    brandName: "品牌系列",
    skuCode: "商品编码",
    skuDetail: "参考详情",
    aliModelId: "Model ID：",
    materialCode: "材质编码",
    backend: "后台类目",
    largeViewAnimation: "动画",
    designerFavorite: "设计师最爱",
    editionsSelected: "小编精选",
    newProductModel: "新品",
    paidModel: "Paid",
    pointModel: "Point",
    unlockedModel: "Unlocked",
    stylerMember: "Free for Styler",
    multiFacet: "一石多面",
    variousStyle: "多款",
    boutique: "热门新品",
    parameter: "参数化",
    plugin_ex_material: "一石多面",
    customize: "定制",
    percent: "分佣比例",
    commission: "最高可赚",
    commissionTipsLink: "查看更多信息",
    commissionTag: "佣金",
    supportSend: "送装",
    detail: "详情",
    coding: "编码:",
    memo: "备注:",
    indexingTitle: "类目:",
    tagTitle: "标签:",
    management: "管理",
    move: "移动",
    batch_action_limit_tip: "单次最多可选50个",
    delete_fav: "删除收藏",
    delete_fav_content: "确认从我的收藏中删除所选模型？",
    commissionTip: "佣金",
    commissionProducts: "分佣商品",
    default: "默认",
    new: "最新",
    creationTime: "时间",
    offlineProductInfo: "装企商品信息",
    onlineProductInfo: "线上商品信息",
    decorationType: "商品型号:",
    productName: "商品名称:",
    decorationBrand: "商品品牌:",
    decoGoodMarkNormal: "套餐标配",
    decoGoodMarkUpgrade: "套餐升级",
    salesPrice: "销售价格:",
    needUpdate: "待升级",
    spuCountText: "款",
    propertyValue: "属性值名称:"
},
catalog: {

    search: "搜索",
    expandAll: "全部展开",
    foldAll: "全部收起",
    all: "全部",
    recent: "最近",
    catalogSearch: "类目搜索",
    clear_all: "清除全部",
    results: "结果",
    enterprise_model: "成品模型",
    sort_ent_create: "上传时间",
    sort_ent_modified: "修改时间",
    sort_ent_addtime: "添加时间",
    enterprise_material: "材质库",
    enterprise_package: "套餐包",
    my_merchant: "我的商家",
    my_model_classify: "模型分类",
    my_groups: "我的分组",
    fold: "收起",
    recovery_modal: "恢复模型",
    activity: "活动",
    efficient_mode: "高效查找模型",
    catalog_product_item_deleted: "已删除",
    catalog_product_item_inactive: "已下线",
    catalog_product_item_private: "专有的",
    catalog_product_item_processing: "处理中",
    catalog_product_item_render_processing: "渲染中",
    catalog_large_view_render_processing: "模型渲染中，可正常使用",
    catalog_product_item_auditFailed: "审核未通过",
    catalog_product_item_fileMissing: "模型文件缺失",
    catalog_cascader_default_name: "请选择",
    homepage_move_tip: "【专题】、【佣金模型库】、原【商家】、【活动】迁移到这里面了哦！",
    independence_tip: "修改模型类目",
    more: "更多",
    upload_material: "上传素材",
    model: "模型",
    merchant: "商家",
    topic: "系列",
    specialTopic: "专题",
    search_in_myfavorites: "我的收藏",
    you_can: "您可以",
    create_new_merchant_group: "-前往工作台创建新的组货",
    feeb_back_no_model: "-通过反馈客服申请补充商品对应模型",
    material: "材质",
    "3d_model": "3D模型",
    upload_model: "上传模型",
    upload_texture: "上传材质",
    upload_tile: "上传拼花",
    leftPanel_recent_no_results: "开始设计！ 最近使用过的物品将会在这里显示。",
    catalog_fav_group_topic_batch_move: "批量收藏",
    "catalog_model_topic_fav-popup-title": "已收藏到【我的】分组",
    my_productpage_rename_success: "重命名成功",
    my_productpage_rename_fail: "重命名失败",
    filter_modelSize_new_tooltip: "点击此处进行尺寸筛选",
    shrink_page_new_tooltip: "点击这里可以展开查看模型图片",
    search_more: "更多筛选",
    filters: "筛选",
    support_more_languages: "现在支持更多语言的搜索关键词。",
    model_package_desc_1: "此包需要用积分来解锁：",
    model_package_desc_2: "此模型属于下面的付费收藏：",
    model_package_name: "模型",
    model_package_view: "查看",
    model_package_Unlock: "解锁"
},
independent: {

    panelTitle: "替换面板",
    simply_independent_searchbox_placeholder: "请输入材质名称或编码"
},
APlus: {

    info: "信息"
},
noResult: {

    leftPanel_category_listview_default: "你还没有收藏这类模型哦～",
    plugin_catalog_diytiles_noresult: "编辑拼花模版来创建属于您的个性化拼花.",
    plugin_catalog_diypictures_noresult: "上传文件添加属于您的个性化图案.",
    plugin_catalog_diy_noresult: "您可以将您的自定义模型通过通过右键菜单或者属性面板添加到这里以供再次使用",
    plugin_catalog_diyceilings_noresult: "使用自定义吊顶工具设计您的吊顶，通过右键菜单或者属性面板添加到我的吊顶",
    plugin_catalog_diyfeaturewalls_noresult: "使用自定义背景墙工具设计您的背景墙，通过右键菜单或者属性面板添加到我的背景墙",
    plugin_catalog_diyfloors_noresult: "使用自定义楼板工具设计您的楼板，通过右键菜单或者属性面板添加到我的楼板",
    plugin_catalog_diyfixedfurnitures_noresult: "使用自定义固定家具工具设计您的固定家具，通过右键菜单或者属性面板添加到我的固定家具",
    plugin_catalog_diyfurnitures_noresult: "使用自定义活动家具工具设计您的活动家具，通过右键菜单或者属性面板添加到我的活动家具",
    plugin_catalog_diypersonalizedmodels_noresult: "使用自定义个性化建模工具设计您的个性化模型，通过右键菜单或者属性面板添加到我的个性化模型",
    plugin_catalog_uploadmodels_noresult: "快去模型上传页面上传模型吧",
    plugin_catalog_mygroups_noresult: "快去把模型组合添加到素材库吧",
    no_merchant_group_list: "尚未在企业工作台配置组货包",
    merchant_group_list_inComplete: "该组货包中仅部分商品有模型, 缺少的部分我们将会陆续为您补充",
    merchant_group_no_model: "该组货包中无模型"
},
reset: "重置",
confirm: "确认",
sort: "排序",
close: "关闭",
modelupload_ctn16: "模型上传失败",
modelupload_ctn21: "模型处理中…",
modelupload_ctn22: "模型排队中…",
qty_unlimited: "无限",
plugin_render_exclusive: "会员专属",
booster_title1: "模型上传加油包",
"available_check-in": "可通过签到获得",
checkin_card_date: "{
    y
}月{
d
}日签到可获得",
catalog_my_upload_refresh: "处理模型大约需要15分钟，您可以手动刷新模型列表",
aidesignerpg_roomview_button: "3D视图",
ai_modeler_uploading: "AI生成中",
generate_3d_models: "使用 <span class='action'>{
    ai
}</span> 生成 3D 模型"
}
},
en_US: {

    translation: {

        app: {

            title: "Directory Lib"
        },
    entry: {

        drawRoom: "Draw Floor Plan",
        modelLibrary: "Model Library",
        merchant: "Brands Library",
        enterprise: "Enterprise Library",
        customed_render_enterprise: "Enterprise Library",
        my: "My",
        material: "Texture Library"
    },
search: {

    placeholder_1: "Search in ",
    placeholder_2: "",
    delete: "Delete",
    in: "Search in",
    category_search: "Search in current category",
    category_search_modelLibrary: "",
    manual_selection: "Manual box selection",
    no_relative_model: "Sorry, no results found! The following are popular recommendations, or try to",
    hot_recommend_and_try: "The following are popular recommendations, or try to",
    model_apply_tip: "No desirable models?",
    model_apply_tip_1: "No desirable models?",
    model_apply_tip_2: "Can't find desirable models.",
    try: "Try to ",
    model_apply: "Apply Now",
    ba: "!",
    select_area_need_to_be_identified: "Please select the area in the picture that needs to be identified",
    confirm: "Confirm",
    cancel: "Cancel",
    please_input: "Please enter",
    placeholder: "Search all categories",
    placeholder_local: "Search the current category",
    picture: "Search models with an uploaded image",
    setting_ok: "Confirm",
    modelID: "/Model ID",
    hot_search: "Hot Searches",
    recent_search: "Recent Searches",
    filter_suggest: "Suggested Filters",
    search_suggest: "Suggested Keywords",
    search_suggest_count_1: "Approx",
    search_suggest_count_2: "",
    category_suggest: "Suggested Categories",
    upper_limit_tip: "Only display most recent 100 results",
    default_add_to_fav: "Please add product to favorite folder",
    search_res_empty: "No results found",
    enterprise: "Enterprise Library",
    empty: "None",
    modelLibrary: "Model Library",
    no_result_view_hint_1: "No results found for",
    no_result_view_hint_2: "",
    no_result_view_hint_3: "Try to ",
    no_result_view_hint_4: "Search in Model Library",
    tilelook_agent_search_placeholder: "Search for the name of a brand, collection or product"
},
product: {

    brand: "Brand",
    price: "Price ",
    size: "Size:",
    brandName: "品牌系列",
    skuCode: "商品编码",
    skuDetail: "参考详情",
    aliModelId: "Model ID:",
    materialCode: "材质编码",
    backend: "Backstage Category",
    largeViewAnimation: "Animation",
    designerFavorite: "Designer Favorite",
    editionsSelected: "小编精选",
    newProductModel: "New",
    paidModel: "Paid",
    pointModel: "Point",
    unlockedModel: "Unlocked",
    stylerMember: "Free for Styler",
    multiFacet: "Varied Stone Grain",
    variousStyle: "Multiple Styles",
    boutique: "Hot New Products",
    parameter: "Parametric",
    plugin_ex_material: "Multitexture",
    customize: "Custom Made",
    percent: "Divided commission ratio",
    commission: "Estimated commission",
    commissionTag: "commission",
    supportSend: "Send Pack",
    detail: "Details",
    coding: "Number",
    memo: "Remarks",
    indexingTitle: "Category:",
    tagTitle: "标签:",
    management: "Manage",
    move: "Move",
    batch_action_limit_tip: "Select 50 models a time at most",
    delete_fav: "Delete Favorite",
    delete_fav_content: "Are you sure to delete the selected model from your collection?",
    commissionTip: "commission",
    commissionProducts: "Commissioned Commodities",
    default: "default",
    new: "new",
    creationTime: "Time",
    offlineProductInfo: "装企商品信息",
    onlineProductInfo: "线上商品信息",
    decorationType: "商品型号:",
    productName: "商品名称:",
    decorationBrand: "商品品牌:",
    decoGoodMarkNormal: "套餐标配",
    decoGoodMarkUpgrade: "套餐升级",
    salesPrice: "销售价格:",
    needUpdate: "needUpdate",
    spuCountText: "款",
    propertyValue: "Property Value Name:"
},
catalog: {

    search: "Search",
    expandAll: "Expand All",
    foldAll: "Collapse All",
    all: "All",
    recent: "Most Recent",
    catalogSearch: "Category Search",
    clear_all: "Clear All",
    results: "Results",
    enterprise_model: "3D Model",
    enterprise_material: "2D Model",
    enterprise_package: "Package",
    my_merchant: "My Brand",
    my_model_classify: "Model Classification",
    my_groups: "My Groups",
    fold: "Fold",
    recovery_modal: "Restore Model",
    activity: "Activity",
    efficient_mode: "Search Model Efficiently",
    support_more_languages: "Now Support More Languages For Searching Keywords",
    catalog_product_item_deleted: "Deleted",
    catalog_product_item_inactive: "Not Available",
    catalog_product_item_private: "Exclusive",
    catalog_product_item_processing: "Processing...",
    catalog_product_item_render_processing: "Rendering",
    catalog_large_view_render_processing: "The model is being rendered and can be used normally",
    catalog_product_item_auditFailed: "Audit Failed",
    catalog_product_item_fileMissing: "File Missing",
    catalog_cascader_default_name: "Please choose",
    homepage_move_tip: "【专题】、【佣金模型库】、原【商家】、【活动】迁移到这里面了哦！",
    independence_tip: "Modify Model Category",
    more: "More",
    upload_material: "Upload Models/Textures",
    model: "Model",
    merchant: "Brand",
    topic: "Series",
    specialTopic: "专题",
    search_in_myfavorites: "Search under 'My Favorites'",
    material: "material",
    "3d_model": "3d Model",
    upload_model: "Upload Model",
    upload_texture: "Upload Texture",
    upload_tile: "Upload Tile",
    leftPanel_recent_no_results: "Go start designing! Recently used items will be displayed here.",
    catalog_fav_group_topic_batch_move: "Batch Collect",
    "catalog_model_topic_fav-popup-title": "Collected to [My] catalog.",
    my_productpage_rename_success: "Successfully renamed!",
    my_productpage_rename_fail: "Fail to rename.",
    sort_ent_create: "Upload Time",
    sort_ent_modified: "Modify Time",
    sort_ent_addtime: "Collect Time",
    filter_modelSize_new_tooltip: "Click here to filter models by size",
    shrink_page_new_tooltip: "Click here for model pictures",
    search_more: "More filters",
    filters: "Filters",
    model_package_desc_1: "This package needs to be unlocked with points:",
    model_package_desc_2: "This model belongs to the paid collection below:",
    model_package_name: "Models",
    model_package_view: "View",
    model_package_Unlock: "Unlock"
},
independent: {

    panelTitle: "Replace Panel",
    simply_independent_searchbox_placeholder: "Search name or ID"
},
APlus: {

    info: "information"
},
noResult: {

    leftPanel_category_listview_default: "You haven't collected this kind of model yet~",
    plugin_catalog_diytiles_noresult: "Edit the tile template to create your own personalized tile pattern.",
    plugin_catalog_diypictures_noresult: "Upload a file to add your own personalized pattern.",
    plugin_catalog_diy_noresult: "You can add the customized model to your own library through the right-click menu or the properties panel for future use",
    plugin_catalog_diyceilings_noresult: "Use the custom ceiling tool to design your ceiling, and add it to my ceiling through the right-click menu or property panel",
    plugin_catalog_diyfeaturewalls_noresult: "Use the custom background wall tool to design your background wall, and add it to my background wall through the right-click menu or property panel",
    plugin_catalog_diyfloors_noresult: "Use the custom floor tool to design your floor, and add it to my floor through the right-click menu or the properties panel",
    plugin_catalog_diyfixedfurnitures_noresult: "Use the custom fixed furniture tool to design your fixed furniture, and add it to my fixed furniture through the right-click menu or the property panel",
    plugin_catalog_diyfurnitures_noresult: "Use the custom event furniture tool to design your event furniture, and add it to my event furniture through the right-click menu or property panel",
    plugin_catalog_diypersonalizedmodels_noresult: "Use the customized modeling tool to design your personalized model, and add it to your own library through the right-click menu or the properties panel",
    plugin_catalog_uploadmodels_noresult: "Go to the [My Models] page to upload your own models",
    plugin_catalog_mygroups_noresult: "Go and add the model combination to your own library."
},
reset: "Reset",
confirm: "Confirm",
sort: "Sort",
close: "Close",
modelupload_ctn16: "Model upload failed.",
modelupload_ctn21: "Model Processing…",
modelupload_ctn22: "Model Queuing...",
qty_unlimited: "Unlimited",
plugin_render_exclusive: "Exclusive",
booster_title1: "Model Upload Booster",
"available_check-in": "Available through check-in",
checkin_card_date: "Check-in on {
    d
}th day of {
y
} for rewards.",
catalog_my_upload_refresh: "It will take about 15 mins to process the model，you can refresh manually the model list",
aidesignerpg_roomview_button: "3D View",
ai_modeler_uploading: "AI model generating",
generate_3d_models: "Generate 3d models powered by <span class='action'>{
    ai
}</span>"
}
},
ru_RU: {

    translation: {

        catalog: {

            specialTopic: "专题",
            upload_model: "Загрузить модель",
            efficient_mode: "Поиск модели эффективно",
            homepage_move_tip: "【 】 、 【 】 、 【!",
            catalog_product_item_auditFailed: "Ошибка аудита",
            catalog_fav_group_topic_batch_move: "Пакетный сбор",
            search: "Поиск",
            more: "Больше",
            catalog_product_item_fileMissing: "Файл отсутствует",
            my_productpage_rename_fail: "Ошибочно переименовать.",
            enterprise_material: "2D модель",
            topic: "Cерия",
            catalog_product_item_inactive: "Не доступно",
            merchant: "Марка",
            catalog_large_view_render_processing: "Модель визуализируется и может использоваться в обычном режиме.",
            catalog_product_item_deleted: "Удалено",
            leftPanel_recent_no_results: "Перейти начать проектирование! Здесь будут отображаться недавно использованные товары.",
            recovery_modal: "Восстановить модель",
            recent: "Самые последние",
            all: "Все",
            my_groups: "Мои группы",
            search_more: "Больше фильтров",
            filters: "Фильтры",
            upload_texture: "Загрузить текстуру",
            my_merchant: "Мой бренд",
            sort_ent_modified: "Изменить время",
            search_in_myfavorites: "Поиск в разделе «Избранное»",
            my_productpage_rename_success: "Успешно переименован!",
            sort_ent_addtime: "Собирать время",
            "catalog_model_topic_fav-popup-title": "Собран в [Мой] каталог.",
            model: "Модель",
            activity: "Деятельность",
            upload_tile: "Загрузить плитку",
            filter_modelSize_new_tooltip: "Нажмите здесь, чтобы отфильтровать модели по размеру",
            upload_material: "Загрузить модели/текстуры",
            "3d_model": "3D модель",
            my_model_classify: "Классификация моделей",
            catalog_product_item_render_processing: "Рендеринг",
            material: "Материал",
            shrink_page_new_tooltip: "Нажмите здесь для изображений модели",
            catalog_cascader_default_name: "Пожалуйста выберите",
            expandAll: "Развернуть все",
            fold: "Сложите",
            catalogSearch: "Поиск категории",
            independence_tip: "Изменить категорию модели",
            foldAll: "Свернуть все",
            catalog_product_item_private: "Эксклюзивный",
            catalog_product_item_processing: "Обработка...",
            enterprise_model: "3D модель",
            sort_ent_create: "Время загрузки",
            enterprise_package: "Пакет",
            support_more_languages: "Теперь поддерживается больше языков для поисковых запросов.",
            model_package_desc_1: "Для открытия пакета нужны баллы:",
            model_package_desc_2: "Модель из платной коллекции ниже:",
            model_package_name: "Модели",
            model_package_view: "Просмотр",
            model_package_Unlock: "Разблокировать",
            clear_all: "Очистить все",
            results: "Результаты"
        },
    entry: {

        enterprise: "Корпоративная библиотека",
        material: "Библиотека текстуры",
        customed_render_enterprise: "Библиотека предприятия",
        modelLibrary: "Библиотека моделей",
        drawRoom: "Нарисовать план этажа",
        my: "Мой",
        merchant: "Библиотека брендов"
    },
product: {

    tagTitle: ":",
    productName: "寸:",
    needUpdate: "Необходимо обновить",
    commissionTag: "Комиссия",
    commissionTip: "Комиссия",
    aliModelId: "Идентификатор модели:",
    newProductModel: "Новый",
    detail: "Детали",
    delete_fav: "Удалить Избранное",
    decoGoodMarkUpgrade: "套餐升级",
    onlineProductInfo: "Шт.",
    decoGoodMarkNormal: "套餐标配",
    variousStyle: "Несколько стилей",
    backend: "КАТЕГОРИЯ Backstage",
    skuDetail: "参考详情",
    size: "Размер:",
    commission: "Расчетная комиссия",
    decorationBrand: "Шт.",
    salesPrice: "Ночью:",
    supportSend: "Отправить пакет",
    unlockedModel: "Разблокирован",
    indexingTitle: "Категория:",
    paidModel: "Оплачено",
    default: "По умолчанию",
    editionsSelected: "小Внедорожник",
    skuCode: "商品编码",
    brand: "Марка",
    coding: "Номер",
    customize: "Изготовленный на заказ",
    largeViewAnimation: "Анимация",
    creationTime: "Время",
    memo: "Замечания",
    offlineProductInfo: "Размеры",
    materialCode: "材质编码",
    multiFacet: "Разнообразное каменное зерно",
    batch_action_limit_tip: "Выбирайте не более 50 моделей за раз",
    parameter: "Параметрический",
    plugin_ex_material: "Мультитекстура",
    pointModel: "Точка",
    decorationType: "?",
    management: "Управление",
    designerFavorite: "Дизайнер Любимый",
    stylerMember: "Бесплатно для стайлера",
    spuCountText: "США",
    new: "Новый",
    brandName: "品牌系列",
    boutique: "Горячие новые продукты",
    delete_fav_content: "Вы действительно хотите удалить выбранную модель из своей коллекции?",
    percent: "Коэффициент разделенной Комиссии",
    propertyValue: "Имя значения свойства:",
    price: "Цена",
    commissionProducts: "Заказные товары",
    move: "Переместить"
},
search: {

    setting_ok: "Подтвердить",
    picture: "Поиск моделей с загруженным изображением",
    enterprise: "Библиотека предприятия",
    placeholder_1: "Искать в",
    placeholder_2: "",
    try: "Попробуйте",
    upper_limit_tip: "Отображать только самые последние 100 результатов",
    delete: "Удалить",
    model_apply_tip: "Нет желаемых моделей?",
    model_apply: "Применить сейчас",
    recent_search: "Последние Поиски",
    model_apply_tip_1: "Нет желаемых моделей?",
    model_apply_tip_2: "Не могу найти желаемые модели.",
    search_suggest: "Предлагаемые ключевые слова",
    default_add_to_fav: "Пожалуйста, добавьте продукт в любимую папку",
    no_relative_model: "Извините, результатов не найдено! Ниже приведены Популярные рекомендации, или попробуйте",
    select_area_need_to_be_identified: "Пожалуйста, выберите область на картинке, которую необходимо идентифицировать",
    no_result_view_hint_3: "Попробуйте",
    no_result_view_hint_2: "",
    placeholder: "Искать все категории",
    no_result_view_hint_4: "Поиск в библиотеке моделей",
    category_search_modelLibrary: "",
    no_result_view_hint_1: "Результаты не найдены для",
    in: "Искать в",
    search_res_empty: "Результаты не найдены",
    ba: "!",
    search_suggest_count_2: "",
    modelID: "/Идентификатор модели",
    search_suggest_count_1: "Приблизительно",
    hot_recommend_and_try: "Ниже приведены Популярные рекомендации, или попробуйте",
    please_input: "Пожалуйста введите",
    placeholder_local: "Поиск текущей категории",
    filter_suggest: "Предлагаемые фильтры",
    category_suggest: "Предлагаемые категории",
    category_search: "Поиск в текущей категории",
    modelLibrary: "Библиотека моделей",
    cancel: "Отменить",
    empty: "Нет",
    manual_selection: "Выбор коробки вручную",
    confirm: "Подтвердить",
    hot_search: "Горячие Поиски",
    tilelook_agent_search_placeholder: "Поиск по названию бренда, коллекции или продукта"
},
independent: {

    simply_independent_searchbox_placeholder: "Поиск имени или идентификатора",
    panelTitle: "Заменить панель"
},
noResult: {

    plugin_catalog_diyfloors_noresult: 'Используйте инструмент "Настройки пола" для проектирования пола и добавьте его в мой пол с помощью меню правой кнопки мыши или панели свойств',
    plugin_catalog_diypictures_noresult: "Загрузите файл, чтобы добавить свой собственный Индивидуальный шаблон.",
    plugin_catalog_diytiles_noresult: "Отредактируйте шаблон плитки, чтобы создать свой собственный персонализированный шаблон плитки.",
    plugin_catalog_mygroups_noresult: "Перейдите и добавьте комбинацию моделей в свою собственную библиотеку.",
    plugin_catalog_diy_noresult: "Вы можете добавить настраиваемую модель в свою собственную библиотеку через меню правой кнопки мыши или панель свойств для использования в будущем.",
    plugin_catalog_diyceilings_noresult: "Используйте пользовательский потолочный инструмент для проектирования потолка и добавьте его в мой потолок через меню правой кнопки мыши или панель свойств.",
    plugin_catalog_diypersonalizedmodels_noresult: "Используйте настраиваемый инструмент моделирования для создания персонализированной модели и добавьте ее в свою собственную библиотеку с помощью меню правой кнопки мыши или панели свойств.",
    plugin_catalog_diyfurnitures_noresult: "Используйте изготовленный на заказ инструмент мебели события конструировать вашу мебель события, и добавьте его к моей мебели события через меню или панель свойства правой кнопки мыши",
    plugin_catalog_uploadmodels_noresult: "Перейдите на страницу [Мои модели], чтобы загрузить свои собственные модели",
    plugin_catalog_diyfixedfurnitures_noresult: "Используйте настраиваемый фиксированный инструмент мебели для проектирования фиксированной мебели и добавьте его в мою фиксированную мебель через меню правой кнопки мыши или панель свойств.",
    plugin_catalog_diyfeaturewalls_noresult: "Используйте пользовательский инструмент фоновой стены для создания фоновой стены и добавьте его в мою фоновую стену через меню правой кнопки мыши или панель свойств.",
    leftPanel_category_listview_default: "Вы еще не собирали такую модель ~"
},
reset: "Сброс",
close: "Закрыть",
confirm: "Подтвердить",
sort: "Сортировать",
APlus: {

    info: "Информация"
},
app: {

    title: "Каталог Lib"
},
modelupload_ctn16: "Загрузка модели не удалась.",
modelupload_ctn21: "Обработка модели…",
modelupload_ctn22: "Модель В Очереди...",
qty_unlimited: "Безлимитный",
plugin_render_exclusive: "Эксклюзивный",
booster_title1: "Model Upload Booster",
"available_check-in": "Доступно при посещении",
checkin_card_date: "Получите регистрацию за {
    d
} {
y
} (день Месяц).",
catalog_my_upload_refresh: "Обработка модели займет около 15 минут, вы можете вручную обновить список моделей.",
aidesignerpg_roomview_button: "3D вид",
ai_modeler_uploading: "Генерация модели ИИ",
generate_3d_models: "Создавать 3D-модели с помощью <span class='action'>{
    ai
}</span>"
}
},
fr_FR: {

    translation: {

        app: {

            title: "Biblio. Répertoire"
        },
    entry: {

        drawRoom: "Plan Sols",
        modelLibrary: "Modèles",
        merchant: "Marques",
        enterprise: "Entreprises",
        customed_render_enterprise: "Entreprises",
        my: "Moi",
        material: "Textures"
    },
search: {

    placeholder_1: "Chercher dans ",
    placeholder_2: "",
    delete: "Supprimer",
    in: "Chercher dans",
    category_search: "Recherche dans la catégorie actuelle",
    category_search_modelLibrary: "",
    manual_selection: "Sélection manuelle",
    no_relative_model: "Désolé, aucun résultat! Voici des recommandations populaires, ou essayez de",
    hot_recommend_and_try: "Voici des recommandations populaires, ou essayez de",
    model_apply_tip: "Pas de modèles souhaités?",
    model_apply_tip_1: "Pas de modèles souhaités?",
    model_apply_tip_2: "Impossible de trouver des modèles désirés.",
    try: "Essayer",
    model_apply: "Postuler",
    ba: "!",
    select_area_need_to_be_identified: "Sélectionnez la zone à identifier",
    confirm: "Confirmer",
    cancel: "Annuler",
    please_input: "Veuillez saisir",
    placeholder: "Rechercher toutes les catégories",
    placeholder_local: "Recherche catégorie actuelle",
    picture: "Rechercher avec une image",
    setting_ok: "Confirmer",
    modelID: "/ID modèle",
    hot_search: "Top Recherches",
    recent_search: "Recherches Récentes",
    filter_suggest: "Filtres Suggérés",
    search_suggest: "Mots-clés Suggérés",
    search_suggest_count_1: "Environ",
    search_suggest_count_2: "",
    category_suggest: "Catégories Suggérées",
    upper_limit_tip: "Affichage limité aux 100 résultats les plus récents",
    default_add_to_fav: "Ajouter aux favoris",
    search_res_empty: "Aucun résultat",
    enterprise: "Bibliothèque d'entreprise",
    empty: "Aucun",
    modelLibrary: "Bibliothèque de modèles",
    no_result_view_hint_1: "Aucun résultat pour",
    no_result_view_hint_2: "",
    no_result_view_hint_3: "Essayez de ",
    no_result_view_hint_4: "Rechercher dans la bibliothèque de modèles",
    tilelook_agent_search_placeholder: "Rechercher le nom d'une marque, d'une collection ou d'un produit"
},
product: {

    brand: "Marque",
    price: "Prix",
    size: "Taille:",
    brandName: "Série de marque",
    skuCode: "Code produit",
    skuDetail: "Détail",
    aliModelId: "ID modèle:",
    materialCode: "Code matière",
    backend: "Catégorie en coulisses",
    largeViewAnimation: "Animation",
    designerFavorite: "Favori des créateurs",
    editionsSelected: "Choix de l'Éditeur",
    newProductModel: "Nouveau",
    paidModel: "Payant",
    pointModel: "Point",
    unlockedModel: "Débloqué",
    stylerMember: "Gratuit pour Styler",
    multiFacet: "Grain de Pierre Varié",
    variousStyle: "Styles Multiples",
    boutique: "Nouveautés Tendances",
    parameter: "Paramétrique",
    plugin_ex_material: "Multitexture",
    customize: "Sur mesure",
    percent: "Ratio de commission",
    commission: "Commission estimée",
    commissionTag: "commission",
    supportSend: "Envoyer le pack",
    detail: "Détails",
    coding: "Numéro",
    memo: "Remarques",
    indexingTitle: "Catégorie :",
    tagTitle: "Étiquette :",
    management: "Gérer",
    move: "Déplacer",
    batch_action_limit_tip: "Sélectionnez au maximum 50 modèles à la fois",
    delete_fav: "Supprimer Favori",
    delete_fav_content: "Êtes-vous sûr de vouloir supprimer le modèle sélectionné de votre collection ?",
    commissionTip: "commission",
    commissionProducts: "Marchandises Mandatées",
    default: "défaut",
    new: "nouveau",
    creationTime: "Heure",
    offlineProductInfo: "Info produit hors ligne",
    onlineProductInfo: "Info produit en ligne",
    decorationType: "Type de produit:",
    productName: "Nom du produit:",
    decorationBrand: "Marque du produit:",
    decoGoodMarkNormal: "Configuration standard",
    decoGoodMarkUpgrade: "Configuration supérieure",
    salesPrice: "Prix de vente:",
    needUpdate: "Besoin de mise à jour",
    spuCountText: "modèles",
    propertyValue: "Nom de Prop."
},
catalog: {

    search: "Chercher",
    expandAll: "Développer",
    foldAll: "Réduire",
    all: "Tout",
    recent: "Récent",
    catalogSearch: "Rech. Catégorie",
    clear_all: "Tout effacer",
    results: "Résultats",
    enterprise_model: "Modèle 3D",
    enterprise_material: "Modèle 2D",
    enterprise_package: "Paquet",
    my_merchant: "Ma Marque",
    my_model_classify: "Classification Modèle",
    my_groups: "Mes Groupes",
    fold: "Plier",
    recovery_modal: "Restaurer Modèle",
    activity: "Activité",
    efficient_mode: "Recherche Efficace",
    support_more_languages: "Support Plus Langues",
    catalog_product_item_deleted: "Supprimé",
    catalog_product_item_inactive: "Non Disponible",
    catalog_product_item_private: "Exclusif",
    catalog_product_item_processing: "Traitement...",
    catalog_product_item_render_processing: "Rendu",
    catalog_large_view_render_processing: "Le modèle est rendu et peut être utilisé normalement",
    catalog_product_item_auditFailed: "Échec de l'audit",
    catalog_product_item_fileMissing: "Fichier manquant",
    catalog_cascader_default_name: "Veuillez choisir",
    homepage_move_tip: "Les sections 【专题】, 【佣金模型库】, l'ancien【商家】, 【活动】 ont été déplacées ici!",
    independence_tip: "Modifier la catégorie du modèle",
    more: "Plus",
    upload_material: "Charger Modèles/Textures",
    model: "Modèle",
    merchant: "Marque",
    topic: "Série",
    specialTopic: "Sujet spécial",
    search_in_myfavorites: "Chercher dans 'Favoris'",
    material: "Matériau",
    "3d_model": "Modèle 3D",
    upload_model: "Charger Modèle",
    upload_texture: "Charger Texture",
    upload_tile: "Téléverser",
    leftPanel_recent_no_results: "Commencez à concevoir!",
    catalog_fav_group_topic_batch_move: "Collecte en lot",
    "catalog_model_topic_fav-popup-title": "Collecté dans [Mon] catalogue.",
    my_productpage_rename_success: "Renommage réussi!",
    my_productpage_rename_fail: "Échec du renommage.",
    sort_ent_create: "Date d'envoi",
    sort_ent_modified: "Date de modification",
    sort_ent_addtime: "Date de collecte",
    filter_modelSize_new_tooltip: "Filtrer par taille",
    shrink_page_new_tooltip: "Cliquez pour photos des modèles",
    search_more: "Plus de filtres",
    filters: "Filtres",
    model_package_desc_1: "Ce package doit être débloqué avec des points:",
    model_package_desc_2: "Ce modèle fait partie de la collection payante ci-dessous:",
    model_package_name: "Modèles",
    model_package_view: "Voir",
    model_package_Unlock: "Débloquer"
},
independent: {

    panelTitle: "Remplacer panneau",
    simply_independent_searchbox_placeholder: "Chercher nom ou ID"
},
APlus: {

    info: "infos"
},
noResult: {

    leftPanel_category_listview_default: "Vous n'avez pas encore collecté ce modèle~",
    plugin_catalog_diytiles_noresult: "Modifiez le modèle de tuile pour créer votre motif personnalisé.",
    plugin_catalog_diypictures_noresult: "Téléchargez un fichier pour ajouter votre motif personnalisé.",
    plugin_catalog_diy_noresult: "Ajoutez le modèle personnalisé à votre bibliothèque via le menu contextuel ou le panneau des propriétés pour une utilisation future",
    plugin_catalog_diyceilings_noresult: "Utilisez l'outil de plafond personnalisé pour concevoir votre plafond et l'ajouter à mon plafond via le menu contextuel ou le panneau des propriétés.",
    plugin_catalog_diyfeaturewalls_noresult: "Utilisez l'outil de mur d'arrière-plan personnalisé pour concevoir votre mur d'arrière-plan et l'ajouter à mon mur d'arrière-plan via le menu contextuel ou le panneau des propriétés.",
    plugin_catalog_diyfloors_noresult: "Utilisez l'outil de sol personnalisé pour concevoir votre sol et l'ajouter à mon sol via le menu contextuel ou le panneau des propriétés.",
    plugin_catalog_diyfixedfurnitures_noresult: "Utilisez l'outil de meuble fixe personnalisé pour concevoir votre meuble fixe et l'ajouter à mes meubles fixes via le menu contextuel ou le panneau des propriétés.",
    plugin_catalog_diyfurnitures_noresult: "Utilisez l'outil de meuble événementiel personnalisé pour concevoir votre meuble événementiel et l'ajouter à mes meubles événementiels via le menu contextuel ou le panneau des propriétés.",
    plugin_catalog_diypersonalizedmodels_noresult: "Utilisez l'outil de modélisation personnalisée pour concevoir votre modèle personnalisé et l'ajouter à votre bibliothèque via le menu contextuel ou le panneau des propriétés.",
    plugin_catalog_uploadmodels_noresult: "Allez sur la page [My Models] pour télécharger vos modèles",
    plugin_catalog_mygroups_noresult: "Ajoutez des combinaisons de modèles à votre bibliothèque."
},
reset: "Réinitialiser",
confirm: "Confirmer",
sort: "Trier",
close: "Fermer",
modelupload_ctn16: "Le téléchargement du modèle a échoué.",
modelupload_ctn21: "Traitement du modèle…",
modelupload_ctn22: "Modèle En Attente...",
qty_unlimited: "Illimité",
plugin_render_exclusive: "Exclusif",
booster_title1: "Model Upload Booster",
"available_check-in": "Obtenu en se rendant présent",
checkin_card_date: "Obtenez votre enregistrement du {
    d
} {
y
} (jour/mois).",
catalog_my_upload_refresh: "Le traitement du modèle prendra environ 15 minutes, vous pouvez rafraîchir manuellement la liste des modèles.",
aidesignerpg_roomview_button: "Vue 3D",
ai_modeler_uploading: "Génération de modèle IA en cours",
generate_3d_models: "Générer des modèles 3D grâce à <span class='action'>{
    ai
}</span>"
}
},
it_IT: {

    translation: {

        app: {

            title: "Directory Lib"
        },
    entry: {

        drawRoom: "Disegna Pianta",
        modelLibrary: "Biblioteca Modelli",
        merchant: "Biblioteca Marche",
        enterprise: "Biblioteca Aziendale",
        customed_render_enterprise: "Biblioteca Aziendale",
        my: "Mio",
        material: "Biblioteca Texture"
    },
search: {

    placeholder_1: "Cerca in ",
    placeholder_2: "",
    delete: "Elimina",
    in: "Cerca in",
    category_search: "Cerca nella categoria corrente",
    category_search_modelLibrary: "",
    manual_selection: "Selezione manuale box",
    no_relative_model: "Spiacente, nessun risultato trovato! Di seguito le raccomandazioni popolari, o prova a",
    hot_recommend_and_try: "Di seguito le raccomandazioni popolari, o prova a",
    model_apply_tip: "Nessun modello desiderabile?",
    model_apply_tip_1: "Nessun modello desiderabile?",
    model_apply_tip_2: "Impossibile trovare modelli desiderabili.",
    try: "Prova a ",
    model_apply: "Richiedi Ora",
    ba: "!",
    select_area_need_to_be_identified: "Seleziona l'area nell'immagine da identificare",
    confirm: "Conferma",
    cancel: "Annulla",
    please_input: "Inserisci",
    placeholder: "Cerca tutte le categorie",
    placeholder_local: "Cerca nella categoria corrente",
    picture: "Cerca modelli con un'immagine caricata",
    setting_ok: "Conferma",
    modelID: "/ID Modello",
    hot_search: "Ricerche Hot",
    recent_search: "Ricerche Recenti",
    filter_suggest: "Filtri Suggeriti",
    search_suggest: "Parole Chiave Suggerite",
    search_suggest_count_1: "Circa",
    search_suggest_count_2: "",
    category_suggest: "Categorie Suggerite",
    upper_limit_tip: "Vengono visualizzati solo i risultati più recenti 100",
    default_add_to_fav: "Aggiungi il prodotto alla cartella preferiti",
    search_res_empty: "Nessun risultato trovato",
    enterprise: "Biblioteca Aziendale",
    empty: "Nessuno",
    modelLibrary: "Biblioteca Modelli",
    no_result_view_hint_1: "Nessun risultato trovato per",
    no_result_view_hint_2: "",
    no_result_view_hint_3: "Prova a ",
    no_result_view_hint_4: "Cerca in Biblioteca Modelli",
    tilelook_agent_search_placeholder: "Cerca il nome di un marchio, una collezione o un prodotto"
},
product: {

    brand: "Marca",
    price: "Prezzo",
    size: "Dimensione:",
    brandName: "Serie di Marca",
    skuCode: "Codice Prodotto",
    skuDetail: "Dettagli Riferimento",
    aliModelId: "ID Modello:",
    materialCode: "Codice Materiale",
    backend: "Categoria Backstage",
    largeViewAnimation: "Animazione",
    designerFavorite: "Preferito dai Designer",
    editionsSelected: "Scelta Curatori",
    newProductModel: "Nuovo",
    paidModel: "A Pagamento",
    pointModel: "Punti",
    unlockedModel: "Sbloccato",
    stylerMember: "Gratuito per Styler",
    multiFacet: "Varietà di Venature",
    variousStyle: "Stili Multipli",
    boutique: "Nuovi Prodotti Popolari",
    parameter: "Parametrico",
    plugin_ex_material: "Multitessitura",
    customize: "Su Misura",
    percent: "Percentuale Commissione",
    commission: "Commissione Stimata",
    commissionTag: "commissione",
    supportSend: "Invia Pacchetto",
    detail: "Dettagli",
    coding: "Numero",
    memo: "Osservazioni",
    indexingTitle: "Categoria:",
    tagTitle: "Tag:",
    management: "Gestisci",
    move: "Muovi",
    batch_action_limit_tip: "Seleziona massimo 50 modelli alla volta",
    delete_fav: "Elimina Preferito",
    delete_fav_content: "Sei sicuro di voler eliminare il modello selezionato dai tuoi preferiti?",
    commissionTip: "commissione",
    commissionProducts: "Merci a Commissione",
    default: "predefinito",
    new: "nuovo",
    creationTime: "Tempo",
    offlineProductInfo: "Informazioni Prodotto Offline",
    onlineProductInfo: "Informazioni Prodotto Online",
    decorationType: "Modello Prodotto:",
    productName: "Nome Prodotto:",
    decorationBrand: "Marca Prodotto:",
    decoGoodMarkNormal: "Pacchetto Standard",
    decoGoodMarkUpgrade: "Upgrade Pacchetto",
    salesPrice: "Prezzo Vendita:",
    needUpdate: "da Aggiornare",
    spuCountText: "Modelli",
    propertyValue: "Nome Valore Proprietà:"
},
catalog: {

    search: "Cerca",
    expandAll: "Espandi Tutti",
    foldAll: "Riduci Tutti",
    all: "Tutti",
    recent: "Più Recente",
    catalogSearch: "Ricerca per Categoria",
    clear_all: "Cancella tutto",
    results: "Risultati",
    enterprise_model: "Modello 3D",
    enterprise_material: "Modello 2D",
    enterprise_package: "Pacchetto",
    my_merchant: "Mio Brand",
    my_model_classify: "Classificazione Modelli",
    my_groups: "Miei Gruppi",
    fold: "Riduci",
    recovery_modal: "Ripristina Modello",
    activity: "Attività",
    efficient_mode: "Ricerca Modello Efficiente",
    support_more_languages: "Supporta più lingue per la ricerca di parole chiave",
    catalog_product_item_deleted: "Cancellato",
    catalog_product_item_inactive: "Non Disponibile",
    catalog_product_item_private: "Esclusivo",
    catalog_product_item_processing: "In Elaborazione...",
    catalog_product_item_render_processing: "Rendering",
    catalog_large_view_render_processing: "Il modello è in fase di renderizzazione e può essere utilizzato normalmente",
    catalog_product_item_auditFailed: "Verifica Fallita",
    catalog_product_item_fileMissing: "File Mancante",
    catalog_cascader_default_name: "Si prega di scegliere",
    homepage_move_tip: "【专题】、【佣金模型库】、原【商家】、【活动】 si sono trasferiti qui!",
    independence_tip: "Modifica Categoria Modello",
    more: "Altri",
    upload_material: "Carica Modelli/Texture",
    model: "Modello",
    merchant: "Brand",
    topic: "Serie",
    specialTopic: "专题",
    search_in_myfavorites: "Cerca in 'I miei preferiti'",
    material: "materiale",
    "3d_model": "Modello 3d",
    upload_model: "Carica Modello",
    upload_texture: "Carica Texture",
    upload_tile: "Carica Piastrella",
    leftPanel_recent_no_results: "Inizia a progettare! Qui verranno visualizzati gli oggetti usati di recente.",
    catalog_fav_group_topic_batch_move: "Colleziona in Batch",
    "catalog_model_topic_fav-popup-title": "Collezionato nel catalogo [Mio].",
    my_productpage_rename_success: "Rinominato con successo!",
    my_productpage_rename_fail: "Rinominazione fallita.",
    sort_ent_create: "Data Caricamento",
    sort_ent_modified: "Data Modifica",
    sort_ent_addtime: "Data Aggiunta alla collezione",
    filter_modelSize_new_tooltip: "Clicca qui per filtrare i modelli per dimensione",
    shrink_page_new_tooltip: "Clicca qui per le immagini dei modelli",
    search_more: "Più filtri",
    filters: "Filtri",
    model_package_desc_1: "Questo pacchetto deve essere sbloccato con punti:",
    model_package_desc_2: "Questo modello appartiene alla collezione a pagamento qui sotto:",
    model_package_name: "Modelli",
    model_package_view: "Visualizza",
    model_package_Unlock: "Sblocca"
},
independent: {

    panelTitle: "Pannello Sostituzione",
    simply_independent_searchbox_placeholder: "Cerca nome o ID"
},
APlus: {

    info: "informazione"
},
noResult: {

    leftPanel_category_listview_default: "Ancora non hai raccolto questo tipo di modello~",
    plugin_catalog_diytiles_noresult: "Modifica il template delle piastrelle per creare il tuo modello personalizzato.",
    plugin_catalog_diypictures_noresult: "Carica un file per aggiungere il tuo disegno personalizzato.",
    plugin_catalog_diy_noresult: "Puoi aggiungere il modello personalizzato alla tua libreria tramite il menu contestuale o il pannello delle proprietà per un uso futuro",
    plugin_catalog_diyceilings_noresult: "Utilizza lo strumento soffitto personalizzato per progettare il tuo soffitto e aggiungerlo al mio soffitto tramite il menu contestuale o il pannello delle proprietà",
    plugin_catalog_diyfeaturewalls_noresult: "Utilizza lo strumento parete personalizzata per progettare la tua parete e aggiungerla alla mia parete tramite il menu contestuale o il pannello delle proprietà",
    plugin_catalog_diyfloors_noresult: "Utilizza lo strumento pavimento personalizzato per progettare il tuo pavimento e aggiungerlo al mio pavimento tramite il menu contestuale o il pannello delle proprietà",
    plugin_catalog_diyfixedfurnitures_noresult: "Utilizza lo strumento mobili fissi personalizzati per progettare i tuoi mobili fissi e aggiungerli ai miei mobili fissi tramite il menu contestuale o il pannello delle proprietà",
    plugin_catalog_diyfurnitures_noresult: "Utilizza lo strumento mobili eventi personalizzato per progettare i tuoi mobili per eventi e aggiungerli ai miei mobili per eventi tramite il menu contestuale o il pannello delle proprietà",
    plugin_catalog_diypersonalizedmodels_noresult: "Utilizza lo strumento di modellazione personalizzato per progettare il tuo modello personalizzato e aggiungerlo alla tua libreria tramite il menu contestuale o il pannello delle proprietà",
    plugin_catalog_uploadmodels_noresult: "Vai sulla pagina [I miei modelli] per caricare i tuoi modelli",
    plugin_catalog_mygroups_noresult: "Aggiungi la combinazione di modelli alla tua libreria."
},
reset: "Reimposta",
confirm: "Conferma",
sort: "Ordina",
close: "Chiudi",
modelupload_ctn16: "Caricamento del modello fallito.",
modelupload_ctn21: "Elaborazione modello…",
modelupload_ctn22: "Modello In Coda...",
qty_unlimited: "Lllimitato",
plugin_render_exclusive: "Esclusivo",
booster_title1: "Model Upload Booster",
"available_check-in": "Ottenibile tramite il segno del presenziale",
checkin_card_date: "Ricevi il check-in del {
    d
}. {
y
}.",
catalog_my_upload_refresh: "Il processo del modello richiederà circa 15 minuti, puoi aggiornare manualmente l'elenco dei modelli.",
aidesignerpg_roomview_button: "Vista 3D",
ai_modeler_uploading: "Generazione del modello AI in corso",
generate_3d_models: "Genera modelli 3D alimentati da <span class='action'>{
    ai
}</span>"
}
},
ja_JP: {

    translation: {

        app: {

            title: "ディレクトリLib"
        },
    entry: {

        drawRoom: "フロアプラン",
        modelLibrary: "モデルライブラリ",
        merchant: "ブランドライブラリ",
        enterprise: "エンタープライズライブラリ",
        customed_render_enterprise: "エンタープライズライブラリ",
        my: "私の",
        material: "テクスチャライブラリ"
    },
search: {

    placeholder_1: "検索 ",
    placeholder_2: "",
    delete: "削除",
    in: "検索",
    category_search: "現在のカテゴリ内で検索",
    category_search_modelLibrary: "",
    manual_selection: "手動で選択",
    no_relative_model: "申し訳ありませんが、該当する結果はありません！以下は人気のおすすめです。",
    hot_recommend_and_try: "以下は人気のおすすめです。",
    model_apply_tip: "望んでいるモデルが見つかりませんか？",
    model_apply_tip_1: "望んでいるモデルが見つかりませんか？",
    model_apply_tip_2: "望んでいるモデルが見つかりません。",
    try: "試して",
    model_apply: "今すぐ申し込む",
    ba: "!",
    select_area_need_to_be_identified: "識別が必要なエリアを選択してください",
    confirm: "確認する",
    cancel: "キャンセル",
    please_input: "入力してください",
    placeholder: "全カテゴリを検索",
    placeholder_local: "現在のカテゴリを検索",
    picture: "アップロードされた画像でモデルを検索",
    setting_ok: "確認",
    modelID: "モデルID",
    hot_search: "人気検索",
    recent_search: "最近の検索",
    filter_suggest: "フィルター提案",
    search_suggest: "キーワード提案",
    search_suggest_count_1: "約",
    search_suggest_count_2: "",
    category_suggest: "カテゴリー提案",
    upper_limit_tip: "最新の100結果のみ表示",
    default_add_to_fav: "お気に入りに商品を追加してください",
    search_res_empty: "結果なし",
    enterprise: "エンタープライズライブラリ",
    empty: "なし",
    modelLibrary: "モデルライブラリ",
    no_result_view_hint_1: "結果なし：",
    no_result_view_hint_2: "",
    no_result_view_hint_3: "試してみてください：",
    no_result_view_hint_4: "モデルライブラリで検索",
    tilelook_agent_search_placeholder: "ブランド、コレクション、製品の名前を検索"
},
product: {

    brand: "ブランド",
    price: "価格",
    size: "サイズ:",
    brandName: "ブランドシリーズ",
    skuCode: "商品コード",
    skuDetail: "参照詳細",
    aliModelId: "モデルID:",
    materialCode: "素材コード",
    backend: "バックエンドカテゴリ",
    largeViewAnimation: "アニメーション",
    designerFavorite: "デザイナーお気に入り",
    editionsSelected: "編集選択",
    newProductModel: "新製品",
    paidModel: "有料",
    pointModel: "ポイント",
    unlockedModel: "アンロック済み",
    stylerMember: "スタイラー無料",
    multiFacet: "多様な石目",
    variousStyle: "多様なスタイル",
    boutique: "最新ホット",
    parameter: "パラメトリック",
    plugin_ex_material: "マルチテクスチャ",
    customize: "カスタムメイド",
    percent: "分割手数料比率",
    commission: "推定手数料",
    commissionTag: "手数料",
    supportSend: "送信パック",
    detail: "詳細",
    coding: "番号",
    memo: "備考",
    indexingTitle: "カテゴリー:",
    tagTitle: "タグ:",
    management: "管理",
    move: "移動",
    batch_action_limit_tip: "最大50モデルを選択",
    delete_fav: "お気に入り削除",
    delete_fav_content: "選択したモデルをコレクションから削除しますか？",
    commissionTip: "手数料",
    commissionProducts: "委託商品",
    default: "デフォルト",
    new: "新しい",
    creationTime: "時間",
    offlineProductInfo: "装企商品情報",
    onlineProductInfo: "オンライン商品情報",
    decorationType: "商品型番:",
    productName: "商品名:",
    decorationBrand: "商品ブランド:",
    decoGoodMarkNormal: "セット標準装備",
    decoGoodMarkUpgrade: "セットアップグレード",
    salesPrice: "販売価格:",
    needUpdate: "needUpdate",
    spuCountText: "スタイル",
    propertyValue: "プロパティ名:"
},
catalog: {

    search: "検索",
    expandAll: "すべて展開",
    foldAll: "すべて折りたたむ",
    all: "全て",
    recent: "最新",
    catalogSearch: "カテゴリ検索",
    enterprise_model: "3Dモデル",
    enterprise_material: "2Dモデル",
    enterprise_package: "パッケージ",
    my_merchant: "マイブランド",
    my_model_classify: "モデル分類",
    my_groups: "マイグループ",
    fold: "フォールド",
    recovery_modal: "モデル復元",
    activity: "活動",
    efficient_mode: "効率的検索",
    support_more_languages: "キーワード検索の多言語対応",
    catalog_product_item_deleted: "削除",
    catalog_product_item_inactive: "利用不可",
    catalog_product_item_private: "独占",
    catalog_product_item_processing: "処理中...",
    catalog_product_item_render_processing: "レンダリング",
    catalog_large_view_render_processing: "モデルはレンダリングされて、正常に使用可能です",
    catalog_product_item_auditFailed: "監査失敗",
    catalog_product_item_fileMissing: "ファイル不足",
    catalog_cascader_default_name: "選択してください",
    homepage_move_tip: "【専題】、【佣金モデルライブラリ】、元【商人】、【活動】はここに移動しましたよ！",
    independence_tip: "モデルカテゴリーを変更",
    more: "もっと",
    upload_material: "モデル/テクスチャをアップ",
    model: "モデル",
    merchant: "ブランド",
    topic: "シリーズ",
    specialTopic: "特集",
    search_in_myfavorites: "「お気に入り」で検索",
    material: "素材",
    "3d_model": "3Dモデル",
    upload_model: "モデルをアップ",
    upload_texture: "テクスチャをアップ",
    upload_tile: "タイルアップロード",
    leftPanel_recent_no_results: "デザインを始めよう！最近使ったアイテムがここに表示されます。",
    catalog_fav_group_topic_batch_move: "バッチ収集",
    "catalog_model_topic_fav-popup-title": "[My] カタログに収集されました。",
    my_productpage_rename_success: "名前の変更に成功しました！",
    my_productpage_rename_fail: "名前の変更に失敗しました。",
    sort_ent_create: "アップロード時間",
    sort_ent_modified: "変更時間",
    sort_ent_addtime: "収集時間",
    filter_modelSize_new_tooltip: "ここをクリックしてモデルサイズでフィルター",
    shrink_page_new_tooltip: "モデルの写真を見る",
    search_more: "さらにフィルター",
    filters: "フィルター",
    model_package_desc_1: "このパッケージはポイントで解除が必要です:",
    model_package_desc_2: "このモデルは以下の有料コレクションに属しています:",
    model_package_name: "モデル",
    model_package_view: "閲覧",
    model_package_Unlock: "解除",
    clear_all: "すべてクリア",
    results: "結果"
},
independent: {

    panelTitle: "パネル交換",
    simply_independent_searchbox_placeholder: "名前またはIDを検索"
},
APlus: {

    info: "情報"
},
noResult: {

    leftPanel_category_listview_default: "このモデルはまだ収集していません。",
    plugin_catalog_diytiles_noresult: "タイルテンプレートを編集して、カスタマイズされたタイルパターンを作成します。",
    plugin_catalog_diypictures_noresult: "ファイルをアップロードして、カスタマイズされたパターンを追加します。",
    plugin_catalog_diy_noresult: "右クリックメニューまたはプロパティパネルを通じて、カスタマイズモデルを自分のライブラリに追加できます。",
    plugin_catalog_diyceilings_noresult: "カスタム天井ツールを使用して天井を設計し、右クリックメニューまたはプロパティパネルで私の天井に追加します。",
    plugin_catalog_diyfeaturewalls_noresult: "カスタム背景壁ツールを使用して背景壁を設計し、右クリックメニューまたはプロパティパネルで私の背景壁に追加します。",
    plugin_catalog_diyfloors_noresult: "カスタム床ツールを使用して床を設計し、右クリックメニューまたはプロパティパネルで私の床に追加します。",
    plugin_catalog_diyfixedfurnitures_noresult: "カスタム固定家具ツールを使用して固定家具を設計し、右クリックメニューまたはプロパティパネルで私の固定家具に追加します。",
    plugin_catalog_diyfurnitures_noresult: "カスタムイベント家具ツールを使用してイベント家具を設計し、右クリックメニューまたはプロパティパネルで私のイベント家具に追加します。",
    plugin_catalog_diypersonalizedmodels_noresult: "カスタマイズモデリングツールを使用して個人的なモデルを設計し、右クリックメニューまたはプロパティパネルを通じて自分のライブラリに追加します。",
    plugin_catalog_uploadmodels_noresult: "[マイモデル]ページに移動し、モデルをアップロードしてください。",
    plugin_catalog_mygroups_noresult: "モデルの組み合わせをライブラリに追加してください。"
},
reset: "リセット",
confirm: "確認",
sort: "並べ替え",
close: "閉じる",
booster_title1: "モデルアップロードブースター",
"available_check-in": "チェックインで獲得可能",
checkin_card_date: "{
    y
}月{
d
}日のチェックインで獲得できます",
modelupload_ctn22: "モデル待機中...",
modelupload_ctn16: "モデルのアップロードに失敗しました",
modelupload_ctn21: "モデル処理中…",
qty_unlimited: "無制限",
plugin_render_exclusive: "メンバー限定",
catalog_my_upload_refresh: "モデルの処理には約15分かかります。モデルリストを手動で更新することができます",
aidesignerpg_roomview_button: "3Dビュー",
ai_modeler_uploading: "AI生成中",
generate_3d_models: "<span class='action'>{
    ai
}</span> を使用して 3D モデルを生成"
}
},
zh_TW: {

    translation: {

        app: {

            title: "目錄庫"
        },
    entry: {

        drawRoom: "畫戶型",
        modelLibrary: "模型庫",
        merchant: "品牌庫",
        enterprise: "企業庫",
        customed_render_enterprise: "企業庫",
        my: "我的",
        material: "材質庫"
    },
search: {

    placeholder_1: "搜索",
    placeholder_2: "",
    delete: "刪除",
    in: "搜索",
    category_search: "在當前類別中搜索",
    category_search_modelLibrary: "",
    manual_selection: "手動框選",
    no_relative_model: "抱歉，沒有找到結果！以下是熱門推薦，或嘗試",
    hot_recommend_and_try: "以下是熱門推薦，或嘗試",
    model_apply_tip: "找不到理想模型？",
    model_apply_tip_1: "找不到理想模型？",
    model_apply_tip_2: "找不到理想模型。",
    try: "嘗試",
    model_apply: "立即申請",
    ba: "!",
    select_area_need_to_be_identified: "請選擇需識別的圖片區域",
    confirm: "確認",
    cancel: "取消",
    please_input: "請輸入",
    placeholder: "搜尋所有類別",
    placeholder_local: "搜尋當前類別",
    picture: "以圖搜模型",
    setting_ok: "確認",
    modelID: "型號ID",
    hot_search: "熱門搜索",
    recent_search: "近期搜索",
    filter_suggest: "篩選推薦",
    search_suggest: "建議關鍵詞",
    search_suggest_count_1: "約",
    search_suggest_count_2: "",
    category_suggest: "建議分類",
    upper_limit_tip: "僅顯示最近100結果",
    default_add_to_fav: "請加入收藏夾",
    search_res_empty: "無結果",
    enterprise: "企業庫",
    empty: "無",
    modelLibrary: "模型庫",
    no_result_view_hint_1: "未找到結果",
    no_result_view_hint_2: "",
    no_result_view_hint_3: "嘗試",
    no_result_view_hint_4: "在模型庫搜尋",
    tilelook_agent_search_placeholder: "搜索品牌、系列或產品名稱"
},
product: {

    brand: "品牌",
    price: "價格",
    size: "尺寸:",
    brandName: "品牌系列",
    skuCode: "商品編碼",
    skuDetail: "參考詳情",
    aliModelId: "型號 ID:",
    materialCode: "材質編碼",
    backend: "後台類別",
    largeViewAnimation: "動畫",
    designerFavorite: "設計師喜好",
    editionsSelected: "小編精選",
    newProductModel: "新品",
    paidModel: "付費",
    pointModel: "積分",
    unlockedModel: "已解鎖",
    stylerMember: "Styler免費",
    multiFacet: "一石多面",
    variousStyle: "多樣式",
    boutique: "熱門新品",
    parameter: "參數化",
    plugin_ex_material: "多紋理",
    customize: "訂製",
    percent: "分佣比",
    commission: "預估佣金",
    commissionTag: "佣金",
    supportSend: "配送安裝",
    detail: "詳情",
    coding: "編號",
    memo: "備註",
    indexingTitle: "類別:",
    tagTitle: "標籤:",
    management: "管理",
    move: "移動",
    batch_action_limit_tip: "最多選擇50個模型",
    delete_fav: "刪除收藏",
    delete_fav_content: "確定刪除選中模型?",
    commissionTip: "佣金",
    commissionProducts: "分傭商品",
    default: "默認",
    new: "最新",
    creationTime: "時間",
    offlineProductInfo: "裝企商品信息",
    onlineProductInfo: "線上商品信息",
    decorationType: "商品型號:",
    productName: "商品名稱:",
    decorationBrand: "商品品牌:",
    decoGoodMarkNormal: "套餐標配",
    decoGoodMarkUpgrade: "套餐升級",
    salesPrice: "銷售價格:",
    needUpdate: "needUpdate",
    spuCountText: "款",
    propertyValue: "屬性值名稱:"
},
catalog: {

    search: "搜索",
    expandAll: "展開",
    foldAll: "全部收起",
    all: "全部",
    recent: "最新",
    catalogSearch: "分類搜索",
    clear_all: "清除全部",
    results: "結果",
    enterprise_model: "3D模型",
    enterprise_material: "材質庫",
    enterprise_package: "套餐包",
    my_merchant: "我的品牌",
    my_model_classify: "模型分類",
    my_groups: "我的群組",
    fold: "摺疊",
    recovery_modal: "恢復模型",
    activity: "活動",
    efficient_mode: "高效搜索模型",
    support_more_languages: "支援更多語言",
    catalog_product_item_deleted: "已刪除",
    catalog_product_item_inactive: "不可用",
    catalog_product_item_private: "獨家",
    catalog_product_item_processing: "處理中...",
    catalog_product_item_render_processing: "渲染中",
    catalog_large_view_render_processing: "模型正在渲染且可正常使用",
    catalog_product_item_auditFailed: "審核失敗",
    catalog_product_item_fileMissing: "文件缺失",
    catalog_cascader_default_name: "請選擇",
    homepage_move_tip: "【專題】、【佣金模型庫】、原【商家】、【活動】已遷移至此！",
    independence_tip: "修改模型類別",
    more: "更多",
    upload_material: "上傳模型/貼圖",
    model: "模型",
    merchant: "品牌",
    topic: "系列",
    specialTopic: "專題",
    search_in_myfavorites: "在「我的收藏」下搜索",
    material: "材質",
    "3d_model": "3D模型",
    upload_model: "上傳模型",
    upload_texture: "上傳貼圖",
    upload_tile: "上傳磁磚",
    leftPanel_recent_no_results: "開始設計！最近使用的項目將顯示在此。",
    catalog_fav_group_topic_batch_move: "批量收藏",
    "catalog_model_topic_fav-popup-title": "已收藏至[My]目錄。",
    my_productpage_rename_success: "改名成功！",
    my_productpage_rename_fail: "改名失敗。",
    sort_ent_create: "上傳時間",
    sort_ent_modified: "修改時間",
    sort_ent_addtime: "收藏時間",
    filter_modelSize_new_tooltip: "點此按大小篩選模型",
    shrink_page_new_tooltip: "點此看模型圖",
    search_more: "更多篩選",
    filters: "篩選",
    model_package_desc_1: "需點數解鎖：",
    model_package_desc_2: "此模型屬於下方付費集：",
    model_package_name: "模型",
    model_package_view: "查看",
    model_package_Unlock: "解鎖"
},
independent: {

    panelTitle: "替換面板",
    simply_independent_searchbox_placeholder: "搜尋名稱或ID"
},
APlus: {

    info: "資訊"
},
noResult: {

    leftPanel_category_listview_default: "您尚未收集此類型模型~",
    plugin_catalog_diytiles_noresult: "編輯瓷磚模板，創建個性化圖案。",
    plugin_catalog_diypictures_noresult: "上傳文件以添加個性化圖案。",
    plugin_catalog_diy_noresult: "通過右鍵菜單或屬性面板將自定義模型添加到庫中，以供將來使用",
    plugin_catalog_diyceilings_noresult: "使用自定義天花板工具設計天花板，並透過右鍵菜單或屬性面板添加到我的天花板",
    plugin_catalog_diyfeaturewalls_noresult: "使用自定義背景牆工具設計背景牆，並透過右鍵菜單或屬性面板添加到我的背景牆",
    plugin_catalog_diyfloors_noresult: "使用自定義地板工具設計地板，並透過右鍵菜單或屬性面板添加到我的地板",
    plugin_catalog_diyfixedfurnitures_noresult: "使用自定義固定家具工具設計固定家具，並透過右鍵菜單或屬性面板添加到我的固定家具",
    plugin_catalog_diyfurnitures_noresult: "使用自定義活動家具工具設計活動家具，並透過右鍵菜單或屬性面板添加到我的活動家具",
    plugin_catalog_diypersonalizedmodels_noresult: "使用自定義模型工具設計個人化模型，並透過右鍵菜單或屬性面板添加到您的庫中",
    plugin_catalog_uploadmodels_noresult: "到[我的模型]頁上傳模型",
    plugin_catalog_mygroups_noresult: "將模型組合加入庫中。"
},
reset: "重置",
confirm: "確認",
sort: "排序",
close: "關閉",
booster_title1: "模型上傳加油包",
"available_check-in": "透過簽到獲得",
checkin_card_date: "於{
    y
}月{
d
}日簽到可獲得",
catalog_my_upload_refresh: "處理模型大約需要15分鐘，您可以手動刷新模型列表",
aidesignerpg_roomview_button: "3D視圖",
ai_modeler_uploading: "AI生成中",
generate_3d_models: "使用 <span class='action'>{
    ai
}</span> 生成 3D 模型"
}
},
pt_PT: {

    translation: {

        app: {

            title: "Biblioteca de Diretório"
        },
    entry: {

        drawRoom: "Desenhar Planta",
        modelLibrary: "Biblioteca de Modelos",
        merchant: "Biblioteca de Marcas",
        enterprise: "Biblioteca Empresarial",
        customed_render_enterprise: "Biblioteca Empresarial",
        my: "Meu",
        material: "Biblioteca de Texturas"
    },
search: {

    placeholder_1: "Pesquisar em ",
    placeholder_2: "",
    delete: "Excluir",
    in: "Pesquisar em",
    category_search: "Pesquisar na categoria atual",
    category_search_modelLibrary: "",
    manual_selection: "Seleção manual de caixa",
    no_relative_model: "Desculpe, nenhum resultado encontrado! Seguem recomendações populares, ou tente",
    hot_recommend_and_try: "Seguem recomendações populares, ou tente",
    model_apply_tip: "Não encontrou modelos desejáveis?",
    model_apply_tip_1: "Não encontrou modelos desejáveis?",
    model_apply_tip_2: "Não é possível encontrar modelos desejáveis.",
    try: "Tente ",
    model_apply: "Aplicar Agora",
    ba: "!",
    select_area_need_to_be_identified: "Por favor, selecione a área na imagem que precisa ser identificada",
    confirm: "Confirmar",
    cancel: "Cancelar",
    please_input: "Por favor insira",
    placeholder: "Pesquisar todas as categorias",
    placeholder_local: "Pesquisar a categoria atual",
    picture: "Pesquisar modelos com uma imagem carregada",
    setting_ok: "Confirmar",
    modelID: "/ID do Modelo",
    hot_search: "Pesquisas Populares",
    recent_search: "Pesquisas Recentes",
    filter_suggest: "Filtros Sugeridos",
    search_suggest: "Palavras-chave Sugeridas",
    search_suggest_count_1: "Aprox",
    search_suggest_count_2: "",
    category_suggest: "Categorias Sugeridas",
    upper_limit_tip: "Exibir apenas os 100 resultados mais recentes",
    default_add_to_fav: "Adicione o produto à pasta de favoritos",
    search_res_empty: "Nenhum resultado encontrado",
    enterprise: "Biblioteca Empresarial",
    empty: "Nenhum",
    modelLibrary: "Biblioteca de Modelos",
    no_result_view_hint_1: "Nenhum resultado encontrado para",
    no_result_view_hint_2: "",
    no_result_view_hint_3: "Tente ",
    no_result_view_hint_4: "Pesquisar na Biblioteca de Modelos",
    tilelook_agent_search_placeholder: "Procurar por nome de marca, coleção ou produto"
},
product: {

    brand: "Marca",
    price: "Preço",
    size: "Tamanho:",
    brandName: "Série da Marca",
    skuCode: "Código do Produto",
    skuDetail: "Detalhes de Referência",
    aliModelId: "ID do Modelo:",
    materialCode: "Código do Material",
    backend: "Categoria nos Bastidores",
    largeViewAnimation: "Animação",
    designerFavorite: "Favorito dos Designers",
    editionsSelected: "Seleção do Editor",
    newProductModel: "Novo",
    paidModel: "Pago",
    pointModel: "Ponto",
    unlockedModel: "Desbloqueado",
    stylerMember: "Grátis para Styler",
    multiFacet: "Vários Grãos de Pedra",
    variousStyle: "Múltiplos Estilos",
    boutique: "Novos Produtos Populares",
    parameter: "Paramétrico",
    plugin_ex_material: "Multitextura",
    customize: "Feito Sob Medida",
    percent: "Proporção da comissão",
    commission: "Comissão Estimada",
    commissionTag: "comissão",
    supportSend: "Enviar Pacote",
    detail: "Detalhes",
    coding: "Número",
    memo: "Observações",
    indexingTitle: "Categoria:",
    tagTitle: "Etiqueta:",
    management: "Gerir",
    move: "Mover",
    batch_action_limit_tip: "Selecionar no máximo 50 modelos por vez",
    delete_fav: "Eliminar Favorito",
    delete_fav_content: "Tem certeza de que deseja deletar o modelo selecionado da sua coleção?",
    commissionTip: "comissão",
    commissionProducts: "Produtos Comissionados",
    default: "padrão",
    new: "novo",
    creationTime: "Hora",
    offlineProductInfo: "Informação de Produto Offline",
    onlineProductInfo: "Informação de Produto Online",
    decorationType: "Modelo do Produto:",
    productName: "Nome do Produto:",
    decorationBrand: "Marca do Produto:",
    decoGoodMarkNormal: "Padrão do Pacote",
    decoGoodMarkUpgrade: "Upgrade do Pacote",
    salesPrice: "Preço de Vendas:",
    needUpdate: "precisa Atualizar",
    spuCountText: "Modelos",
    propertyValue: "Nome do Valor da Propriedade:"
},
catalog: {

    search: "Procurar",
    expandAll: "Expandir Tudo",
    foldAll: "Colapsar Tudo",
    all: "Todos",
    recent: "Mais Recente",
    catalogSearch: "Pesquisa por Categoria",
    enterprise_model: "Modelo 3D",
    enterprise_material: "Modelo 2D",
    enterprise_package: "Pacote",
    my_merchant: "Minha Marca",
    my_model_classify: "Classificação de Modelo",
    my_groups: "Meus Grupos",
    fold: "Dobrar",
    recovery_modal: "Restaurar Modelo",
    activity: "Atividade",
    efficient_mode: "Pesquisar Modelo Eficientemente",
    support_more_languages: "Agora Suporte Mais Línguas para Buscar Palavras-chave",
    catalog_product_item_deleted: "Deletado",
    catalog_product_item_inactive: "Não Disponível",
    catalog_product_item_private: "Exclusivo",
    catalog_product_item_processing: "Processando...",
    catalog_product_item_render_processing: "Renderizando",
    catalog_large_view_render_processing: "O modelo está sendo renderizado e pode ser usado normalmente",
    catalog_product_item_auditFailed: "Auditoria Fracassada",
    catalog_product_item_fileMissing: "Arquivo Faltando",
    catalog_cascader_default_name: "Por favor escolha",
    homepage_move_tip: "【专题】、【佣金模型库】、原【商家】、【活动】 foram movidos para aqui!",
    independence_tip: "Modificar Categoria do Modelo",
    more: "Mais",
    upload_material: "Subir Modelos/Texturas",
    model: "Modelo",
    merchant: "Marca",
    topic: "Série",
    specialTopic: "专题",
    search_in_myfavorites: "Pesquisar em 'Meus Favoritos'",
    material: "material",
    "3d_model": "Modelo 3D",
    upload_model: "Subir Modelo",
    upload_texture: "Subir Textura",
    upload_tile: "Subir Ladrilho",
    leftPanel_recent_no_results: "Comece a projetar! Itens usados ​​recentemente serão exibidos aqui.",
    catalog_fav_group_topic_batch_move: "Coleção em Lote",
    "catalog_model_topic_fav-popup-title": "Coletado para [Meu] catálogo.",
    my_productpage_rename_success: "Renomeado com Sucesso!",
    my_productpage_rename_fail: "Falha ao renomear.",
    sort_ent_create: "Tempo de Upload",
    sort_ent_modified: "Modificar Tempo",
    sort_ent_addtime: "Tempo de Coleta",
    filter_modelSize_new_tooltip: "Clique aqui para filtrar modelos por tamanho",
    shrink_page_new_tooltip: "Clique aqui para fotos de modelo",
    search_more: "Mais filtros",
    filters: "Filtros",
    model_package_desc_1: "Este pacote precisa ser desbloqueado com pontos:",
    model_package_desc_2: "Este modelo pertence à coleção paga abaixo:",
    model_package_name: "Modelos",
    model_package_view: "Ver",
    model_package_Unlock: "Desbloquear",
    clear_all: "Limpar Tudo",
    results: "Resultados"
},
independent: {

    panelTitle: "Substituir Painel",
    simply_independent_searchbox_placeholder: "Procurar nome ou ID"
},
APlus: {

    info: "informação"
},
noResult: {

    leftPanel_category_listview_default: "Ainda não coletou este tipo de modelo~",
    plugin_catalog_diytiles_noresult: "Edite o template de ladrilho para criar seu próprio padrão personalizado.",
    plugin_catalog_diypictures_noresult: "Faça upload de um arquivo para adicionar seu padrão personalizado.",
    plugin_catalog_diy_noresult: "Você pode adicionar o modelo personalizado à sua biblioteca através do menu de clique direito ou do painel de propriedades para uso futuro",
    plugin_catalog_diyceilings_noresult: "Use a ferramenta de teto personalizado para desenhar seu teto, e adicione ao meu teto através do menu de clique direito ou painel de propriedades",
    plugin_catalog_diyfeaturewalls_noresult: "Use a ferramenta de parede de fundo personalizada para desenhar sua parede, e adicione à minha parede através do menu de clique direito ou painel de propriedades",
    plugin_catalog_diyfloors_noresult: "Use a ferramenta de piso personalizado para desenhar seu piso, e adicione ao meu piso através do menu de clique direito ou painel de propriedades",
    plugin_catalog_diyfixedfurnitures_noresult: "Use a ferramenta de mobília fixa personalizada para desenhar sua mobília, e adicione à minha mobília fixa através do menu de clique direito ou painel de propriedades",
    plugin_catalog_diyfurnitures_noresult: "Use a ferramenta de mobília de evento personalizada para desenhar sua mobília de evento, e adicione à minha mobília de evento através do menu de clique direito ou painel de propriedades",
    plugin_catalog_diypersonalizedmodels_noresult: "Use a ferramenta de modelagem personalizada para desenhar seu modelo personalizado, e adicione à sua própria biblioteca através do menu de clique direito ou painel de propriedades",
    plugin_catalog_uploadmodels_noresult: "Vá para a página [Meus Modelos] para fazer upload dos seus próprios modelos",
    plugin_catalog_mygroups_noresult: "Vá e adicione a combinação de modelos à sua própria biblioteca."
},
reset: "Redefinir",
confirm: "Confirmar",
sort: "Ordenar",
close: "Fechar",
modelupload_ctn16: "Falha no upload do modelo.",
modelupload_ctn21: "Processando modelo…",
modelupload_ctn22: "Modelo Na Fila...",
qty_unlimited: "Ilimitado",
plugin_render_exclusive: "Exclusivo",
booster_title1: "Model Upload Booster",
"available_check-in": "Pode ser obtido através do check-in",
checkin_card_date: "Receba o registro do dia {
    d
} do mês {
y
}.",
catalog_my_upload_refresh: "O processamento do modelo levará aproximadamente 15 minutos, você pode atualizar a lista de modelos manualmente.",
aidesignerpg_roomview_button: "Vista 3D",
ai_modeler_uploading: "Gerando modelo de IA",
generate_3d_models: "Gerar modelos 3D com o suporte do <span class='action'>{
    ai
}</span>"
}
},
es_ES: {

    translation: {

        app: {

            title: "Biblioteca de Directorio"
        },
    entry: {

        drawRoom: "Diseñar Plano",
        modelLibrary: "Biblioteca de Modelos",
        merchant: "Biblioteca de Marcas",
        enterprise: "Biblioteca Empresarial",
        customed_render_enterprise: "Biblioteca Empresarial",
        my: "Mi",
        material: "Biblioteca de Texturas"
    },
search: {

    placeholder_1: "Buscar en ",
    placeholder_2: "",
    delete: "Eliminar",
    in: "Buscar en",
    category_search: "Buscar en la categoría actual",
    category_search_modelLibrary: "",
    manual_selection: "Selección manual de caja",
    no_relative_model: "Lo siento, no se encontraron resultados. Las siguientes son recomendaciones populares, o intenta",
    hot_recommend_and_try: "Las siguientes son recomendaciones populares, o intenta",
    model_apply_tip: "¿No hay modelos deseados?",
    model_apply_tip_1: "¿No hay modelos deseados?",
    model_apply_tip_2: "No se pueden encontrar modelos deseados.",
    try: "Intenta ",
    model_apply: "Aplicar ahora",
    ba: "!",
    select_area_need_to_be_identified: "Selecciona el área en la imagen que necesita ser identificada",
    confirm: "Confirmar",
    cancel: "Cancelar",
    please_input: "Por favor ingresa",
    placeholder: "Buscar en todas las categorías",
    placeholder_local: "Buscar en la categoría actual",
    picture: "Buscar modelos con una imagen subida",
    setting_ok: "Confirmar",
    modelID: "/ID Modelo",
    hot_search: "Búsquedas populares",
    recent_search: "Búsquedas recientes",
    filter_suggest: "Filtros sugeridos",
    search_suggest: "Palabras clave sugeridas",
    search_suggest_count_1: "Aprox",
    search_suggest_count_2: "",
    category_suggest: "Categorías sugeridas",
    upper_limit_tip: "Mostrar solo los 100 resultados más recientes",
    default_add_to_fav: "Agrega producto a la carpeta favorita",
    search_res_empty: "No se encontraron resultados",
    enterprise: "Biblioteca Empresarial",
    empty: "Ninguno",
    modelLibrary: "Biblioteca de Modelos",
    no_result_view_hint_1: "No se encontraron resultados para",
    no_result_view_hint_2: "",
    no_result_view_hint_3: "Intenta ",
    no_result_view_hint_4: "Buscar en la Biblioteca de Modelos",
    tilelook_agent_search_placeholder: "Buscar por nombre de marca, colección o producto"
},
product: {

    brand: "Marca",
    price: "Precio",
    size: "Tamaño:",
    brandName: "Serie de Marca",
    skuCode: "Código Producto",
    skuDetail: "Detalles Referencia",
    aliModelId: "ID Modelo:",
    materialCode: "Código Material",
    backend: "Categoría Trasera",
    largeViewAnimation: "Animación",
    designerFavorite: "Favorito de Diseñadores",
    editionsSelected: "Selección del Editor",
    newProductModel: "Nuevo",
    paidModel: "Pagado",
    pointModel: "Puntos",
    unlockedModel: "Desbloqueado",
    stylerMember: "Gratis para Styler",
    multiFacet: "Grano de Piedra Variado",
    variousStyle: "Estilos Múltiples",
    boutique: "Productos Nuevos Populares",
    parameter: "Paramétrico",
    plugin_ex_material: "Multitextura",
    customize: "Hecho a Medida",
    percent: "Proporción de comisión",
    commission: "Comisión Estimada",
    commissionTag: "comisión",
    supportSend: "Enviar Paquete",
    detail: "Detalles",
    coding: "Número",
    memo: "Notas",
    indexingTitle: "Categoría:",
    tagTitle: "Etiqueta:",
    management: "Gestionar",
    move: "Mover",
    batch_action_limit_tip: "Selecciona máximo 50 modelos a la vez",
    delete_fav: "Eliminar Favorito",
    delete_fav_content: "¿Seguro que quieres eliminar el modelo seleccionado de tu colección?",
    commissionTip: "comisión",
    commissionProducts: "Bienes Comisionados",
    default: "predeterminado",
    new: "nuevo",
    creationTime: "Hora",
    offlineProductInfo: "Información Producto Offline",
    onlineProductInfo: "Información Producto Online",
    decorationType: "Modelo Producto:",
    productName: "Nombre Producto:",
    decorationBrand: "Marca Producto:",
    decoGoodMarkNormal: "Estándar del Paquete",
    decoGoodMarkUpgrade: "Mejora del Paquete",
    salesPrice: "Precio Venta:",
    needUpdate: "necesitaActualizar",
    spuCountText: "Modelos",
    propertyValue: "Nombre Valor Propiedad:"
},
catalog: {

    search: "Buscar",
    expandAll: "Expandir todo",
    foldAll: "Colapsar todo",
    all: "Todo",
    recent: "Más reciente",
    catalogSearch: "Buscar por categoría",
    clear_all: "Borrar todo",
    results: "Resultados",
    enterprise_model: "Modelo 3D",
    enterprise_material: "Modelo 2D",
    enterprise_package: "Paquete",
    my_merchant: "Mi marca",
    my_model_classify: "Clasificación de modelos",
    my_groups: "Mis grupos",
    fold: "Plegar",
    recovery_modal: "Restaurar modelo",
    activity: "Actividad",
    efficient_mode: "Buscar modelo eficientemente",
    support_more_languages: "Ahora están disponibles más idiomas para buscar palabras clave",
    catalog_product_item_deleted: "Eliminado",
    catalog_product_item_inactive: "No disponible",
    catalog_product_item_private: "Exclusivo",
    catalog_product_item_processing: "Procesando...",
    catalog_product_item_render_processing: "Renderizando",
    catalog_large_view_render_processing: "El modelo está renderizándose y se puede usar normalmente",
    catalog_product_item_auditFailed: "Auditoría fallida",
    catalog_product_item_fileMissing: "Archivo faltante",
    catalog_cascader_default_name: "Por favor elige",
    homepage_move_tip: "【专题】、【佣金模型库】、原【商家】、【活动】 se han trasladado aquí ¡Echa un vistazo!",
    independence_tip: "Modificar categoría del modelo",
    more: "Más",
    upload_material: "Subir modelos/texturas",
    model: "Modelo",
    merchant: "Marca",
    topic: "Serie",
    specialTopic: "专题",
    search_in_myfavorites: "Buscar en 'Mis Favoritos'",
    material: "Material",
    "3d_model": "Modelo 3d",
    upload_model: "Subir modelo",
    upload_texture: "Subir textura",
    upload_tile: "Subir loseta",
    leftPanel_recent_no_results: "¡Comienza a diseñar! Aquí se mostrarán los artículos usados recientemente.",
    catalog_fav_group_topic_batch_move: "Recolección en lote",
    "catalog_model_topic_fav-popup-title": "Recogido en el catálogo [Mi].",
    my_productpage_rename_success: "Renombrado exitosamente!",
    my_productpage_rename_fail: "Error al renombrar.",
    sort_ent_create: "Hora de subida",
    sort_ent_modified: "Hora de modificación",
    sort_ent_addtime: "Hora de colección",
    filter_modelSize_new_tooltip: "Haz clic aquí para filtrar modelos por tamaño",
    shrink_page_new_tooltip: "Haz clic aquí para ver fotos de modelos",
    search_more: "Más filtros",
    filters: "Filtros",
    model_package_desc_1: "Este paquete necesita ser desbloqueado con puntos:",
    model_package_desc_2: "Este modelo pertenece a la colección pagada a continuación:",
    model_package_name: "Modelos",
    model_package_view: "Ver",
    model_package_Unlock: "Desbloquear"
},
independent: {

    panelTitle: "Panel de reemplazo",
    simply_independent_searchbox_placeholder: "Buscar nombre o ID"
},
APlus: {

    info: "información"
},
noResult: {

    leftPanel_category_listview_default: "Todavía no has recogido este tipo de modelo~",
    plugin_catalog_diytiles_noresult: "Edita la plantilla de baldosa para crear tu propio diseño personalizado.",
    plugin_catalog_diypictures_noresult: "Sube un archivo para añadir tu propio diseño personalizado.",
    plugin_catalog_diy_noresult: "Puedes añadir el modelo personalizado a tu propia biblioteca a través del menú clic derecho o el panel de propiedades para uso futuro",
    plugin_catalog_diyceilings_noresult: "Usa la herramienta de techo personalizado para diseñar tu techo y añádelo a mi techo a través del menú clic derecho o el panel de propiedades",
    plugin_catalog_diyfeaturewalls_noresult: "Usa la herramienta de pared de fondo personalizada para diseñar tu pared y añádela a mi pared a través del menú clic derecho o panel de propiedades",
    plugin_catalog_diyfloors_noresult: "Usa la herramienta de suelo personalizado para diseñar tu suelo y añádelo a mi suelo a través del menú clic derecho o panel de propiedades",
    plugin_catalog_diyfixedfurnitures_noresult: "Usa la herramienta de muebles fijos personalizados para diseñar tus muebles fijos y añádelos a mis muebles fijos a través del menú clic derecho o panel de propiedades",
    plugin_catalog_diyfurnitures_noresult: "Usa la herramienta de muebles de evento personalizados para diseñar tus muebles de evento y añádelos a mis muebles de evento a través del menú clic derecho o panel de propiedades",
    plugin_catalog_diypersonalizedmodels_noresult: "Usa la herramienta de modelado personalizado para diseñar tu modelo personalizado y añádelo a tu propia biblioteca a través del menú clic derecho o panel de propiedades",
    plugin_catalog_uploadmodels_noresult: "Ve a la página [Mis Modelos] para subir tus propios modelos",
    plugin_catalog_mygroups_noresult: "Ve y añade la combinación de modelos a tu propia biblioteca."
},
reset: "Restablecer",
confirm: "Confirmar",
sort: "Ordenar",
close: "Cerrar",
modelupload_ctn16: "La carga del modelo ha fallado.",
modelupload_ctn21: "Procesando Modelo…",
modelupload_ctn22: "Modelo En Cola...",
qty_unlimited: "Ilimitado",
plugin_render_exclusive: "Exclusivo",
booster_title1: "Model Upload Booster",
"available_check-in": "Obtenible mediante el registro de asistencia",
checkin_card_date: "Se obtiene un registro del día {
    d
} del mes {
y
}.",
catalog_my_upload_refresh: "El procesamiento del modelo tomará aproximadamente 15 minutos, puedes actualizar manualmente la lista de modelos.",
aidesignerpg_roomview_button: "Vista 3D",
ai_modeler_uploading: "Generando modelo de IA",
generate_3d_models: "Generar modelos 3D impulsados por <span class='action'>{
    ai
}</span>"
}
},
de_DE: {

    translation: {

        app: {

            title: "Verzeichnisbib."
        },
    entry: {

        drawRoom: "Grundriss zeichnen",
        modelLibrary: "Modellbib.",
        merchant: "Markenbib.",
        enterprise: "Unternehmensbib.",
        customed_render_enterprise: "Unternehmensbib.",
        my: "Mein",
        material: "Texturbib."
    },
search: {

    placeholder_1: "Suche in",
    placeholder_2: "",
    delete: "Löschen",
    in: "Suchen in",
    category_search: "In aktueller Kategorie suchen",
    category_search_modelLibrary: "",
    manual_selection: "Manuelle Auswahl",
    no_relative_model: "Keine Ergebnisse gefunden! Dies sind beliebte Empfehlungen, oder versuchen Sie, ",
    hot_recommend_and_try: "Beliebte Empfehlungen, oder versuchen Sie, ",
    model_apply_tip: "Keine passenden Modelle?",
    model_apply_tip_1: "Keine passenden Modelle?",
    model_apply_tip_2: "Kann keine passenden Modelle finden.",
    try: "Versuchen",
    model_apply: "Jetzt bewerben",
    ba: "!",
    select_area_need_to_be_identified: "Bitte markieren Sie den Bereich im Bild, der identifiziert werden soll",
    confirm: "Bestätigen",
    cancel: "Abbrechen",
    please_input: "Bitte eingeben",
    placeholder: "Alle Kategorien durchsuchen",
    placeholder_local: "Aktuelle Kategorie durchsuchen",
    picture: "Modelle mit hochgeladenem Bild suchen",
    setting_ok: "Bestätigen",
    modelID: "/Modell-ID",
    hot_search: "Top Suchen",
    recent_search: "Letzte Suchen",
    filter_suggest: "Vorgeschlagene Filter",
    search_suggest: "Vorgeschlagene Begriffe",
    search_suggest_count_1: "Ca.",
    search_suggest_count_2: "",
    category_suggest: "Vorgeschlagene Kategorien",
    upper_limit_tip: "Nur die letzten 100 Ergebnisse anzeigen",
    default_add_to_fav: "Bitte Produkt zu Favoriten hinzufügen",
    search_res_empty: "Keine Ergebnisse",
    enterprise: "Unternehmensbibliothek",
    empty: "Keine",
    modelLibrary: "Modellbibliothek",
    no_result_view_hint_1: "Keine Ergebnisse für",
    no_result_view_hint_2: "",
    no_result_view_hint_3: "Versuchen Sie ",
    no_result_view_hint_4: "In Modellbibliothek suchen",
    tilelook_agent_search_placeholder: "Suche nach Namen von Marken, Kollektionen oder Produkten"
},
product: {

    brand: "Marke",
    price: "Preis",
    size: "Größe:",
    brandName: "Markenreihe",
    skuCode: "Artikelcode",
    skuDetail: "Artikeldetails",
    aliModelId: "Modell-ID:",
    materialCode: "Materialcode",
    backend: "Kategorie Backstage",
    largeViewAnimation: "Animation",
    designerFavorite: "Designerfavorit",
    editionsSelected: "编辑精选",
    newProductModel: "Neu",
    paidModel: "Bezahlt",
    pointModel: "Punkte",
    unlockedModel: "Entsperrt",
    stylerMember: "Kostenlos für Styler",
    multiFacet: "Var. Steinkorn",
    variousStyle: "Mehrere Stile",
    boutique: "Heiße Neue",
    parameter: "Parametrisch",
    plugin_ex_material: "Mehrfachtextur",
    customize: "Maßanfertigung",
    percent: "Aufgeteilte Kommission%",
    commission: "Geschätzte Kommission",
    commissionTag: "Kommission",
    supportSend: "Paket senden",
    detail: "Details",
    coding: "Nummer",
    memo: "Bemerkungen",
    indexingTitle: "Kategorie:",
    tagTitle: "Etikett:",
    management: "Verwalten",
    move: "Verschieben",
    batch_action_limit_tip: "Maximal 50 Modelle gleichzeitig auswählen",
    delete_fav: "Favorit löschen",
    delete_fav_content: "Sind Sie sicher, dass Sie das ausgewählte Modell aus Ihrer Sammlung löschen möchten?",
    commissionTip: "Provision",
    commissionProducts: "Beauftragte Waren",
    default: "Standard",
    new: "neu",
    creationTime: "Zeit",
    offlineProductInfo: "Offline-Produktinfo",
    onlineProductInfo: "Online-Produktinfo",
    decorationType: "Produktmodell:",
    productName: "Produktname:",
    decorationBrand: "Produktmarke:",
    decoGoodMarkNormal: "Standardpaket",
    decoGoodMarkUpgrade: "Upgrade-Paket",
    salesPrice: "Verkaufspreis:",
    needUpdate: "Aktualisierung erforderlich",
    spuCountText: "Muster",
    propertyValue: "Eigenschaftsname:"
},
catalog: {

    search: "Suche",
    expandAll: "Alles ausklappen",
    foldAll: "Alles einklappen",
    all: "Alle",
    recent: "Neueste",
    catalogSearch: "Kategoriesuche",
    enterprise_model: "3D Modell",
    enterprise_material: "2D Modell",
    enterprise_package: "Paket",
    my_merchant: "Meine Marke",
    my_model_classify: "Modellklassifikation",
    my_groups: "Meine Gruppen",
    fold: "Falten",
    recovery_modal: "Modell wiederherstellen",
    activity: "Aktivität",
    efficient_mode: "Effizient suchen",
    support_more_languages: "Mehrsprachige Suche",
    catalog_product_item_deleted: "Gelöscht",
    catalog_product_item_inactive: "Nicht verfügbar",
    catalog_product_item_private: "Exklusiv",
    catalog_product_item_processing: "Verarbeitung...",
    catalog_product_item_render_processing: "Rendering",
    catalog_large_view_render_processing: "Das Modell wird gerendert und kann normal verwendet werden",
    catalog_product_item_auditFailed: "Prüfung fehlgeschlagen",
    catalog_product_item_fileMissing: "Datei fehlt",
    catalog_cascader_default_name: "Bitte wählen",
    homepage_move_tip: "【专题】, 【佣金模型库】, ehemalige 【商家】, 【活动】 wurden hierher verschoben!",
    independence_tip: "Modelkategorie ändern",
    more: "Mehr",
    upload_material: "Modelle/Texturen hochladen",
    model: "Modell",
    merchant: "Marke",
    topic: "Serie",
    specialTopic: "Spezialthema",
    search_in_myfavorites: "In 'Meine Favoriten' suchen",
    material: "Material",
    "3d_model": "3D Modell",
    upload_model: "Modell hochladen",
    upload_texture: "Textur hochladen",
    upload_tile: "Hochladen",
    leftPanel_recent_no_results: "Beginnen Sie mit dem Entwerfen! Zuletzt benutzte Artikel werden hier angezeigt.",
    catalog_fav_group_topic_batch_move: "Sammeln",
    "catalog_model_topic_fav-popup-title": "Zu [Meinem] Katalog hinzugefügt.",
    my_productpage_rename_success: "Erfolgreich umbenannt!",
    my_productpage_rename_fail: "Umbenennung fehlgeschlagen.",
    sort_ent_create: "Uploadzeit",
    sort_ent_modified: "Änderungszeit",
    sort_ent_addtime: "Sammelzeit",
    filter_modelSize_new_tooltip: "Klicken Sie hier, um Modelle nach Größe zu filtern",
    shrink_page_new_tooltip: "Hier klicken für Modelbilder",
    search_more: "Mehr Filter",
    filters: "Filter",
    model_package_desc_1: "Dieses Paket muss mit Punkten freigeschaltet werden:",
    model_package_desc_2: "Dieses Modell gehört zur untenstehenden kostenpflichtigen Sammlung:",
    model_package_name: "Modelle",
    model_package_view: "Ansicht",
    model_package_Unlock: "Freischalten",
    clear_all: "Alles löschen",
    results: "Ergebnisse"
},
independent: {

    panelTitle: "Panel ersetzen",
    simply_independent_searchbox_placeholder: "Name oder ID suchen"
},
APlus: {

    info: "Information"
},
noResult: {

    leftPanel_category_listview_default: "Sie haben dieses Modell noch nicht gesammelt~",
    plugin_catalog_diytiles_noresult: "Bearbeiten Sie die Kachelvorlage für Ihr persönliches Muster.",
    plugin_catalog_diypictures_noresult: "Laden Sie eine Datei hoch, um Ihr persönliches Muster hinzuzufügen.",
    plugin_catalog_diy_noresult: "Fügen Sie das angepasste Modell über das Kontextmenü oder das Eigenschaften-Panel zu Ihrer Bibliothek hinzu.",
    plugin_catalog_diyceilings_noresult: "Entwerfen Sie Ihre Decke mit dem Benutzerdefiniert-Werkzeug und fügen sie über das Kontextmenü oder Eigenschaften-Panel hinzu.",
    plugin_catalog_diyfeaturewalls_noresult: "Entwerfen Sie Ihre Wand mit dem Benutzerdefiniert-Werkzeug und fügen sie über das Kontextmenü oder Eigenschaften-Panel hinzu.",
    plugin_catalog_diyfloors_noresult: "Entwerfen Sie Ihren Boden mit dem Benutzerdefiniert-Werkzeug und fügen Sie diesen über das Kontextmenü oder das Eigenschaften-Panel hinzu.",
    plugin_catalog_diyfixedfurnitures_noresult: "Entwerfen Sie Ihre festen Möbel mit dem Benutzerdefiniert-Werkzeug und fügen Sie diese über das Kontextmenü oder das Eigenschaften-Panel hinzu.",
    plugin_catalog_diyfurnitures_noresult: "Entwerfen Sie Ihre Event-Möbel mit dem Benutzerdefiniert-Werkzeug und fügen Sie diese über das Kontextmenü oder das Eigenschaften-Panel hinzu.",
    plugin_catalog_diypersonalizedmodels_noresult: "Entwerfen Sie Ihr personalisiertes Modell mit dem Benutzerdefiniert-Werkzeug und fügen Sie es über das Kontextmenü oder das Eigenschaften-Panel zu Ihrer Bibliothek hinzu.",
    plugin_catalog_uploadmodels_noresult: "Gehe zur [Meine Modelle]-Seite, um deine Modelle hochzuladen.",
    plugin_catalog_mygroups_noresult: "Füge die Modellkombination zu deiner Bibliothek hinzu."
},
reset: "Zurücksetzen",
confirm: "Bestätigen",
sort: "Sortieren",
close: "Schließen",
modelupload_ctn16: "Modell-Upload fehlgeschlagen.",
modelupload_ctn21: "Modell wird bearbeitet…",
modelupload_ctn22: "Modell Wartet...",
qty_unlimited: "Unbegrenzt",
plugin_render_exclusive: "Exklusiv",
booster_title1: "Model Upload Booster",
"available_check-in": "Durch Anmeldung erhalten",
checkin_card_date: "Holen Sie sich den Check-in vom {
    d
}. {
y
}.",
catalog_my_upload_refresh: "Die Verarbeitung des Modells dauert etwa 15 Minuten, Sie können die Modellliste manuell aktualisieren.",
aidesignerpg_roomview_button: "3D Ansicht",
ai_modeler_uploading: "KI-Modell wird generiert",
generate_3d_models: "3D-Modelle mit <span class='action'>{
    ai
}</span> generieren"
}
},
id_ID: {

    translation: {

        app: {

            title: "Direktori Lib"
        },
    entry: {

        drawRoom: "Gambar Denah",
        modelLibrary: "Model Library",
        merchant: "Perpustakaan Merek",
        enterprise: "Perpustakaan Bisnis",
        customed_render_enterprise: "Perpustakaan Bisnis",
        my: "Saya",
        material: "Perpustakaan Tekstur"
    },
search: {

    placeholder_1: "Cari di ",
    placeholder_2: "",
    delete: "Hapus",
    in: "Cari di",
    category_search: "Cari di kategori saat ini",
    category_search_modelLibrary: "",
    manual_selection: "Pemilihan kotak manual",
    no_relative_model: "Maaf, hasil tidak ditemukan! Berikut adalah rekomendasi populer, atau coba",
    hot_recommend_and_try: "Berikut adalah rekomendasi populer, atau coba",
    model_apply_tip: "Tidak ada model yang diinginkan?",
    model_apply_tip_1: "Tidak ada model yang diinginkan?",
    model_apply_tip_2: "Tidak dapat menemukan model yang diinginkan.",
    try: "Coba ",
    model_apply: "Daftar Sekarang",
    ba: "!",
    select_area_need_to_be_identified: "Silakan pilih area dalam gambar yang perlu diidentifikasi",
    confirm: "Konfirmasi",
    cancel: "Batal",
    please_input: "Silakan masukkan",
    placeholder: "Cari semua kategori",
    placeholder_local: "Cari kategori saat ini",
    picture: "Cari model dengan gambar yang diunggah",
    setting_ok: "Konfirmasi",
    modelID: "ID Model",
    hot_search: "Pencarian Populer",
    recent_search: "Pencarian Terkini",
    filter_suggest: "Filter Disarankan",
    search_suggest: "Kata Kunci Disarankan",
    search_suggest_count_1: "Kira-kira",
    search_suggest_count_2: "",
    category_suggest: "Kategori Disarankan",
    upper_limit_tip: "Hanya tampilkan hasil terbaru 100",
    default_add_to_fav: "Tambahkan produk ke folder favorit",
    search_res_empty: "Tidak ditemukan hasil",
    enterprise: "Perpustakaan Perusahaan",
    empty: "Tidak ada",
    modelLibrary: "Model Library",
    no_result_view_hint_1: "Tidak ada hasil untuk",
    no_result_view_hint_2: "",
    no_result_view_hint_3: "Coba ",
    no_result_view_hint_4: "Telusuri di Perpustakaan Model",
    tilelook_agent_search_placeholder: "Cari nama merek, koleksi atau produk"
},
product: {

    brand: "Merek",
    price: "Harga",
    size: "Ukuran:",
    brandName: "Seri Merek",
    skuCode: "Kode Barang",
    skuDetail: "Lihat Detail",
    aliModelId: "ID Model:",
    materialCode: "Kode Material",
    backend: "Kategori Belakang",
    largeViewAnimation: "Animasi",
    designerFavorite: "Favorit Desainer",
    editionsSelected: "Pilihan Editor",
    newProductModel: "Baru",
    paidModel: "Berbayar",
    pointModel: "Poin",
    unlockedModel: "Terbuka",
    stylerMember: "Gratis untuk Styler",
    multiFacet: "Butiran Batu Beragam",
    variousStyle: "Gaya Beragam",
    boutique: "Produk Baru Populer",
    parameter: "Parametrik",
    plugin_ex_material: "Multitekstur",
    customize: "Kustom",
    percent: "Bagi komisi",
    commission: "Perkiraan komisi",
    commissionTag: "komisi",
    supportSend: "Kirim Paket",
    detail: "Detail",
    coding: "Nomor",
    memo: "Catatan",
    indexingTitle: "Kategori:",
    tagTitle: "Label:",
    management: "Kelola",
    move: "Pindah",
    batch_action_limit_tip: "Pilih maks. 50 model",
    delete_fav: "Hapus Favorit",
    delete_fav_content: "Yakin hapus model terpilih dari koleksi?",
    commissionTip: "komisi",
    commissionProducts: "Barang Komisi",
    default: "standar",
    new: "baru",
    creationTime: "Waktu",
    offlineProductInfo: "Informasi Produk Offline",
    onlineProductInfo: "Informasi Produk Online",
    decorationType: "Model Barang:",
    productName: "Nama Barang:",
    decorationBrand: "Merk Barang:",
    decoGoodMarkNormal: "Paket Standar",
    decoGoodMarkUpgrade: "Paket Upgrade",
    salesPrice: "Harga Jual:",
    needUpdate: "needUpdate",
    spuCountText: "Model",
    propertyValue: "Nama Nilai Properti:"
},
catalog: {

    search: "Cari",
    expandAll: "Perluas Semua",
    foldAll: "Ciutkan Semua",
    all: "Semua",
    recent: "Terbaru",
    catalogSearch: "Pencarian Kategori",
    enterprise_model: "Model 3D",
    enterprise_material: "Model 2D",
    enterprise_package: "Paket",
    my_merchant: "Merek Saya",
    my_model_classify: "Klasifikasi Model",
    my_groups: "Grup Saya",
    fold: "Lipat",
    recovery_modal: "Pulihkan Model",
    activity: "Aktivitas",
    efficient_mode: "Cari Efisien",
    support_more_languages: "Dukung Bahasa Lebih Banyak",
    catalog_product_item_deleted: "Dihapus",
    catalog_product_item_inactive: "Tidak Tersedia",
    catalog_product_item_private: "Eksklusif",
    catalog_product_item_processing: "Sedang diproses...",
    catalog_product_item_render_processing: "Sedang render",
    catalog_large_view_render_processing: "Model sedang dirender dan dapat digunakan seperti biasa",
    catalog_product_item_auditFailed: "Audit Gagal",
    catalog_product_item_fileMissing: "File Hilang",
    catalog_cascader_default_name: "Silakan pilih",
    homepage_move_tip: "【专题】、【佣金模型库】、原【商家】、【活动】已 pindah ke sini!",
    independence_tip: "Modifikasi Kategori Model",
    more: "Lebih",
    upload_material: "Unggah Model/Tekstur",
    model: "Model",
    merchant: "Merek",
    topic: "Seri",
    specialTopic: "Topik Khusus",
    search_in_myfavorites: "Cari di 'Favorit Saya'",
    material: "material",
    "3d_model": "Model 3d",
    upload_model: "Unggah Model",
    upload_texture: "Unggah Tekstur",
    upload_tile: "Unggah Ubinn",
    leftPanel_recent_no_results: "Mulai desain! Item terbaru akan ditampilkan di sini.",
    catalog_fav_group_topic_batch_move: "Koleksi Massal",
    "catalog_model_topic_fav-popup-title": "Tercollect ke [My] katalog.",
    my_productpage_rename_success: "Berhasil diubah!",
    my_productpage_rename_fail: "Gagal mengubah.",
    sort_ent_create: "Waktu Unggah",
    sort_ent_modified: "Waktu Modifikasi",
    sort_ent_addtime: "Waktu Koleksi",
    filter_modelSize_new_tooltip: "Klik di sini untuk menyaring model berdasar ukuran",
    shrink_page_new_tooltip: "Klik di sini untuk foto model",
    search_more: "Filter lebih",
    filters: "Filter",
    model_package_desc_1: "Paket ini perlu dibuka dengan poin:",
    model_package_desc_2: "Model ini termasuk dalam koleksi berbayar di bawah ini:",
    model_package_name: "Model",
    model_package_view: "Lihat",
    model_package_Unlock: "Buka",
    clear_all: "Hapus semua",
    results: "Hasil"
},
independent: {

    panelTitle: "Ganti Panel",
    simply_independent_searchbox_placeholder: "Cari nama atau ID"
},
APlus: {

    info: "informasi"
},
noResult: {

    leftPanel_category_listview_default: "Anda belum mengumpulkan model ini~",
    plugin_catalog_diytiles_noresult: "Edit template ubin untuk membuat pola ubin pribadi.",
    plugin_catalog_diypictures_noresult: "Unggah file untuk menambahkan pola pribadi.",
    plugin_catalog_diy_noresult: "Tambahkan model khusus ke perpustakaan pribadi Anda melalui menu klik kanan atau panel properti untuk penggunaan masa depan",
    plugin_catalog_diyceilings_noresult: "Gunakan alat langit-langit khusus untuk mendesain langit-langit Anda, dan tambahkan ke langit-langit saya melalui menu klik kanan atau panel properti",
    plugin_catalog_diyfeaturewalls_noresult: "Gunakan alat dinding latar khusus untuk mendesain dinding latar Anda, dan tambahkan ke dinding latar saya melalui menu klik kanan atau panel properti",
    plugin_catalog_diyfloors_noresult: "Gunakan alat lantai khusus untuk mendesain lantai Anda, dan tambahkan ke lantai saya melalui menu klik kanan atau panel properti",
    plugin_catalog_diyfixedfurnitures_noresult: "Gunakan alat perabot tetap khusus untuk mendesain perabot tetap Anda, dan tambahkan ke perabot tetap saya melalui menu klik kanan atau panel properti",
    plugin_catalog_diyfurnitures_noresult: "Gunakan alat perabot acara khusus untuk mendesain perabot acara Anda, dan tambahkan ke perabot acara saya melalui menu klik kanan atau panel properti",
    plugin_catalog_diypersonalizedmodels_noresult: "Gunakan alat pemodelan khusus untuk mendesain model pribadi Anda, dan tambahkan ke perpustakaan Anda melalui menu klik kanan atau panel properti",
    plugin_catalog_uploadmodels_noresult: "Kunjungi halaman [My Models] untuk mengunggah model Anda",
    plugin_catalog_mygroups_noresult: "Tambahkan kombinasi model ke perpustakaan Anda."
},
reset: "Atur ulang",
confirm: "Konfirmasi",
sort: "Urutkan",
close: "Tutup",
modelupload_ctn16: "Unggah model gagal.",
modelupload_ctn21: "Memproses model...\n",
modelupload_ctn22: "Model Antre...",
qty_unlimited: "Tak terbatas",
plugin_render_exclusive: "Eksklusif",
booster_title1: "Model Upload Booster",
"available_check-in": "Dapat Diperoleh Melalui Presensi",
checkin_card_date: "Dapatkan tanda hadir tanggal {
    d
} bulan {
y
}.",
catalog_my_upload_refresh: "Pemrosesan model akan memakan waktu sekitar 15 menit, Anda dapat memperbarui daftar model secara manual",
aidesignerpg_roomview_button: "Tampilan 3D",
ai_modeler_uploading: "Menghasilkan model AI",
generate_3d_models: "Hasilkan model 3D yang didukung oleh <span class='action'>{
    ai
}</span>"
}
},
pl_PL: {

    translation: {

        app: {

            title: "Katalog Lib"
        },
    entry: {

        drawRoom: "Rysuj Plan",
        modelLibrary: "Biblioteka Modeli",
        merchant: "Biblioteka Marek",
        enterprise: "Biblioteka Przedsiębiorstwa",
        customed_render_enterprise: "Biblioteka Przedsiębiorstwa",
        my: "Moje",
        material: "Biblioteka Tekstur"
    },
search: {

    placeholder_1: "Szukaj w ",
    placeholder_2: "",
    delete: "Usuń",
    in: "Szukaj w",
    category_search: "Szukaj w bieżącej kategorii",
    category_search_modelLibrary: "",
    manual_selection: "Ręczny wybór",
    no_relative_model: "Niestety, brak wyników! Oto popularne rekomendacje lub spróbuj",
    hot_recommend_and_try: "Oto popularne rekomendacje lub spróbuj",
    model_apply_tip: "Brak odpowiednich modeli?",
    model_apply_tip_1: "Brak odpowiednich modeli?",
    model_apply_tip_2: "Nie można znaleźć odpowiednich modeli.",
    try: "Spróbuj ",
    model_apply: "Złóż podanie",
    ba: "!",
    select_area_need_to_be_identified: "Wybierz obszar do identyfikacji",
    confirm: "Potwierdź",
    cancel: "Anuluj",
    please_input: "Wpisz",
    placeholder: "Szukaj we wszystkich kategoriach",
    placeholder_local: "Szukaj w bieżącej kategorii",
    picture: "Szukaj modelu z załadowanym obrazem",
    setting_ok: "Potwierdź",
    modelID: "ID modelu",
    hot_search: "Popularne wyszukiwania",
    recent_search: "Ostatnie wyszukiwania",
    filter_suggest: "Sugerowane filtry",
    search_suggest: "Sugerowane słowa kluczowe",
    search_suggest_count_1: "Około",
    search_suggest_count_2: "",
    category_suggest: "Sugerowane kategorie",
    upper_limit_tip: "Wyświetlono tylko ostatnie 100 wyników",
    default_add_to_fav: "Dodaj produkt do ulubionych",
    search_res_empty: "Brak wyników",
    enterprise: "Biblioteka przedsiębiorstwa",
    empty: "Brak",
    modelLibrary: "Biblioteka modeli",
    no_result_view_hint_1: "Brak wyników dla",
    no_result_view_hint_2: "",
    no_result_view_hint_3: "Spróbuj",
    no_result_view_hint_4: "Szukaj w Bibliotece modeli",
    tilelook_agent_search_placeholder: "Szukaj nazwy marki, kolekcji lub produktu"
},
product: {

    brand: "Marka",
    price: "Cena",
    size: "Rozmiar:",
    brandName: "Seria marki",
    skuCode: "Kod produktu",
    skuDetail: "Szczegóły",
    aliModelId: "ID modelu:",
    materialCode: "Kod materiału",
    backend: "Kategoria zaplecza",
    largeViewAnimation: "Animacja",
    designerFavorite: "Ulubiony projektant",
    editionsSelected: "Wybór Redaktora",
    newProductModel: "Nowy",
    paidModel: "Płatny",
    pointModel: "Punktowy",
    unlockedModel: "Odblokowany",
    stylerMember: "Darmowe dla Stylera",
    multiFacet: "Zróżnicowany Kamień",
    variousStyle: "Wiele Stylów",
    boutique: "Nowości",
    parameter: "Parametryczny",
    plugin_ex_material: "Wielotekstura",
    customize: "Na zamówienie",
    percent: "Podzielony %",
    commission: "Szacunkowa prowizja",
    commissionTag: "prowizja",
    supportSend: "Wyślij pakiet",
    detail: "Szczegóły",
    coding: "Numer",
    memo: "Uwagi",
    indexingTitle: "Kategoria:",
    tagTitle: "Tag:",
    management: "Zarządzać",
    move: "Przenieś",
    batch_action_limit_tip: "Wybierz maksymalnie 50 modeli na raz",
    delete_fav: "Usuń ulubione",
    delete_fav_content: "Czy na pewno chcesz usunąć wybrany model z Twojej kolekcji?",
    commissionTip: "prowizja",
    commissionProducts: "Towary na zlecenie",
    default: "domyślny",
    new: "nowy",
    creationTime: "Czas",
    offlineProductInfo: "Informacje o produkcie offline",
    onlineProductInfo: "Informacje o produkcie online",
    decorationType: "Model produktu:",
    productName: "Nazwa produktu:",
    decorationBrand: "Marka produktu:",
    decoGoodMarkNormal: "Standardowy zestaw",
    decoGoodMarkUpgrade: "Ulepszony zestaw",
    salesPrice: "Cena sprzedaży:",
    needUpdate: "Potrzebna aktualizacja",
    spuCountText: "model",
    propertyValue: "Nazwa wartości właściwości:"
},
catalog: {

    search: "Szukaj",
    expandAll: "Rozwiń Wszystko",
    foldAll: "Zwiń Wszystko",
    all: "Wszystkie",
    recent: "Najnowsze",
    catalogSearch: "Wyszukiwanie kategorii",
    enterprise_model: "Model 3D",
    enterprise_material: "Model 2D",
    enterprise_package: "Pakiet",
    my_merchant: "Moja Marka",
    my_model_classify: "Klasyfikacja Modelu",
    my_groups: "Moje Grupy",
    fold: "Złożyć",
    recovery_modal: "Przywróć Model",
    activity: "Aktywność",
    efficient_mode: "Efektywne Szukanie",
    support_more_languages: "Obsługuje Więcej Języków",
    catalog_product_item_deleted: "Usunięto",
    catalog_product_item_inactive: "Niedostępny",
    catalog_product_item_private: "Ekskluzywny",
    catalog_product_item_processing: "Przetwarzanie...",
    catalog_product_item_render_processing: "Renderowanie",
    catalog_large_view_render_processing: "Model jest renderowany i może być normalnie używany",
    catalog_product_item_auditFailed: "Nieudana kontrola",
    catalog_product_item_fileMissing: "Brak pliku",
    catalog_cascader_default_name: "Proszę wybrać",
    homepage_move_tip: "【专题】、【佣金模型库】、原【商家】、【活动】przeniesione tutaj!",
    independence_tip: "Zmodyfikuj kategorię modelu",
    more: "Więcej",
    upload_material: "Prześlij modele/tekstury",
    model: "Model",
    merchant: "Marka",
    topic: "Seria",
    specialTopic: "Specjalny Temat",
    search_in_myfavorites: "Szukaj w 'Ulubionych'",
    material: "Materiał",
    "3d_model": "Model 3D",
    upload_model: "Prześlij Model",
    upload_texture: "Prześlij Teksturę",
    upload_tile: "Prześlij kafelek",
    leftPanel_recent_no_results: "Zacznij projektować! Ostatnio używane przedmioty będą wyświetlane tutaj.",
    catalog_fav_group_topic_batch_move: "Zbiorcze dodawanie",
    "catalog_model_topic_fav-popup-title": "Zgromadzone w [My] katalogu.",
    my_productpage_rename_success: "Zmiana nazwy przebiegła pomyślnie!",
    my_productpage_rename_fail: "Nie udało się zmienić nazwy.",
    sort_ent_create: "Czas przesyłania",
    sort_ent_modified: "Czas modyfikacji",
    sort_ent_addtime: "Czas gromadzenia",
    filter_modelSize_new_tooltip: "Kliknij tutaj, aby filtrować modele według rozmiaru",
    shrink_page_new_tooltip: "Kliknij tutaj, aby zobaczyć zdjęcia modeli",
    search_more: "Więcej filtrów",
    filters: "Filtry",
    model_package_desc_1: "Ten pakiet można odblokować za punkty:",
    model_package_desc_2: "Ten model należy do poniższej płatnej kolekcji:",
    model_package_name: "Modele",
    model_package_view: "Zobacz",
    model_package_Unlock: "Odblokuj",
    clear_all: "Wyczyść wszystko",
    results: "Wyniki"
},
independent: {

    panelTitle: "Zamień Panel",
    simply_independent_searchbox_placeholder: "Wyszukaj nazwę lub ID"
},
APlus: {

    info: "informacja"
},
noResult: {

    leftPanel_category_listview_default: "Nie kolekcjonowałeś jeszcze tego modelu~",
    plugin_catalog_diytiles_noresult: "Edytuj szablon kafelków, aby stworzyć własny wzór.",
    plugin_catalog_diypictures_noresult: "Prześlij plik, aby dodać własny wzór.",
    plugin_catalog_diy_noresult: "Dodaj model niestandardowy do swojej biblioteki z menu kontekstowego lub panelu właściwości.",
    plugin_catalog_diyceilings_noresult: "Projektuj sufit narzędziem niestandardowym i dodaj do mojego sufitu z menu kontekstowego lub panelu właściwości",
    plugin_catalog_diyfeaturewalls_noresult: "Projektuj ścianę tła narzędziem niestandardowym i dodaj do mojej ściany tła z menu kontekstowego lub panelu właściwości",
    plugin_catalog_diyfloors_noresult: "Projektuj podłogę narzędziem niestandardowym i dodaj do mojej podłogi z menu kontekstowego lub panelu właściwości",
    plugin_catalog_diyfixedfurnitures_noresult: "Projektuj meble stałe narzędziem niestandardowym i dodaj do moich mebli stałych z menu kontekstowego lub panelu właściwości",
    plugin_catalog_diyfurnitures_noresult: "Projektuj meble eventowe narzędziem niestandardowym i dodaj do moich mebli eventowych z menu kontekstowego lub panelu właściwości",
    plugin_catalog_diypersonalizedmodels_noresult: "Projektuj model niestandardowy narzędziem i dodaj do swojej biblioteki z menu kontekstowego lub panelu właściwości",
    plugin_catalog_uploadmodels_noresult: "Przejdź na stronę [Moje Modele], aby przesłać swoje modele",
    plugin_catalog_mygroups_noresult: "Dodaj kombinację modeli do swojej biblioteki."
},
reset: "Resetuj",
confirm: "Potwierdź",
sort: "Sortuj",
close: "Zamknij",
modelupload_ctn16: "Przesyłanie modelu nieudane.",
modelupload_ctn21: "Przetwarzanie modelu…",
modelupload_ctn22: "Model W Kolejce...",
qty_unlimited: "Nieograniczona",
plugin_render_exclusive: "Ekskluzywny",
booster_title1: "Przyspieszenie Wgrywania Modelu",
"available_check-in": "Dostępne przez zameldowanie",
checkin_card_date: "Zamelduj się w {
    d
} dniu {
y
} na nagrody.",
catalog_my_upload_refresh: "Przetwarzanie modelu zajmie około 15 minut, możesz ręcznie odświeżyć listę modeli",
aidesignerpg_roomview_button: "Widok 3D",
ai_modeler_uploading: "Generowanie modelu AI",
generate_3d_models: "Generuj modele 3D wspierane przez <span class='action'>{
    ai
}</span>"
}
},
ko_KR: {

    translation: {

        app: {

            title: "디렉토리 라이브러리"
        },
    entry: {

        drawRoom: "평면도",
        modelLibrary: "모델 라이브러리",
        merchant: "브랜드 라이브러리",
        enterprise: "엔터프라이즈 라이브러리",
        customed_render_enterprise: "엔터프라이즈 라이브러리",
        my: "나의",
        material: "텍스처 라이브러리"
    },
search: {

    placeholder_1: "검색 ",
    placeholder_2: "",
    delete: "삭제",
    in: "검색",
    category_search: "현재 카테고리 검색",
    category_search_modelLibrary: "",
    manual_selection: "수동 선택",
    no_relative_model: "결과 없음! 인기 추천을 확인하거나 다시 시도하세요.",
    hot_recommend_and_try: "인기 추천 및 재시도",
    model_apply_tip: "원하는 모델이 없나요?",
    model_apply_tip_1: "원하는 모델이 없나요?",
    model_apply_tip_2: "원하는 모델을 찾을 수 없습니다.",
    try: "시도",
    model_apply: "지금 신청",
    ba: "!",
    select_area_need_to_be_identified: "식별할 영역을 선택하세요",
    confirm: "확인",
    cancel: "취소",
    please_input: "입력하세요",
    placeholder: "모든 카테고리 검색",
    placeholder_local: "현재 카테고리 검색",
    picture: "업로드된 이미지로 모델 검색",
    setting_ok: "확인",
    modelID: "모델 ID",
    hot_search: "인기 검색어",
    recent_search: "최근 검색",
    filter_suggest: "추천 필터",
    search_suggest: "추천 키워드",
    search_suggest_count_1: "대략",
    search_suggest_count_2: "",
    category_suggest: "추천 카테고리",
    upper_limit_tip: "최근 100개 결과만 표시",
    default_add_to_fav: "즐겨찾기에 제품 추가하세요",
    search_res_empty: "결과 없음",
    enterprise: "엔터프라이즈 라이브러리",
    empty: "없음",
    modelLibrary: "모델 라이브러리",
    no_result_view_hint_1: "결과를 찾을 수 없습니다:",
    no_result_view_hint_2: "",
    no_result_view_hint_3: "다시 시도:",
    no_result_view_hint_4: "모델 라이브러리에서 검색",
    tilelook_agent_search_placeholder: "브랜드, 컬렉션 또는 제품 이름 검색"
},
product: {

    brand: "브랜드",
    price: "가격",
    size: "사이즈:",
    brandName: "브랜드 시리즈",
    skuCode: "상품 코드",
    skuDetail: "참조 정보",
    aliModelId: "모델 ID:",
    materialCode: "재료 코드",
    backend: "백스테이지 카테고리",
    largeViewAnimation: "애니메이션",
    designerFavorite: "디자이너의 즐겨찾기",
    editionsSelected: "편집추천",
    newProductModel: "신제품",
    paidModel: "유료",
    pointModel: "포인트",
    unlockedModel: "언락",
    stylerMember: "스타일러 무료",
    multiFacet: "다양한 스톤",
    variousStyle: "다양한 스타일",
    boutique: "인기 신제품",
    parameter: "파라메트릭",
    plugin_ex_material: "멀티텍스처",
    customize: "맞춤 제작",
    percent: "분할 커미션 비율",
    commission: "예상 커미션",
    commissionTag: "커미션",
    supportSend: "팩 보내기",
    detail: "세부 사항",
    coding: "번호",
    memo: "비고",
    indexingTitle: "카테고리:",
    tagTitle: "태그:",
    management: "관리",
    move: "이동",
    batch_action_limit_tip: "최대 50개 모델 선택",
    delete_fav: "즐겨찾기 삭제",
    delete_fav_content: "선택한 모델을 컬렉션에서 삭제하시겠습니까?",
    commissionTip: "수수료",
    commissionProducts: "위탁 상품",
    default: "기본",
    new: "새로운",
    creationTime: "시간",
    offlineProductInfo: "장비 제품 정보",
    onlineProductInfo: "온라인 제품 정보",
    decorationType: "제품 모델:",
    productName: "제품명:",
    decorationBrand: "제품 브랜드:",
    decoGoodMarkNormal: "표준 구성",
    decoGoodMarkUpgrade: "업그레이드 구성",
    salesPrice: "판매 가격:",
    needUpdate: "needUpdate",
    spuCountText: "스타일",
    propertyValue: "속성 이름:"
},
catalog: {

    search: "검색",
    expandAll: "전체 펼치기",
    foldAll: "전체 접기",
    all: "전체",
    recent: "최근",
    catalogSearch: "카테고리 검색",
    enterprise_model: "3D 모델",
    enterprise_material: "2D 모델",
    enterprise_package: "패키지",
    my_merchant: "내 브랜드",
    my_model_classify: "모델 분류",
    my_groups: "내 그룹",
    fold: "접기",
    recovery_modal: "모델 복원",
    activity: "활동",
    efficient_mode: "효율적 검색",
    support_more_languages: "검색어 다국어 지원",
    catalog_product_item_deleted: "삭제됨",
    catalog_product_item_inactive: "사용 불가",
    catalog_product_item_private: "독점",
    catalog_product_item_processing: "처리 중...",
    catalog_product_item_render_processing: "렌더링 중",
    catalog_large_view_render_processing: "모델이 렌더링 중이며 정상적으로 사용 가능",
    catalog_product_item_auditFailed: "심사 실패",
    catalog_product_item_fileMissing: "파일 누락",
    catalog_cascader_default_name: "선택해주세요",
    homepage_move_tip: "【주제】, 【수수료 모델】, 원【상인】, 【이벤트】가 여기로 옮겨졌어요!",
    independence_tip: "모델 카테고리 수정",
    more: "더보기",
    upload_material: "모델/질감 업로드",
    model: "모델",
    merchant: "브랜드",
    topic: "시리즈",
    specialTopic: "특집",
    search_in_myfavorites: "'나의 즐겨찾기' 검색",
    material: "재료",
    "3d_model": "3D 모델",
    upload_model: "모델 업로드",
    upload_texture: "질감 업로드",
    upload_tile: "타일 업로드",
    leftPanel_recent_no_results: "디자인을 시작하세요! 최근 사용한 항목이 여기에 표시됩니다.",
    catalog_fav_group_topic_batch_move: "일괄 수집",
    "catalog_model_topic_fav-popup-title": "[나의] 카탈로그에 수집됨.",
    my_productpage_rename_success: "이름 변경 성공!",
    my_productpage_rename_fail: "이름 변경 실패.",
    sort_ent_create: "업로드 시간",
    sort_ent_modified: "수정 시간",
    sort_ent_addtime: "수집 시간",
    filter_modelSize_new_tooltip: "모델 크기별로 필터링하려면 여기를 클릭하세요.",
    shrink_page_new_tooltip: "모델 사진 보기 클릭",
    search_more: "더 많은 필터",
    filters: "필터",
    model_package_desc_1: "이 패키지는 포인트로 잠금 해제 필요:",
    model_package_desc_2: "이 모델은 아래 유료 컬렉션에 속해 있습니다:",
    model_package_name: "모델",
    model_package_view: "보기",
    model_package_Unlock: "잠금 해제",
    clear_all: "모두 지우기",
    results: "결과"
},
independent: {

    panelTitle: "패널 교체",
    simply_independent_searchbox_placeholder: "이름 또는 ID 검색"
},
APlus: {

    info: "정보"
},
noResult: {

    leftPanel_category_listview_default: "이 모델을 아직 수집하지 않았습니다~",
    plugin_catalog_diytiles_noresult: "타일 템플릿을 편집하여 개인 타일 패턴을 만드세요.",
    plugin_catalog_diypictures_noresult: "파일을 업로드하여 개인 패턴을 추가하세요.",
    plugin_catalog_diy_noresult: "맞춤형 모델을 우클릭 메뉴나 속성 패널을 통해 자신의 라이브러리에 추가할 수 있습니다.",
    plugin_catalog_diyceilings_noresult: "맞춤 천장 도구를 사용하여 천장을 설계하고, 우클릭 메뉴나 속성 패널을 통해 내 천장에 추가하세요.",
    plugin_catalog_diyfeaturewalls_noresult: "맞춤 배경 벽 도구로 배경 벽을 디자인하고, 우클릭 메뉴나 속성 패널을 통해 내 배경 벽에 추가하세요.",
    plugin_catalog_diyfloors_noresult: "맞춤 바닥 도구를 사용하여 바닥을 설계하고, 우클릭 메뉴나 속성 패널을 통해 내 바닥에 추가하세요.",
    plugin_catalog_diyfixedfurnitures_noresult: "맞춤 고정 가구 도구로 고정 가구를 디자인하고, 우클릭 메뉴나 속성 패널을 통해 내 고정 가구에 추가하세요.",
    plugin_catalog_diyfurnitures_noresult: "맞춤 행사 가구 도구로 행사 가구를 디자인하고, 우클릭 메뉴나 속성 패널을 통해 내 행사 가구에 추가하세요.",
    plugin_catalog_diypersonalizedmodels_noresult: "맞춤 모델링 도구로 개인화된 모델을 디자인하고, 우클릭 메뉴나 속성 패널을 통해 자신의 라이브러리에 추가하세요.",
    plugin_catalog_uploadmodels_noresult: "[나의 모델] 페이지로 가서 모델을 업로드하세요",
    plugin_catalog_mygroups_noresult: "나만의 라이브러리에 모델 조합을 추가하세요."
},
reset: "리셋",
confirm: "확인",
sort: "정렬",
close: "닫기",
modelupload_ctn16: "모델 업로드 실패.",
modelupload_ctn21: "모델 처리 중…",
modelupload_ctn22: "모델 대기중...",
qty_unlimited: "무제한",
plugin_render_exclusive: "독점",
booster_title1: "모델 업로드 부스터",
"available_check-in": "체크인 가능",
checkin_card_date: "Check-in on {
    d
}th day of {
y
} for rewards.",
catalog_my_upload_refresh: "모델 처리는 약 15분이 걸립니다. 모델 목록을 수동으로 새로 고칠 수 있습니다.",
aidesignerpg_roomview_button: "3D 보기",
ai_modeler_uploading: "AI 생성 중",
generate_3d_models: "<span class='action'>{
    ai
}</span> を使用して 3D モデルを生成"
}
}
},
wa = function() {

    function e() {
    }
return e.init = function(e, t) {

    this.pagehandler = xa.getInstance(),
    this.eventBus = Ae.getInstance(),
    this.pagehandler.init(e, t),
    le.setGoodsConfig(),
    o.A.init({

        resources: ya,
        lng: se.getLang(),
        fallbackLng: "zh_CN",
        load: "currentOnly",
        keySeparator: ".",
        interpolation: {

            escapeValue: !1
        }
}, (function(e) {

e  &&  console.warn("failed to init translations: " + e)
}))
},
e.setAppConfig = function(e, t, n) {

    void 0   == =  n  &&  (n = "zh_CN"),
    se.mergeAppConfig(e, t),
    se.setLang(n),
    o.A.changeLanguage(n)
},
e.setCustomCatalogManager = function(e) {

    var t;
    null   == =  (t = this.pagehandler)  ||  void 0   == =  t  ||  t.setCustomCatalogManager(e)
},
e.registerPageMap = function(e, t) {

    var n;
    null   == =  (n = this.pagehandler)  ||  void 0   == =  n  ||  n.registerPageMap(e, t)
},
e.registerInternalPageMap = function(e, t) {

    var n;
    null   == =  (n = this.pagehandler)  ||  void 0   == =  n  ||  n.registerInternalPageMap(e, t)
},
e.getDefaultProductPage = function(e) {

    var t;
    return null   == =  (t = this.pagehandler)  ||  void 0   == =  t ? void 0 : t.getPageByType(D.ProductPage, e)
},
e.getDefaultPage = function(e, t) {

    var n;
    return null   == =  (n = this.pagehandler)  ||  void 0   == =  n ? void 0 : n.getPageByType(e, t)
},
e.registerProductItem = function(e, t) {

    var n;
    null   == =  (n = this.pagehandler)  ||  void 0   == =  n  ||  n.setProductItem(e, t)
},
e.needRecover = function(e) {

    this.recover = e
},
e.showCatalog = function(e, t, n, o) {

    var a;
    null   == =  (a = this.pagehandler)  ||  void 0   == =  a  ||  a.showCatalog(e, t, n, this.recover, o)
},
e.hideCatalog = function(e) {

    var t;
    e  &&  (this.eventBus.clear(), null   == =  (t = this.pagehandler)  ||  void 0   == =  t  ||  t.unmountComponent(e))
},
e.showIndependentPanel = function(e, t, n, o, a) {

    this.pagehandler.showIndependentPanel(e, t, n, o, a)
},
e.showEnginePMPanel = function(e, t, n) {

    this.pagehandler.showEnginePMPanel(e, t, n)
},
e.closeIndependentPanel = function(e) {

    var t,
    n;
    e  &&  (null   == =  (t = this.pagehandler)  ||  void 0   == =  t  ||  t.unmountComponent(e), null   == =  (n = this.pagehandler)  ||  void 0   == =  n  ||  n.isIndependentMode(!1))
},
e.getUtils = function() {

    var e;
    return (null   == =  (e = this.pagehandler)  ||  void 0   == =  e ? void 0 : e.CatalogManager.Utils)  ||  {
    }
},
e.signalToCatalog = function(e, t) {

    this.eventBus.trigger(e, t)
},
e.showPageByCategoryId = function(e) {

    this.eventBus.trigger(ge.showPageById, e)
},
e.getMenuData = function() {

    var e;
    return null   == =  (e = this.pagehandler)  ||  void 0   == =  e ? void 0 : e.getMenuData()
},
e.setLang = function(e) {

    se.setLang(e)
},
e.getLang = function() {

    return se.getLang()
},
e.setEditModel = function(e) {

    var t;
    null   == =  (t = this.pagehandler)  ||  void 0   == =  t  ||  t.setEditModel(e),
    this.eventBus.trigger(ge.editModel, {

        model: e
    })
},
e.enableExpandModel = function(e, t) {

    var n;
    void 0   == =  t  &&  (t = !0),
    null   == =  (n = this.pagehandler)  ||  void 0   == =  n  ||  n.setExpandModel(e),
    t  &&  this.eventBus.trigger(ge.showPage, {

        isShow: e
    })
},
Object.defineProperty(e, "curExpandModel", {

    get: function() {

        return this.pagehandler.curExpandModel
    },
enumerable: !1,
configurable: !0
}),
e.getCategoryConfig = function(e) {

    return this.pagehandler.getCategoryConfig(e)
},
e.registerCategoryConfig = function(e, t) {

    this.pagehandler.registerCategoryConfig(e, t)
},
e.recover = !1,
e
}(),
ba = Object.freeze({

    __proto__: null,
    Manager: wa,
    get PageType() {

        return D
    },
get TabsType() {

    return R
},
Interface: Pe,
ProductItemContainer: Xt,
IconfontView: ne,
IconfontRadiusView: oe,
InfiniteLoaderContainer: ct,
BackHeader: ae,
SearchBox: ke,
CatalogFilter: Mn,
ProductDatabase: we,
FilterContainer: tt,
FilterOption: function(e) {

    var t = e.showFilterItem,
    n = e.handleSearchPanelItemClick,
    o = e.handleFilterOptionHover,
    a = e.isHovered,
    r = e.selectedItem,
    c = e.className,
    l = void 0   == =  c ? "" : c,
    d = e.filterItemSize,
    g = t.id,
    u = t.name,
    p = t.values,
    h = V((0, i.useState)(!1), 2),
    f = h[0],
    m = h[1],
    v = V((0, i.useState)((null  ==  r ? void 0 : r.name)  ||  u), 2),
    E = v[0],
    x = v[1];
    (0, i.useEffect)((function() {

        x((null  ==  r ? void 0 : r.name)  ||  u)
    }), [null  ==  r ? void 0 : r.name]);
var y, w, b, _, C = !!r,
A = (0, i.useRef)(null),
S = t  &&  a  &&  f  &&  p  &&  0  ! ==   p.length,
P = S ? (b = "large"   == =  d ? 372 : -12, _ = w = ((null  ==  (y = A.current) ? void 0 : y.offsetLeft)  ||  0) + ((null  ==  y ? void 0 : y.offsetWidth)  ||  0) / 2 - 140, w  <=  -12 ? _ = -12 : w  >=  b  &&  (_ = b), {

    left: _
}) : {
};
return s().createElement("div", {

    className: "hsc-filter-option " + l,
    ref: A
}, s().createElement(Je, {

key: g,
text: E,
item: t,
handleMouseEnter: function(e) {

    m(!0), o(e.id)
},
onItemClick: function() {

    C  &&  (x(u), n(g))
},
isSelected: C,
showSuffix: !0,
showColor: "colorBlock"   == =  g,
filterItemSize: d,
disable: !C  &&  0   == =  (null  ==  p ? void 0 : p.length)
}), S  &&  s().createElement("div", {

className: "hsc-filter-option-panel",
style: P
}, s().createElement(je, {

filterItem: t,
onItemClick: function(e) {

    x((null  ==  e ? void 0 : e.name)  ||  u), n(g, e), m(!1)
},
enableSearch: "colorBlock"  ! ==   g,
values: null  ==  t ? void 0 : t.values
})))
},
ShopCard: Cn,
get EventBusType() {

    return ge
},
PageTitle: Ve,
LargeViewContainer: Ht,
PageController: Vn,
Loading: it,
ProcessingProductItem: Yt,
ProductPageContainer: fn,
enterpriseFiltersQueryParams: We,
DefaultPageContainer: Go,
NoResultView: rt
})
}
