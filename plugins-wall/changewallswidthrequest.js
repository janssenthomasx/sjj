/**
 * Module: ChangeWallsWidthRequest
 * Original ID: 951715
 * Exports: ChangeWallsWidthRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeWallsWidthRequest = void 0;
var a = i(n(416996)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(635589),
p = n(815362);

function g(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return h(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? h(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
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
    o = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw o
}
}
}
}

function h(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}

function v(e, t, n, i) {

    var a = (0, c.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.ChangeWallsWidthRequest = function(e) {

    function t() {

        var e,
        n = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : [];
        (0, o.default)(this, t),
        (e = f(this, t))._walls = void 0,
        e._moveWallInfoMap = void 0,
        e._allWallBeforeData = void 0,
        e._changedWalls = new Set,
        e._openingUpdater = new Map,
        e._dirtyFloors = new Set,
        e._walls = n,
        e._moveWallInfoMap = new Map,
        e._allWallBeforeData = d.HSCore.Util.TgWall.getWallBeforeData(Object.values(e._walls[0].getUniqueParent().walls)),
        d.HSCore.Util.TgWall.getJointLinkWalls(e._walls).forEach((function(t) {

            return e._changedWalls.add(t)
        }));
    var i,
    a = g(e._walls);
    try {

        for (a.s(); !(i = a.n()).done;) {

            var r = i.value;
            r.mode  ! ==   d.HSCore.Model.WallMode.Inner  &&  r.mode  ! ==   d.HSCore.Model.WallMode.Outer  ||  e._moveWallInfoMap.set(r, {

                oldWidth: r.width,
                curve: r.curve.clone()
            })
    }
} catch (e) {

a.e(e)
} finally {

a.f()
}
if (n.length > 0) {

    var l = d.HSCore.Util.Layer.getEntityLayer(n[0]);
    d.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(l)
}
return e
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onActivate",
        value: function() {

            d.HSCore.Util.Joint.convertDIYTypeToXTypeJoints(this._walls)
        }
}, {

key: "onReceive",
value: function(e, n) {

    var i = this;
    return "change"  ! ==   e ? v(t, "onReceive", this, 3)([e, n]) : (this._move(n.value), this._changeWidth(n.value), d.HSCore.Util.TgWall.processWallsJoints(this._walls), d.HSCore.Util.TgWall.getJointLinkWalls(this._walls).forEach((function(e) {

        return i._changedWalls.add(e)
    })), this._updateOpenings(), !0)
}
}, {

key: "_move",
value: function(e) {

    if (0  ! ==   this._moveWallInfoMap.size) {

        var t, n = function(e, t, n) {

            var i = new p.Vector2(e.direction).normalize(),
            a = e.mode   == =  d.HSCore.Model.WallMode.Inner ? p.CONST.PI_2 : -p.CONST.PI_2,
            o = i.vecRotate(a);
            return o.multiply((t - n) / 2), o
        },
    i = g(this._moveWallInfoMap);
    try {

        for (i.s(); !(t = i.n()).done;) {

            var o = (0, a.default)(t.value, 2),
            r = o[0],
            l = o[1],
            s = n(r, e, l.oldWidth);
            if (Number.isNaN(s.x)  ||  Number.isNaN(s.y)) console.assert(!1, "ChangeWallsWidthRequest: offsetVec contains NaN number!");
            else {

                var c = l.curve.clone().translate(s);
                c instanceof p.Line2d  &&  ("number"  !=  typeof c.getOrigin().x  ||  "number"  !=  typeof c.getOrigin().y  ||  Number.isNaN(c.getOrigin().x)  ||  Number.isNaN(c.getOrigin().y)) ? console.assert(!1, "ChangeWallsWidthRequest: generate invalid wall.curve!") : r.curve = c
            }
    }
} catch (e) {

i.e(e)
} finally {

i.f()
}
}
}
}, {

key: "_changeWidth",
value: function(e) {

    this._walls.forEach((function(t) {

        t.width = e
    }))
}
}, {

key: "onCommit",
value: function() {

    var e = this;
    if (this._walls.length > 0) {

        d.HSCore.Util.TgWall.processWallsJoints(this._walls);
        var n = d.HSCore.Util.Layer.getEntityLayer(this._walls[0]),
        i = Object.values(n.walls);
        d.HSCore.Util.TgWall.getJointLinkWalls(this._walls).forEach((function(t) {

            return e._changedWalls.add(t)
        })), this._updateOpenings(), d.HSCore.Util.TgWall.updateLayerByWalls(i, n, {

        preHoleBuild: function() {

            e._getPOpenings().forEach((function(e) {

                return e.updateOpeningPos()
            }))
    }
}), this._dirtyFloors.forEach((function(e) {

return e.dirtyGeometry()
})), d.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit()
}
return v(t, "onCommit", this, 3)([]), this._walls
}
}, {

key: "onUndo",
value: function() {

    v(t, "onUndo", this, 3)([]), this._dirtyFloors.forEach((function(e) {

        return e.dirtyGeometry()
    }));
var e = this._walls.length ? this._walls[0].getUniqueParent() : void 0;
e instanceof d.HSCore.Model.Layer  &&  Object.values(e.openings).filter((function(e) {

    return d.HSCore.Util.Content.isSlabOpening(e)
})).forEach((function(e) {

return e.dirtyGeometry()
}))
}
}, {

key: "onRedo",
value: function() {

    v(t, "onRedo", this, 3)([]), this._dirtyFloors.forEach((function(e) {

        return e.dirtyGeometry()
    }));
var e = this._walls.length ? this._walls[0].getUniqueParent() : void 0;
e instanceof d.HSCore.Model.Layer  &&  Object.values(e.openings).filter((function(e) {

    return d.HSCore.Util.Content.isSlabOpening(e)
})).forEach((function(e) {

return e.dirtyGeometry()
}))
}
}, {

key: "_getPOpenings",
value: function() {

    var e = new Set;
    return this._changedWalls.forEach((function(t) {

        t.forEachContent((function(t) {

            t instanceof d.HSCore.Model.ParametricOpening  &&  e.add(t)
        }))
})), e
}
}, {

key: "_updateOpenings",
value: function() {

    var e = this;
    this._changedWalls.forEach((function(t) {

        return t.forEachContent((function(n) {

            if ((n instanceof d.HSCore.Model.Opening  ||  n instanceof d.HSCore.Model.DOpening  ||  n instanceof d.HSCore.Model.ParametricOpening  &&  1   == =  n.relatedWalls.length)  &&  !e._openingUpdater.has(n.id)) {

                n instanceof d.HSCore.Model.Opening  &&  n.getRefreshFloors(Array.from(e._dirtyFloors)).forEach((function(t) {

                    return e._dirtyFloors.add(t)
                }));
            var i = new p.Vector2(n),
            a = e._allWallBeforeData.get(t.id).curve;
            e._openingUpdater.set(n.id, {

                updater: d.HSCore.Util.Opening.getWallChangeUpdater(n, {

                    wallCurve: a,
                    openingPos: i
                }, t),
            dist: i.distanceTo(a.getProjectedPtBy(i)),
            wall: t,
            opening: n
        })
}
}))
})), this._openingUpdater.forEach((function(e) {

if (e.opening instanceof d.HSCore.Model.Opening  ||  e.opening instanceof d.HSCore.Model.DOpening) {

    var t = e.wall.width;
    d.HSCore.Util.Content.isWallNiche(e.opening)  &&  (t = e.wall.width - 2 * e.dist), p.MathUtil.isNearlySmaller(t, .001)  &&  (t = .001), e.opening.thickness = t, e.updater.update()
}
}))
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "修改墙体厚度"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
