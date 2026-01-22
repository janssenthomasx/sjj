/**
 * Module: module_464408
 * Original ID: 464408
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.placeAccessoriesInWardrobes = function(e) {

    var t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1],
    n = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2];
    if (t) {

        var a = HSApp.App.getApp(),
        r = a.selectionManager.selected();
        a.selectionManager.unselect(r);
        var l = a.cmdManager,
        g = l.createCommand("hsw.plugin.customizedcabinet.CmdEmptyAccessories", [e]);
        l.execute(g),
        y = []
    }
return function() {

    var e = (0, i.default)(o.default.mark((function e(t, n) {

        var a, i, r, l, s, d, g, f, h = arguments;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                a = h.length > 2  &&  void 0  ! ==   h[2] ? h[2] : 20, i = !(h.length > 3  &&  void 0  ! ==   h[3])  ||  h[3], [], r = [], l = n[t], s = p(l), e.prev = 1, g = o.default.mark((function e() {

                    var t, n, l, s, p, g, f, h, m, y, C;
                    return o.default.wrap((function(e) {

                        for (;;) switch (e.prev = e.next) {

                            case 0:
                            if (t = d.value, n = t.label, l = t.tag, s = t.allowMutiple, p = void 0, void 0  ! ==   l  &&  !i) {

                                e.next = 1;
                                break
                            }
                        p = t.defaultItems, e.next = 4;
                        break;
                        case 1:
                        if (!_.has(l)) {

                            e.next = 2;
                            break
                        }
                    p = _.get(l), e.next = 4;
                    break;
                    case 2:
                    return e.next = 3, u.default.getProductsByTag(l);
                    case 3:
                    (g = e.sent)  &&  g.items  &&  g.length ? (f = g.items.map((function(e, t, n) {

                        return e.id
                    })), _.set(l, f), p = f) : p = t.defaultItems;
                case 4:
                if (h = (0, c.createArrayByRandomSelection)(p, a), !((m = h.filter((function(e, t, n) {

                    return !v.has(e)
                }))).length > 0)) {

                e.next = 6;
                break
            }
        return y = HSApp.App.getApp().catalogManager, e.next = 5, y.getProductsBySeekIds(m);
        case 5:
        C = e.sent, Object.keys(C).forEach((function(e) {

            v.set(e, C[e])
        }));
    case 6:
    r.push({

        label: n,
        tag: l,
        allowMutiple: s,
        items: h,
        metas: []
    });
case 7:
case "end":
return e.stop()
}
}), e)
})), s.s();
case 2:
if ((d = s.n()).done) {

    e.next = 4;
    break
}
return e.delegateYield(g(), "t0", 3);
case 3:
e.next = 2;
break;
case 4:
e.next = 6;
break;
case 5:
e.prev = 5, f = e.catch(1), s.e(f);
case 6:
return e.prev = 6, s.f(), e.finish(6);
case 7:
return e.abrupt("return", r);
case 8:
case "end":
return e.stop()
}
}), e, null, [
[1, 5, 6, 7]
])
})));
return function(t, n) {

    return e.apply(this, arguments)
}
}()("wardrobes", R, 30, n).then((function(t) {

! function(e, t) {

    var n = [],
    a = [];
    HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

        t  &&  !HSCore.Util.Room.isEntityInRoom(e, t)  ||  (e.contentType.isTypeOf(C) ? n.push(e) : e.contentType.isTypeOf(S)  &&  a.push(e))
    }));
var o, i = void 0,
r = void 0,
l = p(e);
try {

    for (l.s(); !(o = l.n()).done;) {

        var u = o.value,
        g = new k(u.items);
        u.seekIdsQueue = g, "high"   == =  u.label ? i = u : "normal"   == =  u.label  &&  (r = u)
    }
} catch (e) {

l.e(e)
} finally {

l.f()
}
a.length > 0  &&  (! function(e, t) {

    e.forEach((function(e) {

        (e.contentType.isTypeOf(w) ? P(e) : s.default.getRegions(e)).forEach((function(n) {

            n.regionType = I.HIGH, D(e, n, t)
        }))
}))
}(a, i), i.seekIdsCycleQueue = r.seekIdsCycleQueue);
! function(e, t) {

    e.forEach((function(e) {

        var n = void 0;
        n = e.contentType.isTypeOf(b) ? P(e) : e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.WardrobeFrame) ? s.default.getRegionsOfWardrobeFrame(e) : s.default.getRegions(e),
        function(e, t) {

            if (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.BaseArcCornerWardrobe)) t.forEach((function(e) {

                e.regionType = I.OPEN
            }));
        else {

            var n = [],
            a = [];
            Object.values(e.contents).forEach((function(e) {

                e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.AdaptivePantsDrawer)  &&  a.push(e), e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ClothesRail)  &&  n.push(e)
            })), Object.values(e.children).forEach((function(e) {

            e instanceof HSCore.Model.PContent  &&  e.localId.match("rail") ? n.push(e) : e instanceof HSCore.Model.PAssembly  &&  Object.values(e.contents).forEach((function(e) {

                e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ClothesRail)  &&  n.push(e)
            }))
    }));
for (var o = (0, d.getParamDrawersInCabinet)(e), i = -1, r = -1, l = 0, s = 0; s < t.length; s++) {

    var c = I.NORMAL;
    t[s].height  >=  .1  &&  (i < 0 ? (i = t[s].bottom, c = I.LOW, l = s) : HSCore.Util.Math.nearlyEquals(i, t[s].bottom)  &&  (c = I.LOW, l = s)), t[s].regionType = c
}
for (var u = e.ZLength / 2, g = t.length - 1; g > l; g--) t[g].height  >=  .1  &&  t[g].bottom > u  &&  (r < 0 ? (r = t[g].bottom, t[g].regionType = I.HIGH) : HSCore.Util.Math.nearlyEquals(r, t[g].bottom)  &&  (t[g].regionType = I.HIGH));
if (t.forEach((function(t) {

    t.regionType  ||  (t.regionType = I.NORMAL);
    var i = n.find((function(n) {

        var a = {

            x: n.x,
            y: n.y,
            z: n.z
        },
    o = n instanceof HSCore.Model.PContent ? a : (0, d.convert2Local)(a, e);
    return o.x > t.left  &&  o.x < t.right  &&  o.z > t.bottom  &&  o.z < t.top
})),
r = a.find((function(n) {

    var a = (0, d.convert2Local)({

        x: n.x,
        y: n.y,
        z: n.z
    }, e);
return a.x > t.left  &&  a.x < t.right  &&  a.z > t.bottom  &&  a.z < t.top
}));
if (i) t.regionType = I.CLOTHESRAIL, t.clothesRail = i;
else if (r) t.regionType = I.PANTSDRAWER, t.pantsDrawer = r;
else {

    var l = o.filter((function(e) {

        return e.x > t.left  &&  e.x < t.right  &&  e.z > t.bottom  &&  e.z < t.top
    }));
if (l.length > 0) {

    var s, c = 100,
    u = p(l);
    try {

        for (u.s(); !(s = u.n()).done;) {

            var g = s.value;
            g.z < c  &&  (c = g.z)
        }
} catch (e) {

u.e(e)
} finally {

u.f()
}
t.top = c
}
}
})), !e.contentType.isTypeOf(b)) {

var f = (0, d.getSwingDoorInCabinet)(e);
if (f.length > 0) {

    var h = [];
    f.forEach((function(e) {

        var t = {

            x: e.x,
            y: e.y,
            z: e.z
        },
    n = {

        left: t.x - e.XLength / 2,
        right: t.x + e.XLength / 2,
        top: t.z + e.ZLength,
        bottom: t.z
    };
h.push(n)
})), t.forEach((function(e) {

var t = {

    x: (e.left + e.right) / 2,
    z: (e.bottom + e.top) / 2
};
h.find((function(e) {

    return t.x > e.left  &&  t.x < e.right  &&  t.z > e.bottom  &&  t.z < e.top
}))  ||  (e.regionType = I.OPEN)
}))
}
}
}
}(e, n);
for (var a = function() {

    var a = n[o],
    i = t.find((function(e) {

        return e.label   == =  a.regionType
    }));
a.regionType   == =  I.CLOTHESRAIL ? function(e, t, n) {

    var a = t.clothesRail,
    o = {

        x: a.x,
        y: a.y,
        z: a.z
    },
i = a instanceof HSCore.Model.PContent ? o : (0, d.convert2Local)(o, e);
t.top = Math.min(t.top, i.z + a.ZLength);
var r = t.width,
l = Math.max(1, Math.floor(r / m)),
s = H(r, t.depth, t.height, l, n);
s.sort((function(e, t) {

    return t.XLength - e.XLength
}));
for (var u = 0, p = 0, g = 0; g < s.length  &&  u + s[g].XLength < r; g++) u  +=  s[g].XLength, p++;
p > 1  &&  E(s = s.slice(0, p));
for (var f = 0, h = 0; h < p; h++) {

    var _ = s[h],
    v = i.y,
    C = i.z - _.ZLength + 2 * a.ZLength / 3,
    b = s[h].XLength / u * r,
    S = t.left + f;
    f  +=  b;
    var w = {

        x: (S + (t.left + f)) / 2,
        y: v,
        z: C
    },
I = (0, d.convert2Model)(w, e),
M = (0, c.addProduct)(_, I, e.rotation, a);
void 0  ! ==   M  &&  y.push(M)
}
}(e, a, i) : a.regionType   == =  I.PANTSDRAWER ? function(e, t, n) {

t.pantsDrawer
}(0, a) : D(e, a, i)
}, o = 0; o < n.length; o++) a()
}))
}(n, e)
}(t, e)
}))
};
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(79148)),
c = n(344776),
d = n(496933),
u = a(n(169096));

function p(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return g(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? g(e, t) : void 0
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

function g(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
var f = .08,
h = .45,
m = .2,
y = [],
_ = new Map,
v = new Map,
C = [HSCatalog.ContentTypeEnum.BaseWardrobe,
    HSCatalog.ContentTypeEnum.BaseCornerWardrobe,
    HSCatalog.ContentTypeEnum.BaseArcCornerWardrobe,
    HSCatalog.ContentTypeEnum.WardrobeFrame],
b = [HSCatalog.ContentTypeEnum.BaseCornerWardrobe,
    HSCatalog.ContentTypeEnum.BaseArcCornerWardrobe],
S = HSCatalog.ContentTypeEnum.ext_TopWardrobe.slice(),
w = [HSCatalog.ContentTypeEnum.TopCornerWardrobe,
    HSCatalog.ContentTypeEnum.TopArcCornerWardrobe],
I = {

    NORMAL: "normal",
    OPEN: "open",
    LOW: "low",
    HIGH: "high",
    PANTSDRAWER: "pantsdrawer",
    CLOTHESRAIL: "clothesrail"
},
M = ["id_cabinet_std_3",
    "id_wardrobe_std_6",
    "id_wardrobe_ymj_top_05",
    "id_wardrobe_ymj_top_06",
    "id_wardrobe_ymj_05",
    "id_wardrobe_ymj_06"],
A = ["id_wardrobe_std_7",
    "id_wardrobe_std_8",
    "id_wardrobe_ymj_top_01",
    "id_wardrobe_ymj_top_02",
    "id_wardrobe_ymj_01",
    "id_wardrobe_ymj_02"],
T = ["id_wardrobe_ymj_top_03",
    "id_wardrobe_ymj_top_04",
    "id_wardrobe_ymj_03",
    "id_wardrobe_ymj_04"];

function x(e, t) {

    if (!(e instanceof HSCore.Model.PAssembly)) return !1;
    var n = e.getTopPAssembly();
    if (n  &&  n.metadata  &&  n.metadata.userFreeData) {

        var a = n.metadata.userFreeData;
        return -1  ! ==   t.indexOf(a.localId)
    }
return !1
}

function E(e) {

    e.sort((function() {

        return Math.random() - .5
    }))
}
var k = function() {

    return (0, l.default)((function e(t) {

        (0, r.default)(this, e), this._internalArray = t.slice(), E(this._internalArray), this.length = this._internalArray.length, this._currentIndex = 0
    }), [{

        key: "dequeue",
        value: function() {

            var e = this._internalArray[this._currentIndex++];
            return this._currentIndex = this._currentIndex % this.length, e
        }
}])
}();

function P(e) {

    var t = [],
    n = s.default.getRegionsOfCornerCabinets(e);
    e.contentType.isTypeOf(b);
    if (e.contentType.isTypeOf([HSCatalog.ContentTypeEnum.BaseArcCornerWardrobe, HSCatalog.ContentTypeEnum.TopArcCornerWardrobe])) {

        var a = e.states.ID_circle_r.value;
        n.forEach((function(e) {

            e.front  +=  2 * a / 3, e.regionType = I.OPEN, t = n
        }))
} else if (x(e, M)) {

var o = function(e) {

    for (var t = (0, d.getProfile)(e, !1).map((function(t) {

        return (0, d.convert2Local)(t, e)
    })), n = [], a = 0; a < t.length - 1; a++) HSCore.Util.Math.nearlyEquals(t[a].x, t[a + 1].x)  ||  HSCore.Util.Math.nearlyEquals(t[a].y, t[a + 1].y)  ||  n.push({

    slopeStart: t[a],
    slopeEnd: t[a + 1]
});
return n.length > 0 ? n[0] : void 0
}(e);
if (o) {

    var i = o.slopeStart,
    r = o.slopeEnd;
    n.forEach((function(e) {

        var n = e.clone();
        e.front = i.y, n.back = i.y, n.left = r.x, t.push(e, n)
    }))
}
} else if (function(e) {

return x(e, A)
}(e)  ||  function(e) {

return x(e, T)
}(e)) {

var l = function(e) {

    for (var t = (0, d.getProfile)(e, !1).map((function(t) {

        return (0, d.convert2Local)(t, e)
    })), n = void 0, a = 100, o = 1; o < t.length - 1; o++) {

    var i = HSCore.Util.Math.Vec2.distance(t[o], {

        x: 0,
        y: 0
    });
i < a  &&  (a = i, n = t[o])
}
return n
}(e);
l  &&  n.forEach((function(e) {

    var n = e.clone();
    e.front = l.y, n.back = l.y, n.left = l.x, t.push(e, n)
}))
}
return t
}

function H(e, t, n, a, o) {

    for (var i = [], r = o.seekIdsQueue, l = 0, s = r.length, c = 0; c < a  &&  l < s;) {

        var d = r.dequeue(),
        u = v.get(d);
        u  &&  (!e  ||  e > u.XLength)  &&  (!t  ||  t > u.YLength)  &&  (!n  ||  n > u.ZLength)  &&  (i.push(u), c++),
        l++
    }
return i
}

function D(e, t, n) {

    var a = t.width,
    o = t.depth,
    i = t.height;
    if (!(a < .1  ||  o < .1  ||  i < .1)) {

        for (var r = Math.max(1, Math.floor(a / h)), l = H(t.width, t.depth, t.height, r, n), s = 0, u = 0, p = 0; p < l.length  &&  s + l[p].XLength < a; p++) s  +=  l[p].XLength,
        u++;
        for (var g = 0, m = 0; m < u; m++) {

            var _ = l[m],
            v = o / 2 - _.YLength / 2 > f ? f + _.YLength / 2 - o / 2 : 0;
            v  +=  (t.front + t.back) / 2;
            var C = l[m].XLength / s * a,
            b = t.left + g;
            g  +=  C;
            var S = {

                x: (b + (t.left + g)) / 2,
                y: v,
                z: t.z
            },
        w = (0, d.convert2Model)(S, e),
        I = (0, c.addProduct)(_, w, e.rotation);
        void 0  ! ==   I  &&  y.push(I)
    }
}
}
var R = {

    wardrobes: [{

            label: "normal",
            allowMutiple: !0,
            items: [],
            defaultItems: ["e888199b-7663-41a0-8384-81b5aefa7bd1",
                "c17aa2e4-30f4-482a-badc-1c04309e487b",
                "ace6a4a6-7480-4c98-a36a-e5cea1efd61c",
                "8eb65c04-8649-4629-ad5e-8a6a6b65a950",
                "8c33fe46-ab40-42b7-a1a0-f142a1042b67",
                "a180c63b-e342-4b9f-a8a0-a99ee6a8905b",
                "847fe1c7-54e9-4e6f-b97a-718ce7a6062a",
                "bfe63eeb-40e4-404c-82ad-dc863d373abf",
                "ce17796d-d8a9-49fb-9b96-409595879290",
                "7fd8edd4-dc81-44e4-a533-986a61956be0",
                "70bf5c41-4917-4232-a5f0-38e06b8800bb",
                "f6f1f9a1-7c71-4d80-b0b2-27c2877faef2",
                "576fa58f-0095-4ad4-89d8-bcaaa5676619",
                "ef162105-532e-4592-8496-d168717172b2",
                "eeaee954-ab0a-49cf-ab01-032c81730df3",
                "c8397280-bc41-4dc2-a5f2-3996c96394fb",
                "bb0942e7-0c71-490f-b833-72246956a76a",
                "b582d8b3-eda4-4b44-b63f-915e49459745",
                "b3591130-2ff3-4026-a9b6-cf54ae3ac8d7",
                "aa8e5dc9-69a1-441b-9758-7505fdda9e82",
                "8a05ec8a-7fe2-4e91-adf9-7c88edc3389b",
                "766186c9-1371-4dff-acb7-2147942539ea",
                "3eb5b6e5-8ab7-4728-99df-ac9259c2190f",
                "248a9c9b-a9c0-4246-9afe-1c0c7e3ec9c5",
                "3987aca2-12d2-4d3c-914b-a88249e7e7c5",
                "5fc6fae9-61ca-4908-939a-83e90071e649",
                "92d14a6d-1ed4-4a7a-8332-31883f3f5d8f",
                "b74a2a31-836d-4583-a232-2f32a9441328",
                "2ccc9aee-0c65-443e-bb8e-915cea7ba0ef",
                "ac921f94-d5b1-4c35-899c-0835bc17881c",
                "47376b3e-64a5-43d1-8c8a-3da706e45921",
                "c31d16dc-9344-42b7-9fac-ab97e67ab7aa"]
        },
    {

        label: "clothesrail",
        allowMutiple: !1,
        items: [],
        defaultItems: ["ff52e507-33cb-4199-a864-a9b8b1343e1c",
            "efc18325-399f-4146-b9b8-ca39eca15f80",
            "d80e67a0-46f9-4430-8731-de34372f0f32",
            "bbf5c54b-becb-43c5-a89f-dae367081dfa",
            "b6f7e1fa-7dcd-490f-8e5d-018b04dc5b83",
            "90eeae63-633a-4f2d-9392-302d50f5e3f4",
            "8bec3197-805a-41b9-a0a5-7bd8a69c337e",
            "81f5b432-2e43-4a46-bc57-ec477ad775ff",
            "56ee3826-4e0e-4eaa-8136-92360d074407",
            "1a9cca4a-4c74-4bc8-847b-8d570cbaf7a8",
            "12cf4c2c-df3d-4dd9-ae17-0869aee7e792",
            "c33474b9-e1a1-4fdd-a348-c068404e7cd8",
            "07235c6d-b008-4d0b-91df-568ee04ec941",
            "fee4511e-e2c2-4986-88f1-25468c0188ec",
            "e74e69cb-a4ae-4af2-ae7d-ab9ac1c6d41b",
            "d683a31a-32e3-46bc-9279-600e62bd597d",
            "bd12f19a-1766-4f17-b390-4e70abbab271",
            "b8029a94-2071-4b02-8544-cd78048748c7",
            "945b2a1f-a25f-4003-a34e-3528c70a2762",
            "8c577dfe-1733-4f0c-9dfc-974efa7c8f0d",
            "8619e513-3c01-41c1-8976-20f78ed6ab86",
            "593dbda9-35df-438a-87d3-57c95bde8fc0",
            "4a0870b8-0805-4fd7-afa0-c38f8fa4f133",
            "154dda75-1d38-455a-9a6a-1b2e84a76039",
            "026b61e9-0de3-4a10-9021-dc56d02c307c",
            "a85aafcd-6819-4de6-a9ab-a6a0cfe91788",
            "234adaec-b799-4bb2-8a7c-dd9a90bd9c8e",
            "305cfc1e-c065-4e2f-8e99-eea807433bb6",
            "24a80a83-0834-4dbe-ae6a-def76b292c62",
            "02339607-0682-4180-8daa-6a00a35d47c0"]
    },
{

    label: "pantsdrawer",
    allowMutiple: !1,
    items: [],
    defaultItems: ["58538e02-4c01-4382-8173-14b36b91f025",
        "578f8b13-a8ed-42ad-a533-ef4cafc06e23",
        "8f420a53-d260-4d04-ae3e-73292801297e"]
},
{

    label: "open",
    allowMutiple: !1,
    items: [],
    defaultItems: ["e00b1094-0c6c-48d8-8c18-0015957ba1e8",
        "7531c779-21a6-4993-829b-20af33500c3b",
        "cc1eedc5-1842-4ec0-832b-afdd8d87e746",
        "b7be3f5b-d338-4a0f-b1fb-15a1422ffb9a",
        "718e80a2-2ca9-4c17-8966-3bbe4af85944",
        "aa8e5dc9-69a1-441b-9758-7505fdda9e82",
        "051077c8-b93e-4755-a180-d48ebfd47cbc",
        "c01f8062-ba32-462f-acef-5825c19f6735",
        "933fce3a-3b2d-450c-9c92-779ec3f9439b",
        "80c038a4-126a-46b0-8c9a-4cb10f234cec",
        "f1897e8b-345d-42a1-bd8c-309e76b861e1",
        "ff5e3f59-4933-4824-ad85-53c8f6f20814",
        "a36097fa-c77f-4485-b9bf-353e9cee73cb",
        "53d22255-5b8e-4fae-b9df-b0166a052824",
        "f4310418-5505-4e84-8b94-43e34de6942b",
        "cfff6405-8e54-485c-b094-710bb1a2c834",
        "ab2cc0b0-cbb7-4a4c-9576-db61c79bdd92",
        "09bdf4de-0342-47f7-a895-3b2a07e39c59",
        "2830aef3-8ce7-4690-b153-e66e4fe50d8b",
        "0c6de941-8caa-4c5f-8440-81f59f0e7f31",
        "bca08084-5309-429b-9907-9540aa6d097d"]
},
{

    label: "low",
    allowMutiple: !1,
    items: [],
    defaultItems: ["b01e8589-f2d1-4726-9e76-b0efd7c4e9a3",
        "4693ff2d-dac2-4181-98a7-0563bc6692f7",
        "46180464-7c55-4d88-a796-7fa06fdd084e",
        "18f28795-615e-488b-a6ce-7f4feaa74d98",
        "9e794700-50f2-4499-b902-5944affad47c",
        "54d578fd-a44b-426c-a9d8-d29c6840dbb7",
        "361bd5a7-825d-47a8-bd49-7878791032af",
        "be29baca-8d7f-4d97-95a4-3a13d2024c0b",
        "08eb09be-9aac-4c07-88b0-b715c98257fa",
        "cfe5a93e-9239-439a-bfa5-a37978b6fb5a",
        "e776a41f-81ec-433b-b7f8-4cf3038c52f0",
        "f38140c4-c15f-4027-abc2-bca1a591ca90",
        "adaa04e3-ee9f-4775-8b12-a33348ecf132",
        "672d1161-7801-4892-b478-335037e2285b",
        "1124d72d-c717-4010-b19f-05b0e1dcabcb",
        "0903c825-bb08-4062-918f-f1e65e3ba7c6",
        "b7e277d2-2fae-44ab-8153-91587c706d68",
        "6c37e16e-cd49-4a89-8fea-3ce246a1ae33",
        "024490ea-cd28-4f60-937d-ddd8b4bb9417",
        "bf0857cb-d963-459f-8fdb-0655f4ad1bc9",
        "7b06a3db-8b24-4869-bc90-f25087878abe",
        "feb10578-45b4-4cd3-aa72-36f9016e1a57",
        "b7627d20-a435-4ff5-b334-8854e334d22b",
        "6721ec47-9d39-4401-abc8-0fa4c2f4885f",
        "36d4b040-7122-4274-bc37-524f5f89f48f",
        "4377695f-3c78-481f-abce-3d769fba0505",
        "3fa58d95-38fc-4766-afe8-65ccd9a15d8c",
        "8c1bfe5f-f60a-41a9-a32e-282bd39787a6",
        "7b1cea89-4c9e-41af-a4a7-ac1aba83f4e7",
        "0b4131a3-efb0-4ef8-9b07-167602baa123",
        "d0470f86-a524-4352-b464-f79ea0094c77",
        "157d0d67-5acf-4d1b-be1b-eb80304e3153"]
},
{

    label: "high",
    allowMutiple: !1,
    items: [],
    defaultItems: ["3bdd8800-b4ec-4154-89f1-0e92838620e3",
        "f21d2064-58d7-4f70-86fd-5f6a25bc7b34",
        "a0bc90f3-00ac-496d-8a75-90ebe759b22b",
        "cf106c7e-bb9b-4bfe-a340-8a3c38ec74bd",
        "d2e3ce4c-ceb7-43cf-8b2f-f8822bfae9b9",
        "72cce74d-0c3a-47e6-b843-7c6679d22e3f",
        "fca27b87-5d90-4df7-96ba-9c7bc3af4f0a",
        "d0f0a4ee-114d-49e7-8297-263b8a1049fc",
        "21b69e38-9fb8-4f2c-9b86-a604f87dde46",
        "862800c0-5024-442f-976c-418371841e5c",
        "11facb4a-820e-4e11-ae06-29ea775ed222",
        "0903c825-bb08-4062-918f-f1e65e3ba7c6",
        "94319df6-8810-4266-b2ed-805be63d1c39",
        "041c726d-58aa-4f6d-a8e6-4a013eedfbf0",
        "e7d4dbe8-2017-43b5-8ac9-2c4811caeab3"]
},
{

    label: "drawers",
    allowMutiple: !1,
    items: [],
    defaultItems: []
}]
}
}
