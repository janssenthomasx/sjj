/**
 * Module: B3Room
 * Original ID: 192784
 * Exports: B3Room
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.B3Room = void 0;
var r = n(a(797560)),
o = n(a(684190)),
i = n(a(999944)),
l = n(a(126007)),
c = n(a(474653)),
s = n(a(690294)),
u = a(44e4),
d = a(210522),
p = a(263151),
f = a(556963),
m = a(388435),
g = a(268037),
h = a(286349),
y = a(114210),
v = a(872663),
b = a(635589);

function _(e, t) {

    var a = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!a) {

        if (Array.isArray(e)  ||  (a = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return C(e, t);
                var a = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  a  &&  e.constructor  &&  (a = e.constructor.name), "Map"   == =  a  ||  "Set"   == =  a ? Array.from(e) : "Arguments"   == =  a  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? C(e, t) : void 0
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

function C(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
    return n
}

function S(e, t, a) {

    return t = (0, c.default)(t),
    (0, l.default)(e, P() ? Reflect.construct(t, a  ||  [], (0, c.default)(e).constructor) : t.apply(e, a))
}

function P() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (P = function() {

    return !!e
})()
}
t.B3Room = function(e) {

    function t(e) {

        return (0, o.default)(this, t),
        S(this, t, [e])
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "buildBom3Data",
        value: function(e) {

            var t = e.getInstanceId(),
            a = (0, p.turnEntityToBom3Entity)(e);
            a.type.classType = h.relatedClass[a.type.classType]  ||  a.type.classType;
            var n = {

                id: t
            };
        (0, p.setObjectParameterValues)(n, e, (0, r.default)((0, r.default)((0, r.default)({
        }, "type", "type"), "displayName", "displayName"), "displayNameCustom", "displayNameCustom"));
    var o = b.HSCore.Util.Room.getRelatedRooms(t);
    if (o.length > 0) {

        var i = HSApp.App.getApp(),
        l = o.map((function(e) {

            var t = i.floorplan.getEntityById(e),
            a = t.roomType;
            return {

                id: e,
                type: a  ||  "",
                displayName: HSApp.Util.Room.getRoomTypeDisplayNameByRoomType(a)  ||  "",
                displayNameCustom: t.roomTypeDisplayName  ||  ""
            }
    }));
n.relationRooms = l
}
var c = {

    entity: a,
    roomInfo: n,
    faces: (0, p.genBom3DataFromGroup)(this.context.roomFaces, t, new d.B3Face(this.context)),
    contents: this.buildContentData(e),
    moldings: this.buildMoldingData(e),
    customizations: this.buildCustomizationData(e),
    customizedModelings: this.buildCustomizedData(e)
};
return (0, p.setObjectParameterValues)(c, e, {

    spaceGirth: "spaceGirth"
}), c
}
}, {

key: "buildMoldingData",
value: function(e) {

    var t = e.getInstanceId();
    return (0, p.genBom3DataFromGroup)(this.context.roomMoldings, t, new f.B3Molding(this.context))
}
}, {

key: "buildContentData",
value: function(e) {

    var t = e.getInstanceId();
    return this.context.roomContents.has(t) ? (0, p.genContentsInfo)(this.context.roomContents.get(t)) : []
}
}, {

key: "buildCustomizationData",
value: function(e) {

    var t = e.getInstanceId(),
    a = this.context.roomCustomizations.get(t);
    return a ? a.map((function(e) {

        return (0, m.dumpEntity)(e)
    })) : []
}
}, {

key: "buildCustomizedData",
value: function(e) {

    var t = e.getInstanceId(),
    a = [],
    n = [],
    r = [],
    o = [],
    i = this.context.roomCustomizedModels.get(t),
    l = new g.B3CustomizedModel(this.context),
    c = new v.B3NCustomizedFeatureModel(this.context);
    if (i) {

        var s, u = _(i);
        try {

            for (u.s(); !(s = u.n()).done;) {

                var d = s.value,
                p = d.getParameterValue("customizedType");
                d instanceof y.NCustomizedFeatureModelEntity ? p   == =  v.NCustomizedModelResultType.StructureInfo ? a.push(c.buildBom3Data(d)) : p   == =  v.NCustomizedModelResultType.SketchMolding ? r.push(c.buildBom3Data(d)) : p   == =  v.NCustomizedModelResultType.ParametricCeiling ? n.push(c.buildBom3Data(d)) : p   == =  v.NCustomizedModelResultType.DIYModel  &&  o.push(c.buildBom3Data(d)) : p   == =  g.CuztomizedMoadlResultType.StructureInfo ? a.push(l.buildBom3Data(d)) : p   == =  g.CuztomizedMoadlResultType.SketchMolding ? r.push(l.buildBom3Data(d)) : p   == =  g.CuztomizedMoadlResultType.ParametricCeiling ? n.push(l.buildBom3Data(d)) : p   == =  g.CuztomizedMoadlResultType.DIYModel  &&  o.push(l.buildBom3Data(d))
            }
    } catch (e) {

    u.e(e)
} finally {

u.f()
}
}
return {

    structures: a,
    paramaterModels: n,
    sketchModels: r,
    diyModels: o
}
}
}])
}(u.B3Entity)
}
