/**
 * Module: ParameterWindowEntity
 * Original ID: 557067
 * Exports: ParameterWindowEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ParameterWindowEntity = void 0;
var r = n(a(416996)),
o = n(a(684190)),
i = n(a(999944)),
l = n(a(126007)),
c = n(a(474653)),
s = n(a(690294)),
u = a(635589),
d = a(815362),
p = a(306931),
f = a(321465),
m = a(116057),
g = a(919367),
h = a(684604),
y = a(748251);

function v(e, t) {

    var a = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!a) {

        if (Array.isArray(e)  ||  (a = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return b(e, t);
                var a = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  a  &&  e.constructor  &&  (a = e.constructor.name), "Map"   == =  a  ||  "Set"   == =  a ? Array.from(e) : "Arguments"   == =  a  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? b(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

a  &&  (e = a);
var n = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return n  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[n++]
    }
},
e: function(e) {

    throw e
},
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
l = !1;
return {

    s: function() {

        a = a.call(e)
    },
n: function() {

    var e = a.next();
    return i = e.done,
    e
},
e: function(e) {

    l = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  a.return  ||  a.return()
    } finally {

    if (l) throw o
}
}
}
}

function b(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
    return n
}

function _(e, t, a) {

    return t = (0, c.default)(t),
    (0, l.default)(e, C() ? Reflect.construct(t, a  ||  [], (0, c.default)(e).constructor) : t.apply(e, a))
}

function C() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (C = function() {

    return !!e
})()
}
t.ParameterWindowEntity = function(e) {

    function t() {

        return (0, o.default)(this, t),
        _(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "buildChildren",
        value: function(e) {

            if (e.children) {

                var t, a = v(Object.values(e.children).filter((function(e) {

                    return e instanceof u.HSCore.Model.NCustomizedModelMolding
                })));
            try {

                for (a.s(); !(t = a.n()).done;) {

                    var n = t.value;
                    this.addChild((new h.ParameterWindowPocketEntity).accept(n))
                }
        } catch (e) {

        a.e(e)
    } finally {

    a.f()
}
}
if (e.properties.get("cstCZ")) {

    var r = u.HSCore.Util.IDGenerator.generate(void 0, u.HSCore.Util.IDGeneratorType.Entity),
    o = new u.HSCore.Model.Parametrization.WindowSill(r);
    this.addChild(new y.ParameterWindowSillStoneEntity(this, e).accept(o))
}
}
}, {

key: "buildEntityData",
value: function(e) {

    this.setInstanceData(this.getInstanceData(e)), this.setType((0, m.genEntityTypeFromContent)(e)), this.setCategory((0, m.genCategoryDataFromContent)(e))
}
}, {

key: "getInstanceData",
value: function(e) {

    var t, a, n, o, i = new f.InstanceData(e.id),
    l = Math.abs(new d.Loop(e.pathSegments).calcArea()),
    c = {

        distanceToFloor: 0
    },
s = (null   == =  (t = e.getPropertiesNode(u.HSConstants.ParametricDoorWindowSystemVariablesName.OrdinaryWindowWidth))  ||  void 0   == =  t ? void 0 : t.value)  ||  0,
p = (null   == =  (a = e.getPropertiesNode(u.HSConstants.ParametricDoorWindowSystemVariablesName.OrdinaryWindowHeight))  ||  void 0   == =  a ? void 0 : a.value)  ||  0,
h = (null   == =  (n = e.getPropertiesNode(u.HSConstants.ParametricDoorWindowSystemVariablesName.OrdinaryWindowDepth))  ||  void 0   == =  n ? void 0 : n.value)  ||  0,
y = (null   == =  (o = e.getPropertiesNode(u.HSConstants.ParametricDoorWindowSystemVariablesName.OrdinaryWindowGroundClearance))  ||  void 0   == =  o ? void 0 : o.value)  ||  0,
v = g.Utils.convertLengthToDatabaseUnit([s, p, h]);
if (c.distanceToFloor = g.Utils.convertLengthToDatabaseUnit([y])[0], e.contentType.isTypeOf(u.HSCatalog.ContentTypeEnum.CornerWindow)  ||  e.contentType.isTypeOf("corner window")) {

    var b, _, C = (null   == =  (b = e.getPropertiesNode(u.HSConstants.ParametricDoorWindowSystemVariablesName.CornerWindowLeftWidth))  ||  void 0   == =  b ? void 0 : b.value)  ||  0,
    S = (null   == =  (_ = e.getPropertiesNode(u.HSConstants.ParametricDoorWindowSystemVariablesName.CornerWindowRightWidth))  ||  void 0   == =  _ ? void 0 : _.value)  ||  0,
    P = g.Utils.convertLengthToDatabaseUnit([C, S]),
    k = (0, r.default)(P, 2),
    w = k[0],
    T = k[1];
    v[0] = w + T
} else if (e.contentType.isTypeOf("corner bay window")) {

var M, D, I, E, x, A = null   == =  (M = e.getPropertiesNode(u.HSConstants.ParametricDoorWindowSystemVariablesName.CornerBayWindowLeftWidth))  ||  void 0   == =  M ? void 0 : M.value,
R = (null   == =  (D = e.getPropertiesNode(u.HSConstants.ParametricDoorWindowSystemVariablesName.CornerBayWindowRightWidth))  ||  void 0   == =  D ? void 0 : D.value)  ||  0,
H = g.Utils.convertLengthToDatabaseUnit([A, R]),
O = (0, r.default)(H, 2),
N = O[0],
B = O[1];
v[0] = N + B, v[1] = g.Utils.convertLengthToDatabaseUnit([(null   == =  (I = e.getPropertiesNode(u.HSConstants.ParametricDoorWindowSystemVariablesName.CornerBayWindowHeight))  ||  void 0   == =  I ? void 0 : I.value)  ||  0])[0], v[2] = g.Utils.convertLengthToDatabaseUnit([(null   == =  (E = e.getPropertiesNode(u.HSConstants.ParametricDoorWindowSystemVariablesName.CornerBayWindowLeftDepth))  ||  void 0   == =  E ? void 0 : E.value)  ||  0])[0], c.distanceToFloor = g.Utils.convertLengthToDatabaseUnit([(null   == =  (x = e.getPropertiesNode(u.HSConstants.ParametricDoorWindowSystemVariablesName.CornerBayWindowGroundClearance))  ||  void 0   == =  x ? void 0 : x.value)  ||  0])[0]
}
i.addParameter(new f.Parameter("parentId", e.parent  &&  e.parent.id, f.DataType.String), new f.Parameter("rotation", [e.XRotation, e.YRotation, e.ZRotation], f.DataType.ArrayPoint3D), new f.Parameter("size", g.Utils.formatNumberPoints(v), f.DataType.ArrayPoint3D), new f.Parameter("area", g.Utils.formatNumberPoints(v[0] * v[1]), f.DataType.Number), new f.Parameter("projectArea", g.Utils.formatNumberPoints(l), f.DataType.Number), new f.Parameter("parameters", c, f.DataType.Object), new f.Parameter("layerId", e.parent  &&  e.parent.id, f.DataType.String), new f.Parameter("isBelongTwoRooms", (0, m.checkBelongTwoRooms)(e), f.DataType.Boolean), new f.Parameter("realSize", g.Utils.formatNumberPoints([v[0], v[2], v[1]]), f.DataType.ArrayPoint3D));
var F = e.getHost(),
L = u.HSCore.Util.Room.getRoomContentIn(e);
return i.addParameter(new f.Parameter("roomId", L  &&  L.id, f.DataType.String)), i.addParameter(new f.Parameter("hostId", F  &&  F.id, f.DataType.String)), i
}
}])
}(p.AcceptEntity)
}
