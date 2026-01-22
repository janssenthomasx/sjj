/**
 * Module: YRotation
 * Original ID: 960638
 * Exports: YRotation
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.addPAssemblyProcessors = function() {

    [r.circlePathPrevProcessor,
        H,
        s.default,
        D,
        B,
        l.default,
        L,
        z,
        U,
        i.default].forEach((function(e) {

        -1   == =  HSCore.Model.PAssemblyProcessor.getPrevProcessors().indexOf(e)  &&  HSCore.Model.PAssemblyProcessor.addPrevProcessor(e)
    })),
[O].forEach((function(e) {

    -1   == =  HSCore.Model.PAssemblyProcessor.getMetaBuilders().indexOf(e)  &&  HSCore.Model.PAssemblyProcessor.addMetaBuilder(e)
})),
[F,
    N,
    W,
    V,
    c.default,
    j].forEach((function(e) {

    -1   == =  HSCore.Model.PAssemblyProcessor.getPostProcessors().indexOf(e)  &&  HSCore.Model.PAssemblyProcessor.addPostProcessor(e)
})),
[R,
    r.circlePathPrevProcessor,
    l.default,
    L,
    G,
    q,
    r.circlePathPrevProcessorForChildren,
    s.default].forEach((function(e) {

    -1   == =  HSCore.Model.PAssemblyProcessor.getPrevProcessorsForNewDataModel().indexOf(e)  &&  HSCore.Model.PAssemblyProcessor.addPrevProcessorForNewDataModel(e)
})),
[Q,
    Y,
    Z,
    X,
    d.gridPostProcessor,
    u.rodPostProcessor].forEach((function(e) {

    -1   == =  HSCore.Model.PAssemblyProcessor.getPostProcessorsForNewDataModel().indexOf(e)  &&  HSCore.Model.PAssemblyProcessor.addPostProcessorForNewDataModel(e)
}))
};
var o = n(509340),
i = a(n(631852)),
r = n(31654),
l = a(n(252037)),
s = a(n(809087)),
c = a(n(730214)),
d = n(686654),
u = n(394771);
n(367441);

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
var f = n(621278),
h = n(710055),
m = h.handleOnBottomsProducts,
y = h.handleOnTopProducts,
_ = h.noRotationProducts,
v = [HSCatalog.ContentTypeEnum.BaseCabinet],
C = [HSCatalog.ContentTypeEnum.CabinetHandleType1,
    HSCatalog.ContentTypeEnum.CabinetHandleType0],
b = [HSCatalog.ContentTypeEnum.CornerWallCabinet,
    HSCatalog.ContentTypeEnum.WallCabinet,
    HSCatalog.ContentTypeEnum.WallWardrobe,
    HSCatalog.ContentTypeEnum.TopWardrobe,
    HSCatalog.ContentTypeEnum.TopCornerWardrobe,
    HSCatalog.ContentTypeEnum.TopOpenWardrobe],
S = [HSCatalog.ContentTypeEnum.HighCabinet,
    HSCatalog.ContentTypeEnum.BaseWardrobe,
    HSCatalog.ContentTypeEnum.BaseCornerWardrobe],
w = [HSCatalog.ContentTypeEnum.CabinetDoor,
    HSCatalog.ContentTypeEnum.CabinetFlipDoor],
I = [HSCatalog.ContentTypeEnum.CabinetLightBoard,
    HSCatalog.ContentTypeEnum.CabinetZipBoardI,
    HSCatalog.ContentTypeEnum.CabinetZipBoardL,
    HSCatalog.ContentTypeEnum.CloseBoardL],
M = {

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
A = [],
T = [];

function x(e, t) {

    e  &&  ("function"  ==  typeof t  &&  t(e), "function"  ==  typeof e.forEachChild  &&  e.forEachChild((function(e) {

        x(e, t)
    })))
}

function E(e, t) {

    if (e) return Object.values(e).find((function(e) {

        return e.id   == =  t
    }))
}

function k(e, t, n) {

    var a = Array.isArray(n) ? n : [n],
    o = t.defaultValues.find((function(t) {

        var n = t.equation.toLowerCase().split(" ").join(""),
        o = (e + "_opening").toLowerCase();
        return a.map((function(e) {

            return "".concat(o, "=").concat(e)
        })).includes(n)
}));
return o
}

function P(e, t, n) {

    var a = f;
    return T.forEach((function(o) {

        var i, r, l, s, c, d = (i = a, r = n.styles, s = {

            id: "local",
            unit: "cm",
            productType: HSCatalog.ProductTypeEnum.PAssembly,
            contentType: new HSCatalog.ContentType(i.meta.contentType),
            XLength: 2,
            YLength: 2,
            ZLength: 2,
            userFreeData: i,
            productDataById: {
            }
    }, (c = E(r, "cabinet_body_material"))  &&  (s.productDataById[c.meta.seekId] = c.meta, i.material = c.meta.seekId), HSCore.Model.PModelTypes.ePAssembly   == =  i.type ? l = HSCore.Model.Entity.getClass(HSConstants.ModelClass.NgPAssembly).create(s, i) : console.assert(!1, "cannot create passembly with type of ".concat(i.type)), l),
u = new HSCore.State.State;
u.localId = o + "_drawer_x", u.__value = 0, u.name = "抽屉x方向位置", u.isEditable = void 0, t.addState(u);
var p = new HSCore.State.State;
p.localId = o + "_drawer_y", p.__value = 0, p.name = "抽屉y方向位置", p.isEditable = void 0, t.addState(p);
var g = new HSCore.State.State;
g.localId = o + "_drawer_z", g.__value = 0, g.name = "抽屉z方向位置", g.isEditable = void 0, t.addState(g);
var f = new HSCore.State.State;
f.localId = o + "_drawer_offsetx", f.__value = 0, f.name = "抽屉x方向相对门板偏移", f.isEditable = void 0, t.addState(f);
var h = new HSCore.State.State;
h.localId = o + "_drawer_offsetz", h.__value = .03, h.name = "抽屉z方向相对门板偏移", h.isEditable = void 0, t.addState(h);
var m = new HSCore.State.State;
m.localId = o + "_drawer_lengthw", m.__value = .35, m.name = "抽屉体w宽度", m.isEditable = void 0, t.addState(m);
var y = new HSCore.State.State;
y.localId = o + "_drawer_lengthd", y.__value = .35, y.name = "抽屉体d深度", y.isEditable = void 0, t.addState(y);
var _ = new HSCore.State.State;
_.localId = o + "_drawer_heighth", _.__value = .2, _.name = "抽屉体h高度", _.isEditable = void 0, t.addState(_);
var v = new HSCore.State.State;
v.localId = o + "Asm_y_offset", v.__value = 0, v.name = "抽屉抽出距离", v.isEditable = void 0, t.addState(v);
var C = new HSCore.Constraint.EquationConstraint,
b = {

    equation: o + "_y=-" + v.localId,
    localId: o + "_y_eq",
    type: "position",
    _des: "门板位置y"
};
C.init(b, t.states), t.addConstraint(C);
var S, w = "id_handle" + o.substr(7, 2) + "_y_eq";
t.constraints[w].equation = t.constraints[w].equation + "-" + v.localId, t.constraints[w].inputs[v.ID] = v, t.addState(e.states.ID_D), C = new HSCore.Constraint.EquationConstraint, b = {

    equation: y.localId + "=ID_D - ID_door_thickness - 0.05",
    localId: y.localId + "_eq",
    type: "position",
    _des: "抽屉深度d"
}, C.init(b, t.states), t.addConstraint(C), C = new HSCore.Constraint.EquationConstraint, b = {

equation: u.localId + "=" + o + "_x+" + f.localId,
localId: u.localId + "_eq",
type: "position",
_des: "抽屉坐标x"
}, C.init(b, t.states), t.addConstraint(C), C = new HSCore.Constraint.EquationConstraint, b = {

equation: p.localId + "=-" + v.localId + "+" + y.localId + "/2 +ID_door_thickness / 2",
localId: p.localId + "_eq",
type: "position",
_des: "抽屉坐标y"
}, C.init(b, t.states), t.addConstraint(C), C = new HSCore.Constraint.EquationConstraint, b = {

equation: g.localId + "=" + o + "_z+" + h.localId,
localId: g.localId + "_eq",
type: "position",
_des: "抽屉坐标z"
}, C.init(b, t.states), t.addConstraint(C), C = new HSCore.Constraint.EquationConstraint, b = {

equation: m.localId + "=" + "".concat(o, "_w") + "-0.035 * 2",
localId: m.localId + "_eq",
type: "position",
_des: "抽屉宽度w"
}, C.init(b, t.states), t.addConstraint(C), C = new HSCore.Constraint.EquationConstraint, b = {

equation: _.localId + "=" + o + "_h/2",
localId: _.localId + "_eq",
type: "position",
_des: "抽屉高度h"
}, C.init(b, t.states), t.addConstraint(C), (S = new(HSCore.Model.Entity.getClass("HSCore.Model.PContent"))).localId = "drawerAssembly";
var I = {

    XLength: m.localId,
    YLength: y.localId,
    ZLength: _.localId,
    x: u.localId,
    y: p.localId,
    z: g.localId
};
HSCore.Util.Object.bindFieldsByState(S, I, t.states), S._content = d, S.addChild(d), t.addChild(S), t.states[f.localId].__value = 0, t.states[h.localId].__value = .04
})),
new Promise((function(e) {

    return e()
}))
}

function H() {

    A.length = 0,
    T.length = 0
}

function D(e, t, n) {

    [t,
        n].forEach((function(e) {

        if (e) {

            var t = e.defaultValues,
            n = e.json;
            t  &&  n  &&  (n.defaultValues = [], t.forEach((function(e, t) {

                if (e.equation) {

                    var a = {

                        _des: "defaultValueConstraint",
                        localId: "defaultValueConstraint" + t,
                        type: "position"
                    };
                a.equation = e.equation, n.defaultValues.push(a)
            } else Object.assign(n, e)
    })));
var a = e.excluded;
if (a  &&  a.children) {

    var o = a.children;
    n.children = n.children.filter((function(e) {

        return !o.find((function(t) {

            return t   == =  e.localId
        }))
}))
}
}
}))
}

function R(e, t) {

    if (e  &&  t  &&  t.defaultValues) {

        var n = {

            XLength: "ID_W",
            YLength: "ID_D",
            ZLength: "ID_H"
        };
    Object.keys(n).forEach((function(a) {

        isNaN(e[a])  ||  t.defaultValues.every((function(t) {

            var o = t.equation.toLowerCase().split(" ").join("").split("=");
            return !(o.length > 0  &&  o[0]   == =  n[a].toLowerCase())  ||  (t.equation = "".concat(n[a], " = ").concat(e[a]), !1)
        }))
}))
}
}

function z(e, t, n) {

    var a = {
    };
if (e  &&  e.styles  &&  0  ! ==   Object.keys(e.styles).length) {

    e.styles.map((function(e) {

        a[e.id] = e
    }));
var o = {
};
if (t) {

    var i = t.json,
    r = function(e, t, n, a) {

        e[t] = n.value,
        a.push(n.value),
        o[n.value] = n.meta
    },
l = a.cabinet_body_material;
if (l  &&  r(i, "material", l, i.resources), e.productDataById  ||  (e.productDataById = {
}), n) {

var s = n.json,
c = a.cabinet_door_style,
d = a.cabinet_closingboard_style  ||  c,
u = a.cabinet_handle_style,
p = a.cabinet_door_material,
g = a.cabinet_door_thickness;
if (g) {

    s.defaultValues = s.defaultValues.filter((function(e) {

        return -1   == =  e.equation.indexOf("ID_door_thickness =")
    }));
var f = {

    _des: "defaultValueConstraint",
    localId: "defaultValueConstraint_style_thickness",
    type: "position",
    equation: "ID_door_thickness = ".concat(parseInt(g.value, 10) / 1e3)
};
s.defaultValues.push(f),
i.defaultValues  &&  !i.defaultValues.find((function(e) {

    return -1  ! ==   e.equation.indexOf("ID_door_thickness =")
}))  &&  i.defaultValues.push(f)
}
n.params  &&  n.params.doors[0].values.forEach((function(e) {

    var t = s.children.find((function(t) {

        return t.localId   == =  e.door
    })),
n = s.children.find((function(t) {

    return t.localId   == =  e.handle
}));
if (t) {

    var a = c;
    k(t.localId, s, ["6", "61", "62"]) ? (A.push(t.localId), a = d) : k(t.localId, s, ["5"])  &&  (T.push(t.localId), function(e, t) {

        var n = t.defaultValues.find((function(t) {

            var n = t.equation.toLowerCase().split(" ").join(""),
            a = (e + "_h_input").toLowerCase();
            if (-1  ! ==   n.search(a)) return !0
        }));
    return !(!n  ||  !n.equation)  &&  -1  !=  n.equation.search("0.00025")
}(t.localId, s)  &&  M[c.seekId]  &&  (a = M[c.drawerStyle])), a  &&  r(t, "seekId", a, s.resources), t.materialComponentName = "cbnt_body", p  &&  r(t, "material", p, s.resources), l  &&  k(t.localId, s, ["61"])  &&  r(t, "material", l, s.resources)
}
u  &&  n  &&  r(n, "seekId", u, s.resources)
})),
Object.assign(e.productDataById, o)
} else Object.assign(e.productDataById, o)
}
}
}

function B(e, t, n) {

    [t,
        n].forEach((function(e) {

        if (e) {

            var t = e.json,
            n = e.attached;
            n  &&  (n.children  &&  (t.children = t.children.concat(n.children)), n.constraints  &&  (t.constraints = t.constraints.concat(n.constraints)), n.states  &&  n.states.forEach((function(e) {

                if (t.states) {

                    var n = t.states.find((function(t) {

                        return t.localId  ==  e.localId
                    }));
                n ? n.value = e.value : t.states.push(e)
            }
    })), n.resources  &&  (t.resources = t.resources.concat(n.resources)))
}
}))
}

function L(e, t) {

    var n = t.shelfBoards;
    if (n  &&  Array.isArray(n.paths)) {

        var a = t.json ? t.json : t;
        if (Array.isArray(n.paths[0])  &&  0   == =  n.paths[0].length  &&  n.sourcepath) {

            var o = a.children.find((function(e) {

                return e.localId   == =  n.sourcepath
            }));
        if (o)
        for (var i = "id_bdsf_pt", r = function() {

            n.paths[0].push("".concat(i).concat(l));
            var e = o.parameters.paths[0][l],
            t = a.states.find((function(t) {

                return t.localId   == =  "".concat(e)
            }));
        t  &&  a.states.push({

            type: "point",
            localId: "".concat(i).concat(l),
            value: {

                x: t.value.x,
                y: t.value.y,
                z: o.parameters.pointz
            }
    })
}, l = 0; l < o.parameters.paths[0].length; l++) r()
}
return n.zPos.forEach((function(e, o) {

    var i = "id_shelfBoard".concat(o, "_z"),
    r = "id_shelfBoard".concat(o, "_h");
    a.states.push({

        _des: "层板z",
        isCtlParam: !1,
        localId: i,
        value: 0
    }), a.states.push({

    _des: "层板高",
    isCtlParam: !1,
    localId: r,
    value: 0
}), a.states = a.states.concat(t.shelfBoards.states), a.constraints.push({

_des: "层板z的位置",
localId: i,
type: "position",
equation: i + "=" + e
}), a.constraints.push({

_des: "层板高度",
localId: r,
type: "position",
equation: "".concat(r, " = ").concat(n.height)
}), a.constraints = a.constraints.concat(t.shelfBoards.constraints), n.paths.forEach((function(e, t) {

var l = o * n.paths.length + t;
a.children.push({

    _des: "层板" + l,
    localId: "id_shelfBoard" + l,
    parameters: {

        height: r,
        paths: [e],
        z: i
    },
type: "extrude"
})
}))
})),
null
}
}

function U(e, t, n) {

    if (e  &&  e.flip) {

        var a = n.json,
        o = "id_door",
        i = {

            1: "3",
            3: "1",
            4: "6",
            6: "4",
            7: "9",
            9: "7"
        },
    r = {

        1: "2",
        2: "1"
    };
a.children.filter((function(e) {

    return e.localId  &&  e.localId.substr(0, 7).toLowerCase()   == =  o
})).forEach((function(e) {

var t, n, o = e.localId.substr(7),
l = "".concat(e.localId, "_opening=");
if (a.defaultValues.every((function(e) {

    var a = e.equation.toLowerCase().split(" ").join("");
    if (0   == =  a.indexOf(l)) {

        var o = a.substr(l.length);
        return "1"  ! ==   o  &&  "2"  ! ==   o  ||  (n = o, t = e), !1
    }
return !0
})), t  &&  r[n]) {

var s = t.equation.indexOf("="); - 1  ! ==   s  &&  (t.equation = t.equation.substr(0, s) + "= " + r[n]);
var c = "".concat("id_handle").concat(o, "_index="),
d = a.defaultValues.find((function(e) {

    return 0   == =  e.equation.toLowerCase().split(" ").join("").indexOf(c)
}));
if (d) {

    var u = d.equation.toLowerCase().split(" ").join("").substr(c.length);
    i[u]  &&  -1  ! ==   (s = d.equation.indexOf("="))  &&  (d.equation = d.equation.substr(0, s) + "= " + i[u])
}
}
})),
a.defaultValues.push({

    _des: "defaultValueConstraint",
    localId: "defaultValueConstraintFlip",
    type: "position",
    equation: "ID_door_flip=-1"
})
}
return null
}

function O(e, t, n) {

    var a = HSCatalog.Meta.create({
    });
if (t  &&  (Object.assign(a, {

    id: e.id,
    unit: e.unit,
    productType: HSCatalog.ProductTypeEnum.PAssembly,
    contentType: e.contentType,
    XLength: e.XLength,
    YLength: e.YLength,
    ZLength: e.ZLength,
    isScalable: e.isScalable,
    defaultHeight: e.defaultHeight,
    categories: e.categories,
    name: e.name,
    snapping: e.userFreeData.snapping,
    thumbnail: e.thumbnail,
    images: e.images
}), t.json.params = t.params, a.userFreeData = t.json, t.json  &&  t.peerSnappingObjects  &&  (a.userFreeData.peerSnappingObjects = t.peerSnappingObjects), t.json  &&  t.attachedBasket  &&  (a.userFreeData.attachedBasket = t.attachedBasket), a.productDataById = e.productDataById), n) {

var o = n.json ? n.json.localId : HSCore.Util.String.randomGUID();
o = "local-" + o + "-" + e.id;
var i = HSCatalog.Meta.create({
});
Object.assign(i, {

    id: o,
    localId: "doorAssembly",
    unit: "cm",
    productType: HSCatalog.ProductTypeEnum.PAssembly,
    contentType: new HSCatalog.ContentType("cabinet"),
    XLength: 2,
    YLength: 2,
    ZLength: 2,
    userFreeData: n.json,
    productDataById: Object.assign({
    }, e.productDataById)
}),
n.json.params = n.params,
a.productDataById[o] = i
}
return a
}

function F(e, t) {

    var n = [];
    x(e, (function(e) {

        e.metadata  &&  C.find((function(t) {

            return e.metadata.contentType.isTypeOf(t)
        }))  &&  n.push(e)
}));
var a = E(t.styles, "cabinet_door_style");
n.forEach((function(e) {

    a  &&  a.meta.hasHandle ? e.setFlagOn(HSCore.Model.EntityFlagEnum.removed) : e.setFlagOff(HSCore.Model.EntityFlagEnum.removed)
}))
}

function N(e, t) {

    var n = b.find((function(t) {

        return e.metadata.contentType.isTypeOf(t)
    })),
a = e.metadata.contentType.isTypeOf(S),
o = E(t.styles, "cabinet_door_style");
if (o  &&  (o  &&  o.meta.hasHandle  &&  !_.includes(o.meta.seekId)  &&  (n  &&  y.includes(o.meta.seekId)  ||  !n  &&  m.includes(o.meta.seekId)  ||  a))) {

    var i = [];
    if (x(e, (function(e) {

        e.metadata  &&  w.find((function(t) {

            return e.metadata.contentType.isTypeOf(t)
        }))  &&  i.push(e)
})), a) {

var r = new Map;
i.forEach((function(e) {

    var t = e.getUniqueParent(),
    n = t.z.toFixed(2);
    r.has(n) ? r.get(n).add(t) : r.set(n, new Set([t]))
}));
var l = Array.from(r);
l.sort((function(e, t) {

    return parseFloat(e[0]) < parseFloat(t[0]) ? -1 : 1
}));
for (var s = function(e) {

    l[e][1].forEach((function(t) {

        A.includes(t.localId)  ||  (T.includes(t.localId) ? m.includes(o.meta.seekId)  &&  (t.YRotation = 180) : 0   == =  e  &&  m.includes(o.meta.seekId) ? t.YRotation = 180 : 0   == =  e  ||  m.includes(o.meta.seekId)  ||  (t.YRotation = 180))
    }))
}, c = 0; c < l.length; c++) s(c)
} else if (n) {

var d = new Set;
i.forEach((function(e) {

    d.add(e.getUniqueParent())
})),
d.forEach((function(e) {

    A.includes(e.localId)  ||  m.includes(o.meta.seekId)  ||  _.includes(o.meta.seekId)  ||  (e.YRotation = 180)
}))
} else i.forEach((function(e) {

var t = e.getUniqueParent();
T.includes(t.localId)  &&  m.includes(o.meta.seekId)  &&  !_.includes(o.meta.seekId)  &&  (t.YRotation = 180)
}))
}
}

function W(e, t) {

    var n = [];
    x(e, (function(e) {

        e.metadata  &&  w.find((function(t) {

            return e.metadata.contentType.isTypeOf(t)
        }))  &&  n.push(e)
}));
var a = t.styles  ||  {
};
n.forEach((function(e) {

    var t = e.metadata.scaleRule  &&  e.metadata.scaleRule.data,
    n = E(a, "cabinet_handle_material");
    t  &&  t.meshes  &&  (t.doorhandle ? n  &&  n.meta  &&  !t.meshes[t.doorhandle].ovrd_mtl  &&  e.setMaterial(t.doorhandle, HSCore.Material.Material.create(n.meta)) : Object.keys(t.meshes).forEach((function(o) {

        var i = t.meshes[o].ovrd_mtl;
        if (i  &&  "cbnt_glass"   == =  i) {

            var r = E(a, "cabinet_glass_material");
            r  &&  e.setMaterial(o, HSCore.Material.Material.create(r.meta))
        }!i  &&  n  &&  e.setMaterial(o, HSCore.Material.Material.create(n.meta))
})))
}))
}

function V(e, t) {

    if (!!v.find((function(t) {

        return e.metadata.contentType.isTypeOf(t)
    }))) {

    var n = E(t.styles, "cabinet_base_height");
    if (n  &&  n.value) {

        var a = parseInt(n.value, 10) / 1e3;
        Number.isNaN(a) ? assert(!1, "invalid default height") : e.ZLength = a
    }
}
}

function j(e, t, n) {

    for (var a, o = Object.values(e.children), i = 0; i < o.length; i++) {

        var r = o[i];
        if ((r instanceof HSCore.Model.PContent  ||  "HSCore.Model.PContent"   == =  r.Class)  &&  "doorAssembly"   == =  r.localId) {

            a = r.getContent();
            break
        }
}
if (T.length > 0) {

    var l;
    if (n.attachedBasket) {

        var s = n.attachedBasket[0].seekId;
        l = function(e, t, n) {

            return new Promise((function(e, t) {

                e(HSCatalog.Manager.instance().getProductBySeekId(n))
            })).then((function(n) {

            var a = "id_door1",
            o = HSCore.Model.Entity.getClass("HSCore.Model.Content"),
            i = HSCore.Model.Entity.getClass("HSCore.Model.PContent"),
            r = new o;
            r.initByMeta(n);
            var l = new i;
            l.localId = "basketContent", l._content = r, l.addChild(r), t.addChild(l);
            var s = new HSCore.State.State;
            s.localId = a + "_basket_y", s.__value = 0, s.name = "拉篮y方向位置", s.isEditable = void 0, t.addState(s);
            var c = new HSCore.State.State;
            c.localId = a + "_basket_z", c.__value = .04, c.name = "拉篮z方向位置", c.isEditable = void 0, t.addState(c);
            var d = new HSCore.State.State;
            d.localId = a + "_basket_lengthd", d.__value = r.YLength, d.name = "拉篮d深度", d.isEditable = void 0, t.addState(d);
            var u = new HSCore.State.State;
            u.localId = "id_doorAsm_y_offset", u.__value = 0, u.name = "门板抽出距离", u.isEditable = void 0, e.addState(u);
            var p = new HSCore.Constraint.EquationConstraint,
            g = {

                equation: s.localId + "=" + a + "_y +" + d.localId + "/2+ID_door_thickness/2",
                localId: s.localId + "_eq",
                type: "position",
                _des: "拉篮坐标y"
            };
        p.init(g, t.states), t.addConstraint(p), l.__y = t.states[s.localId], l.__z = t.states[c.localId], e.constraints.id_doorAsm_y_eq.equation = e.constraints.id_doorAsm_y_eq.equation + "-" + u.localId, e.constraints.id_doorAsm_y_eq.inputs[u.ID] = u, e.states.id_doorAsm_y_offset.__value = 0, e.compute()
    })).catch((function(e) {
}))
}(e, a, s)
} else l = P(e, a, t);
l.then((function() {

    a.getUniqueParent().updateContent(!0), a.forEachChild((function(e) {

        e.updateContent(!0)
    })), e.compute()
}))
}
}

function q(e, t) {

    if (!e.contentType  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_CustomizedFurniture)) {

        var n = Object.assign({
        }, e.productDataById),
    a = function(e, t, o) {

        if (o) {

            var i = HSCore.Model.PAssembly.derivePassemblys();
            Object.values(o).forEach((function(o) {

                var r = t;
                o.type  &&  i[o.type]  &&  void 0   == =  o.seekId  &&  (r = function(e, t, a) {

                    var o = a.localId ? a.localId : HSCore.Util.String.randomGUID(),
                    i = "local-" + o + "-" + t.id,
                    r = a.meta  &&  a.meta.contentType ? new HSCatalog.ContentType(a.meta.contentType) : new HSCatalog.ContentType("cabinet");
                    a.seekId = i;
                    var l = HSCatalog.Meta.create({
                    });
                return Object.assign(l, {

                    id: i,
                    localId: o,
                    unit: "cm",
                    productType: HSCatalog.ProductTypeEnum.PAssembly,
                    contentType: r,
                    XLength: 2,
                    YLength: 2,
                    ZLength: 2,
                    userFreeData: a,
                    productDataById: Object.assign({
                    }, n)
            }), t.productDataById[i] = l, e.productDataById[i] = l, l
    }(e, t, o)), a(e, r, o.children)
}))
}
};
a(e, e, t.children)
}
}

function G(e, t) {

    if ((!e.contentType  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_CustomizedFurniture))  &&  (!e.userFreeData  ||  "use own"  !=  e.userFreeData.materialFlag)  &&  e.styles instanceof Array) {

        var n = function(e, t, a) {

            if (a = a  ||  [], e.type  &&  -1  ! ==   t.indexOf(e.type)  &&  a.push(e), e.children)
            for (var o = 0, i = Object.values(e.children); o < i.length; o++) {

                var r = i[o];
                n(r, t, a)
            }
        return a
    },
a = function(e, t) {

    var n,
    a = p(e);
    try {

        for (a.s(); !(n = a.n()).done;) {

            var o = n.value;
            if (o.id   == =  t) return o
        }
} catch (e) {

a.e(e)
} finally {

a.f()
}
return null
},
o = function(e, t, n, a, o) {

    e[t] = n.value,
    a.push(n.value),
    o[n.value] = n.meta
};
if (e.contentType.isTypeOf(I)  &&  e.styles) {

    var i = a(e.styles, "cabinet_door_material");
    if (i) {

        o(t, "material", i, t.resources, e.productDataById);
        for (var r = i.value, l = 0; l < e.userFreeData.resources.length; l  +=  1)
        if (e.userFreeData.resources[l]   == =  e.userFreeData.material) {

            e.userFreeData.resources[l] = r;
            break
        }
    e.productDataById  &&  (delete e.productDataById[e.userFreeData.material], e.productDataById[r] = i.meta);
    for (var s = 0; s < e.userFreeData.children.length; s++) "content"   == =  e.userFreeData.children[s].type  &&  (e.userFreeData.children[s].materialComponentName = "cbnt_body");
    e.userFreeData.material = r
}
} else {

e.productDataById = e.productDataById  ||  {
},
t.resources = t.resources  ||  [];
var c = a(e.styles, "cabinet_body_material");
if (c) e.productDataById[c.value] = c.meta,
t.material = c.value,
t.resources.push(c.value),
n(t, ["box", "extrude"]).forEach((function(e) {

    e.material = c.value
}));
var d = a(e.styles, "cabinet_door_style"),
u = a(e.styles, "cabinet_door_material"),
g = a(e.styles, "cabinet_door_frame_style"),
f = a(e.styles, "cabinet_door_frame_material"),
h = a(e.styles, "cabinet_doorcore_material"),
m = a(e.styles, "cabinet_param_doorcore_material"),
y = (a(e.styles, "cabinet_param_doorcore_style"), a(e.styles, "cabinet_handle_style"));
n(t, ["content"]).forEach((function(n) {

    var a = n.localId;
    a  &&  (-1  ! ==   a.indexOf("id_handle") ? y  &&  o(n, "seekId", y, t.resources, e.productDataById) : -1  !=  a.indexOf("id_doorcore") ? (n.materialComponentName = "cbnt_body", u  &&  o(n, "material", h, t.resources, e.productDataById)) : -1  ! ==   a.indexOf("id_doorframe") ? (n.materialComponentName = "cbnt_body", g  &&  o(n, "seekId", g, t.resources, e.productDataById), f  &&  o(n, "material", f, t.resources, e.productDataById)) : -1  ! ==   a.indexOf("id_door")  &&  (n.materialComponentName = "cbnt_body", d  &&  o(n, "seekId", d, t.resources, e.productDataById), u  &&  o(n, "material", u, t.resources, e.productDataById)))
})),
n(t, ["passembly"]).forEach((function(n) {

    var a = n; - 1  ! ==   n.localId.indexOf("id_doorcoreG")  &&  (n.childTemplate  &&  (a = n.childTemplate), a.materialComponentName = "cbnt_body", m  &&  o(a, "material", m, t.resources, e.productDataById))
}))
}
}
}

function Q(e, t) {

    if ((!e.contentType  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_CustomizedFurniture))  &&  e.styles instanceof Array) {

        var n = function(e, t) {

            var n,
            a = p(e);
            try {

                for (a.s(); !(n = a.n()).done;) {

                    var o = n.value;
                    if (o.id   == =  t) return o
                }
        } catch (e) {

        a.e(e)
    } finally {

    a.f()
}
return null
}(e.styles, "cabinet_door_thickness");
n  &&  (0, o.setDoorBoardThickness)([t], parseInt(n.value, 10) / 1e3)
}
}

function Y(e, t) {

    if (!e.contentType  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_CustomizedFurniture)) {

        var n = (0, o.getEntitiesByContentType)(t, C),
        a = E(e.styles, "cabinet_door_style");
        n.forEach((function(e) {

            a  &&  a.meta.hasHandle ? e.setFlagOn(HSCore.Model.EntityFlagEnum.removed) : e.setFlagOff(HSCore.Model.EntityFlagEnum.removed)
        }))
}
}

function Z(e, t) {

    if (e.userFreeData  &&  e.userFreeData.configParams) {

        var n = [HSCatalog.ContentTypeEnum.ParamDrawer,
            HSCatalog.ContentTypeEnum.ParamDrawerKBCombo];
        if (!e.contentType  ||  e.contentType.isTypeOf(n))(0, o.getEntitiesByContentType)(t, C).forEach((function(t) {

            var n = t.getUniqueParent();
            if (n instanceof HSCore.Model.PContent) {

                var a = e.userFreeData.configParams.find((function(e) {

                    return e.id   == =  n.localId
                }));
            a  &&  !1   == =  a.visible  &&  t.setFlagOn(HSCore.Model.EntityFlagEnum.removed)
        }
}))
}
}

function X(e, t) {

    W(t, e)
}
}
