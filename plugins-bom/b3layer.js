/**
 * Module: B3Layer
 * Original ID: 250190
 * Exports: B3Layer
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.B3Layer = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(44e4),
u = a(263151),
d = a(192784),
p = a(919995),
f = a(915847),
m = a(230181),
g = a(377347),
h = a(587368),
y = a(388435),
v = a(511711);

function b(e, t) {

    var a = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!a) {

        if (Array.isArray(e)  ||  (a = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return _(e, t);
                var a = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  a  &&  e.constructor  &&  (a = e.constructor.name), "Map"   == =  a  ||  "Set"   == =  a ? Array.from(e) : "Arguments"   == =  a  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? _(e, t) : void 0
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

function _(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
    return n
}

function C(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, S() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function S() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (S = function() {

    return !!e
})()
}
t.B3Layer = function(e) {

    function t(e) {

        return (0, r.default)(this, t),
        C(this, t, [e])
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildBom3Data",
        value: function(e) {

            var t = {
            };
        t.entity = (0, u.turnEntityToBom3Entity)(e), (0, u.setObjectParameterValues)(t, e, {

            floorSlabIds: "floorSlabIds",
            ceilingSlabIds: "ceilingSlabIds",
            wallHeight: "wallHeight",
            wallThickness: "wallThickness",
            slabThickness: "slabThickness",
            layerType: "layerType"
        }, !0);
    var a = e.getId();
    t.rooms = (0, u.genBom3DataFromGroup)(this.context.layerRooms, a, new d.B3Room(this.context)), t.walls = (0, u.genBom3DataFromGroup)(this.context.layerWalls, a, new p.B3Wall(this.context)), t.wallOpenings = (0, u.genBom3DataFromGroup)(this.context.layerOpenings, a, new f.B3Opening(this.context));
    var n = (0, u.genBom3DataFromGroup)(this.context.concealWork, a, new h.B3ConcealedWork(this.context));
    return t.concealedWork = n.length ? n[0] : void 0, this.setRoomCorners(t.rooms, this.createCorner(e)), t.other = this.createOtherData(e), t.innerArea = e.getParameterValue("innerArea"), t.designArea = e.getParameterValue("designArea"), t.customizedPMModels = this.context.layerCustomizedPMModels.get(a), t.customizedPMModels  &&  (this.dealDIYPaveData(t.customizedPMModels), t.customizedPMModels = t.customizedPMModels.map(y.dumpEntity)), t
}
}, {

key: "dealDIYPaveData",
value: function(e) {

    var t = this;
    e.forEach((function(e) {

        e.getChildren().forEach((function(e) {

            var a = e.getChildren();
            if (a.length) {

                var n = e.getParameterValue("2D");
                if (n) {

                    var r = (0, u.turnPaveEntityToBom3Data)(a, new v.B3Region(t.context));
                    Object.assign(n, r), e.setChildren([])
                }
        }
}))
}))
}
}, {

key: "createOtherData",
value: function(e) {

    var t = this.context.layerContents.get(e.getId());
    if (t) {

        var a = t.filter((function(e) {

            return void 0   == =  e.instance.getParameterValue("roomId")
        }));
    return (0, u.genContentsInfo)(a)
}
return []
}
}, {

key: "setRoomCorners",
value: function(e, t) {

    var a, n = b(e);
    try {

        for (n.s(); !(a = n.n()).done;) {

            var r = a.value,
            o = r.entity.instance.id,
            i = t.get(o);
            i  ||  (i = []), r.relations = {

                exposedCorners: i
            }
    }
} catch (e) {

n.e(e)
} finally {

n.f()
}
}
}, {

key: "createCorner",
value: function(e) {

    var t = g.HSApp.App.getApp(),
    a = void 0;
    t.floorplan.scene.forEachLayer((function(t) {

        t.id   == =  e.getId()  &&  (a = t)
    }));
var n = new Map;
if (a) {

    var r, o = b((new m.ExposedCornerCreator).create(a));
    try {

        for (o.s(); !(r = o.n()).done;) {

            var i = r.value,
            l = i.roomId;
            n.has(l) ? n.get(l).push(i) : n.set(l, [i])
        }
} catch (e) {

o.e(e)
} finally {

o.f()
}
}
return n
}
}])
}(s.B3Entity)
}
