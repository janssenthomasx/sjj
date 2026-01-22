/**
 * Module: module_546172
 * Original ID: 546172
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.placeAccessoriesInCabinets = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
    n = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2];
    if (t) {

        var a = HSApp.App.getApp(),
        l = a.selectionManager.selected();
        a.selectionManager.unselect(l);
        var p = a.cmdManager,
        f = p.createCommand("hsw.plugin.customizedcabinet.CmdEmptyAccessories", [e]);
        p.execute(f),
        h = []
    }
var b = [],
w = [],
I = [],
M = [],
A = [];
HSApp.App.getApp().floorplan.forEachContent((function(e) {

    e instanceof HSCore.Model.Obstacle  &&  A.push((0, c.getProfile)(e))
})),
HSApp.App.getApp().floorplan.forEachPAssembly((function(t) {

    e  &&  !HSCore.Util.Room.isEntityInRoom(t, e)  ||  t.contentType.isTypeOf(g)  &&  (t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.OpenCabinet) ? b.push(t) : ! function(e) {

        return Object.values(e.contents).some((function(e, t, n) {

            return e.contentType.isTypeOf([HSCatalog.ContentTypeEnum.Appliance, HSCatalog.ContentTypeEnum.Sink])
        }))
}(t) ? ! function(e) {

var t = e.getChild("doorAssembly"),
n = t instanceof HSCore.Model.PContent ? t.getContent() : void 0;
if (n  &&  n instanceof HSCore.Model.PAssembly) return 5   == =  n.Door1_opening;
return !1
}(t) ? w.push(t) : M.push(t) : I.push(t))
})),
A.length > 0  &&  (w = w.filter((function(e) {

    var t = (0, c.getProfile)(e);
    return !A.find((function(e) {

        return HSCore.Util.Math.isPolygonOverlapped(e, t)
    }))
})));
for (var T = [{

        type: "doorCabinet",
        cabinets: w,
        autoPlaceFunc: _
    }, {

    type: "openCabinet",
    cabinets: b,
    autoPlaceFunc: v
}, {

type: "functionCabinet",
cabinets: I,
autoPlaceFunc: C
}], x = function() {

var e = (0, r.default)(o.default.mark((function e(t, n) {

    var a, r, l, c, p, g, f, h, _, v, C, b, S, w, I, M, A, T, x, E, k, P, H = arguments;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            a = H.length > 2  &&  void 0  ! ==   H[2] ? H[2] : 4, r = !(H.length > 3  &&  void 0  ! ==   H[3])  ||  H[3], l = [], c = [], p = n[t], g = u(p), e.prev = 1, g.s();
            case 2:
            if ((f = g.n()).done) {

                e.next = 8;
                break
            }
        if (h = f.value, _ = h.label, v = h.tag, C = h.allowMutiple, b = void 0, void 0  ! ==   v  &&  !r) {

            e.next = 3;
            break
        }
    b = h.defaultItems, e.next = 6;
    break;
    case 3:
    if (!m.has(v)) {

        e.next = 4;
        break
    }
b = m.get(v), e.next = 6;
break;
case 4:
return e.next = 5, d.default.getProductsByTag(v);
case 5:
(S = e.sent)  &&  S.items  &&  S.items.length ? (w = S.items.map((function(e, t, n) {

    return e.id
})), m.set(v, w), b = w) : b = h.defaultItems;
case 6:
I = (0, s.createArrayByRandomSelection)(b, a), l.push.apply(l, (0, i.default)(I)), c.push({

    label: _,
    tag: v,
    allowMutiple: C,
    items: I,
    metas: []
});
case 7:
e.next = 2;
break;
case 8:
e.next = 10;
break;
case 9:
e.prev = 9, P = e.catch(1), g.e(P);
case 10:
return e.prev = 10, g.f(), e.finish(10);
case 11:
if (!((M = l.filter((function(e, t, n) {

    return !y.has(e)
}))).length > 0)) {

e.next = 13;
break
}
return A = HSApp.App.getApp().catalogManager, e.next = 12, A.getProductsBySeekIds(M);
case 12:
T = e.sent, Object.keys(T).forEach((function(e) {

    y.set(e, T[e])
}));
case 13:
for (x = 0, E = c; x < E.length; x++)(k = E[x]).metas = k.items.map((function(e, t, n) {

    return y.get(e)
}));
return e.abrupt("return", c);
case 14:
case "end":
return e.stop()
}
}), e, null, [
[1, 9, 10, 11]
])
})));
return function(t, n) {

    return e.apply(this, arguments)
}
}(), E = [], k = function() {

var e = H[P],
t = x(e.type, S, Math.max(2 * e.cabinets.length, 5), n).then((function(t) {

    e.contentDefs = t, e.autoPlaceFunc(e)
}));
E.push(t)
}, P = 0, H = T; P < H.length; P++) k();
return Promise.all(E)
};
var o = a(n(796219)),
i = a(n(420799)),
r = a(n(751224)),
l = a(n(79148)),
s = n(344776),
c = n(496933),
d = a(n(169096));

function u(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return p(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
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

function p(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
var g = [HSCatalog.ContentTypeEnum.BaseCabinet,
    HSCatalog.ContentTypeEnum.BaseArcCabinet,
    HSCatalog.ContentTypeEnum.CornerBaseCabinet,
    HSCatalog.ContentTypeEnum.CornerWallCabinet,
    HSCatalog.ContentTypeEnum.HighCabinet,
    HSCatalog.ContentTypeEnum.WallCabinet,
    HSCatalog.ContentTypeEnum.WallArcCabinet,
    HSCatalog.ContentTypeEnum.OpenCabinet],
f = .04,
h = [],
m = new Map,
y = new Map;

function _(e) {

    var t = e.cabinets.filter((function(e, t, n) {

        return !HSCore.Util.PAssemblyBody.isStrightCornerCabinet(e)  &&  !HSCore.Util.PAssemblyBody.isFiveCornerCabinet(e)
    }));
if (0  ! ==   t.length) {

    var n = [],
    a = [];
    Object.values(t).forEach((function(e) {

        e.z > 1 ? n.push(e) : a.push(e)
    }));
var o = e.contentDefs,
i = o[0].items,
r = o[1].items.concat(i),
l = o[1].items.concat(o[2].items);
b(n, r, i),
b(a, l, [])
}
}

function v(e) {

    if (0  ! ==   e.cabinets.filter((function(e, t, n) {

        return !HSCore.Util.PAssemblyBody.isStrightCornerCabinet(e)  &&  !HSCore.Util.PAssemblyBody.isFiveCornerCabinet(e)
    })).length) {

    var t = e.contentDefs,
    n = t[0].items,
    a = t[1].items.concat(n);
    b(e.cabinets, a, n)
}
}

function C(e) {

    var t,
    n = e.cabinets,
    a = void 0,
    o = void 0,
    i = void 0,
    r = u(n);
    try {

        var d = function() {

            var e = t.value;
            Object.values(e.contents).forEach((function(t) {

                t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.RangeCooktop) ? o = e : t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.VentilationCeilingAttached) ? a = e : t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Sink)  &&  (i = e)
            }))
    };
for (r.s(); !(t = r.n()).done;) d()
} catch (e) {

r.e(e)
} finally {

r.f()
}
var p = e.contentDefs;
o  &&  (e.cabinets = [o], e.contentDefs = p.slice(0, 2), function(e) {

    var t = e.cabinets[0];
    if (void 0   == =  t) return;
    var n = l.default.getRegions(t);
    n.sort((function(e, t) {

        return e.z - t.z
    }));
for (var a = function() {

    var a = n[o],
    i = a.depth,
    r = a.width,
    l = a.height,
    d = (o < e.contentDefs.length ? e.contentDefs[o].metas : e.contentDefs[e.contentDefs.length - 1].metas).filter((function(e, t, n) {

        return e.XLength < r  &&  e.YLength < i  &&  e.ZLength < l
    }));
if (0   == =  d.length) return 1;
var u = d[(0, s.generateRandomIndex)(d.length - 1)],
p = i / 2 - u.YLength / 2 > f ? f + u.YLength / 2 - i / 2 : 0,
g = {

    x: (a.left + a.right) / 2,
    y: p,
    z: a.z
},
m = (0, c.convert2Model)(g, t),
y = (0, s.addProduct)(u, m, t.rotation);
void 0  ! ==   y  &&  h.push(y)
}, o = 0; o < n.length; o++) a()
}(e)),
a  &&  (e.cabinets = [a], e.contentDefs = p.slice(2, 3), function(e) {

    var t = e.cabinets[0];
    if (void 0   == =  t) return;
    var n = l.default.getRegions(t),
    a = e.contentDefs[0].metas,
    o = a.filter((function(e, t, a) {

        return e.XLength < n[0].width  &&  e.YLength < n[0].depth  &&  e.ZLength < n[0].height
    }));
if (0   == =  o.length) return;
for (var i = (0, s.createArrayByRandomSelection)(o, 2), r = 0; r < n.length; r++) {

    var d = n[r],
    u = (d.width, d.height, d.depth),
    p = i[d.x < 0 ? 0 : 1],
    g = u / 2 - p.YLength / 2 > f ? f + p.YLength / 2 - u / 2 : 0,
    m = {

        x: (d.left + d.right) / 2,
        y: g,
        z: d.z
    },
y = (0, c.convert2Model)(m, t),
_ = (0, s.addProduct)(p, y, t.rotation);
void 0  ! ==   _  &&  h.push(_)
}
}(e)),
i  &&  (e.cabinets = [i], e.contentDefs = p.slice(3, 4), function(e) {

    var t = e.cabinets[0];
    if (void 0   == =  t) return;
    var n = l.default.getRegionsOfFunctionCabinet(t);
    if (1  ! ==   n.length) return;
    var a = n[0],
    o = a.width,
    i = a.height,
    r = a.depth,
    d = e.contentDefs[0].metas,
    u = d.filter((function(e, t, n) {

        return e.XLength < o  &&  e.YLength < r  &&  e.ZLength < i
    }));
if (0   == =  u.length) return;
var p = (0, s.generateRandomIndex)(u.length - 1),
g = u[p],
m = r / 2 - g.YLength / 2 > f ? f + g.YLength / 2 - r / 2 : 0,
y = {

    x: (a.left + a.right) / 2,
    y: m,
    z: a.z
},
_ = (0, c.convert2Model)(y, t),
v = (0, s.addProduct)(g, _, t.rotation);
void 0  ! ==   v  &&  h.push(v)
}(e))
}

function b(e, t, n) {

    var a = t.map((function(e, t, n) {

        return y.get(e)
    }));
e.forEach((function(e, t, o) {

    for (var i = e, r = l.default.getRegions(i), d = function() {

        var e = r[u],
        t = e.width,
        o = e.height,
        l = e.depth,
        d = a.filter((function(e, n, a) {

            return e.XLength < t  &&  e.YLength < l  &&  e.ZLength < o
        }));
    if (0   == =  d.length) return 1;
    var p = d[(0, s.generateRandomIndex)(d.length - 1)],
    g = a.findIndex((function(e, t, n) {

        return e.seekId   == =  p.seekId
    }));
a[g] = a[a.length - 1], a.pop();
var m = [];
if (n.indexOf(p.seekId)  >=  0) {

    var y = Math.min(Math.floor(t / p.XLength) - 1, 5);
    0   == =  y  &&  y++;
    for (var _ = t / y, v = l / 2 - p.YLength / 2 > f ? f + p.YLength / 2 - l / 2 : 0, C = 0; C < y; C++) {

        var b = {

            x: (e.left + C * _ + e.left + (C + 1) * _) / 2,
            y: v,
            z: e.z
        },
    S = (0, c.convert2Model)(b, i);
    m.push(S)
}
} else {

var w = l / 2 - p.YLength / 2 > f ? f + p.YLength / 2 - l / 2 : 0,
I = {

    x: (e.left + e.right) / 2,
    y: w,
    z: e.z
},
M = (0, c.convert2Model)(I, i);
m.push(M)
}
m.forEach((function(e) {

    var t = (0, s.addProduct)(p, e, i.rotation);
    void 0  ! ==   t  &&  h.push(t)
}))
}, u = 0; u < r.length; u++) d()
}))
}
var S = {

    doorCabinet: [{

            label: "独立",
            tag: "f92317b0-aa02-41db-8a3b-cf18404a4eef",
            allowMutiple: !0,
            items: [],
            defaultItems: ["bf2dfdfe-2374-4f61-a8a3-b9bc081fac92",
                "b94f4af6-3e40-41b9-83fb-4d522f6b0147",
                "ec5dac51-36c1-49ad-af99-8c67c6b7c314",
                "853c63a3-d3e1-4a0b-a4f6-2878e4174ef4",
                "6158f5a5-9774-487f-b6eb-c5f403c622a1"]
        },
    {

        label: "组合",
        tag: "00808668-ac0f-44eb-8786-26b35aedd38f",
        allowMutiple: !1,
        items: [],
        defaultItems: ["6f61a69d-b540-4261-8420-a24e589622bb",
            "90271f19-24fc-4eb4-8eff-acc86087d70f",
            "8bbb01ed-7873-4634-919b-ea9efb649e43",
            "44735016-5740-4196-8626-f2033a8c9daa",
            "ea79fe92-ae52-4f29-958f-30f73728729f",
            "8ed801c0-df9e-4c9b-bc8e-b6f08e45dd2b",
            "3614752a-1d2c-412e-8a15-694360195586",
            "95c3b225-d7ae-4cf2-9084-519085a10a42",
            "dc002151-6651-43ae-9ea0-1c6f7c225a31",
            "a17af374-842e-4090-8da8-47d011da88e0",
            "66c77965-2d86-4163-b3ae-cfeb655001a4",
            "151db382-dd86-4e8b-b115-d42d62571aed",
            "081ddd27-50bc-4aaa-a81f-57598c8ed1cb",
            "7c34a940-6e25-4fa1-b93f-97bc81734ef2",
            "dce2ea5c-1b77-4425-8ff3-9f452ce224b0",
            "1ae6d461-171a-4622-9dc2-7444469b9edb",
            "8ead59c4-c08c-4f87-a086-88a49ba2df7e",
            "3d0c661b-c501-4af3-8f1a-95998209f8e6"]
    },
{

    label: "地柜",
    tag: "fe86673d-9a5f-4f6e-b913-328def36c097",
    allowMutiple: !1,
    items: [],
    defaultItems: ["5a04fb11-4584-424b-948b-b8c8484f3943",
        "1ea51ec8-8fc8-4f9b-95b1-6278d09f08db",
        "18a27133-81ea-4f40-97a0-9f409f09799a",
        "267d46a4-03e2-41b5-b88d-fdf6517c8438"]
}],
openCabinet: [{

        label: "独立",
        tag: "d843d601-3808-42ed-82e5-09e3fab356d3",
        allowMutiple: !0,
        items: [],
        defaultItems: ["e79179be-88d2-42a4-ae8e-d34404e2a2ea",
            "a36097fa-c77f-4485-b9bf-353e9cee73cb",
            "55224f5d-d106-4a3c-a0ff-c048f5c92122",
            "f7759423-d4e2-4c50-99e5-aaeb459eeb74"]
    },
{

    label: "组合",
    tag: "02b0537b-65df-460f-84aa-a917d259899f",
    allowMutiple: !1,
    items: [],
    defaultItems: ["d59e9217-9f65-44c8-afe8-93b339dd8e8e",
        "7ca2041a-3b79-4ec0-853e-e6294ecb0dc4",
        "3194ab05-40cf-46b2-9305-65c0eb2137e0",
        "b6ed1950-ff59-4917-9ea5-eba9016bd8de",
        "09bdf4de-0342-47f7-a895-3b2a07e39c59",
        "ca5fc0c7-c35f-4523-b8a2-40e1c86d07d9",
        "e2cba440-29ef-450f-8069-2a7f6aa22aeb",
        "d9050eee-eba2-44eb-b294-dd3142beb208",
        "17bf89d6-3533-40bd-96cd-8a5081b6c94f",
        "22f42359-5a4c-4d7e-96ac-ae5f43e19203",
        "544be4b0-624b-4a97-b444-5bcaad8f0c16",
        "8b110c98-ee5a-4b6b-88f2-11d835862e22",
        "e08e4447-f431-4e65-a34f-54e3f3c19d39",
        "cba9fbdb-fe1e-42f2-88e3-3265706b374e",
        "a353ab06-83b3-45e3-aab8-c6d79f624bd1",
        "f9d74cce-60c5-4232-9883-ec67f991f818"]
}],
functionCabinet: [{

        label: "rangeBaseCabinet",
        allowMutiple: !1,
        items: [],
        defaultItems: ["1bd873a6-4204-48ba-88de-1f5acdea755f",
            "9549b663-6e48-4a0d-ac17-5ee6febebfd8"]
    },
{

    label: "rangeBaseCabinet",
    tag: "1f60d065-add6-42d4-aeb3-3f7fdb53538d",
    allowMutiple: !0,
    items: [],
    defaultItems: ["b1579f99-0d2a-4fc9-99b0-c1520699ac59",
        "bfbdbec2-2675-46b8-bb63-dbe9bf60f7cb",
        "77693207-b522-40e5-9226-d4dc4f3a0aa1"]
},
{

    label: "ventilationWallCabinet",
    tag: "ef5394b9-f58a-46f2-872f-d4307025ea50",
    allowMutiple: !1,
    items: [],
    defaultItems: ["4c61e8fc-9482-4eee-b494-d9de9fc13677",
        "45c7f239-1af0-43ab-a81b-12a37b188a3c",
        "6838cad3-1bba-4d92-9192-afd2339f13f5",
        "27ecca34-3be0-422a-8305-d5bad44c6b3a"]
},
{

    label: "sinkCabinet",
    tag: "4a50104e-4b04-4b90-9665-7728bdc11a85",
    allowMutiple: !1,
    items: [],
    defaultItems: ["d09ee15c-0bdb-4ae7-bbf4-d3e05ead7c0c",
        "22c034d7-0224-4bc8-b92a-e1b3c99d3bef"]
}]
}
}
