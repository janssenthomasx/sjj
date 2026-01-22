/**
 * Module: EntityBound
 * Original ID: 79148
 * Exports: EntityIntersectionPoint, EntityInternalRegion, EntityBound
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.EntityIntersectionPoint = t.EntityInternalRegion = t.EntityBound = void 0;
var o = a(n(126007)),
i = a(n(474653)),
r = a(n(713688)),
l = a(n(690294)),
s = a(n(420799)),
c = a(n(684190)),
d = a(n(999944));

function u(e, t, n) {

    return t = (0, i.default)(t),
    (0, o.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, i.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}

function g(e, t, n, a) {

    var o = (0, r.default)((0, i.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
var f = function() {

    function e() {

        (0, c.default)(this, e)
    }
return (0, d.default)(e, null, [{

        key: "sortOn",
        value: function(t, n) {

            var a = (arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : e.INCREASING)   == =  e.INCREASING;
            return t.sort((function(e, t) {

                return e[n] < t[n] ? a ? -1 : 1 : e[n] > t[n] ? a ? 1 : -1 : 0
            })), t
    }
}])
}();
f.INCREASING = 1,
f.DESCENDING = 2;
t.default = function() {

    function e() {

        (0, c.default)(this, e)
    }
return (0, d.default)(e, null, [{

        key: "getRegions",
        value: function(t) {

            var n = e.createChildrenBounds(t),
            a = e.classifyAndSortBounds(n),
            o = a.horizontalBounds,
            i = a.verticalBounds;
            return e.createRegionsFromHorizontalAndVerticalBounds(o, i)
        }
}, {

key: "getRegionsOfWardrobeFrame",
value: function(t) {

    var n = [],
    a = [],
    o = e.createChildrenBounds(t),
    i = e.classifyAndSortBounds(o);
    a.push.apply(a, (0, s.default)(i.verticalBounds));
    var r = function(e, t) {

        e.left  +=  t.x, e.right  +=  t.x, e.front  +=  t.y, e.back  +=  t.y, e.top  +=  t.z, e.bottom  +=  t.z
    };
return Object.values(t.children).forEach((function(t) {

    if (t instanceof HSCore.Model.PAssembly  &&  e.isLegalEntity(t)) {

        var o = e.createChildrenBounds(t),
        i = e.classifyAndSortBounds(o),
        l = {

            x: t.x,
            y: t.y,
            z: t.z
        };
    i.horizontalBounds.forEach((function(e) {

        r(e, l), n.push(e)
    })), i.verticalBounds.forEach((function(e) {

    r(e, l), a.push(e)
}))
}
})), f.sortOn(n, "bottom"), f.sortOn(a, "left"), e.createRegionsFromHorizontalAndVerticalBounds(n, a)
}
}, {

key: "getRegionsOfCornerCabinets",
value: function(t) {

    for (var n = e.createChildrenBounds(t), a = e.classifyAndSortBounds(n), o = a.horizontalBounds, i = a.verticalBounds, r = [], l = 0; l < o.length - 1; l++) {

        var s = void 0;
        i.length  >=  2 ? s = _.composeRegion(i[0], i[i.length - 1], o[l], o[l + 1]) : ((s = new _).front = o[l].front, s.back = o[l].back, s.left = o[l].left, s.right = o[l].right, s.bottom = o[l].top, s.top = o[l + 1].bottom), r.push(s)
    }
return r
}
}, {

key: "getRegionsOfFunctionCabinet",
value: function(t) {

    var n = e.createChildrenBounds(t),
    a = e.classifyAndSortBounds(n),
    o = a.horizontalBounds,
    i = a.verticalBounds,
    r = [];
    if (Object.values(t.contents).findIndex((function(e) {

        return e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Sink)
    }))  >=  0  &&  1   == =  o.length  &&  2   == =  i.length) {

    var l = {

        bottom: t.z + .3
    },
s = _.composeRegion(i[0], i[1], o[0], l);
r.push(s)
}
return r
}
}, {

key: "createRegionsFromHorizontalAndVerticalBounds",
value: function(e, t) {

    var n = [],
    a = .05,
    o = t.slice().reverse();
    return e.forEach((function(e, i, r) {

        for (var l = [{

                x: e.left + a,
                y: (e.front + e.back) / 2,
                z: e.bottom + a
            }], s = function() {

        for (var s = l.shift(), c = void 0, d = i + 1; d < r.length; d++)
        if (s.x < r[d].right  &&  s.x > r[d].left) {

            c = r[d];
            break
        }
    if (void 0   == =  c) return 1;
    var u = o.findIndex((function(t, n, a) {

        return s.x > t.right  &&  t.right  >=  e.left  &&  s.z > t.bottom  &&  s.z < t.top
    })),
p = u  >=  0 ? o[u] : void 0,
g = t.findIndex((function(t, n, a) {

    return s.x  <=  t.right  &&  t.left  <=  e.right  &&  s.z > t.bottom  &&  s.z < t.top
})),
f = g  >=  0 ? t[g] : void 0;
f  &&  f.right < e.right  &&  l.push({

    x: f.left + a,
    y: s.y,
    z: s.z
});
var h = _.composeRegion(p, f, e, c);
n.push(h)
}; l.length > 0;) s()
})), n
}
}, {

key: "classifyAndSortBounds",
value: function(e) {

    var t = [],
    n = [];
    return e.forEach((function(e) {

        e.isHorizontal ? t.push(e) : e.isVertical  &&  n.push(e)
    })), f.sortOn(t, "bottom"), f.sortOn(n, "left"), {

    horizontalBounds: t,
    verticalBounds: n
}
}
}, {

key: "getRegionPoints",
value: function(t) {

    var n = e.createChildrenBounds(t),
    a = e.computeIntersectionRegionPoints(n),
    o = e.getBorderRegionPoints(n, a);
    return a.concat(o)
}
}, {

key: "createChildrenBounds",
value: function(t) {

    var n = [];
    return t.forEachChild((function(t) {

        if (e.isLegalEntity(t)) {

            var a = new m(t);
            n.push(a)
        }
})), n
}
}, {

key: "computeIntersectionRegionPoints",
value: function(t) {

    var n = {
    },
a = {
};
return t.forEach((function(o) {

    t.forEach((function(t) {

        var i = e.getExpectBoundsForApplyIntersection(o, t);
        if (i) {

            var r = i[0].name + " - " + i[1].name;
            if (!n[r]) m.computeIntersection(i[0], i[1]).forEach((function(e) {

                a[e.name] = e
            })), n[r] = !0
    }
}))
})), Object.values(a)
}
}, {

key: "getBorderRegionPoints",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : [],
    n = [];
    return e.forEach((function(e) {

        e.selfRegionPoints.forEach((function(e) {

            for (var a = !1, o = 0; o < t.length; o++) {

                var i = t[o];
                if (HSCore.Util.Math.nearlyEquals(e.x, i.x)  &&  HSCore.Util.Math.nearlyEquals(e.z, i.z)) {

                    a = !0;
                    break
                }
        }
    a  ||  n.push(e)
}))
})), n
}
}, {

key: "getExpectBoundsForApplyIntersection",
value: function(e, t) {

    if (e  !=  t) {

        if (e.isHorizontal  &&  t.isVertical) return [e, t];
        if (e.isVertical  &&  t.isHorizontal) return [t, e]
    }
return null
}
}, {

key: "isLegalEntity",
value: function(e) {

    var t = [HSCatalog.ContentTypeEnum.ParamSwingDoor, HSCatalog.ContentTypeEnum.ParamSlidingDoor];
    if (e.contentType  &&  e.contentType.isTypeOf(t)) return !1;
    var n = e.XRotation,
    a = e.YRotation;
    return !(!HSCore.Util.Math.isZero(n)  ||  !HSCore.Util.Math.isZero(a))
}
}])
}();
var h = function() {

    return (0, d.default)((function e() {

        (0, c.default)(this, e), this.guid = void 0, this.guid = HSCore.Util.String.randomGUID()
    }), [{

        key: "name",
        get: function() {

            return this.guid
        }
}, {

key: "dispose",
value: function() {
}
}])
}(),
m = t.EntityBound = function(e) {

    function t(e) {

        var n;
        return (0, c.default)(this, t),
        (n = u(this, t)).entity = void 0,
        n.left = 0,
        n.right = 0,
        n.top = 0,
        n.bottom = 0,
        n.front = 0,
        n.back = 0,
        n.entity = e,
        n.computeBound(e),
        n
    }
return (0, l.default)(t, e),
(0, d.default)(t, [{

        key: "isBackBoard",
        get: function() {

            return this.depth < this.width  &&  this.depth < this.height
        }
}, {

key: "isHorizontal",
get: function() {

    return !this.isBackBoard  &&  this.width > this.height
}
}, {

key: "isVertical",
get: function() {

    return !this.isBackBoard  &&  this.height > this.width
}
}, {

key: "width",
get: function() {

    return this.right - this.left
}
}, {

key: "height",
get: function() {

    return this.top - this.bottom
}
}, {

key: "depth",
get: function() {

    return this.back - this.front
}
}, {

key: "computeBound",
value: function(e) {

    if (this.entity) {

        this.entity.localId;
        this.entity instanceof HSCore.Model.PExtruding ? this.getPextrudingBound(this.entity) : (this.left = this.entity.x - this.entity.XLength / 2, this.right = this.entity.x + this.entity.XLength / 2, this.top = this.entity.z + this.entity.ZLength, this.bottom = this.entity.z, this.front = this.entity.y - this.entity.YLength / 2, this.back = this.entity.y + this.entity.YLength / 2)
    }
}
}, {

key: "getPextrudingBound",
value: function(e) {

    var t = this.checkPextrudingType(e);
    if ("unknown"  !=  t) {

        var n = Number.MAX_VALUE,
        a = -Number.MAX_VALUE,
        o = -Number.MAX_VALUE,
        i = Number.MAX_VALUE,
        r = Number.MAX_VALUE,
        l = -Number.MAX_VALUE;
        switch (e.paths[0].children.forEach((function(e) {

            e.x < n  &&  (n = e.x), e.x > a  &&  (a = e.x), e.y < i  &&  (i = e.y), e.y > o  &&  (o = e.y), e.z < r  &&  (r = e.z), e.z > l  &&  (l = e.z)
        })), t) {

        case "laminateboard":
        this.left = n, this.right = a, this.front = i, this.back = o, this.bottom = r + e.z, this.top = this.bottom + e.height;
        break;
        case "sideboard":
        var s = [];
        e.paths[0].children.forEach((function(e) {

            s.push(new THREE.Vector2(e.y, e.z))
        })), GeLib.PolygonUtils.isCounterClockwise(s) ? (this.left = n, this.right = this.left + e.height, this.front = i, this.back = o, this.bottom = r + e.z, this.top = l + e.z) : (this.right = a, this.left = this.right - e.height, this.front = i, this.back = o, this.bottom = r + e.z, this.top = l + e.z)
}
}
}
}, {

key: "checkPextrudingType",
value: function(e) {

    var t, n, a, o = !0,
    i = !0,
    r = !0;
    return e.paths[0].children.forEach((function(e, l) {

        0  ==  l  &&  (t = e.x, n = e.y, a = e.z), HSCore.Util.Math.nearlyEquals(t, e.x)  ||  (o = !1, t = e.x), HSCore.Util.Math.nearlyEquals(n, e.y)  ||  (i = !1, n = e.y), HSCore.Util.Math.nearlyEquals(a, e.z)  ||  (r = !1, a = e.z)
    })), o ? "sideboard" : i ? "backboard" : r ? "laminateboard" : "unknown"
}
}, {

key: "selfRegionPoints",
get: function() {

    var e = [];
    return e.push(y.create({

        x: this.left,
        y: this.front,
        z: this.top
    })), e.push(y.create({

    x: this.right,
    y: this.front,
    z: this.top
})), e.push(y.create({

x: this.left,
y: this.front,
z: this.bottom
})), e.push(y.create({

x: this.right,
y: this.front,
z: this.bottom
})), e
}
}, {

key: "dispose",
value: function() {

    this.entity = null, g(t, "dispose", this, 3)([])
}
}], [{

key: "computeIntersection",
value: function(e, t) {

    if (e.top < t.bottom  ||  e.bottom > t.top  ||  e.right < t.left  ||  e.left > t.right  ||  e.front > t.back  ||  e.back < t.front) return [];
    var n = [],
    a = e.front < t.front ? t : e;
    return e.top > t.top ? e.left > t.left ? (n.push(y.create({

        x: e.left,
        y: a.front,
        z: t.top
    })), n.push(y.create({

    x: t.right,
    y: a.front,
    z: e.bottom
}))) : e.right < t.right ? (n.push(y.create({

x: e.right,
y: a.front,
z: t.top
})), n.push(y.create({

x: t.left,
y: a.front,
z: e.bottom
}))) : (n.push(y.create({

x: t.left,
y: a.front,
z: e.bottom
})), n.push(y.create({

x: t.right,
y: a.front,
z: e.bottom
}))) : e.bottom < t.bottom ? e.left > t.left ? (n.push(y.create({

x: e.left,
y: a.front,
z: t.bottom
})), n.push(y.create({

x: t.right,
y: a.front,
z: e.top
}))) : e.right < t.right ? (n.push(y.create({

x: e.right,
y: a.front,
z: t.bottom
})), n.push(y.create({

x: t.left,
y: a.front,
z: e.top
}))) : (n.push(y.create({

x: t.left,
y: a.front,
z: e.top
})), n.push(y.create({

x: t.right,
y: a.front,
z: e.top
}))) : e.left > t.left ? (n.push(y.create({

x: t.right,
y: a.front,
z: e.top
})), n.push(y.create({

x: t.right,
y: a.front,
z: e.bottom
}))) : e.right < t.right ? (n.push(y.create({

x: t.left,
y: a.front,
z: e.top
})), n.push(y.create({

x: t.left,
y: a.front,
z: e.bottom
}))) : (n.push(y.create({

x: t.left,
y: a.front,
z: e.top
})), n.push(y.create({

x: t.right,
y: a.front,
z: e.top
})), n.push(y.create({

x: t.left,
y: a.front,
z: e.bottom
})), n.push(y.create({

x: t.right,
y: a.front,
z: e.bottom
}))), n
}
}, {

key: "checkTwoBoundsIntersectionByAxisType",
value: function(e, t, n) {

    var a, o, i, r, l, s;
    "x"  ==  n ? (a = e.left, o = e.right, i = t.left, r = t.right, l = t.bottom - e.top) : "y"  ==  n ? (a = e.front, o = e.back, i = t.front, r = t.back, l = t.front - e.back) : "z"  ==  n  &&  (a = e.bottom, o = e.top, i = t.bottom, r = t.top, l = t.left - e.right);
    var c = v.getOneDSegmentIntersectionLength(a, o, i, r);
    return c  &&  (s = {

        intersectionLength: c,
        rateToTarget: c / (o - a),
        distance: l,
        target: e,
        other: t
    }), s
}
}])
}(h),
y = t.EntityIntersectionPoint = function(e) {

    function t() {

        var e;
        return (0, c.default)(this, t),
        (e = u(this, t)).x = 0,
        e.y = 0,
        e.z = 0,
        e
    }
return (0, l.default)(t, e),
(0, d.default)(t, [{

        key: "isEqualto",
        value: function(e) {

            return t.isEqual(this, e)
        }
}, {

key: "vector3d",
get: function() {

    return {

        x: this.x,
        y: this.y,
        z: this.z
    }
}
}, {

key: "dispose",
value: function() {

    this.horizontalEntity = null, this.verticalEntity = null, g(t, "dispose", this, 3)([])
}
}], [{

key: "create",
value: function(e) {

    var n = new t;
    return n.x = e.x, n.y = e.y, n.z = e.z, n
}
}, {

key: "isEqual",
value: function(e, t) {

    return e.x   == =  t.x  &&  e.y   == =  t.y  &&  e.z   == =  t.z
}
}])
}(h),
_ = t.EntityInternalRegion = function(e) {

    function t() {

        var e;
        return (0, c.default)(this, t),
        (e = u(this, t)).left = 0,
        e.right = 0,
        e.top = 0,
        e.bottom = 0,
        e.front = 0,
        e.back = 0,
        e
    }
return (0, l.default)(t, e),
(0, d.default)(t, [{

        key: "regionArea",
        get: function() {

            return Math.abs(this.width * this.height)
        }
}, {

key: "width",
get: function() {

    return this.right - this.left
}
}, {

key: "height",
get: function() {

    return this.top - this.bottom
}
}, {

key: "depth",
get: function() {

    return this.back - this.front
}
}, {

key: "x",
get: function() {

    return (this.left + this.right) / 2
}
}, {

key: "y",
get: function() {

    return this.front
}
}, {

key: "z",
get: function() {

    return this.bottom
}
}, {

key: "getRegionPoints",
value: function() {

    var e = [];
    e.push(new THREE.Vector3(this.left, this.front, this.top)), e.push(new THREE.Vector3(this.left, this.front, this.bottom)), e.push(new THREE.Vector3(this.right, this.front, this.bottom)), e.push(new THREE.Vector3(this.right, this.front, this.top))
}
}, {

key: "dispose",
value: function() {

    g(t, "dispose", this, 3)([])
}
}, {

key: "clone",
value: function() {

    var e = new t;
    return e.left = this.left, e.right = this.right, e.bottom = this.bottom, e.top = this.top, e.front = this.front, e.back = this.back, e
}
}], [{

key: "composeRegion",
value: function(e, n, a, o) {

    var i = new t;
    return i.left = e ? e.right : a.left, i.right = n ? n.left : a.right, i.bottom = a.top, i.top = o.bottom, i.front = a.front, i.back = a.back, i
}
}])
}(h),
v = function() {

    return (0, d.default)((function e() {

        (0, c.default)(this, e)
    }), null, [{

        key: "getOneDSegmentIntersectionLength",
        value: function(e, t, n, a) {

            if (t < n  ||  a < e) return 0;
            var o = 0,
            i = 0;
            return e < n ? (o = n, i = t < a ? t : a) : (o = e, i = a < t ? a : t), Math.abs(i - o)
        }
}])
}()
}
