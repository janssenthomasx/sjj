/**
 * Module: module_254328
 * Original ID: 254328
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(796219)),
o = n(a(751224)),
i = n(a(416996)),
l = n(a(684190)),
c = n(a(999944)),
s = n(a(126007)),
u = n(a(474653)),
d = n(a(690294));

function p(e, t) {

    var a = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!a) {

        if (Array.isArray(e)  ||  (a = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return f(e, t);
                var a = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  a  &&  e.constructor  &&  (a = e.constructor.name), "Map"   == =  a  ||  "Set"   == =  a ? Array.from(e) : "Arguments"   == =  a  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? f(e, t) : void 0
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

function f(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
    return n
}

function m(e, t, a) {

    return t = (0, u.default)(t),
    (0, s.default)(e, g() ? Reflect.construct(t, a  ||  [], (0, u.default)(e).constructor) : t.apply(e, a))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, a, n, r) {

        var o;
        return (0, l.default)(this, t),
        (o = m(this, t)).app = e,
        o.restoreData = a,
        o.room = n,
        o.proxyObjectsMap = r,
        o
    }
return (0, d.default)(t, e),
(0, c.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this;
            if (this.restoreData  &&  this.app) {

                var t = [];
                this.room ? (this.clearRoom(this.room), t = t.concat(this.restoreRoom(this.room))) : (this.app.floorplan.forEachRoom((function(t) {

                    e.clearRoom(t)
                })), this.app.floorplan.forEachRoom((function(a) {

                t = t.concat(e.restoreRoom(a))
            })));
        var a = new Map;
        t.forEach((function(e) {

            var t = HSCore.Util.Layer.getEntityLayer(e);
            t  &&  (a.get(t) ? a.get(t).push(e) : a.set(t, [e]))
        }));
    var n, r = p(a);
    try {

        for (r.s(); !(n = r.n()).done;) {

            var o = (0, i.default)(n.value, 2),
            l = o[0],
            c = o[1];
            l.holeBuilder.buildHole(c.map((function(e) {

                return e.id
            })))
    }
} catch (e) {

r.e(e)
} finally {

r.f()
}
t.forEach((function(e) {

    if (e instanceof HSCore.Model.Opening  &&  e.isDoorStoneMaterialEnabled()) {

        var t = e.getDoorStoneFace();
        if (!t  ||  !t.material  ||  !t.material.mixpaint) return;
        t.material.mixpaint.polygons.forEach((function(e) {

            e.grid instanceof HSCore.Model.PatternGrid  &&  e.grid.recomputeTemplate(e)
        })), t.dirtyGeometry()
}
})), this.restoreCustomizedPMModles()
}
}
}, {

key: "clearRoom",
value: function(e) {

    var t = this,
    a = this.context.transManager.startSession(),
    n = HSApp.Util.ImportUtil.getContentsInRoom(e),
    r = HSApp.Util.ImportUtil.getOpeningsInRoom(e);
    n = n.concat(r);
    var o = [],
    i = function(e) {

        e instanceof HSCore.Model.Group  &&  e.members.forEach((function(e) {

            i(e)
        }));
    var a = e.getProxyObject();
    if (a) {

        var n = a.prepareUndoData(e);
        if (n) return t.proxyObjectsMap.set(e.id, n), a.removeFromFloorplan(e), void n.prepareRedo()
    }
o.push(e)
};
n.forEach((function(e) {

    i(e)
})), HSApp.Util.ImportUtil.deleteProducts(o), a.end()
}
}, {

key: "restoreRoom",
value: function(e) {

    var t = this,
    a = this.app.floorplan,
    n = this.restoreData.roomData.get(e.id),
    r = HSCore.Util.Layer.getEntityLayer(e);
    if (n  &&  r) {

        var o = {
        };
    n.contents.dumps.forEach((function(e) {

        o[e.id] = e
    })), n.contents.openingDumps.forEach((function(e) {

    o[e.id] = e
}));
var i = {

    data: o,
    materialsData: n.contents.materialsData,
    productsMap: n.contents.productsMap,
    entities: {
    },
materials: new Map,
states: n.contents.statesMap,
constraints: n.contents.constraintMap
};
Object.keys(a.entityList).forEach((function(e) {

    var t = a.entityList[e];
    (t instanceof HSCore.Model.Layer  ||  t.instanceOf(HSConstants.ModelClass.NgWall)  ||  t instanceof HSCore.Model.Face  &&  1   == =  Object.values(t.parents).length  &&  Object.values(t.parents)[0].instanceOf(HSConstants.ModelClass.NgWall)  ||  t instanceof HSCore.Model.Slab)  &&  (i.entities[e] = t, i.data[e]  ||  (i.data[e] = {

        id: e
    }))
}));
var l = {
};
n.contents.dumps.forEach((function(e) {

    var t = HSCore.Model.Entity.loadFromDump(e, i);
    t  &&  (l[t.id] = t)
})), n.contents.dumps.forEach((function(e) {

var n = l[e.id];
if (n instanceof HSCore.Model.Content) {

    var r;
    e.host  &&  (r = a.getEntityById(e.host)  ||  l[e.host]);
    var o = [];
    if (e.p  &&  e.p.forEach((function(e) {

        var t = a.getEntityById(e)  ||  l[e];
        t  &&  o.push(t)
    })), t.addContent(n, o, r), t.proxyObjectsMap  &&  t.proxyObjectsMap.get(n.id)) t.proxyObjectsMap.get(n.id).undo()
}
}));
var c = HSApp.Util.ImportUtil.getFaces(e);
if (c) {

    c.faces.forEach((function(e) {

        var a = n.faceMap.get(e.id);
        a  &&  t.setFaceMaterialAndMoldings(e, a)
    }));
var s = n.faceMap.get(c.ceiling.id);
if (s  &&  (this.setFaceMaterialAndMoldings(c.ceiling, s), s = n.faceMap.get(c.floor.id))) {

    this.setFaceMaterialAndMoldings(c.floor, s);
    var u = [];
    return n.contents.openingDumps.forEach((function(e) {

        var n = HSCore.Model.Entity.loadFromDump(e, i);
        if (n  &&  n instanceof HSCore.Model.Opening) {

            var o, l = [];
            e.p  &&  e.p.forEach((function(e) {

                var t = a.getEntityById(e);
                t  &&  l.push(t)
            })), e.host  &&  (o = a.getEntityById(e.host)), r.addChild(n), t.addContent(n, l, o), u.push(n)
    }
})), u
}
}
}
}
}, {

key: "restoreCustomizedPMModles",
value: (a = (0, o.default)(r.default.mark((function e() {

    var t;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (t = this.restoreData.customizedPMs) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        return t.rootModel.webCADDocument = t.webCADDocument, e.next = 2, t.rootModel.openDiyDocument(!1);
        case 2:
        t.insModels.forEach((function(e) {

            HSApp.Util.CustomizedPMModel.addCustomizedPMInstance({

                insModel: e,
                rootModel: t.rootModel
            })
    }));
case 3:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return a.apply(this, arguments)
})
}, {

key: "setFaceMaterialAndMoldings",
value: function(e, t) {

    if (e.material = t.material, e.removeAllMoldings(), t.moldings)
    for (var a in t.moldings) {

        t.moldings[a].forEach((function(t) {

            t.assignTo(e), e.addMolding(t)
        }))
}
e.dirtyGeometry()
}
}, {

key: "addContent",
value: function(e, t, a) {

    a  &&  e.assignTo(a), t.forEach((function(t) {

        t.addChild(e), t.onEntityDirty()
    }))
}
}, {

key: "getDescription",
value: function() {

    return "一键还原-还原样板间"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.TemplateDesign
}
}]);
var a
}(HSApp.Cmd.Command)
}
