/**
 * Module: module_43988
 * Original ID: 43988
 */

(e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getAutoSunLightAngles = t.getFocusContentAndOpening = void 0;
const i = o(53557),
n = o(55256);

function r(e) {

    const t = e.XSize / 2,
    o = e.YSize / 2,
    i = e.ZRotation,
    n = {

        x: 0,
        y: 0
    },
r = [{

        x: -t,
        y: -o
    },
{

    x: t,
    y: -o
},
{

    x: t,
    y: o
},
{

    x: -t,
    y: o
}].map((t => {

const o = HSCore.Util.Math.rotatePointCW(n, {

    x: t.x,
    y: t.y
}, i);
return o.x  +=  e.x, o.y  +=  e.y, o
})),
a = [];
for (const t of r) a.push(new THREE.Vector3(t.x, t.y, e.z)),
a.push(new THREE.Vector3(t.x, t.y, e.z + e.ZLength));
return a
}

function a(e) {

    const t = e.XSize / 2,
    o = e.YSize / 2,
    i = e.ZRotation,
    n = {

        x: 0,
        y: 0
    },
r = [];
for (let e = 0; e  <=  1; e  +=  .2)
for (let i = 0; i  <=  1; i  +=  .2) {

    const n = HSCore.Util.Math.lerp(-t, t, e),
    a = HSCore.Util.Math.lerp(-o, o, i);
    r.push({

        x: n,
        y: a
    })
}
const a = r.map((t => {

    const o = HSCore.Util.Math.rotatePointCW(n, {

        x: t.x,
        y: t.y
    }, i);
return o.x  +=  e.x, o.y  +=  e.y, o
})),
s = [];
for (const t of a) {

    const o = e.z,
    i = e.z + e.ZSize;
    for (let e = 0; e  <=  1; e  +=  .2) {

        const n = HSCore.Util.Math.lerp(o, i, e);
        s.push(new THREE.Vector3(t.x, t.y, n))
    }
}
return s
}

function s(e, t, o) {

    return e > t  &&  e < o
}

function l(e) {

    let t = 0,
    o = 0;
    for (const i of e) t  +=  i.x,
    o  +=  i.y;
    return t  /=  e.length,
    o  /=  e.length,
    new THREE.Vector2(t, o)
}

function c(e) {

    return new THREE.Vector2(Math.cos(e), Math.sin(e)).angle()
}

function d(e, t, o) {

    const i = (new THREE.Vector2).subVectors(e, t),
    n = (new THREE.Vector2).subVectors(e, o);
    return i.dot(n) < 0
}
class h {

    constructor(e, t) {

        this.min = e,
        this.max = t
    }
lerp(e) {

    return this.min * (1 - e) + this.max * e
}
}

function u(e, t) {

    if (!(0, i.getOpeningLine)(t)) return null;
    const o = (0, i.getOpeningLine)(t);
    if (!o) return null;
    const {

        from: n,
        to: a
    } = o;
let s,
l;
for (const t of e) {

    const e = r(t);
    for (const t of e) {

        const e = HSCore.Util.Math.closestDistanceToSegment(t, n, a);
        s = void 0   == =  s ? e : Math.max(e, s),
        l = void 0   == =  l ? e : Math.min(e, l)
    }
}
return new h(l, s)
}
const g = {

    singleSeat: {

        contentTypes: [HSCatalog.ContentTypeEnum.Chair,
            HSCatalog.ContentTypeEnum.CoffeTable,
            "console table",
            "side table",
            "freestanding bath"],
        categories: [],
        sunLightSetting: {

            windowPos: 1,
            contentPos: 1,
            windowZPos: 1,
            contentZPos: 1
        }
},
multipleSeat: {

    contentTypes: [HSCatalog.ContentTypeEnum.SingleSeatSofa,
        HSCatalog.ContentTypeEnum.DoubleSeatSofa,
        HSCatalog.ContentTypeEnum.MultiSeatSofa,
        HSCatalog.ContentTypeEnum.Sofa],
    categories: [],
    sunLightSetting: {

        windowPos: 1,
        contentPos: 1,
        windowZPos: 1,
        contentZPos: 1
    }
},
cornerSofa: {

    contentTypes: [HSCatalog.ContentTypeEnum.LeftCornerSofa,
        HSCatalog.ContentTypeEnum.RightCornerSofa,
        HSCatalog.ContentTypeEnum.Sofa],
    categories: [],
    sunLightSetting: {

        windowPos: 1,
        contentPos: 1,
        windowZPos: 1,
        contentZPos: 1
    }
},
furiniture: {

    contentType: [HSCatalog.ContentTypeEnum.CustomizedFurniture,
        HSCatalog.ContentTypeEnum.CustomizedFixedFurniture],
    categories: [],
    sunLightSetting: {

        windowPos: 1,
        contentPos: 1,
        windowZPos: 1,
        contentZPos: 1
    }
},
diningTable: {

    contentTypes: [HSCatalog.ContentTypeEnum.DiningTable,
        HSCatalog.ContentTypeEnum.DiningTableRound,
        HSCatalog.ContentTypeEnum.DiningTableSet,
        HSCatalog.ContentTypeEnum.DiningTableSquare,
        HSCatalog.ContentTypeEnum.DiningTableRound],
    categories: [],
    sunLightSetting: {

        windowPos: 1,
        contentPos: 1,
        windowZPos: 1,
        contentZPos: 1
    }
},
bed: {

    contentTypes: [HSCatalog.ContentTypeEnum.Bed,
        "beding"],
    categories: [],
    sunLightSetting: {

        windowPos: 1,
        contentPos: 1,
        windowZPos: 1,
        contentZPos: .6
    }
},
bathroomCabinet: {

    contentTypes: [HSCatalog.ContentTypeEnum.FloorBasedCabinet,
        HSCatalog.ContentTypeEnum.FloorBasedSingleBasinWithCabinet,
        HSCatalog.ContentTypeEnum.FloorBasedDoubleBasinWithCabinet,
        HSCatalog.ContentTypeEnum.SingleVanityWallAttached],
    categories: [],
    sunLightSetting: {

        windowPos: 1,
        contentPos: 1,
        windowZPos: 1,
        contentZPos: 1
    }
},
cabinet: {

    contentTypes: [HSCatalog.ContentTypeEnum.Cabinet,
        HSCatalog.ContentTypeEnum.StorageUnit,
        HSCatalog.ContentTypeEnum.FloorBasedStorageUnit,
        HSCatalog.ContentTypeEnum.Table,
        HSCatalog.ContentTypeEnum.Armoire,
        HSCatalog.ContentTypeEnum.CorneredBath,
        "armoire - L shaped"],
    categories: [],
    sunLightSetting: {

        windowPos: 1,
        contentPos: 1,
        windowZPos: 1,
        contentZPos: 1
    }
},
tvCabinet: {

    contentTypes: [HSCatalog.ContentTypeEnum.FloorBasedMediaUnit,
        HSCatalog.ContentTypeEnum.FloorBasedCabinet,
        HSCatalog.ContentTypeEnum.WallAttachedMediaUnit],
    categories: [],
    sunLightSetting: {

        windowPos: 1,
        contentPos: 1,
        windowZPos: 1,
        contentZPos: 1
    }
},
toilet: {

    contentTypes: [HSCatalog.ContentTypeEnum.FloorBasedToilet],
    categories: [],
    sunLightSetting: {

        windowPos: 1,
        contentPos: 1,
        windowZPos: 1,
        contentZPos: 1
    }
}
};

function p(e) {

    return new THREE.Vector3(e.x, e.y, e.z + e.ZSize / 2)
}

function f(e, t, o, n) {

    const r = new Map;

    function a(e, t) {

        const o = HSCore.Util.Math.getDistance(e, t),
        i = e.XSize * e.YSize;
        return 10 - o + Math.sqrt(i)
    }

function s(t) {

    let o,
    i = 0;
    for (const n of t) {

        const t = a(n, e);
        (!o  ||  i < t)  &&  (o = n, i = t)
    }
return o
}
t.forEach((t => {

    let a;
    a = function (e) {

        const t = e  &&  e.getHost  &&  e.getHost();
        return HSCore.Util.Wall.isOutsideWall(t)
    }(t) ? t : function (e, t, o, n) {

    const r = function (e, t, o) {

        if (assert(e  &&  t, "undefined args", "HSCore.Render"), !e  ||  !t) return [];
        const i = [],
        n = o.geometryManager.getWallRoomsInfo(t).filter((t => t.floor  !=  e)).map((e => e.floor));
        for (const e of n) {

            const t = HSCore.Util.Room.getRoomWalls(e);
            for (const e of t) HSCore.Util.Wall.isOutsideWall(e)  &&  i.push(e)
        }
    return i
}(o, t.getHost(), n),
a = HSCore.Util.Wall.getWallsTransparentOpenings(r),
s = (0, i.getOpeningLine)(t);
if (!s) return null;
const l = (new THREE.Vector2).subVectors(new THREE.Vector2(s.from.x, s.from.y), e).normalize(),
c = (new THREE.Vector2).subVectors(new THREE.Vector2(s.to.x, s.to.y), e).normalize(),
h = [];
for (const t of a) d((new THREE.Vector2).subVectors(t, e).normalize(), l, c)  &&  h.push(t);
return function (e) {

    let t, o = 0;
    for (const i of e) {

        const e = i.XSize * i.ZSize;
        (!t  ||  o < e)  &&  (t = i, o = e)
    }
return t
}(h)
}(e, t, o, n), a  &&  r.set(t, a)
}));
const l = Array.from(r.keys()).filter((e => {

    const t = r.get(e);
    if (t  &&  (new THREE.Vector2).subVectors(t, e).length() < 3) return e
}));
if (!(l.length > 0)) return s(t);
{

    const e = s(l);
    if (e) return r.get(e)
}
}

function m(e) {

    const t = new THREE.Vector3(.2, .2, .2);
    return function (e) {

        const t = [];
        for (const o of e) o instanceof HSCore.Model.Group ? t.push(...o.toFlatMemberList()) : t.push(o);
        return t
    }(HSCore.Util.Content.getContentsInRoom(e)  ||  []).filter((e => !(e.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  ||  e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)  ||  e.XSize < t.x  &&  e.YSize < t.y  &&  e.ZSize < t.z)))
}
const y = {

    canvas: {

        w: 800,
        h: 600
    },
cropping: {

    h: 600,
    l: 0,
    t: 0,
    w: 800
}
};

function _(e, t, o) {

    if (!e) return null;
    const i = HSCore.Model.RoomTypeEnum,
    n = [i.Bedroom,
        i.MasterBedroom,
        i.SecondBedroom,
        i.KidsRoom,
        i.ElderlyRoom,
        i.Library,
        i.CloakRoom,
        i.StorageRoom,
        i.NannyRoom,
        i.LaundryRoom],
    r = [i.Kitchen],
    a = [i.LivingRoom],
    s = [i.LivingDiningRoom],
    l = e.roomType  ||  function (e) {

        const t = [{

                roomType: HSCore.Model.RoomTypeEnum.Bedroom,
                contentTypes: [HSCatalog.ContentTypeEnum.Bed,
                    "bedding"]
            }];
    for (const o of t)
    for (const t of e)
    if (t.contentType.isTypeOf(o.contentTypes)) return o.roomType
}(t);
return n.includes(l) ? new E(e, t, o) : r.includes(l) ? new M(e, t, o) : a.includes(l) ? new v(e, t, o) : s.includes(l) ? new b(e, t, o) : new P(e, t, o)
}

function C(e, t) {

    return s(e.x, t.left, t.left + t.width)  &&  s(e.y, t.top, t.top + t.height)
}
t.getFocusContentAndOpening = function (e, t, o = y) {

    const n = (0, i.findRoomByCamera)(e, t);
    if (!n) return;
    const r = new S(e, o),
    a = _(n, m(n), r);
    return a ? a.getContentsOpening(t) : void 0
},
t.getAutoSunLightAngles = function (e, t, o, n = y) {

    const r = (0, i.findRoomByCamera)(e, t);
    if (!r) return;
    const a = new S(e, n),
    s = _(r, m(r), a);
    if (s) switch (o) {

        case HSConstants.Render.TEMPLATE_NAME_V3.VIFA:
        return s.getVifaSunlightAngles(e, t);
        case HSConstants.Render.TEMPLATE_NAME_V3.VIFA_DUSK:
        return s.getDuskSunlightAngles(e, t);
        default:
        return s.getSunlightAngles(e, t)
    }
};
class S {

    constructor(e, t) {

        const {

            canvas: o,
            cropping: i
        } = t;
    this.camera = e,
    this.canvasSize = o;
    const n = o.w / o.h;
    this.threeCamera = function (e, t) {

        const o = new THREE.PerspectiveCamera(e.horizontal_fov, t),
        i = new THREE.Vector2,
        n = new THREE.Vector3;
        o.position.set(e.x, e.z, -e.y),
        i.subVectors(new THREE.Vector2(e.target_x, e.target_y), new THREE.Vector2(e.x, e.y));
        const r = i.length(),
        a = Math.tan(THREE.Math.degToRad(e.pitch)) * r,
        s = e.type   == =  HSCore.Model.CameraTypeEnum.OrbitView ? e.target_z : e.z + a;
        return o.lookAt(n.set(e.target_x, s, -e.target_y)),
        o.target = n,
        o.updateMatrixWorld(!1),
        e.clip  &&  o.near  ! ==   .001 + e.near ? o.near = .001 + e.near : o.clip  ||  e.near  ==  e.near  ||  (o.near = e.near),
        o.far = 200,
        o.updateProjectionMatrix(),
        o
    }(e, n);
const r = i.l + i.w / 2,
a = i.t + i.h / 2,
s = .8 * Math.min(i.w, i.h);
this.focusBox = new HSCore.Util.BrepBound(r - s / 2, a - s / 2, s, s),
this.viewBox = new HSCore.Util.BrepBound(i.l, i.t, i.w, i.h)
}
_getScreenPt(e) {

    const t = (o = e, new THREE.Vector3(o.x, o.z, -o.y)).project(this.threeCamera);
    var o;
    const i = (t.x + 1) / 2,
    n = (1 - t.y) / 2;
    return s(t.z, -1, 1) ? new THREE.Vector2(i * this.canvasSize.w, n * this.canvasSize.h) : null
}
isPointInFocus(e) {

    const t = this._getScreenPt(e);
    return t  &&  C(t, this.focusBox)
}
isPointInView(e) {

    const t = this._getScreenPt(e);
    return t  &&  C(t, this.viewBox)
}
getContentProjectRectInFocus(e) {

    return this._getContentProjectBound(e, this.focusBox)
}
getContentPercentInView(e) {

    const t = a(e);
    return t.filter(this.isPointInView.bind(this)).length / t.length
}
isContentInViewBox(e) {

    const t = p(e);
    return this.isPointInView(t)
}
_getContentProjectBound(e, t) {

    const o = a(e),
    i = new HSCore.Util.BrepBound;
    for (const e of o) {

        const o = this._getScreenPt(e);
        o  &&  C(o, t)  &&  i.appendPoint(o)
    }
return i
}
findLargestContentInFocus(e) {

    let t,
    o = 0;
    for (const i of e) {

        const e = this.getContentProjectRectInFocus(i);
        if (!e) continue;
        const n = e.width * e.height;
        (!t  ||  o < n)  &&  (t = i, o = n)
    }
return t
}
}
class P {

    constructor(e, t, o) {

        this.room = e,
        this.contents = t.filter(this._isValidContent, this),
        this.viewbox = o
    }
_isValidContent(e) {

    const t = [HSCatalog.ContentTypeEnum.Curtain,
        HSCatalog.ContentTypeEnum.BackgroundWall,
        HSCatalog.ContentTypeEnum.TelevisionWallAttached,
        HSCatalog.ContentTypeEnum.DropInSingleKitchenSink,
        HSCatalog.ContentTypeEnum.DropInDoubleKitchenSink,
        HSCatalog.ContentTypeEnum.CustomizedFeaturewall,
        HSCatalog.ContentTypeEnum.Rug,
        HSCatalog.ContentTypeEnum.Accessory,
        HSCatalog.ContentTypeEnum.AccessoryOnTopOfOthers,
        HSCatalog.ContentTypeEnum.Plants,
        HSCatalog.ContentTypeEnum.Art,
        HSCatalog.ContentTypeEnum.DeskLamp,
        HSCatalog.ContentTypeEnum.Wainscot,
        HSCatalog.ContentTypeEnum.CustomizedWainscot,
        "computer"];
    return !(e.contentType.isTypeOf(t)  ||  e.z > 1)
}
_getContentsInCamera() {

    const {

        viewbox: e
    } = this;
return this.contents.filter((t => e.isPointInView(p(t))))
}
_getContentsInFocus() {

    const {

        viewbox: e
    } = this;
return this.contents.filter((t => e.isPointInFocus(p(t))))
}
_isPriorityContent(e) {

    const t = [g.bed.contentTypes,
        g.diningTable.contentTypes,
        g.multipleSeat.contentTypes];
    for (const o of t)
    if (e.contentType.isTypeOf(o)) return !0;
    return !1
}
_getFocusContents() {

    const e = this._getContentsInCamera(),
    t = e.filter(this._isPriorityContent.bind(this)),
    o = e.filter((e => !t.includes(e))),
    i = this.viewbox.findLargestContentInFocus(t)  ||  this.viewbox.findLargestContentInFocus(o);
    return i ? [i] : []
}
getContentsOpening(e) {

    const t = this._getFocusContents(),
    o = this.room,
    i = this.viewbox.camera,
    n = HSCore.Util.Room.getRoomTransparentOpenings(o);
    let r = t  &&  t.length  &&  new THREE.Vector2(t[0].x, t[0].y);
    return r  ||  (r = new THREE.Vector2(i.target_x, i.target_y)),
    {

        focusContents: t,
        sunlightOpening: f(r, n, o, e)
    }
}
getContentLightSetting(e) {

    let t;
    for (const o of Object.values(g))
    if (e.contentType.isTypeOf(o.contentTypes)) {

        t = o.sunLightSetting;
        break
    }
return t  ||  {

    windowPos: 1,
    contentPos: 1,
    windowZPos: 1,
    contentZPos: 1
}
}
getSunPos(e, t, o, i) {

    const r = (o.x - t.x) * (e.x - t.x) + (o.y - t.y) * (e.y - t.y),
    a = i.clone().subtract(t).getLength() > i.clone().subtract(o).getLength(),
    s = r / ((o.x - t.x) * (o.x - t.x) + (o.y - t.y) * (o.y - t.y)),
    l = t.x + (o.x - t.x) * s,
    c = t.y + (o.y - t.y) * s;
    let d = new n.Vector2(l, c);
    if (a) {

        const t = o.clone().subtract(d),
        i = e.clone().subtract(d).getLength() / t.getLength(),
        n = t.clone().multiplied(i);
        d = d.clone().add(n)
    } else {

    const o = t.clone().subtract(d),
    i = e.clone().subtract(d).getLength() / o.getLength(),
    n = o.clone().multiplied(i);
    d = d.clone().add(n)
}
return d
}
getVifaSunlightAngles(e, t) {

    const {

        focusContents: o,
        sunlightOpening: r
    } = this.getContentsOpening(t);
if (!r) return {
};
const a = (0, i.getOpeningLine)(r);
if (!a) return {
};
const d = new THREE.Vector2(e.target_x - e.x, e.target_y - e.y),
g = new THREE.Vector2(e.x - r.x, e.y - r.y);
let p = a.pdir,
f = a.from,
m = a.to;
p.dot(g) < 0  &&  (p = a.pdir.clone().negate(), f = a.to, m = a.from);
const y = p.angle(),
_ = d.angle();
let C,
S;
if (o  &&  o.length > 0) {

    const t = this.getContentLightSetting(o[0]),
    i = l(o),
    a = u(o, r);
    if (!a) return {
    };
const s = this.getSunPos(new n.Vector2(i.x, i.y), m, f, new n.Vector2(e.x, e.y)),
c = ((a.max < 3 ? 3 : a.max) - a.min) * t.contentPos / 2,
d = (new THREE.Vector2).addVectors(i, p.clone().setLength(c)),
g = (new THREE.Vector2).subVectors(d, s);
C = Math.PI - g.angle();
const y = new h(o[0].z, o[0].z + o[0].ZSize),
_ = new h(r.z, r.z + r.ZSize);
let P = y.lerp(t.contentZPos);
const E = _.lerp(t.windowZPos);
P = Math.min(P, .5 * _.max),
S = Math.atan2(E - P, g.length()),
S = Math.min(Math.PI / 2, S),
S = Math.max(25 * Math.PI / 180, S)
} else {

let e = 0;
const t = THREE.Math.radToDeg(c(_ - y));
e = s(t, 190, 350) ? -1 : s(t, 10, 170) ? 1 : 0,
C = -1   == =  e ? Math.PI - y + 30 * Math.PI / 180 : 1   == =  e ? Math.PI - y - 30 * Math.PI / 180 : Math.PI - y,
S = 25 * Math.PI / 180
}
return void 0  ! ==   C  &&  void 0  ! ==   S ? {

    horizontalAngle: C,
    heightAngle: S
} : void 0  ! ==   C ? {

horizontalAngle: C
} : void 0  ! ==   S ? {

heightAngle: S
} : {
}
}
getDuskSunlightAngles(e, t) {

    const o = this.room,
    n = HSCore.Util.Room.getRoomTransparentOpenings(o),
    r = f(new THREE.Vector2(this.viewbox.camera.target_x, this.viewbox.camera.target_y), n, o, t);
    if (!r) return {
    };
const a = (0, i.getOpeningLine)(r);
if (!a) return {
};
const l = new THREE.Vector2(e.target_x - e.x, e.target_y - e.y),
d = new THREE.Vector2(e.x - r.x, e.y - r.y);
let h = a.pdir;
h.dot(d) < 0  &&  (h = a.pdir.clone().negate());
const u = h.angle(),
g = l.angle();
let p;
const m = 18 * Math.PI / 180;
let y = 0;
const _ = THREE.Math.radToDeg(c(g - u));
return y = s(_, 190, 350) ? -1 : s(_, 10, 170) ? 1 : 0,
p = -1   == =  y ? Math.PI - u + 30 * Math.PI / 180 : 1   == =  y ? Math.PI - u - 30 * Math.PI / 180 : Math.PI - u,
void 0  ! ==   p  &&  void 0  ! ==   m ? {

    horizontalAngle: p,
    heightAngle: m
} : void 0  ! ==   p ? {

horizontalAngle: p
} : void 0  ! ==   m ? {

heightAngle: m
} : {
}
}
getSunlightAngles(e, t) {

    const {

        focusContents: o,
        sunlightOpening: n
    } = this.getContentsOpening(t);
if (!n) return {
};
const r = (0, i.getOpeningLine)(n);
if (!r) return {
};
const a = new THREE.Vector2(e.target_x - e.x, e.target_y - e.y),
d = new THREE.Vector2(e.x - n.x, e.y - n.y);
let g = r.pdir,
p = r.from,
f = r.to;
g.dot(d) < 0  &&  (g = r.pdir.clone().negate(), p = r.to, f = r.from);
const m = g.angle(),
y = a.angle();
let _ = 0;
const C = THREE.Math.radToDeg(c(y - m));
let S,
P;
if (_ = s(C, 190, 350) ? -1 : s(C, 10, 170) ? 1 : 0, o  &&  o.length > 0) {

    const e = this.getContentLightSetting(o[0]),
    t = l(o),
    i = u(o, n);
    if (!i) return {
    };
0   == =  _  &&  (_ = HSCore.Util.Math.isPoint2dLeft(t, n, new THREE.Vector2(n.x + g.x, n.y + g.y)) ? 1 : -1);
const r = HSCore.Util.Math.getLerpPoint(f, p, (e.windowPos * _ + 1) / 2),
a = (i.max - i.min) * e.contentPos / 2,
s = (new THREE.Vector2).addVectors(t, g.clone().setLength(a)),
c = (new THREE.Vector2).subVectors(s, r);
S = Math.PI - c.angle();
const d = new h(o[0].z, o[0].z + o[0].ZSize),
m = new h(n.z, n.z + n.ZSize);
let y = d.lerp(e.contentZPos);
const C = m.lerp(e.windowZPos);
y = Math.min(y, .5 * m.max),
P = Math.atan2(C - y, c.length()),
P = Math.min(Math.PI / 2, P),
P = Math.max(25 * Math.PI / 180, P)
} else S = -1   == =  _ ? Math.PI - m + 30 * Math.PI / 180 : 1   == =  _ ? Math.PI - m - 30 * Math.PI / 180 : Math.PI - m,
P = 25 * Math.PI / 180;
return void 0  ! ==   S  &&  void 0  ! ==   P ? {

    horizontalAngle: S,
    heightAngle: P
} : void 0  ! ==   S ? {

horizontalAngle: S
} : void 0  ! ==   P ? {

heightAngle: P
} : {
}
}
}
class E extends P {

    _getFocusContents() {

        const e = [HSCatalog.ContentTypeEnum.Bed,
            "bedding"],
        t = [];
        for (const o of this.contents) o.contentType.isTypeOf(e)  &&  this.viewbox.getContentPercentInView(o) > .5  &&  t.push(o);
        const o = this.viewbox.findLargestContentInFocus(t);
        return o ? [o] : super._getFocusContents()
    }
}
class M extends P {

    _getFocusContents() {

        const e = this._getContentsInCamera(),
        t = this.viewbox.findLargestContentInFocus(e);
        if (t) {

            const o = [];
            o.push(t);
            for (const i of e) i.contentType.isTypeOf(t.contentType._types)  &&  t  ! ==   i  &&  o.push(i);
            return o
        }
    return []
}
}
class v extends P {

}
class b extends P {

}
}
