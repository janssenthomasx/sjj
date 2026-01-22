/**
 * Module: FakeContent
 * Original ID: 501824
 * Exports: FakeContent, XScale, YScale, ZScale, XLength, YLength, ZLength, XRotation, YRotation, ZRotation
 */

function(e, t, n) {

    "use strict";
    var o,
    r = this  &&  this.__createBinding  ||  (Object.create ? function(e, t, n, o) {

        void 0   == =  o  &&  (o = n);
        var r = Object.getOwnPropertyDescriptor(t, n);
        r  &&  !("get" in r ? !t.__esModule : r.writable  ||  r.configurable)  ||  (r = {

            enumerable: !0,
            get: function() {

                return t[n]
            }
    }), Object.defineProperty(e, o, r)
} : function(e, t, n, o) {

void 0   == =  o  &&  (o = n), e[o] = t[n]
}),
a = this  &&  this.__setModuleDefault  ||  (Object.create ? function(e, t) {

    Object.defineProperty(e, "default", {

        enumerable: !0,
        value: t
    })
} : function(e, t) {

e.default = t
}),
i = this  &&  this.__importStar  ||  (o = function(e) {

    return o = Object.getOwnPropertyNames  ||  function(e) {

        var t = [];
        for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[t.length] = n);
        return t
    }, o(e)
}, function(e) {

if (e  &&  e.__esModule) return e;
var t = {
};
if (null  !=  e)
for (var n = o(e), i = 0; i < n.length; i++) "default"  ! ==   n[i]  &&  r(t, e, n[i]);
return a(t, e), t
});
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.FakeContent = void 0;
const s = n(815362),
c = n(893467),
l = n(223720),
d = n(635589),
u = i(n(336612));
class h {

    get rotation() {

        return this.ZRotation
    }
get XSize() {

    return this.XLength * this.XScale
}
get YSize() {

    return this.YLength * this.YScale
}
get ZSize() {

    return this.ZLength * this.ZScale
}
constructor() {

    this.XLength = 0,
    this.XRotation = 0,
    this.XScale = 1,
    this.YLength = 0,
    this.YRotation = 0,
    this.YScale = 1,
    this.ZLength = 0,
    this.ZRotation = 0,
    this.flip = 0,
    this.ZScale = 1,
    this.x = 0,
    this.y = 0,
    this.z = 0,
    this.boundInternal = new d.HSCore.Util.BrepBound,
    this.outline = [],
    this.id = (0, c.idGenerator)()
}
static fromContentBoxDump(e) {

    const t = new h;
    return t.seekId = e.seekId,
    t.x = e.x,
    t.y = e.y,
    t.z = e.z,
    t.XScale = e.XScale,
    t.YScale = e.YScale,
    t.ZScale = e.ZScale,
    t.XLength = e.XLength,
    t.YLength = e.YLength,
    t.ZLength = e.ZLength,
    t.XRotation = e.XRotation,
    t.YRotation = e.YRotation,
    t.ZRotation = e.ZRotation,
    t.flip = e.flip ? ? 0,
    t.contentType = new l.ContentType(e.contentType),
    t.metadata = {

        categories: e.categories
    },
t.tag = e.tag,
t.refreshBoundInternal(),
t
}
static fromContentMeta(e) {

    const t = new h;
    return t.seekId = e.seekId,
    t.XLength = e.XLength,
    t.YLength = e.YLength,
    t.ZLength = e.ZLength,
    t.contentType = e.contentType,
    t.metadata = {

        categories: e.categories
    },
t.refreshBoundInternal(),
t
}
static fromFloor(e) {

    const {

        left: t,
        top: n,
        width: o,
        height: r
    } = e.bound,
a = new h;
return a.x = t + o / 2,
a.y = n + r / 2,
a.z = 0,
a.XLength = o,
a.YLength = r,
a.ZLength = e.layerHeight,
a.refreshBoundInternal(),
a
}
get bound() {

    return this.boundInternal
}
refreshBoundInternal() {

    const e = {

        x: 0,
        y: 0
    },
t = this.boundInternal;
t.reset();
const n = d.HSCore.Util.Math.Vec2.fromCoordinate(this),
o = d.HSCore.Util.Math.rotatePointCW(e, {

    x: -this.XSize / 2,
    y: this.YSize / 2
}, this.rotation).add(this),
r = d.HSCore.Util.Math.rotatePointCW(e, {

    x: this.XSize / 2,
    y: this.YSize / 2
}, this.rotation).add(this);
this.outline[3] = o,
this.outline[2] = r,
this.outline[1] = {

    x: 2 * n.x - o.x,
    y: 2 * n.y - o.y
},
this.outline[0] = {

    x: 2 * n.x - r.x,
    y: 2 * n.y - r.y
};
for (let e = 0; e < 4; ++e) t.appendPoint(this.outline[e])
}
rotateAround(e, t) {

    const n = d.HSCore.Util.Math.rotatePointCW(e, this, t);
    s.MathUtil.isNearlyEqual(this.XRotation, 0)  &&  s.MathUtil.isNearlyEqual(this.YRotation, 0) ? this.ZRotation = (this.rotation + t) % 360 : d.HSCore.Util.Content.rotateAroundWorldAxis(this, new u.Vector3(0, 0, 1), t),
    this.x = n.x,
    this.y = n.y
}
clone() {

    const e = new h;
    return e.seekId = this.seekId,
    e.x = this.x,
    e.y = this.y,
    e.z = this.z,
    e.XScale = this.XScale,
    e.YScale = this.YScale,
    e.ZScale = this.ZScale,
    e.XLength = this.XLength,
    e.YLength = this.YLength,
    e.ZLength = this.ZLength,
    e.XRotation = this.XRotation,
    e.YRotation = this.YRotation,
    e.ZRotation = this.ZRotation,
    e.flip = this.flip,
    e.contentType = new l.ContentType(this.contentType.getTypeString()),
    e.metadata = this.metadata,
    e.tag = this.tag,
    e.refreshBoundInternal(),
    e
}
}
t.FakeContent = h
}
