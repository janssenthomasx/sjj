/**
 * Module: GroupUtil
 * Original ID: 224267
 * Exports: GroupUtil, XScale, ZScale, YScale
 */

function(e, t, n) {

    "use strict";
    var o = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.GroupUtil = void 0;
const r = n(206618),
a = n(225692),
i = n(635589),
s = n(815362),
c = n(750226),
l = n(50077),
d = n(288839),
u = n(240089),
h = n(929129),
f = n(501824),
g = n(333068),
p = n(540511),
y = n(627432),
m = n(223644),
b = n(305014),
v = o(n(177384)),
T = n(565639);
class _ {

    static getKey(e, t) {

        return [e,
            t].map((e => parseInt(e))).sort(((e, t) => e - t)).join("_")
    }
static getIdsFromKey(e) {

    return e.split("_")
}
static allotmentCandidates(e, t) {

    const n = (t, n) => {

        e.forEach((e => {

            e.co.id  ! ==   t  &&  (e.linkedCoInfos = e.linkedCoInfos.filter((e => e.co.id  ! ==   n)))
        }))
},
o = (t, o) => {

    const r = e.find((e => e.linkedCoInfos.some((e => e.co.id   == =  t)))) ? .co.id;
    r  &&  n(r, o)
},
r = e.map((e => e.co.id));
e.forEach((e => {

    e.linkedCoInfos = e.linkedCoInfos.filter((e => !r.includes(e.co.id)))
}));
const a = [];
let i = [];
e.forEach(((o, r) => {

    const c = e.filter(((e, t) => r  ! ==   t));
    o.linkedCoInfos.forEach((o => {

        const r = o.co.id,
        l = o.offsetObbLoop  ||  o.obbLoop;
        if (!a.includes(r)  &&  !i.includes(r)) {

            if (c.filter((e => e.linkedCoInfos.some((e => e.co.id   == =  r)))).length > 0) {

                const o = t.filter((e => e.related.includes(r))).filter((e => 1   == =  e.main.length)).map((e => e.main[0]));
                if (o.length > 0)
                if (a.push(r), 1   == =  o.length) n(o[0], r);
                else {

                    const t = o.map((t => {

                        const n = e.find((e => e.co.id   == =  t));
                        let o = -1;
                        if (n) {

                            const e = n.offsetObbLoop  ||  n.obbLoop,
                            t = s.MathAlg.PositionJudge.loopToLoop(e, l);
                            if (t   == =  s.MathAlg.LoopLoopPositonType.CONTAIN  ||  t   == =  s.MathAlg.LoopLoopPositonType.IN  ||  t   == =  s.MathAlg.LoopLoopPositonType.EQUAL) o = 1;
                            else if (t   == =  s.MathAlg.LoopLoopPositonType.OUT) o = -.5;
                            else {

                                const t = s.MathAlg.BoolOperate2d.polygonExIntersect([e], [l])[0] ? .getLoops()[0];
                                if (t  &&  t.isValid()) {

                                    const n = Math.abs(t.calcArea()),
                                    r = Math.abs(e.calcArea()),
                                    a = Math.abs(l.calcArea());
                                    o = r > a ? n / a : n / r
                                } else o = -.1
                        }
                }
            return {

                info: n,
                ratio: o
            }
    })).filter((e => -1  ! ==   e.ratio)).sort(((e, t) => t.ratio - e.ratio))[0] ? .info ? .co.id;
n(t, r)
}
else i.push(r)
} else a.push(r)
}
}))
}));
const c = (e, t) => e.find((e => e.linkedCoInfos.some((e => e.co.id   == =  t)))) ? .linkedCoInfos ? .find((e => e.co.id   == =  t));
let l = 0;
const d = e => {

    i = i.filter((t => t  ! ==   e)),
    a.push(e),
    l = 0
};
for (; i.length > 0;) {

    const r = i[l],
    u = c(e, r);
    if (!u) {

        d(r);
        continue
    }
const h = u.offsetObbLoop  ||  u.obbLoop,
f = e.filter((e => e.linkedCoInfos.some((e => e.co.id   == =  r))));
if (f.length  <=  1) {

    d(r);
    continue
}
const g = t.filter((e => e.related.includes(r))).filter((e => 2   == =  e.related.length)).map((e => e.related[0   == =  e.related.indexOf(r) ? 1 : 0])),
p = a.filter((e => g.includes(e)));
if (1   == =  p.length) o(p[0], r),
d(r);
else if (p.length > 1) {

    const e = [];
    if (p.forEach((t => {

        const n = f.find((e => e.linkedCoInfos.some((e => e.co.id   == =  t)))) ? .linkedCoInfos ? .find((e => e.co.id   == =  t));
        n  &&  e.push(n)
    })), 1   == =  e.length) o(e[0].co.id, r);
else if (e.length > 1) {

    const t = e.map((e => {

        let t = -1;
        if (e) {

            const n = e.offsetObbLoop  ||  e.obbLoop,
            o = s.MathAlg.PositionJudge.loopToLoop(n, h);
            if (o   == =  s.MathAlg.LoopLoopPositonType.CONTAIN  ||  o   == =  s.MathAlg.LoopLoopPositonType.IN  ||  o   == =  s.MathAlg.LoopLoopPositonType.EQUAL) t = 1;
            else if (o   == =  s.MathAlg.LoopLoopPositonType.OUT) t = -.5;
            else {

                const e = s.MathAlg.BoolOperate2d.polygonExIntersect([n], [h])[0] ? .getLoops()[0];
                if (e  &&  e.isValid()) {

                    const o = Math.abs(e.calcArea()),
                    r = Math.abs(n.calcArea()),
                    a = Math.abs(h.calcArea());
                    t = r > a ? o / a : o / r
                } else t = -.1
        }
}
return {

    info: e,
    ratio: t
}
})).filter((e => -1  ! ==   e.ratio)).sort(((e, t) => t.ratio - e.ratio))[0] ? .info ? .co.id;
o(t, r)
}
d(r)
} else l   == =  i.length - 1 ? (i.forEach((e => {

n("", e)
})), i = []) : l++
}
}
static mergeCandidates(e) {

    e.sort(((e, t) => t.obbLoop.calcArea() - e.obbLoop.calcArea()));
    const t = e[0];
    return e.slice(1).forEach((e => {

        e.linkedCoInfos.forEach((e => {

            [t.co.id, ...t.linkedCoInfos.map((e => e.co.id))].includes(e.co.id)  ||  t.linkedCoInfos.push(e)
        })), e.linkedCoInfos = [];
    [t.co.id, ...t.linkedCoInfos.map((e => e.co.id))].includes(e.co.id)  ||  t.linkedCoInfos.push(e)
})),
t
}
static tryMergeOverlappedCantidates(e) {

    for (let t = 0; t < e.length; t++) {

        const n = e[t],
        o = [];
        for (let r = 0; r < e.length; r++) {

            if (t   == =  r) continue;
            const a = e[r];
            n.linkedCoInfos.map((e => e.co.id)).some((e => a.linkedCoInfos.map((e => e.co.id)).includes(e)))  &&  o.push(a)
        }
    if (o.length > 0) {

        const r = [n,
            ...o];
        (e = e.filter((e => !r.map((e => e.co.id)).includes(e.co.id)))).unshift(_.mergeCandidates(r)),
        t = 0
    }
}
return e
}
static grouping(e, t) {

    return new l.GroupAnalyzer(e, t).execute()
}
static getGroupInfosByAddedContents(e, t) {

    const n = [],
    o = [];
    e.forEach((e => {

        const r = t.find((t => t.tag   == =  e.tag)) ? .content;
        if (r) {

            const a = [r];
            a.push(...e.children.map((e => t.find((t => t.tag   == =  e.tag)) ? .content)).filter((e => !!e))), n.push({

                type: e.type,
                contents: a
            }), o.push(e.tag, ...e.children.map((e => e.tag)))
    }
}));
const r = t.filter((e => !o.includes(e.tag))).map((e => ({

    content: e.content
})));
return [...n,
    ...r]
}
static groupByFloorAndContents(e) {

    if (!e.roomType) return;
    const t = new c.ConstraintLayout(e).extractContentDumpsFromFloor(e),
    {

        floorDump: n,
        contentDumps: o
    } = t,
r = HSApp.App.getApp().floorplan;
o.forEach((e => {

    r.getEntityById(e.entityId).previewParams = void 0
})),
v.default.log(n.roomType, o);
const a = _.grouping(n, o),
i = a.dumps;
v.default.log("groupAndContentDumps:", i),
v.default.log("grouping extract infos", a.extractInfos);
const s = ["0xff0000",
    "0x00dd00",
    "0x0066ff",
    "0xff00ff",
    "0x006600",
    "0xcc99ff",
    "0xffccaa",
    "0x9900ff",
    "0xff9900",
    "0xffff00",
    "0x969696",
    "0xaabbff",
    "0x000099",
    "0xff8888",
    "0xff5511"];
i.forEach(((e, t) => {

    const n = s[t % s.length];
    e.children ? (v.default.log(`%c打组类型: ${
        e.groupType
    }`, `color: ${
    n.replace("0x", "#")
}`), v.default.log(`%c模型数: ${
e.children.length
} 分别为: ${
e.children.map((e=>e.contentType)).join(", ")
}`, `color: ${
n.replace("0x", "#")
}`), e.children.map((e => e.entityId)).forEach((e => {

r.getEntityById(e).previewParams = {

    color: n
}
}))) : (v.default.log(`%c没有参与打组模型: ${
e.contentType
}`, `color: ${
n.replace("0x", "#")
}`), r.getEntityById(e.entityId).previewParams = {

color: n
})
}))
}
static getInspirationMockData(e) {

    let t = "LivingRoom";
    switch (e) {

        case "Bedroom":
        case "SecondBedroom":
        case "MasterBedroom":
        t = "Bedroom";
        break;
        case "LivingRoom":
        case "LivingDiningRoom":
        case "DiningRoom":
        t = "LivingRoom";
        break;
        case "Bathroom":
        case "MasterBathroom":
        case "SecondBathroom":
        case "BathroomDryArea":
        t = "Bathroom"
    }
const n = u.roomData[t];
return {

    dumps: n.groupAndContentDumps,
    groupInfos: n.extractInfos
}
}
static isIgnoreBoxCo(e, t) {

    return h.IgnoreBoxUtil.isIgnoreByCo(e, t)
}
static isIgnoreBoxContent(e) {

    return !!e.metadata  &&  h.IgnoreBoxUtil.isIgnore(new h.EntityType(e.metadata.categories, e.contentType.getTypeString()))
}
static handleGroupCoBySize(e, t, n) {

    const o = _.getSizeByCoAndGroupInfo(e, t);
    if (o.isIgnoreGroupBox) return;
    const r = n.x,
    a = n.y,
    i = [];
    if (r < o.size.x  &&  a < o.size.y) {

        const e = new s.Box2(o.rotatedOutlines.map((e => e.getAllPoints())).flat()),
        t = new s.Box2(o.rotatedOutlines[0].getAllPoints()).getCornerPts(),
        n = e.getCornerPts(),
        c = r - (t[2].x - n[3].x) < 0 ? [t[2].x - r,
            t[2].x] : [n[3].x,
            n[3].x + r],
        l = a - (t[2].y - n[1].y) < 0 ? [t[1].y,
            t[1].y + a] : [n[2].y - a,
            n[2].y],
        d = r - (n[2].x - t[3].x) < 0 ? [t[0].x,
            t[0].x + r] : [n[2].x - r,
            n[2].x],
        u = a - (t[2].y - n[1].y) < 0 ? [t[2].y - a,
            t[2].y] : [n[1].y,
            n[1].y + a];
        i.push(new s.Box2([{

                x: c[0],
                y: l[0]
            }, {

            x: c[1],
            y: l[1]
        }]), new s.Box2([{

        x: d[0],
        y: l[0]
    }, {

    x: d[1],
    y: l[1]
}]), new s.Box2([{

x: c[0],
y: u[0]
}, {

x: c[1],
y: u[1]
}]), new s.Box2([{

x: d[0],
y: u[0]
}, {

x: d[1],
y: u[1]
}]))
} else if (r < o.size.x) {

const e = new s.Box2(o.rotatedOutlines.map((e => e.getAllPoints())).flat()),
t = new s.Box2(o.rotatedOutlines[0].getAllPoints()).getCornerPts(),
n = e.getCornerPts(),
a = r - (t[2].x - n[3].x) < 0 ? [t[2].x - r,
    t[2].x] : [n[3].x,
    n[3].x + r],
c = r - (n[2].x - t[3].x) < 0 ? [t[0].x,
    t[0].x + r] : [n[2].x - r,
    n[2].x],
l = [n[1].y,
    n[2].y];
i.push(new s.Box2([{

        x: a[0],
        y: l[0]
    }, {

    x: a[1],
    y: l[1]
}]), new s.Box2([{

x: c[0],
y: l[0]
}, {

x: c[1],
y: l[1]
}]))
} else if (a < o.size.y) {

const e = new s.Box2(o.rotatedOutlines.map((e => e.getAllPoints())).flat()),
t = new s.Box2(o.rotatedOutlines[0].getAllPoints()).getCornerPts(),
n = e.getCornerPts(),
r = [n[3].x,
    n[2].x],
c = a - (t[2].y - n[1].y) < 0 ? [t[1].y,
    t[1].y + a] : [n[2].y - a,
    n[2].y],
l = a - (t[2].y - n[1].y) < 0 ? [t[2].y - a,
    t[2].y] : [n[1].y,
    n[1].y + a];
i.push(new s.Box2([{

        x: r[0],
        y: c[0]
    }, {

    x: r[1],
    y: c[1]
}]), new s.Box2([{

x: r[0],
y: l[0]
}, {

x: r[1],
y: l[1]
}]))
}
if (i.length > 0) {

    const {

        needRotateContentIds: e,
        rotatedOutlines: t
    } = o,
n = i.map((n => {

    const o = [];
    for (let r = 0; r < e.length; r++) {

        const a = e[r],
        i = t[r];
        i  &&  i.getAllPoints().every((e => n.containsPoint(e)))  ||  o.push(a)
    }
return o
})).filter((e => e.length > 0));
if (n.length > 0) return n.sort(((e, t) => e.length - t.length)),
Array.from(new Set(n[0]))
}
}
static getSizeByCoAndGroupInfo(e, t) {

    const n = [t,
        ...t.children].map(((t, n) => {

        const o = e.children[n] ? .targetContent  ||  e.children[n] ? .content,
        r = o ? .id,
        a = new s.Loop(o.outline);
        return {

            id: t.id,
            contentId: r,
            ignoreBox: t.ignoreBox,
            loop: a,
            childCo: n > 0 ? e.children[n] : void 0
        }
})),
o = n.every((e => e.ignoreBox)),
r = new s.Box2,
a = [],
i = [],
c = n.filter(((t, n) => {

    const r = h.IgnoreBoxUtil.getSpecialIgnoreTypes().find((t => t.groupType   == =  e.groupType));
    let s = !1;
    return s = r ? t.childCo  &&  r.children ? r.children.some((e => e.types.some((e => e.isSame(h.EntityType.createByCo(t.childCo)))))) : 0   == =  n : o  ||  !t.ignoreBox, s  &&  (a.push(t.id), i.push(t.contentId)), s
}));
c.forEach((e => {

    r.expandByPoint(...e.loop.getAllPoints())
}));
const l = r.getCenter(),
d = e.children[0].rotation.z,
u = s.MathUtil.degreeToRadius(d),
f = c.map((e => e.loop)).map((e => e.clone().rotate(-u, l))),
g = new s.Box2;
f.forEach((e => {

    g.expandByPoint(...e.getAllPoints())
}));
return {

    size: g.getSize(),
    center: l,
    outlineInfos: n,
    rotatedOutlines: f,
    needRotateIds: a,
    needRotateContentIds: i,
    degree: d,
    isIgnoreGroupBox: o
}
}
static _isShowerAttachedWall(e) {

    return e.categories.includes("da611a1c-3e16-427a-aaf4-11a9ca12c5fe")  ||  ["shower/wall-attached shower room",
        "shower/wall-attached shower head"].includes(e.cType.getTypeString())
}
static getRelativeRotationByCoAndGroupInfo(e, t, n) {

    const {

        size: o,
        outlineInfos: r,
        degree: a
    } = this.getSizeByCoAndGroupInfo(e, t);
let i = a;
let c;
o.x  >=  o.y  ! ==   n  &&  (i = a + 90);
return e.children.map(((e, t) => ({

    categories: e.categories,
    cType: e.contentType,
    backLine: r[t] ? .loop.getAllCurves()[2]
}))).forEach((e => {

if (/wall-attached/.test(e.cType.getTypeString())  &&  e.backLine) {

    const t = {

        dir: e.backLine.getDirection().normalized().vecRotate(s.MathUtil.degreeToRadius(-i)),
        weight: _._isShowerAttachedWall(e) ? 100 : 1
    };
if (c) {

    const e = c.find((e => e.dir.equals(t.dir)));
    e ? e.weight  +=  t.weight : c.push(t)
} else c = [t]
}
})),
c  &&  c.sort(((e, t) => t.weight - e.weight)),
{

    degree: i,
    edgeInfos: c
}
}
static getMatchedEdgeByConstraints(e, t) {

    const n = [];
    return t.forEach((t => {

        t.contentId   == =  e.id  &&  void 0  ! ==   t.constraint.data.distance  &&  s.MathUtil.isNearlyEqual(t.constraint.data.distance, 0, .01)  &&  ("front"   == =  t.constraint.data.selfFaceType ? n.push(s.Vector2.X(1)) : "back"   == =  t.constraint.data.selfFaceType ? n.push(s.Vector2.X(-1)) : "left"   == =  t.constraint.data.selfFaceType ? n.push(s.Vector2.Y(-1)) : "right"   == =  t.constraint.data.selfFaceType  &&  n.push(s.Vector2.Y(1)))
    })),
n
}
static getRotationDeltaForTargetCo(e, t, n) {

    if (e.co instanceof a.ContentGroupConstraintObject  &&  t.co instanceof a.ContentGroupConstraintObject  &&  t.co.groupType   == =  d.RegionType.TV) {

        let n = e.co.children[0].rotation.z,
        o = t.co.children[0].rotation.z;
        return [e.co,
            t.co].forEach(((e, t) => {

            if (h.TVOnTheTopOfOtherConfigs.some((t => t.isSame(h.EntityType.createByCo(e))))) {

                const r = e.children.find((e => h.TVBenchConfigs.some((t => t.isSame(h.EntityType.createByCo(e))))  ||  h.ArmoireConfigs.armoireGeneric.some((t => t.isSame(h.EntityType.createByCo(e))))  ||  h.ArmoireConfigs.armoireSide.some((t => t.isSame(h.EntityType.createByCo(e))))  ||  h.ArmoireConfigs.armoireUnClassified.some((t => t.isSame(h.EntityType.createByCo(e))))  ||  h.TypeConfigs.table.some((t => t.isSame(h.EntityType.createByCo(e))))  ||  h.TypeConfigs.secondaryTable.some((t => t.isSame(h.EntityType.createByCo(e))))  ||  h.TypeConfigs.wallAttached.some((t => t.isSame(h.EntityType.createByCo(e))))));
                r  &&  (0   == =  t ? n = r.rotation.z : o = r.rotation.z)
            }
    })),
n - o
}
return (e.co instanceof a.ContentGroupConstraintObject ? e.co.children[0].rotation.z : e.co.rotation.z) - (t.co instanceof a.ContentGroupConstraintObject ? t.co.children[0].rotation.z : t.co.rotation.z)
}
static async getLayoutJsonDataFromUrl(e) {

    return fetch(e).then((e => e.json()))
}
static async convertOriginDataToInspirationData(e) {

    try {

        v.default.log(`------------ origin room ${
            e[0].room_id
        } -------------`);
    const t = e.map((e => JSON.parse(e.group_json_string))),
    n = e[0].layout_json_string ? JSON.parse(e[0].layout_json_string) : await _.getLayoutJsonDataFromUrl(`https://hs-global-prod-design.oss-us-east-1.aliyuncs.com/intelligent/ConstraintLayout/LayoutDumps/${
        e[0].room_id
    }_layoutDump.json`),
o = n.contentDumps;
return {

    dumps: t.map((e => {

        const t = [e, ...e.children].map((e => o.find((t => t.entityId   == =  e.id)))),
        n = t.map((e => a.ContentConstraintObjectFactory.fromContentDump(e))),
        r = new s.Box3;
        n.forEach((e => r.union(e.box3)));
        const i = r.getCenter(),
        c = r.getSize(),
        l = {

            ...t[0],
            groupType: e.type,
            children: t
        },
    d = n.map((e => (e.targetContent  ||  e.content).outline.map((e => new s.Vector2(e))))).flat(),
    u = new s.Box2(d),
    h = u.getCenter(),
    f = u.getSize();
    return l.x = h.x, l.y = h.y, l.z = i.z - c.z / 2, ["XScale", "YScale", "ZScale"].forEach((e => {

        l[e] = 1
    })), ["XRotation", "YRotation", "ZRotation"].forEach((e => {

    l[e] = 0
})), l.XLength = f.x, l.YLength = f.y, l.ZLength = c.z, l
})),
groupInfos: t,
layoutDump: n
}
} catch (e) {

v.default.error("json解析智能group数据出错", e)
}
}
static sortGroupCos(e) {

    const t = [d.RegionType.SofaSingle,
        d.RegionType.Chair,
        d.RegionType.Drinking,
        d.RegionType.Toilet,
        d.RegionType.TV,
        d.RegionType.TableDining,
        d.RegionType.TableDesk,
        d.RegionType.TableDresser,
        d.RegionType.TableBar,
        d.RegionType.TableUnknown,
        d.RegionType.SofaMultiple,
        d.RegionType.SofaLShape,
        d.RegionType.SofaUShape,
        d.RegionType.ArmoireGeneric,
        d.RegionType.ArmoireSide,
        d.RegionType.ArmoireUnClassified,
        d.RegionType.ArmoireCorner,
        d.RegionType.Bed];
    e.sort(((e, n) => t.indexOf(n.groupType) - t.indexOf(e.groupType)))
}
static extendCoSpace(e) {

    if (e instanceof a.ContentGroupConstraintObject  &&  e.groupType   == =  d.RegionType.Toilet) {

        const t = e.targetContent.XScale,
        n = e.targetContent.XSize,
        o = n + .3;
        e.targetContent.XScale = o / n * t
    }
}
static fixSpecialGroupType(e) {

    if (e instanceof a.ContentGroupConstraintObject  &&  e.groupType   == =  d.RegionType.ShowerRegion) {

        const t = e.targetContent  ||  e.content;
        (t ? .XSize < .2  ||  t ? .YSize < .2)  &&  (e.groupType = d.RegionType.ShowerScreen)
    }
}
static refreshTargetCOsOutline(e) {

    e.forEach((e => {

        e instanceof a.ContentGroupConstraintObject  &&  e.children.forEach((e => {

            const t = e.targetContent  ||  e.content;
            t  &&  t.refreshBoundInternal()
        }))
}))
}
static fixBackgroundwallOutline(e, t, n) {

    if (4   == =  e.length  &&  [d.RegionType.Bed, d.RegionType.SofaMultiple, d.RegionType.SofaLShape, d.RegionType.SofaUShape, d.RegionType.ArmoireGeneric, d.RegionType.ArmoireSide, d.RegionType.ArmoireUnClassified].includes(t)) {

        if (e[0].distanceTo(e[1]) < e[1].distanceTo(e[2])) {

            const t = n.targetContent  ||  n.content;
            if (t) {

                const n = t.outline.map((e => new s.Vector2(e))),
                o = new s.Box2(n).getCenter(),
                r = new s.Line2d(e[0].added(e[1]).multiplied(.5), e[2].added(e[3]).multiplied(.5));
                if (n.every((e => r.side(e, 0)  >=  0))  ||  n.every((e => r.side(e, 0)  <=  0))) return s.MathAlg.CalculateDistance.pointToCurve2d(o, new s.Line2d(e[1], e[2])) > s.MathAlg.CalculateDistance.pointToCurve2d(o, new s.Line2d(e[3], e[0])) ? [e[3],
                    e[0],
                    e[1],
                    e[2]] : [e[1],
                    e[2],
                    e[3],
                    e[0]]
            }
    }
}
return e
}
static _moveGroupCoToBackWall(e, t) {

    const n = e.targetContent  ||  e.content;
    if (n) {

        const o = n.outline.map((e => new s.Vector2(e))),
        r = new s.Line2d(o[2], o[3]),
        a = o[2].added(o[3]).multiplied(.5),
        i = t.worldRawPath2d.outer.filter((e => e.isLine2d()  &&  e.isParallelTo(r, s.MathUtil.degreeToRadius(5))  &&  e.getDirection().dot(r.getDirection()) > 0)).map((e => ({

            dis: s.MathAlg.CalculateDistance.pointToCurve2d(a, e),
            line: e
        }))).sort(((e, t) => e.dis - t.dis))[0];
    if (i  &&  s.MathUtil.isNearlyBigger(i.dis, 1e-4)  &&  s.MathUtil.isNearlySmaller(i.dis, .6)) {

        const t = i.line.getAllFootParams(a)[0];
        if (void 0  ! ==   t) {

            const n = i.line.getPtAt(t).subtracted(a);
            e.children.forEach((e => {

                const t = e.targetContent  ||  e.content;
                t  &&  (t.x  +=  n.x, t.y  +=  n.y)
            }))
    }
}
}
}
static getPresumptiveMoveDir(e, t, n, o, r) {

    const a = 1e-6,
    i = h.IgnoreBoxUtil.getSpecialIgnoreTypes().find((t => t.groupType   == =  e.groupType)),
    c = new Map;
    i  &&  e.children.forEach((e => {

        const t = i.children.find((t => t.types.some((t => t.isSame(h.EntityType.createByCo(e)))))) ? .weight  ||  0;
        c.set(e.id, t)
    }));
const l = h.IgnoreBoxUtil.getNotIgnoreBoxMemberIdxs(e),
d = () => {

    const t = [];
    return e.children.forEach(((e, o) => {

        if (!n.includes(e.id)) {

            const n = e.targetContent  ||  e.content,
            i = l.includes(o) ? 1 : 2,
            c = n.outline.map((e => new s.Vector2(e))).filter((e => !r  ||  -1  !=  r.side(e, a)));
            t.push(...c.map((t => ({

                id: e.id,
                level: i,
                p: t
            }))))
    }
})),
t
},
u = e => e.filter((e => 0   == =  s.MathAlg.PositionJudge.ptToLoop(e.p, t).type)),
f = u(d()),
g = e => {

    const t = [];
    return e.length > 0  &&  e.forEach((e => {

        t.some((t => t.id   == =  e.id))  ||  t.push({

            id: e.id,
            level: e.level
        })
})),
t
},
p = (e, t, n, o) => {

    let r = 0;
    const i = e.filter((e => e.isLine2d()  &&  e.getMidTangent().dot(t.getDirection()) > 0));
    if (o.forEach((e => {

        const t = new s.Line2d(e.p, n, [-1e6, 1e6]);
        i.filter((t => -1   == =  t.side(e.p, a))).forEach((n => {

            const o = s.MathAlg.CalculateIntersect.curve2ds(n, t)[0] ? .point,
            a = o ? .distanceTo(e.p);
            a  &&  a > r  &&  (r = a)
        }))
})), s.MathUtil.isNearlyBigger(r, 0)) return {

distance: r,
direction: n
}
},
y = (e, t, n) => {

    const o = [],
    r = [];
    n.forEach((t => {

        const n = e.side(t.p, a);
        1   == =  n ? o.push(t) : -1   == =  n  &&  r.push(t)
    }));
const i = [];
return o.length > 0  &&  0   == =  r.length ? i.push(p(t, e.reversed(), e.getDirection().vecRotate(s.MathUtil.degreeToRadius(-90)), o)) : 0   == =  o.length  &&  r.length > 0 ? i.push(p(t, e, e.getDirection().vecRotate(s.MathUtil.degreeToRadius(90)), r)) : o.length > 0  &&  r.length > 0  &&  (i.push(p(t, e.reversed(), e.getDirection().vecRotate(s.MathUtil.degreeToRadius(-90)), o)), i.push(p(t, e, e.getDirection().vecRotate(s.MathUtil.degreeToRadius(90)), r))),
i.filter((e => !!e))
},
m = (e, t) => e.map((e => ({

    id: e.id,
    level: e.level,
    p: e.p.clone().add(t)
}))),
b = g(f);
if (b.length > 0) {

    const e = t.getAllCurves(),
    n = [{

            dir: new s.Vector2,
            restringent: b
        }];
y(o, e, f).forEach((e => {

    const t = e.direction.normalized().multiply(e.distance),
    o = g(u(m(d(), t)));
    n.push({

        dir: t,
        restringent: o
    })
}));
const r = f.filter((e => 1   == =  e.level)),
a = g(r);
a.length > 0  &&  (T = a, !(v = b).every((e => T.some((t => t.id   == =  e.id))))  ||  !T.every((e => v.some((t => t.id   == =  e.id)))))  &&  y(o, e, r).forEach((e => {

    const t = e.direction.normalized().multiply(e.distance),
    o = g(u(m(d(), t)));
    n.push({

        dir: t,
        restringent: o
    })
}));
const i = n.map((e => {

    const t = e.restringent.length,
    n = e.restringent.filter((e => 1   == =  e.level)).length,
    o = e.dir.getLength(),
    r = e.restringent.reduce(((e, t) => e + (c.get(t.id)  ||  0)), 0);
    return {

        dir: e.dir,
        distance: o,
        primaryCount: n,
        allCount: t,
        totalWeight: r
    }
})).sort(((e, t) => e.primaryCount  ! ==   t.primaryCount ? e.primaryCount - t.primaryCount : e.totalWeight  ! ==   t.totalWeight ? e.totalWeight - t.totalWeight : e.allCount  ! ==   t.allCount ? e.allCount - t.allCount : e.distance  ! ==   t.distance ? e.distance - t.distance : void 0));
return i[0] ? .dir
}
var v,
T
}
static getPresumptiveMoveDirForIndependent(e, t, n, o) {

    const r = 1e-6,
    a = () => (e.targetContent  ||  e.content).outline.map((e => new s.Vector2(e))).filter((e => !o  ||  -1  !=  o.side(e, r))),
    i = e => e.filter((e => 0   == =  s.MathAlg.PositionJudge.ptToLoop(e, t).type)),
    c = i(a()),
    l = (e, t, n, o) => {

        let a = 0;
        const i = e.filter((e => e.isLine2d()  &&  e.getMidTangent().dot(t.getDirection()) > 0));
        if (o.forEach((e => {

            const t = new s.Line2d(e, n, [-1e6, 1e6]);
            i.filter((t => -1   == =  t.side(e, r))).forEach((n => {

                const o = s.MathAlg.CalculateIntersect.curve2ds(n, t)[0] ? .point,
                r = o ? .distanceTo(e);
                r  &&  r > a  &&  (a = r)
            }))
    })), s.MathUtil.isNearlyBigger(a, 0)) return {

    distance: a,
    direction: n
}
};
if (c.length > 0) {

    const e = t.getAllCurves(),
    o = [{

            dir: new s.Vector2,
            outs: c
        }];
((e, t, n) => {

    const o = [],
    a = [];
    n.forEach((t => {

        const n = e.side(t, r);
        1   == =  n ? o.push(t) : -1   == =  n  &&  a.push(t)
    }));
const i = [];
return o.length > 0  &&  0   == =  a.length ? i.push(l(t, e.reversed(), e.getDirection().vecRotate(s.MathUtil.degreeToRadius(-90)), o)) : 0   == =  o.length  &&  a.length > 0 ? i.push(l(t, e, e.getDirection().vecRotate(s.MathUtil.degreeToRadius(90)), a)) : o.length > 0  &&  a.length > 0  &&  (i.push(l(t, e.reversed(), e.getDirection().vecRotate(s.MathUtil.degreeToRadius(-90)), o)), i.push(l(t, e, e.getDirection().vecRotate(s.MathUtil.degreeToRadius(90)), a))), i.filter((e => !!e))
})(n, e, c).forEach((e => {

const t = e.direction.normalized().multiply(e.distance),
n = i(((e, t) => e.map((e => e.clone().add(t))))(a(), t));
o.push({

    dir: t,
    outs: n
})
}));
const d = o.sort(((e, t) => e.outs.length - t.outs.length));
return d[0] ? .dir
}
}
static moveCOsByDir(e, t) {

    e.forEach((e => {

        const n = e.targetContent  ||  e.content,
        o = new s.Vector2(n.x, n.y);
        o.add(t), n.x = o.x, n.y = o.y, n.refreshBoundInternal()
    }))
}
static offsetLoop(e, t) {

    try {

        const n = new s.Polygon(e),
        o = s.MathAlg.PolygonOffset.execute(n, t).offsetPolygon.getLoops()[0];
        if (o.isValid()) return o
    } catch (e) {

    v.default.error(e)
}
return e
}
static _devPresumptivePositionV2Log(e, t) {

    v.default.canOutput()  &&  (v.default.log(e), s.Log.d(t))
}
static _getPresumptiveMoveDirForGroup(e, t, n) {

    const o = [];
    e.children.forEach((e => {

        (e.targetContent  ||  e.content).outline.forEach((e => {

            const t = new s.Vector2(e);
            o.some((e => e.equals(t)))  ||  o.push(t)
        }))
}));
const r = (0, T.getConvexHull)(o),
a = e => e.map((e => ({

    axis: [new s.Line2d(e, new s.Vector2(1, 0), s.Interval.infinitArray()), new s.Line2d(e, new s.Vector2(0, 1), s.Interval.infinitArray())],
    pt: e
}))),
i = e => e.filter((e => 0   == =  s.MathAlg.PositionJudge.ptToLoop(e, t).type)),
c = i(r);
if (0   == =  c.length) return;
const l = t.getAllCurves().filter((e => e instanceof s.Line2d)),
d = (e, t, n, o) => e.map((e => {

    const c = ((e, t) => e.map((e => t.axis.filter((t => !t.isParallelTo(e))).map((t => s.MathAlg.Intersect.curve2ds(t, e)[0] ? .point)))).flat().filter((e => !!e)).map((e => ({

        dis: t.pt.distanceTo(e),
        p: e
    }))).sort(((e, t) => e.dis - t.dis))[0] ? .p)(l, e);
if (c) {

    const s = c.subtracted(e.pt.subtracted(t)),
    l = i(r.map((e => e.added(s))));
    if (0   == =  l.length  ||  n  >=  o) return [{

            level: n,
            outPts: l,
            vec: s
        }];
const u = c.subtracted(e.pt),
h = a(l);
return [...d(h, u, n + 1, o)]
}
return []
})).flat();
if (l.length > 0) {

    const e = a(c),
    t = d(e, new s.Vector2, 0, 3);
    if (0   == =  t.length) return;
    let n = [],
    o = 1 / 0;
    return t.forEach((e => {

        e.outPts.length < o  &&  (o = e.outPts.length, n = []), o   == =  e.outPts.length  &&  n.push(e)
    })),
n.sort(((e, t) => e.vec.getLength() - t.vec.getLength()))[0] ? .vec
}
}
static _findNearestCurve(e, t, n, o) {

    const r = t.getMidPt(),
    a = e.filter((e => e.isLine2d()  &&  e.isParallelTo(t, s.MathUtil.degreeToRadius(n))  &&  e.getDirection().dot(t.getDirection()) > 0)).map((e => ({

        dis: s.MathAlg.CalculateDistance.pointToCurve2d(r, e),
        line: e
    }))).sort(((e, t) => e.dis - t.dis))[0];
if (a  &&  s.MathUtil.isNearlySmaller(a.dis, o)) return a.line
}
static _getInnerCos(e, t) {

    const n = e.targetContent  ||  e.content,
    o = new s.Loop(n.outline);
    return t.filter((e => {

        const t = e.targetContent  ||  e.content,
        n = new s.Loop(t.outline),
        r = new s.Vector2(n.getCentroidPoint());
        return 1   == =  s.MathAlg.PositionJudge.ptToLoop(r, o).type
    }))
}
static _moveArmoireToPresumptiveLine(e, t) {

    const n = [e.children[0].id],
    o = e.targetContent  ||  e.content,
    r = o.outline,
    a = new s.Line2d(r[2], r[3]),
    i = a.getMidPt(),
    c = t.getMidPt();
    if (s.MathUtil.isNearlyBigger(c.distanceTo(i), 0)) {

        const t = c.subtracted(i);
        e.children.forEach((e => {

            const n = e.targetContent  ||  e.content;
            n  &&  (n.x  +=  t.x, n.y  +=  t.y)
        }))
}
const l = -s.MathUtil.radiusToDegree(a.getDirection().angleTo(t.getDirection()));
if (!s.MathUtil.isNearlyEqual(l, 0)) {

    const {

        x: t,
        y: n
    } = c;
e.children.forEach((e => {

    const o = e.targetContent  ||  e.content;
    o ? .rotateAround({

        x: t,
        y: n
    }, l)
}))
}
_.refreshTargetCOsOutline([e]);
const d = _._getInnerCos(e.children[0], e.children.slice(1)),
u = t.getLength() / a.getLength();
if (1  ! ==   u) {

    const t = o.XSize * u / o.XLength;
    if (o.XScale = t, o.addContentInfo.scale  &&  (o.addContentInfo.scale.XScale = o.XScale), d.length > 0) {

        const e = new s.Line2d({

            x: (o.outline[0].x + o.outline[1].x) / 2,
            y: (o.outline[0].y + o.outline[1].y) / 2
        }, {

        x: (o.outline[2].x + o.outline[3].x) / 2,
        y: (o.outline[2].y + o.outline[3].y) / 2
    });
d.forEach((t => {

    const o = t.targetContent  ||  t.content,
    r = new s.Loop(o.outline).getCentroidPoint(),
    a = e.getClosestPoint(r),
    i = new s.Line2d(a, r);
    i.extend(-i.getLength() * u, !1);
    const c = i.getStartPt().subtracted(i.getEndPt());
    o.x  +=  c.x, o.y  +=  c.y, o.XScale = o.XSize * u / o.XLength, o.addContentInfo.scale  &&  (o.addContentInfo.scale.XScale = o.XScale), o.refreshBoundInternal(), n.push(t.id)
}))
}
_.refreshTargetCOsOutline([e])
}
return n
}
static _handleArmoireToPresumptivePosition(e, t, n) {

    const o = y.DecorationUtil.getStructureFaces(e),
    r = [];
    o.forEach((e => {

        const t = [];
        if (e.openings.forEach((e => {

            if (e instanceof i.HSCore.Model.Door  ||  e instanceof i.HSCore.Model.Hole) {

                const n = y.DecorationUtil.getOpeningBoundPts(e);
                t.push(new s.Loop([n.bottomLeft, n.bottomRight, n.topRight, n.topLeft]))
            }
    })), t.length > 0) {

    const o = e.faceInfo.curve.reversed();
    if (o) {

        let e = n.find((e => e.equals(o)));
        if (!e) {

            const t = n.filter((e => {

                const t = s.MathAlg.PositionJudge.curveCurveOverlap(e, o);
                return 10   == =  t  ||  11   == =  t
            }));
        t.sort(((e, t) => t.getLength() - e.getLength())), t.length > 0  &&  (e = t[0])
    }
e  &&  t.forEach((t => {

    t.getAllCurves().forEach((t => {

        const n = s.MathAlg.CalculateOverlap.curve2ds(e, t);
        if (n.length > 0) {

            const o = n[0],
            a = o.isSameDirection ? t.getStartPt() : t.getEndPt(),
            i = o.isSameDirection ? t.getEndPt() : t.getStartPt(),
            c = new s.Line2d(a, i),
            l = c.clone();
            l.offset(-.9), r.push({

                doorLine: c,
                wallLine: e,
                offsetLoop: new s.Loop([a, i, l.getEndPt(), l.getStartPt()])
            })
    }
}))
}))
}
}
}));
const a = t.targetContent  ||  t.content,
c = a.outline,
l = new s.Line2d(c[2], c[3]),
d = _._findNearestCurve(n, l, 10, 1),
u = e => {

    const t = r.filter((e => e.wallLine.equals(d))).map((e => e.doorLine));
    return t.map((t => [t.getStartPt(), t.getEndPt()].map((n => ({

        dis: e.distanceTo(n),
        doorLine: t,
        doorPoint: n
    }))))).flat().sort(((e, t) => e.dis - t.dis))[0]
};
if (d) {

    const e = [];
    if (r.filter((e => e.wallLine.equals(d))).map((e => e.doorLine)).length > 0) {

        const t = d.getStartPt(),
        n = u(t);
        if (n) {

            const o = new s.Line2d(t, n.doorPoint);
            if (o.getLength() > .1)
            if (o.extend(-.1, !0), o.getLength() > l.getLength()) {

                const n = t.added(o.getDirection().multiplied(l.getLength())),
                r = new s.Line2d(t, n);
                e.push({

                    type: "start",
                    line: r
                })
        } else e.push({

        type: "start",
        line: o.clone()
    })
}
const o = d.getEndPt(),
r = u(o);
if (r) {

    const t = new s.Line2d(r.doorPoint, o);
    if (t.getLength() > .1)
    if (t.extend(-.1, !1), t.getLength() > l.getLength()) {

        const n = o.added(t.getDirection().reversed().multiplied(l.getLength())),
        r = new s.Line2d(n, o);
        e.push({

            type: "end",
            line: r
        })
} else e.push({

type: "end",
line: t.clone()
})
}
} else if (d.getLength()  <=  l.getLength()) e.push({

type: "start",
line: d.clone()
}),
e.push({

    type: "end",
    line: d.clone()
});
else {

    const t = d.getStartPt(),
    n = t.added(d.getDirection().multiplied(l.getLength()));
    e.push({

        type: "start",
        line: new s.Line2d(t, n)
    });
const o = d.getEndPt(),
r = o.added(d.getDirection().reversed().multiplied(l.getLength()));
e.push({

    type: "end",
    line: new s.Line2d(r, o)
})
}
if (e.length > 0) {

    const n = r.filter((e => !e.wallLine.equals(d)));
    n.length > 0  &&  e.forEach((e => {

        const t = e.line,
        o = t.clone();
        o.offset(-a.YSize);
        const r = new s.Loop([t.getStartPt(), t.getEndPt(), o.getEndPt(), o.getStartPt()]),
        i = [];
        if (n.forEach((e => {

            if (s.MathAlg.PositionJudge.loopToLoop(e.offsetLoop, r)  ! ==   s.MathAlg.LoopLoopPositonType.OUT) {

                const n = e.doorLine.clone();
                n.offset(-.9), n.extendDouble(100);
                const o = s.MathAlg.Intersect.curve2ds(t, n)[0] ? .point;
                if (o) {

                    const e = n.getParamAt(o)  <=  n.getParamAt(n.getMidPt());
                    i.push({

                        p: o,
                        isTail: e
                    })
            }
    }
})), i.length > 0) {

const t = i.map((t => {

    const {

        p: n,
        isTail: o
    } = t;
return {

    dis: n.distanceTo(o ? e.line.getStartPt() : e.line.getEndPt()),
    line: o ? new s.Line2d(e.line.getStartPt(), n) : new s.Line2d(n, e.line.getEndPt())
}
})).sort(((e, t) => t.dis - e.dis))[0] ? .line;
t  &&  (e.line = t)
}
}));
const o = e.map((e => ({

    widthDiff: Math.abs(e.line.getLength() - a.XSize),
    centerDiff: l.getMidPt().distanceTo(e.line.getMidPt()),
    line: e.line,
    type: e.type
}))).sort(((e, t) => e.widthDiff   == =  t.widthDiff ? e.centerDiff - t.centerDiff : e.widthDiff - t.widthDiff))[0];
if (o) {

    return _._moveArmoireToPresumptiveLine(t, o.line)
}
}
}
return []
}
static _getOverlapWithCurves(e, t) {

    const n = [],
    o = e.map((e => new s.Loop(e.outline).getAllCurves())).flat();
    return t.forEach((e => {

        const t = e.getRange(),
        r = [];
        if (o.forEach((t => {

            s.MathAlg.Overlap.curve2ds(e, t).forEach((e => {

                r.push(e.range1)
            }))
    })), r.length > 0) {

    const o = t.subtracted(...r);
    if (o.length > 0) {

        const t = o.map((t => ({

            len: t.getLength(),
            line: e.clone().setRange(t)
        }))).sort(((e, t) => t.len - e.len))[0];
    t  &&  n.push({

        wallCurve: e,
        refCurve: t.line
    })
}
}
})),
n
}
static _handleCollisionGroup(e) {

    const t = [];
    for (let n = 0; n < e.length; n++)
    for (let o = n + 1; o < e.length; o++) {

        const r = e[n],
        i = e[o];
        if (r instanceof a.ContentGroupConstraintObject  &&  i instanceof a.ContentGroupConstraintObject  &&  (r.groupType   == =  d.RegionType.Bed  &&  h.EntityTypeChecker.isTable(i.categories, i.contentType.getTypeString())  ||  h.EntityTypeChecker.isTable(r.categories, r.contentType.getTypeString())  &&  i.groupType   == =  d.RegionType.Bed)) {

            const e = r.groupType   == =  d.RegionType.Bed ? r : i,
            n = r.groupType   == =  d.RegionType.Bed ? i : r,
            o = e.targetContent  ||  e.content,
            a = n.targetContent  ||  n.content,
            c = new s.Loop(o.outline),
            l = new s.Loop(a.outline),
            u = s.MathAlg.PositionJudge.loopToLoop(c, l);
            let h = !1;
            if ([s.MathAlg.LoopLoopPositonType.CONTAIN, s.MathAlg.LoopLoopPositonType.IN].includes(u)) h = !0;
            else if (u   == =  s.MathAlg.LoopLoopPositonType.INTERSECT) {

                const e = s.MathAlg.BoolOperate2d.polygonExIntersect([c], [l])[0] ? .getLoops()[0];
                if (e  &&  e.isValid()) {

                    const t = Math.abs(e.calcArea()),
                    n = Math.abs(c.calcArea()),
                    o = Math.abs(l.calcArea());
                    (n > o ? t / o : t / n) > .3  &&  (h = !0)
                }
        }
    h  &&  !t.includes(n.id)  &&  t.push(n.id)
}
}
t.forEach((t => {

    const n = e.findIndex((e => e.id   == =  t));
    n > -1  &&  e.splice(n, 1)
}))
}
static fixCoToPresumptivePositionV2(e, t, n = !1, o, r) {

    const c = m.RoomTypeUtil.livingrooms.includes(t.roomType),
    l = t.worldRawPath2d.outer,
    u = l;
    let f = new s.Loop(u);
    const g = e.reduce(((e, t) => e.concat(t.children.map((e => ({

        co: e,
        parent: t
    }))))), []);
_._devPresumptivePositionV2Log("房间轮廓", f);
const p = f.clone(),
v = [],
T = [],
C = (e, t, n) => {

    const o = e.clone();
    return o.offset(t),
    o.extendDouble(n),
    o
},
E = e => {

    const t = C(new s.Line2d(e[0], e[1]), 0, 1e-5),
    n = C(new s.Line2d(e[2], e[3]), 1e-4, 1e-5);
    return new s.Loop([t.getStartPt(), t.getEndPt(), n.getStartPt(), n.getEndPt()])
},
x = e => e ? .startsWith(d.BaseRegionType.Curtain),
S = e => e ? .startsWith(d.BaseRegionType.Armoire);
e.forEach((e => {

    if (e instanceof a.ContentGroupConstraintObject  &&  x(e.groupType)) {

        const t = e.targetContent  ||  e.content,
        n = t.outline.map((e => new s.Vector2(e))),
        o = new s.Line2d(n[1], n[0]);
        T.push(o);
        const r = E(t.outline);
        r.isValid()  &&  v.push(r)
    }
}));
const I = e => {

    if (e.length > 0) {

        const t = s.MathAlg.BoolOperate2d.difference(f, e),
        n = [];
        t.getLoops().forEach((e => {

            if (e.isValid()) {

                const t = e.calcArea();
                t > 0  &&  n.push({

                    area: t,
                    loop: e
                })
        }
})),
n.length > 0  &&  (f = n.sort(((e, t) => t.area - e.area))[0].loop)
}
};
_._devPresumptivePositionV2Log("窗帘轮廓", v),
I(v);
let P = f.getAllCurves();
const w = y.DecorationUtil.getStructureFaces(t),
R = [];
w.forEach((e => {

    const t = [];
    if (e.openings.forEach((e => {

        const n = y.DecorationUtil.getOpeningBoundPts(e);
        t.push(new s.Loop([n.bottomLeft, n.bottomRight, n.topRight, n.topLeft]))
    })), e.parametricOpenings.forEach((e => {

    t.push(new s.Loop(e.pathSegments))
})), t.length > 0) {

const n = e.faceInfo.curve.reversed();
if (n) {

    let e = P.find((e => e.equals(n)));
    if (!e) {

        const t = P.filter((e => {

            const t = s.MathAlg.PositionJudge.curveCurveOverlap(e, n);
            return 10   == =  t  ||  11   == =  t
        }));
    t.sort(((e, t) => t.getLength() - e.getLength())), t.length > 0  &&  (e = t[0])
}
e  &&  t.forEach((t => {

    t.getAllCurves().forEach((t => {

        const n = s.MathAlg.CalculateOverlap.curve2ds(e, t);
        if (n.length > 0) {

            const e = ((e, t) => {

                let n;
                if (t) {

                    const t = C(e, -.2, 1e-5),
                    o = C(e, .01, 1e-5);
                    n = new s.Loop([t.getStartPt(), t.getEndPt(), o.getEndPt(), o.getStartPt()])
                } else {

                const t = C(e, .2, 1e-5),
                o = C(e, -.01, 1e-5);
                n = new s.Loop([t.getStartPt(), t.getEndPt(), o.getEndPt(), o.getStartPt()].reverse())
            }
        if (n.isValid()) return n
    })(t, n[0].isSameDirection);
e  &&  R.push(e)
}
}))
}))
}
}
})),
_._devPresumptivePositionV2Log("门窗轮廓", R);
const M = m.RoomTypeUtil.bedrooms.includes(t.roomType),
L = [];
if (M) {

    let n = 0;
    for (; n < e.length;) {

        const o = e[n];
        if (o instanceof a.ContentGroupConstraintObject  &&  S(o.groupType)) {

            const e = _._handleArmoireToPresumptivePosition(t, o, l);
            L.push({

                id: o.id,
                cIds: e
            })
    }
n++
}
}
let D = [];
if (L.length > 0) {

    const t = L.map((t => {

        const n = e.find((e => e.id   == =  t.id));
        if (n) return n.targetContent  ||  n.content
    })).filter((e => !!e));
t.length > 0  &&  (D = this._getOverlapWithCurves(t, l))
}
const O = [],
A = t.getUniqueParent(),
B = A instanceof i.HSCore.Model.Layer ? A.height : 2.8,
F = B - 0 - y.DecorationUtil.getCorniceHeightByTargetFloor(t),
k = [];
{

    let t = 0;
    for (; t < e.length;) {

        const n = e[t];
        if (n instanceof a.ContentGroupConstraintObject  &&  !x(n.groupType)) {

            const o = n.children.findIndex((e => h.EntityTypeChecker.isBackgroundWall(e.categories, e.contentType ? .getTypeString())));
            if (o > -1) {

                const r = n.children[o],
                a = r.targetContent  ||  r.content;
                if (a) {

                    const i = _.fixBackgroundwallOutline(a.outline.map((e => new s.Vector2(e))), n.groupType, n.children[0]),
                    c = new s.Line2d(i[2], i[3]),
                    d = _._findNearestCurve(l, c, 10, 1);
                    let u,
                    f = !d,
                    g = [];
                    if (d) {

                        const e = i[0].subtracted(i[3]).getLength();
                        let t = d;
                        const l = D.find((e => e.wallCurve.equals(d)  ||  d.containsPoint(e.wallCurve.getStartPt())  &&  d.containsPoint(e.wallCurve.getEndPt())));
                        l  &&  (t = l.refCurve);
                        const h = C(t, -e, 0),
                        p = new s.Loop([t.getEndPt(), t.getStartPt(), h.getStartPt(), h.getEndPt()]);
                        if (f = R.some((e => s.MathAlg.PositionJudge.loopToLoop(e, p)  ! ==   s.MathAlg.LoopLoopPositonType.OUT)), g = _._getInnerCos(r, n.children.filter((e => e  ! ==   r))), !f) {

                            const e = c.getMidPt(),
                            r = d.getClosestPoint(e);
                            if (s.MathUtil.isNearlyBigger(r.distanceTo(e), 0)) {

                                const t = r.subtracted(e);
                                n.children.forEach(((e, n) => {

                                    if (n   == =  o) a.x  +=  t.x, a.y  +=  t.y, a.z = 0;
                                    else {

                                        const n = e.targetContent  ||  e.content;
                                        n  &&  (n.x  +=  t.x, n.y  +=  t.y)
                                    }
                            }))
                    }
                const i = -s.MathUtil.radiusToDegree(c.getDirection().angleTo(d.getDirection())),
                l = i % 360;
                if (!s.MathUtil.isNearlyEqual(l, 0)  &&  !s.MathUtil.isNearlyEqual(l, 360)) {

                    const {

                        x: e,
                        y: t
                    } = r;
                n.children.forEach((n => {

                    const o = n.targetContent  ||  n.content;
                    o ? .rotateAround({

                        x: e,
                        y: t
                    }, i)
            }))
    }
const h = t.getMidPt().subtracted(r);
n.children.forEach(((e, t) => {

    t   == =  o  &&  (a.x  +=  h.x, a.y  +=  h.y)
}));
const f = t.getLength(),
p = a.XSize;
a.XScale = f / a.XLength;
const y = a.ZSize,
m = F;
if (s.MathUtil.isNearlySmaller(1.2 * y, m)  ||  (a.ZScale = m / a.ZLength), a.addContentInfo.scale = {

    XScale: a.XScale,
    YScale: a.YScale,
    ZScale: a.ZScale
}, _.refreshTargetCOsOutline([n]), g.length > 0) {

const e = new s.Line2d({

    x: (a.outline[0].x + a.outline[1].x) / 2,
    y: (a.outline[0].y + a.outline[1].y) / 2
}, {

x: (a.outline[2].x + a.outline[3].x) / 2,
y: (a.outline[2].y + a.outline[3].y) / 2
});
g.forEach((t => {

    const n = t.targetContent  ||  t.content,
    o = new s.Loop(n.outline).getCentroidPoint(),
    r = e.getClosestPoint(o).subtracted(o).multiplied((f - p) / p);
    n.x  +=  r.x, n.y  +=  r.y, n.XScale = n.XSize * n.XScale / n.XLength, n.addContentInfo.scale  &&  (n.addContentInfo.scale.XScale = n.XScale), n.refreshBoundInternal()
}))
}
const b = _.fixBackgroundwallOutline(a.outline.map((e => new s.Vector2(e))), n.groupType, n.children[0]),
v = E(b);
v.isValid()  &&  (k.push(v), u = new s.Line2d(b[1], b[0]))
}
}
if (f) {

    if (n.children.length   == =  g.length + 1  ||  0   == =  o) {

        e.splice(t, 1);
        continue
    } {

    n.children = n.children.filter(((e, t) => t  ! ==   o)).filter((e => !g.includes(e)));
    const e = n.children[0],
    t = e.targetContent  ||  e.content;
    n.targetContent = t,
    n.content = t,
    n.groupType = h.EntityTypeChecker.inferringTypeByCo(n.children[0])
}
} else O.push({

id: n.id,
bwId: r.id,
boundary: u
})
}
}
}
t++
}
}
_._devPresumptivePositionV2Log("背景墙轮廓", k);
const N = f.clone();
I(k),
P = f.getAllCurves();
const G = e => new s.Line2d({

    x: (e.outline[2].x + e.outline[3].x) / 2,
    y: (e.outline[2].y + e.outline[3].y) / 2
}, {

x: (e.outline[0].x + e.outline[1].x) / 2,
y: (e.outline[0].y + e.outline[1].y) / 2
}),
U = [],
z = e => {

    U.includes(e)  ||  U.push(e)
};
{

    const t = [d.RegionType.Bed,
        d.RegionType.ArmoireGeneric,
        d.RegionType.ArmoireSide,
        d.RegionType.ArmoireUnClassified,
        d.RegionType.ArmoireCorner,
        d.RegionType.TV,
        d.RegionType.Basin,
        d.RegionType.Toilet,
        d.RegionType.ShowerHead];
    e.forEach((e => {

        if (e instanceof a.ContentGroupConstraintObject  &&  !x(e.groupType)  &&  !L.some((t => t.id   == =  e.id))) {

            const n = O.find((t => t.id   == =  e.id));
            if (n) {

                if (e.children.length > 1) {

                    const t = e.children.filter((e => e.id  ! ==   n.bwId)),
                    o = t[0],
                    r = o.targetContent  ||  o.content,
                    a = _.getPresumptiveMoveDir(e, N, [n.bwId], G(r), n.boundary);
                    a  &&  !a.equals(s.Vector2.O())  &&  _.moveCOsByDir(t, a)
                }
        } else if (t.includes(e.groupType)  ||  e.refExtraInfo ? .isWallAttached) {

        const t = e.targetContent  ||  e.content,
        n = t.outline,
        o = new s.Line2d(n[2], n[3]),
        r = e.refExtraInfo ? .isWallAttached ? 40 : 10,
        a = _._findNearestCurve(P, o, r, 1);
        if (a) {

            const t = o.getMidPt(),
            n = a.getClosestPoint(t);
            if (s.MathUtil.isNearlyBigger(n.distanceTo(t), 0)) {

                const o = n.subtracted(t);
                e.children.forEach((e => {

                    const t = e.targetContent  ||  e.content;
                    t  &&  (t.x  +=  o.x, t.y  +=  o.y)
                }))
        }
    const r = -s.MathUtil.radiusToDegree(o.getDirection().angleTo(a.getDirection()));
    if (!s.MathUtil.isNearlyEqual(r, 0)) {

        const {

            x: t,
            y: o
        } = n;
    e.children.forEach((e => {

        const n = e.targetContent  ||  e.content;
        n ? .rotateAround({

            x: t,
            y: o
        }, r)
}))
}
_.refreshTargetCOsOutline([e])
}
const i = _.getPresumptiveMoveDir(e, f, [], G(t), a);
i  &&  !i.equals(s.Vector2.O())  &&  _.moveCOsByDir(e.children, i)
} else {

const t = _._getPresumptiveMoveDirForGroup(e, f, r);
t  &&  e.children.forEach((e => {

    const n = e.targetContent  ||  e.content;
    n  &&  (n.x  +=  t.x, n.y  +=  t.y, n.refreshBoundInternal())
}))
}
}
}))
}
e.forEach((e => {

    if (e instanceof a.ContentGroupConstraintObject  &&  !x(e.groupType)) {

        O.find((t => t.id   == =  e.id))  ||  e.children.forEach(((t, n) => {

            if (!L.some((e => e.cIds.includes(t.id)))) {

                const o = 0   == =  n;
                if (!c  &&  o  ||  h.EntityTypeChecker.isWallAttached(t.categories, t.contentType.getTypeString())  ||  !o  &&  h.EntityTypeChecker.isBed(t.categories, t.contentType.getTypeString())) {

                    const n = t.targetContent  ||  t.content,
                    r = n.outline,
                    a = new s.Line2d(r[2], r[3]),
                    i = _._findNearestCurve(P, a, 10, 1);
                    if (i) {

                        const r = a.getMidPt(),
                        c = i.getClosestPoint(r);
                        if (s.MathUtil.isNearlyBigger(c.distanceTo(r), 0)) {

                            const e = c.subtracted(r);
                            n.x  +=  e.x, n.y  +=  e.y, z(t.id), n.refreshBoundInternal()
                        }
                    const l = -s.MathUtil.radiusToDegree(a.getDirection().angleTo(i.getDirection())),
                    d = l % 360;
                    if (!s.MathUtil.isNearlyEqual(d, 0)  &&  !s.MathUtil.isNearlyEqual(d, 360)) {

                        const {

                            x: r,
                            y: a
                        } = c;
                    o ? (e.children.forEach((e => {

                        const t = e.targetContent  ||  e.content;
                        t ? .rotateAround({

                            x: r,
                            y: a
                        }, l), z(e.id)
                })), _.refreshTargetCOsOutline([e])) : (n.rotateAround({

                x: r,
                y: a
            }, l), z(t.id), n.refreshBoundInternal())
    }
const u = _.getPresumptiveMoveDirForIndependent(t, f, G(n), i);
if (u  &&  !u.equals(s.Vector2.O())  &&  (_.moveCOsByDir([t], u), z(t.id)), h.EntityTypeChecker.isGenericArmoire(e.categories, e.contentType.getTypeString())) {

    const e = n.outline,
    t = new s.Line2d(e[2], e[3]),
    o = new s.Vector2((e[0].x + e[2].x) / 2, (e[0].y + e[2].y) / 2),
    r = i.getStartPt(),
    a = i.getEndPt();
    let c = t.getStartPt(),
    l = t.getEndPt(),
    d = !1;
    if (t.containsPoint(r)  &&  !c.equals(r)  &&  (d = !0, c = r), t.containsPoint(a)  &&  !l.equals(a)  &&  (d = !0, l = a), d) {

        const e = new s.Line2d(c, l),
        r = new s.Line2d(o, t.getDirection(), [-1e6, 1e6]),
        a = r.getPtAt(r.getFootByIterate(e.getMidPt()));
        n.x = a.x, n.y = a.y;
        const i = e.getLength();
        n.XScale = i / n.XLength, n.addContentInfo.scale = {

            XScale: n.XScale,
            YScale: n.YScale,
            ZScale: n.ZScale
        }, n.refreshBoundInternal()
}
}
}
}
}
}))
}
}));
const V = new Map,
Y = (e, t, n = "in") => {

    const o = V.get(e.id);
    if (!o  ||  o < .2) {

        const o = this._iterationForScalable(e, t, n);
        o  &&  V.set(e.id, o)
    }
};
if (!c  &&  o) {

    let n = 0;
    const r = o.reduce(((e, t) => e.concat(t.children)), []);
    for (; n < e.length;) {

        const o = e[n];
        if (o instanceof a.ContentGroupConstraintObject) {

            const a = [];
            if (o.children.forEach((e => {

                _.handleInvaildContent(e, r, t)  &&  a.push(e.id)
            })), o.children.length   == =  a.length) {

            e.splice(n, 1);
            continue
        }
    if (a.length > 0) {

        o.children = o.children.filter((e => !a.includes(e.id)));
        const e = o.children[0],
        t = e.targetContent  ||  e.content;
        o.targetContent = t,
        o.content = t,
        o.groupType = h.EntityTypeChecker.inferringTypeByCo(o.children[0])
    }
}
n++
}
} {

let t = 0;
const n = 1e-6,
o = _.offsetLoop(N, 1e-5),
r = _.offsetLoop(f, 1e-5);
for (; t < e.length;) {

    const i = e[t];
    if (i instanceof a.ContentGroupConstraintObject  &&  !x(i.groupType)) {

        const a = _.getMainFromGroup(i),
        l = [];
        if (i.children.forEach((e => {

            const t = O.some((e => e.id   == =  i.id)) ? o : r;
            if (!O.some((t => t.bwId   == =  e.id))) {

                const o = e.targetContent  ||  e.content,
                r = new s.Loop(o.outline),
                i = s.MathAlg.PositionJudge.loopToLoop(r, t, n);
                _.isScalableCo(e) ? [s.MathAlg.LoopLoopPositonType.CONTAIN, s.MathAlg.LoopLoopPositonType.INTERSECT].includes(i)  &&  Y(e, t) : ([s.MathAlg.LoopLoopPositonType.CONTAIN, s.MathAlg.LoopLoopPositonType.OUT, s.MathAlg.LoopLoopPositonType.INTERSECT].includes(i)  ||  !c  &&  R.some((e => ![s.MathAlg.LoopLoopPositonType.OUT].includes(s.MathAlg.PositionJudge.loopToLoop(r, e, 1e-6)))))  &&  (a.some((t => t.id   == =  e.id))  ||  l.push(e.id))
            }
    })), l.length > 0) {

    if (_._devPresumptivePositionV2Log(`超出房间|门窗遮挡删除:${
        i.groupType
    } ${
    l.map((e=>i.children.find((t=>t.id  == = e))?.contentType.getTypeString()))
}`, l.map((e => new s.Loop(i.children.find((t => t.id   == =  e)) ? .targetContent ? .outline)))), l.length  >=  i.children.length) {

e.splice(t, 1);
continue
} {

i.children = i.children.filter((e => !l.includes(e.id)));
const e = i.children[0],
t = e.targetContent  ||  e.content;
i.targetContent = t,
i.content = t,
i.groupType = h.EntityTypeChecker.inferringTypeByCo(i.children[0])
}
}
}
t++
}
}
const j = e => {

    const t = e.categories,
    n = e.contentType.getTypeString();
    return !(!h.EntityTypeChecker.isShowerRoom(t, n)  &&  !h.EntityTypeChecker.isShowerScreen(t, n))
},
X = (e, t, n = .1) => {

    const o = e.zRange.intersected(t.zRange)[0];
    if (o) {

        const r = s.MathAlg.PositionJudge.loopToLoop(e.loop, t.loop);
        if (r  ! ==   s.MathAlg.LoopLoopPositonType.OUT) {

            if (r   == =  s.MathAlg.LoopLoopPositonType.CONTAIN  &&  j(e.co)  ||  r   == =  s.MathAlg.LoopLoopPositonType.IN  &&  j(t.co)) return;
            const a = o.max - o.min,
            i = s.MathAlg.BoolOperate2d.polygonExIntersect([e.loop], [t.loop])[0] ? .getLoops()[0];
            if (i  &&  i.isValid()) {

                const o = Math.abs(i.calcArea()),
                r = Math.abs(e.loop.calcArea()) * (e.zRange.max - e.zRange.min),
                s = Math.abs(t.loop.calcArea()) * (t.zRange.max - t.zRange.min);
                if (o * a / (s > r ? r : s) > n) return s > r ? e : t
            }
    }
}
},
H = new Map,
W = t => {

    if (0   == =  t.length) return;
    let n = 0;
    for (; n < e.length;) {

        const o = e[n];
        if (o instanceof a.ContentGroupConstraintObject  &&  !x(o.groupType)) {

            const r = o.children.filter((e => t.includes(e.id)));
            if (r.length > 0) {

                if (r.length  >=  o.children.length) {

                    e.splice(n, 1);
                    continue
                } {

                o.children = o.children.filter((e => !t.includes(e.id)));
                const e = o.children[0],
                n = e.targetContent  ||  e.content;
                o.targetContent = n,
                o.content = n
            }
    }
}
n++
}
};
if (!c) {

    _._handleCollisionGroup(e);
    const t = [];
    e.forEach((e => {

        if (e instanceof a.ContentGroupConstraintObject  &&  !x(e.groupType)) {

            const n = _.getMainFromGroup(e);
            e.children.forEach((o => {

                if (!O.some((e => e.bwId   == =  o.id))) {

                    const r = o.targetContent  ||  o.content;
                    t.push({

                        co: o,
                        from: e.id,
                        isMain: n.includes(o),
                        loop: new s.Loop(r.outline),
                        zRange: new s.Interval(r.z, r.z + r.ZSize)
                    })
            }
    }))
}
})),
(e => {

    const t = e.filter((e => e.isMain)),
    n = e.filter((e => !e.isMain)),
    o = [];
    for (let e = 0; e < t.length; e++) {

        const r = t[e];
        for (let e = 0; e < n.length; e++) {

            const t = n[e];
            r.from   == =  t.from  &&  !U.includes(r.co.id)  &&  !U.includes(t.co.id)  ||  o.includes(t.co.id)  ||  X(r, t, r.from   == =  t.from  &&  (U.includes(r.co.id)  ||  U.includes(t.co.id)) ? .5 : .1)  &&  (o.push(t.co.id), H.set(t.co.id, r.co.id))
        }
}
for (let e = 0; e < n.length; e++) {

    const t = n[e];
    for (let r = e + 1; r < n.length; r++) {

        const e = n[r];
        if ((t.from  ! ==   e.from  ||  U.includes(t.co.id)  ||  U.includes(e.co.id))  &&  !o.includes(t.co.id)  &&  !o.includes(e.co.id)) {

            const n = X(t, e, t.from   == =  e.from  &&  (U.includes(t.co.id)  ||  U.includes(e.co.id)) ? .5 : .1);
            n  &&  (o.push(n.co.id), H.set(n.co.id, n.co.id   == =  t.co.id ? e.co.id : t.co.id))
        }
}
}
o.length > 0  &&  o.forEach((e => {

    const t = g.find((t => t.co.id   == =  e)),
    n = g.find((t => t.co.id   == =  H.get(e)));
    _._devPresumptivePositionV2Log(`碰撞删除:${
        t?.parent?.groupType
    } ${
    t?.co?.contentType?.getTypeString()
} , remove by ${
n?.co?.contentType?.getTypeString()
}`, [t ? .co.targetContent.outline, n ? .co ? .targetContent.outline].map((e => new s.Loop(e))))
})), W(o)
})(t)
}
if (n) {

    let t = [],
    n = [];
    if (e.forEach((e => {

        if (e instanceof a.ContentGroupConstraintObject  &&  !x(e.groupType)) {

            const o = _.getMainFromGroup(e);
            e.children.forEach((r => {

                const a = r.targetContent  ||  r.content;
                b.ContentUtils.isValidCeilingAttached(r.contentType)  ||  h.EntityTypeChecker.isRug(r.categories, r.contentType.getTypeString())  ||  (o.includes(r)  ||  O.find((e => e.bwId   == =  r.id))  ||  s.MathUtil.isNearlySmallerOrEqual(a.z, .05)  ||  (e => {

                    const t = e.targetContent  ||  e.content,
                    n = new s.Loop(t.outline).getAllCurves(),
                    o = t.outline.map((e => new s.Vector2(e)));
                    return n.some((e => p.getAllCurves().some((t => s.MathAlg.CalculateOverlap.curve2ds(t, e, new s.Tolerance(1e-4)).length > 0))))  ||  n.some((e => f.getAllCurves().some((t => s.MathAlg.CalculateOverlap.curve2ds(t, e, new s.Tolerance(1e-4)).length > 0))))  ||  k.some((e => o.some((t => 0  ! ==   s.MathAlg.PositionJudge.ptToLoop(t, e).type))))
                })(r) ? t.push({

                co: r,
                parent: e,
                loop: new s.Loop(a.outline),
                center: new s.Vector2(a.x, a.y)
            }) : n.push({

            co: r,
            parent: e,
            loop: new s.Loop(a.outline),
            center: new s.Vector2(a.x, a.y)
        }))
}))
}
})), n.length > 0) {

let o = !0;
do {

    const e = [],
    r = [];
    for (let o = 0; o < n.length; o++) {

        const a = n[o];
        t.some((e => 0  ! ==   s.MathAlg.PositionJudge.ptToLoop(a.center, e.loop).type)) ? e.push(a) : r.push(a)
    }
e.length > 0 ? (t = e, n = r) : o = !1
} while (n.length > 0  &&  o);
n.forEach((t => {

    const {

        co: n,
        parent: o
    } = t, r = e.findIndex((e => e   == =  o));
if (r > -1)
if (_._devPresumptivePositionV2Log(`悬浮删除:${
    o.groupType
} ${
n.contentType.getTypeString()
}`, t.loop), o.children.length  <=  1) e.splice(r, 1);
else {

    o.children = o.children.filter((e => e  ! ==   n));
    const e = o.children[0],
    t = e.targetContent  ||  e.content;
    o.targetContent = t, o.content = t
}
}))
}
}
if (c) {

    const t = [];
    e.forEach((e => {

        if (e instanceof a.ContentGroupConstraintObject  &&  !x(e.groupType)) {

            if (S(e.groupType)) {

                const n = e.children[0];
                if (n) {

                    const o = (n.targetContent  ||  n.content).outline,
                    r = new s.Line2d(o[2], o[3]);
                    P.some((e => s.MathAlg.Overlap.curve2ds(e, r, new s.Tolerance(.001)).filter((t => t.range1.getLength() > .01  &&  [r.getStartPt(), r.getEndPt()].every((t => e.containsPoint(t))))).length > 0))  ||  t.push(...e.children.map((e => e.id)))
                }
        }
    e.children.forEach((e => {

        if (!t.includes(e.id)  &&  h.EntityTypeChecker.isWallAttached(e.categories, e.contentType.getTypeString())) {

            const n = (e.targetContent  ||  e.content).outline,
            o = new s.Line2d(n[2], n[3]);
            P.some((e => s.MathAlg.Overlap.curve2ds(e, o, new s.Tolerance(.001)).filter((t => t.range1.getLength() > .01  &&  [o.getStartPt(), o.getEndPt()].every((t => e.containsPoint(t))))).length > 0))  &&  !T.some((e => s.MathAlg.Overlap.curve2ds(e, o, new s.Tolerance(.001)).filter((e => e.range1.getLength() > .03)).length > 0))  ||  t.push(e.id)
        }
}))
}
})),
t.length > 0  &&  t.forEach((e => {

    const t = g.find((t => t.co.id   == =  e));
    _._devPresumptivePositionV2Log(`吸墙物品未吸墙删除:${
        t?.parent?.groupType
    } ${
    t?.co?.contentType?.getTypeString()
}`, [t ? .co.targetContent.outline].map((e => new s.Loop(e))))
})),
W(t)
}
}
static fixCoToPresumptivePosition(e, t) {

    e.forEach((e => {

        if (e instanceof a.ContentGroupConstraintObject)
        if ([d.RegionType.Bed, d.RegionType.SofaMultiple, d.RegionType.SofaLShape, d.RegionType.SofaUShape, d.RegionType.ArmoireGeneric, d.RegionType.ArmoireSide, d.RegionType.ArmoireUnClassified, d.RegionType.TV, d.RegionType.Basin].includes(e.groupType)) {

            const n = e.children.find((e => h.EntityTypeChecker.isBackgroundWall(e.categories, e.contentType ? .getTypeString())));
            if (n) {

                const o = n.targetContent  ||  n.content;
                if (o) {

                    const n = _.fixBackgroundwallOutline(o.outline.map((e => new s.Vector2(e))), e.groupType, e.children[0]),
                    r = new s.Line2d(n[2], n[3]),
                    a = n[2].added(n[3]).multiplied(.5),
                    i = t.worldRawPath2d.outer.filter((e => e.isLine2d()  &&  e.isParallelTo(r, s.MathUtil.degreeToRadius(5)))).map((e => ({

                        dis: s.MathAlg.CalculateDistance.pointToCurve2d(a, e),
                        line: e
                    }))).sort(((e, t) => e.dis - t.dis))[0];
                if (i  &&  s.MathUtil.isNearlyBigger(i.dis, 1e-4)  &&  s.MathUtil.isNearlySmaller(i.dis, .6)) {

                    const t = i.line.getAllFootParams(a)[0];
                    if (void 0  ! ==   t) {

                        const n = i.line.getPtAt(t).subtracted(a);
                        e.children.forEach((e => {

                            const t = e.targetContent  ||  e.content;
                            t  &&  (t.x  +=  n.x, t.y  +=  n.y)
                        }))
                }
        }
}
} else _._moveGroupCoToBackWall(e, t)
} else [d.RegionType.Toilet, d.RegionType.ShowerHead].includes(e.groupType)  &&  _._moveGroupCoToBackWall(e, t)
}))
}
static isScalableGroupType(e) {

    return [d.RegionType.ArmoireGeneric,
        d.RegionType.ArmoireSide,
        d.RegionType.ArmoireUnClassified,
        d.RegionType.Basin,
        d.RegionType.ShowerRegion].includes(e)
}
static getMainFromGroup(e) {

    if ([d.RegionType.Bed, d.RegionType.ArmoireGeneric, d.RegionType.Basin, d.RegionType.Toilet, d.RegionType.SofaMultiple, d.RegionType.SofaLShape, d.RegionType.SofaUShape].includes(e.groupType)) {

        const t = e.children.filter((t => h.EntityTypeChecker.inferringTypeByCo(t)   == =  e.groupType));
        return t.length > 0 ? t : [e.children[0]]
    }
if ([d.RegionType.ShowerRegion].includes(e.groupType)) {

    const t = e.children.filter((e => h.EntityTypeChecker.isBathtub(e.categories, e.contentType.getTypeString())));
    if (t.length > 0) {

        const n = e.children.findIndex((e => e   == =  t[0])),
        o = e.children[n];
        return e.children[n] = e.children[0],
        e.children[0] = o,
        t
    }
return [e.children[0]]
}
return []
}
static isScalableCo(e) {

    return h.EntityTypeChecker.isArmoire(e.categories, e.contentType.getTypeString())  ||  h.EntityTypeChecker.isBasin(e.categories, e.contentType.getTypeString())  ||  h.EntityTypeChecker.isBathtub(e.categories, e.contentType.getTypeString())
}
static handleScalable(e, t) {

    if ([d.RegionType.ArmoireGeneric, d.RegionType.ArmoireSide, d.RegionType.ArmoireUnClassified, d.RegionType.Basin, d.RegionType.ShowerRegion].includes(e.groupType)) {

        const n = e.targetContent  ||  e.content,
        o = t.targetContent  ||  t.content;
        if (s.MathUtil.isNearlyEqual(o.XSize, n.XSize, .001)  &&  o.XSize  >=  .8 * n.XSize  &&  o.XSize  <=  1.2 * n.XSize) {

            const t = (o.XSize - n.XSize) / 2,
            r = o.XSize / n.XLength,
            a = [],
            i = new s.Loop(n.outline);
            if (e.children.slice(1).forEach((e => {

                const t = e.targetContent  ||  e.content,
                n = new s.Loop(t.outline),
                o = s.MathAlg.PositionJudge.loopToLoop(i, n);
                let r = !1;
                if (o   == =  s.MathAlg.LoopLoopPositonType.CONTAIN) r = !0;
                else if (o  ! ==   s.MathAlg.LoopLoopPositonType.OUT) {

                    const e = s.MathAlg.BoolOperate2d.polygonExIntersect([i], [n])[0] ? .getLoops()[0];
                    e  &&  e.isValid()  &&  Math.abs(e.calcArea()) / Math.abs(n.calcArea()) > .8  &&  (r = !0)
                }
            r  &&  a.push(t)
        })), a.length > 0) {

        const e = new s.Line2d({

            x: (n.outline[0].x + n.outline[1].x) / 2,
            y: (n.outline[0].y + n.outline[1].y) / 2
        }, {

        x: (n.outline[2].x + n.outline[3].x) / 2,
        y: (n.outline[2].y + n.outline[3].y) / 2
    });
a.forEach((o => {

    const r = new s.Vector2(o),
    a = e.getPtAt(e.getParamAt(r));
    if (!r.equals(a)) {

        const e = a.subtracted(r);
        t < 0  &&  e.reverse();
        const i = e.getLength() * (n.XSize / 2),
        s = Math.abs(t * i),
        c = r.added(e.normalized().multiply(s));
        o.x = c.x, o.y = c.y, o.refreshBoundInternal()
    }
}))
}
n.XScale = r,
n.addContentInfo.scale  &&  (n.addContentInfo.scale.XScale = n.XScale),
n.refreshBoundInternal()
}
}
}
static resizeCoToPresumptiveSize(e, t, n) {

    e.forEach((e => {

        if (e instanceof a.ContentGroupConstraintObject) {

            const o = n.find((n => n.id   == =  t.get(e.id)));
            o instanceof a.ContentGroupConstraintObject  &&  _.handleScalable(e, o)
        }
}))
}
static fixAdaptToFace(e, t) {

    const n = [],
    o = t.getUniqueParent();
    if (!(o instanceof i.HSCore.Model.Layer)) return;
    const r = o.height;
    if (e.forEach((e => {

        e instanceof a.ContentGroupConstraintObject ? e.children.forEach((e => {

            h.EntityTypeChecker.isBackgroundWall(e.categories, e.contentType ? .getTypeString())  &&  n.push(e.targetContent  ||  e.content)
        })) : h.EntityTypeChecker.isBackgroundWall(e.categories, e.contentType ? .getTypeString())  &&  n.push(e.targetContent  ||  e.content)
})), n.length > 0) {

const e = i.HSCore.Util.Roof.mergeCurves(t.worldRawPath2d.outer.map((e => e.clone()))),
o = [];
n.forEach((t => {

    t.refreshBoundInternal();
    const n = t.outline.map((e => new s.Vector2(e))),
    r = new s.Line2d(n[2], n[3]),
    a = n[2].added(n[3]).multiplied(.5),
    i = e.filter((e => e.isLine2d()  &&  e.isParallelTo(r, s.MathUtil.degreeToRadius(5)))).map((e => ({

        dis: s.MathAlg.CalculateDistance.pointToCurve2d(a, e),
        line: e
    }))).sort(((e, t) => e.dis - t.dis))[0];
if (i  &&  s.MathUtil.isNearlySmaller(i.dis, .3)) {

    if (void 0  ! ==   i.line.getAllFootParams(a)[0]  &&  !o.some((e => e.line  ! ==   i.line))) {

        const e = i.line.getMidPt().subtracted(a);
        o.push({

            content: t,
            moved: e,
            line: i.line
        })
}
}
})),
o.forEach((e => {

    const {

        content: t,
        moved: n,
        line: o
    } = e, a = o.getLength();
t.XScale = a / t.XLength, t.ZScale = r / t.ZLength, t.x  +=  n.x, t.y  +=  n.y, t.z = 0, t.refreshBoundInternal(), t.addContentInfo.scale = {

    XScale: t.XScale,
    YScale: t.YScale,
    ZScale: t.ZScale
}
}))
}
}
static fixWallAttached(e, t) {

    const n = [];
    if (t.getUniqueParent() instanceof i.HSCore.Model.Layer  &&  (e.forEach((e => {

        e instanceof a.ContentGroupConstraintObject ? e.children.forEach((e => {

            h.EntityTypeChecker.isWallAttached(e.categories, e.contentType ? .getTypeString())  &&  n.push(e.targetContent  ||  e.content)
        })) : h.EntityTypeChecker.isWallAttached(e.categories, e.contentType ? .getTypeString())  &&  n.push(e.targetContent  ||  e.content)
})), n.length > 0)) {

const e = i.HSCore.Util.Roof.mergeCurves(t.worldRawPath2d.outer.map((e => e.clone()))),
o = [];
n.forEach((t => {

    t.refreshBoundInternal();
    const n = t.outline.map((e => new s.Vector2(e))),
    r = new s.Line2d(n[2], n[3]);
    if (e.every((e => 0   == =  s.MathAlg.CalculateOverlap.curve2ds(e, r).length))) {

        const n = e.filter((e => e.isLine2d())).map((e => {

            const n = s.MathAlg.CalculateDistance.curve2dToCurve2d(e, r),
            {

                min: o,
                max: a
            } = s.MathAlg.CalculateProject.line1ToLine2(r, e),
        i = e.getPtAt(o),
        c = e.getPtAt(a);
        return {

            ratio: i.distanceTo(c) / t.XSize,
            dis: n,
            line: e,
            f1: i,
            f2: c
        }
})).filter((e => s.MathUtil.isNearlyBiggerOrEqual(e.ratio, .5))).sort(((e, t) => e.dis - t.dis))[0];
if (n  &&  s.MathUtil.isNearlySmaller(n.dis, .6)) {

    const e = (360 - s.MathUtil.radiusToDegree(r.getDirection().angleTo(n.line.getDirection()))) % 360;
    let a = n.f1.added(n.f2).multiplied(.5);
    const i = n.line.getStartPt(),
    c = n.line.getEndPt(),
    l = a.distanceTo(i),
    d = a.distanceTo(c);
    l < t.XSize / 2 ? a.add(a.subtracted(i).multiplied(t.XSize / 2 - l)) : d < t.XSize / 2  &&  a.add(a.subtracted(c).multiplied(t.XSize / 2 - d));
    const u = n.line.getDirection().rotate(s.Vector2.O(), s.MathUtil.degreeToRadius(90));
    a.add(u.multiply(t.YSize / 2)), o.push({

        content: t,
        moved: a,
        delta: e,
        line: n.line
    })
}
}
})),
o.forEach((e => {

    const {

        content: t,
        moved: n,
        delta: o
    } = e, {

    x: r,
    y: a
} = t;
t.rotateAround({

    x: r,
    y: a
}, o), t.x = n.x, t.y = n.y, t.refreshBoundInternal()
}))
}
}
static covertContentsToFakeContents(e) {

    return e.map((e => {

        const t = e instanceof i.HSCore.Model.Content ? (0, r.contentToContentBoxDump)(e) : e,
        n = f.FakeContent.fromContentBoxDump(t);
        return n.id = t.entityId, n
    }))
}
static covertGroupExtractInfos(e, t) {

    const n = h.IgnoreBoxUtil.getAllIgnoreBoxIds(e, t);
    return e.map((e => {

        const o = [e.id, ...e.children.map((e => e.id))],
        r = o.map((e => t.find((t => t.id   == =  e))));
        if (!(e => !e.some((e => !e))  &&  e.length > 0)(r)) throw new Error("提取group数据有误!");
        const a = (r[0].ZRotation % 360 + 360) % 360;
        const i = ((e, t, o) => {

            const r = e.map((e => ({

                id: e.id,
                ignoreBox: n.includes(e.id),
                loop: new s.Loop(e.outline.map((e => new s.Vector2(e.x, e.y))))
            }))),
        a = r.every((e => e.ignoreBox)),
        i = new s.Box2,
        c = r.filter((e => a  ||  !e.ignoreBox));
        c.forEach((e => {

            i.expandByPoint(...e.loop.getAllPoints())
        }));
    const l = i.getCenter(),
    d = s.MathUtil.degreeToRadius(t),
    u = c.map((e => e.loop)).map((e => e.clone().rotate(-d, l))),
    h = new s.Box2;
    u.forEach((e => {

        h.expandByPoint(...e.getAllPoints())
    }));
const f = h.getSize(),
g = new s.Loop(h.getCornerPts()).rotate(d, l);
let p = f.x,
y = f.y;
return "Shower"   == =  o  &&  (p = Math.max(f.x, f.y), y = Math.min(f.x, f.y)), {

    center: l,
    obbBox: g,
    xLength: p,
    yLength: y,
    outlines: r.map((e => e.loop)),
    isIgnoreGroupBox: a,
    ignoreBoxIds: r.filter((e => e.ignoreBox)).map((e => e.id))
}
})(r, a, e.type);
return {

    mainId: e.id,
    memberIds: [e.id, ...e.children.map((e => e.id))],
    memberTypes: [e.type, ...e.children.map((e => e.type))],
    categoryIds: r.map((e => e.metadata.categories)).flat(),
    contentTypes: r.map((e => e.contentType.getTypeString())),
    centerWKT: g.WKTUtils.pointToWKT(i.center),
    obbBox2WKT: g.WKTUtils.loopToWKT(i.obbBox),
    xLength: i.xLength,
    yLength: i.yLength,
    memberObbBox2WKT: g.WKTUtils.loopsToWKT(i.outlines),
    zRotationInDegree: a,
    score: e.score,
    valid: e.valid,
    type: e.type,
    isIgnoreGroupBox: i.isIgnoreGroupBox,
    ignoreBoxIds: i.ignoreBoxIds,
    json: JSON.stringify(e)
}
}))
}
static getGroupExtractInfos(e, t) {

    const n = h.IgnoreBoxUtil.getAllIgnoreBoxIds(e, t);
    return e.map((e => {

        const o = [e.id, ...e.children.map((e => e.id))],
        r = o.map((e => t.find((t => t.id   == =  e))));
        if (!(e => !e.some((e => !e))  &&  e.length > 0)(r)) throw new Error("提取group数据有误!");
        const a = (r[0].ZRotation % 360 + 360) % 360;
        const i = ((e, t, o) => {

            const r = e.map((e => ({

                id: e.id,
                ignoreBox: n.includes(e.id),
                loop: new s.Loop(e.outline.map((e => new s.Vector2(e.x, e.y))))
            }))),
        a = r.every((e => e.ignoreBox)),
        i = new s.Box2,
        c = r.filter((e => a  ||  !e.ignoreBox));
        c.forEach((e => {

            i.expandByPoint(...e.loop.getAllPoints())
        }));
    const l = i.getCenter(),
    d = s.MathUtil.degreeToRadius(t),
    u = c.map((e => e.loop)).map((e => e.clone().rotate(-d, l))),
    h = new s.Box2;
    u.forEach((e => {

        h.expandByPoint(...e.getAllPoints())
    }));
const f = h.getSize(),
g = new s.Loop(h.getCornerPts()).rotate(d, l);
let p = f.x,
y = f.y;
return "Shower"   == =  o  &&  (p = Math.max(f.x, f.y), y = Math.min(f.x, f.y)), {

    center: l,
    obbBox: g,
    xLength: p,
    yLength: y,
    outlines: r.map((e => e.loop)),
    isIgnoreGroupBox: a,
    ignoreBoxIds: r.filter((e => e.ignoreBox)).map((e => e.id))
}
})(r, a, e.type);
return {

    mainId: e.id,
    memberIds: [e.id, ...e.children.map((e => e.id))],
    categoryIds: r.map((e => e.metadata.categories)).flat(),
    contentTypes: r.map((e => e.contentType.getTypeString())),
    center: i.center,
    obbBox2: i.obbBox,
    xLength: i.xLength,
    yLength: i.yLength,
    memberObbBox2: i.outlines,
    zRotationInDegree: a,
    score: e.score,
    valid: e.valid,
    type: e.type,
    isIgnoreGroupBox: i.isIgnoreGroupBox,
    ignoreBoxIds: i.ignoreBoxIds,
    json: e
}
}))
}
static getDumpByTag(e, t) {

    const n = [];
    return e.forEach((e => {

        const t = e;
        t.children ? t.children.forEach((e => {

            n.push(e)
        })) : n.push(e)
})),
n.find((e => e.tag   == =  t))
}
static handleRugInBedroom(e, t, n) {

    if (t.length > 0) {

        const o = e.filter((e => e instanceof a.ContentGroupConstraintObject  &&  e.groupType   == =  d.RegionType.Bed)).map((e => {

            const t = e.targetContent  ||  e.content;
            return {

                co: e,
                bed: t,
                area: t.XSize * t.YSize
            }
    })).sort(((e, t) => t.area - e.area))[0];
if (o) {

    const r = o.bed.XSize + .6,
    i = 2 * (o.bed.YSize / 5 + .5),
    c = r  >=  i,
    l = [];
    t.forEach((e => {

        const {

            co: t
        } = e, n = t instanceof a.ContentGroupConstraintObject ? t.children.map((e => e.targetContent  ||  e.content)) : [t.targetContent  ||  t.content];
    l.push(...n.filter((e => h.EntityTypeChecker.isRug(e.metadata ? .categories, e.contentType ? .getTypeString()))))
}));
const u = l.map((e => ({

    rug: e,
    dis: Math.abs(r - e.XSize) + Math.abs(i - e.ZSize)
}))).sort(((e, t) => e.dis - t.dis))[0];
if (u) {

    const {

        rug: t
    } = u,
l = o.bed.ZRotation - t.ZRotation;
if (!s.MathUtil.isNearlyEqual(l, 0)) {

    const {

        x: e,
        y: n
    } = t;
t.rotateAround({

    x: e,
    y: n
}, l)
}
if (t.XSize < t.YSize  &&  c) {

    const {

        x: e,
        y: n
    } = t;
t.rotateAround({

    x: e,
    y: n
}, 90)
}
const h = s.Vector2.Y(-1).rotate(s.Vector2.O(), s.MathUtil.degreeToRadius(-o.bed.ZRotation)).multiply(.3 * o.bed.YSize),
f = new s.Vector2(o.bed).add(h);
t.x = f.x,
t.y = f.y;
const g = new s.Loop(n.worldRawPath2d.outer);
t.refreshBoundInternal();
const p = s.MathAlg.PositionJudge.loopToLoop(g, new s.Loop(t.outline), .01);
let y = !1;
if (["contain", "equal"].includes(p)) y = !0;
else {

    const e = o.bed.ZRotation - t.ZRotation;
    if (!s.MathUtil.isNearlyEqual(e, 0)) {

        const {

            x: n,
            y: o
        } = t;
    t.rotateAround({

        x: n,
        y: o
    }, e)
}
t.XScale = r / t.XLength,
t.YScale = i / t.YLength,
t.refreshBoundInternal(),
y = ["contain",
    "equal"].includes(s.MathAlg.PositionJudge.loopToLoop(g, new s.Loop(t.outline), .01))
}
if (y) {

    const n = a.ContentConstraintObject.fromContent(t);
    n.targetContent = t;
    const o = a.ContentGroupConstraintObject.fromContent(t);
    o.groupType = d.RegionType.Rug,
    o.targetContent = t,
    o.children = [n],
    t.addContentInfo = n,
    e.push(o)
}
}
}
}
}
static discreteGroupToFakeContent(e) {

    const t = [];
    return e.forEach((e => {

        if (e instanceof a.ContentGroupConstraintObject) e.children.forEach((e => {

            const n = e.targetContent  ||  e.content;
            n  &&  !t.includes(n)  &&  t.push(n)
        }));
    else if (e instanceof a.ContentConstraintObject) {

        const n = e.targetContent  ||  e.content;
        n  &&  !t.includes(n)  &&  t.push(n)
    }
})),
t
}
static _convertWindowToInfos(e, t, n) {

    const o = [],
    r = [...t,
        ...n.filter((e => "L"   == =  e.getWallType()))],
    a = new Map;
    r.forEach((t => {

        const n = t.linkFaces,
        o = e.filter((e => n.includes(e))),
        r = o[0];
        if (r) {

            const e = a.get(r);
            e ? e.push(t) : a.set(r, [t])
        }
}));
const c = (e, t, n, r, a) => {

    const {

        min: i,
        max: c
    } = e,
l = new s.Line2d(t.getPtAt(i), t.getPtAt(c)).extendDouble(-.5),
d = l.getLength() + .6,
u = l.getMidPt(),
h = t.getStartPt(),
f = t.getStartPt(),
g = new s.Line2d(u, h),
p = new s.Line2d(u, f),
y = u.clone();
g.getLength() < d / 2 ? y.add(g.getDirection().multiply(d / 2 - g.getLength())) : p.getLength() < d / 2  &&  y.add(p.getDirection().multiply(d / 2 - p.getLength())),
o.push({

    face: n,
    center: y,
    offsetDirection: r,
    width: d,
    windows: a
})
};
return a.forEach(((e, t) => {

    const n = t.faceInfo.curve;
    if (n ? .isLine2d()) {

        const r = n,
        a = r.getDirection().rotate(s.Vector2.O(), s.MathUtil.degreeToRadius(-90)),
        l = r.getLength(),
        d = [];
        e.forEach((e => {

            if (e instanceof i.HSCore.Model.ParametricOpening) {

                const t = i.HSCore.Util.Roof.mergeCurves(e.pathSegments.map((e => e.clone()))).find((e => e.isLine2d()  &&  e.getDirection().equals(r.getDirection())));
                t  &&  d.push(t)
            } else {

            const {

                bottomLeft: t,
                bottomRight: n
            } = y.DecorationUtil.getOpeningBoundPts(e);
        d.push(new s.Line2d(t, n))
    }
}));
const u = d.map((e => e.clone().extendDouble(.5))).map((e => s.MathAlg.CalculateProject.line1ToLine2(e, r))),
h = s.Interval.merge(u);
if (1   == =  h.length) {

    const {

        min: n,
        max: i
    } = h[0], d = new s.Line2d(r.getPtAt(n), r.getPtAt(i)).extendDouble(-.5).getLength();
if (d  >=  l / 3  ||  d + .6 > l) {

    const n = l;
    o.push({

        face: t,
        center: r.getMidPt(),
        offsetDirection: a,
        width: n,
        windows: e
    })
} else c(h[0], r, t, a, e)
} else h.length > 1  &&  h.forEach((n => {

c(n, r, t, a, e)
}))
}
})),
o
}
static async handleCurtain(e, t, n, o = !0) {

    const r = [],
    c = [],
    l = y.DecorationUtil.getStructureFaces(n),
    u = [...m.RoomTypeUtil.balconies,
        ...m.RoomTypeUtil.courtyards,
        ...m.RoomTypeUtil.terraces];
    if (l.forEach((e => {

        e.openings.forEach((e => {

            if (e instanceof i.HSCore.Model.Window  &&  !r.some((t => t   == =  e))  &&  e.linkFaces.find((e => l.includes(e)))) {

                const t = e.getConnectFloors();
                (1   == =  t.length  &&  t[0]   == =  n  ||  t.length > 0  &&  t.filter((e => e  ! ==   n)).every((e => u.includes(e.roomType))))  &&  r.push(e)
            }
    })), e.parametricOpenings.forEach((e => {

    if (e instanceof i.HSCore.Model.ParametricOpening  &&  !c.some((t => t   == =  e))  &&  e.linkFaces.find((e => l.includes(e)))) {

        const t = e.getConnectFloors();
        (1   == =  t.length  &&  t[0]   == =  n  ||  t.length > 0  &&  t.filter((e => e  ! ==   n)).every((e => u.includes(e.roomType))))  &&  c.push(e)
    }
}))
})), 0   == =  r.length  &&  0   == =  c.length) return;
const f = _.discreteGroupToFakeContent(t.map((e => e.co))).filter((e => h.EntityTypeChecker.isGenericCurtain(e.metadata ? .categories, e.contentType ? .getTypeString()))),
g = _._convertWindowToInfos(l, r, c),
p = 0   == =  f.length  ||  f.some((e => {

    const t = e.XSize;
    return g.some((e => e.width > 1.2 * t  ||  e.width < .8 * t))
})),
b = (e, t) => {

    const n = e.map((e => {

        const n = e.XSize;
        return {

            curtain: e,
            diff: Math.abs(n - t.width)
        }
})).sort(((e, t) => e.diff - t.diff))[0] ? .curtain ? .clone();
if (!n  ||  t.width > 1.2 * n.XSize  ||  t.width < .8 * n.XSize) return;
n.XScale = t.width / n.XLength;
const o = n.YSize / 2,
r = t.center.added(t.offsetDirection.multiplied(o));
return n.x = r.x,
n.y = r.y,
n.z = 0,
n.ZRotation = (s.MathUtil.radiusToDegree(t.offsetDirection.angleTo(s.Vector2.Y(-1))) % 360 + 360) % 360,
n.refreshBoundInternal(),
n
},
T = (t, n = d.RegionType.CurtainGeneric) => {

    const o = a.ContentConstraintObject.fromContent(t);
    o.targetContent = t,
    t.addContentInfo = o;
    const r = a.ContentGroupConstraintObject.fromContent(t);
    r.groupType = n,
    r.targetContent = t,
    r.children = [o],
    e.push(r),
    v.default.log("放置窗帘", t.seekId, t.XSize)
};
if (p) {

    if (o) {

        if (![...["Bathroom", "MasterBathroom", "SecondBathroom", "BathroomDryArea"], ...["Kitchen"]].includes(n.roomType)) {

            const e = await y.DecorationUtil.getDefaultCurtainFakeContents();
            g.forEach((t => {

                const n = b(e, t);
                n  &&  T(n)
            }))
    }
}
} else g.forEach((e => {

const t = b(f, e);
t  &&  T(t)
}))
}
static async sortSearchRetByGroupDirection(e) {

    const t = (e, t) => {

        const n = [],
        o = [];
        let r = 0;
        return e.groups.forEach(((e, a) => {

            if (!n.includes(a)) {

                const i = t.groups.map(((e, t) => ({

                    gb: e,
                    ib: t
                }))).filter((t => !o.includes(t.ib)  &&  t.gb.group_type   == =  e.group_type));
            if (1   == =  i.length) n.push(a), o.push(i[0].ib), s.MathUtil.isNearlyEqual(e.z_rotation_in_degree, i[0].gb.z_rotation_in_degree)  &&  r++;
            else if (i.length > 1) {

                const t = i.map((t => {

                    const n = t.gb.x_length,
                    o = t.gb.y_length;
                    return {

                        info: t,
                        dis: Math.abs(e.x_length - n) + Math.abs(e.y_length - o)
                    }
            })).sort(((e, t) => e.dis - t.dis))[0].info;
        n.push(a), o.push(t.ib), s.MathUtil.isNearlyEqual(e.z_rotation_in_degree, t.gb.z_rotation_in_degree)  &&  r++
    }
}
})),
r
};
if (e ? .length > 2) {

    const n = 3,
    o = [d.RegionType.Bed,
        d.RegionType.ArmoireGeneric,
        d.RegionType.ArmoireSide,
        d.RegionType.ArmoireCorner,
        d.RegionType.ArmoireUnClassified,
        d.RegionType.TV,
        d.RegionType.SofaMultiple,
        d.RegionType.SofaLShape,
        d.RegionType.SofaUShape,
        d.RegionType.ShowerHead,
        d.RegionType.ShowerRegion,
        d.RegionType.ShowerScreen,
        d.RegionType.Toilet,
        d.RegionType.Washer,
        d.RegionType.Basin],
    r = p.ConstraintLayoutApi.groupSearchByRoomId,
    a = await Promise.all(e.slice(0, n).map((e => {

        const t = e.room_id;
        return r({

            roomId: t
        })
})));
{

    const r = e.slice(0, n).map((e => {

        const t = e.room_id,
        n = a.find((e => e[0] ? .room_id   == =  t)) ? .filter((e => o.includes(e.group_type)))  ||  [];
        return {

            roomId: t,
            searchRet: e,
            groups: n
        }
})),
i = [];
for (let e = 0; e < r.length; e++)
for (let n = 0; n < r.length; n++)
if (e  ! ==   n  &&  !i.some((t => t.keys.includes(e)  &&  t.keys.includes(n)))) {

    const o = t(r[e], r[n]);
    i.push({

        keys: [e, n],
        count: o
    })
}
i.sort(((e, t) => t.count - e.count));
const s = [],
c = i[0].keys,
l = i[1].keys;
if (c.includes(l[0])) {

    const e = c.filter((e => e  ! ==   l[0]))[0];
    s.push(l[0], e, l[1])
} else {

const e = c.filter((e => e  ! ==   l[1]))[0];
s.push(l[1], e, l[0])
}
const d = s.map((t => e[t]));
e.forEach(((t, n) => {

    d[n]  &&  (e[n] = d[n])
}))
}
}
}
static _isSlat(e) {

    const {

        x: t,
        y: n
    } = e;
return t > 3 * n  ||  n > 3 * t
}
static additionalSimilarityCheck(e, t, n, o) {

    if (e instanceof a.ContentGroupConstraintObject  &&  t instanceof a.ContentGroupConstraintObject) {

        if (e.groupType   == =  d.RegionType.ShowerScreen) {

            const e = Math.min(n.y, o.y),
            t = Math.abs(n.y - o.y);
            if (e < .2  &&  t > .2) return !1
        }
    if (e.groupType   == =  d.RegionType.TableDining) return _._isSlat(n)   == =  _._isSlat(o)
}
return !0
}
static isTooLargeElement(e, t, n) {

    const o = (e, t, o) => {

        const r = e[o],
        a = t[o],
        {

            min: i,
            max: s
        } = (e => ({

        min: e * n[0],
        max: e * n[1]
    }))(a);
return r > s  ||  r < i
},
r = e => {

    const t = e.targetContent  ||  e.content;
    return new s.Vector2(t.XLength * t.XScale, t.YLength * t.YScale)
},
a = r(e.co),
i = r(t.co);
return {

    isGroupTooLarge: o(t.size, e.size, "x"),
    isMainTooLarge: o(i, a, "x")
}
}
static getReplaceInfoByOrderTypes(e, t, n, o) {

    const r = {

        replaceList: [],
        useMiddleLayout: !1
    },
i = t => {

    const n = t.subTypeConfigs ? .map((e => new h.EntityType([e.category], e.contentType)))  ||  [];
    return e.filter((e => e instanceof a.ContentGroupConstraintObject ? e.groupType   == =  t.groupType  &&  (0   == =  n.length  ||  n.some((t => t.isSame(h.EntityType.createByCo(e))))) : h.EntityTypeChecker.inferringTypeByCo(e)   == =  t.groupType  &&  (0   == =  n.length  ||  n.some((t => t.isSame(h.EntityType.createByCo(e)))))))
},
s = e => {

    const t = o[e];
    return i(t)
};
for (let e = 0; e < o.length; e++) {

    const a = s(e);
    if (a.length > 0) {

        if (a.some((e => {

            const o = t.get(e);
            return _.isTooLargeElement({

                co: e,
                size: n.get(e.id)
            }, {

            co: o,
            size: n.get(o.id)
        }, [.8, 1.2]).isGroupTooLarge
}))) {

r.useMiddleLayout = !0;
break
}
} else if (o[e].isEssential) {

r.useMiddleLayout = !0;
break
}
}
if (r.useMiddleLayout) {

    let e = 0;
    for (; e < o.length;) {

        const a = o[e],
        i = s(e);
        i.length > 0  &&  i.forEach((e => {

            const o = t.get(e);
            a.groupType  ! ==   d.RegionType.Toilet  &&  _.isTooLargeElement({

                co: e,
                size: n.get(e.id)
            }, {

            co: o,
            size: n.get(o.id)
        }, [.8, 1.2]).isMainTooLarge  ||  r.replaceList.push({

        middleCo: o,
        targetCo: e
    })
})),
e++
}[{

    groupType: d.RegionType.ShowerHead
}].forEach((e => {

i(e) ? .forEach((e => {

    const n = t.get(e);
    r.replaceList.push({

        middleCo: n,
        targetCo: e
    })
}))
}))
}
return r
}
static handleInvaildContent(e, t, n) {

    const o = n.ceilingHeight3d;
    if (h.EntityTypeChecker.isHeadShower(e.categories, e.contentType ? .getTypeString())) {

        const n = e.targetContent  ||  e.content;
        if (this._isInvaildContent(n, o)) {

            const e = t.find((e => e.tag   == =  n.tag));
            if (e  &&  (n.z = e.z, _._isInvaildContent(n, o))) return !0
        }
}
return !1
}
static _isInvaildContent(e, t) {

    return s.MathUtil.isNearlyBigger(e.z + e.ZSize, t)  ||  s.MathUtil.isNearlySmaller(e.z, 0)
}
static tryReplaceTarget(e, t, n) {

    const o = [];
    e.forEach((e => {

        const r = e.targetContent  ||  e.content,
        i = t.find((e => (e.middleCo.targetContent  ||  e.middleCo.content).tag   == =  r.tag));
        if (i) {

            const t = i.targetCo.targetContent  ||  i.targetCo.content;
            if (v.default.log("主品替换:", e instanceof a.ContentGroupConstraintObject ? e.groupType : h.EntityTypeChecker.inferringTypeByCo(e), `${
                r.contentType.getTypeString()
            }@${
            r.seekId
        }   == = >>> ${
        t.contentType.getTypeString()
    }@${
    t.seekId
}`), r.seekId = t.seekId, r.resizeRef = {

from: {

    x: t.XSize,
    y: t.YSize,
    z: t.ZSize
},
to: {

    x: r.XSize,
    y: r.YSize,
    z: r.ZScale
}
}, r.XLength = t.XLength, r.XScale = t.XScale, r.YLength = t.YLength, r.YScale = t.YScale, r.ZLength = t.ZLength, r.ZScale = t.ZScale, r.metadata = t.metadata, r.contentType = t.contentType, r.addContentInfo = void 0, h.EntityTypeChecker.isHeadShower(i.targetCo.categories, i.targetCo.contentType ? .getTypeString())) {

const a = n.ceilingHeight3d;
_._isInvaildContent(r, a)  &&  (r.z = t.z, _._isInvaildContent(r, a)  &&  o.push(e.id))
}
const s = a.ContentConstraintObject.fromContent(r);
s.targetContent = r, r.addContentInfo = s, r.refreshBoundInternal()
}
})),
o.forEach((t => {

    const n = e.findIndex((e => e.id   == =  t));
    n > -1  &&  e.splice(n, 1)
}))
}
static handleCeilingAttached(e, t) {

    const n = t.ceilingHeight3d  ||  2.8,
    o = [],
    r = e => !h.EntityTypeChecker.isHeadShower(e.categories, e.contentType.getTypeString())  &&  (b.ContentUtils.isCeilingAttachedLight(e.contentType)  ||  b.ContentUtils.isValidCeilingAttached(e.contentType));
    e.forEach((e => {

        e instanceof a.ContentGroupConstraintObject ? e.children.forEach((e => {

            r(e)  &&  o.push(e)
        })) : r(e)  &&  o.push(e)
})),
o.forEach((e => {

    const t = e.targetContent  ||  e.content,
    o = n - (t.z + t.ZSize);
    s.MathUtil.isNearlyEqual(o, 0)  ||  (t.z  +=  o, v.default.log(`移动吸顶物品${
        t.contentType.getTypeString()
    }，移动距离${
    o
}`))
}))
}
static getRefOuterCurves(e, t) {

    const n = e.worldRawPath2dDump.outer.map((e => s.Loader.load(e.curve))),
    o = new s.Loop(n),
    r = o.getCentroidPoint(),
    a = new s.Loop(t).getCentroidPoint().subtracted(r);
    return o.translate(a),
    o.getAllCurves()
}
static addInfoToCoFromRef(e, t, n) {

    if (e instanceof a.ContentGroupConstraintObject  &&  t instanceof a.ContentGroupConstraintObject  &&  [d.RegionType.SofaMultiple, d.RegionType.SofaLShape, d.RegionType.SofaUShape].includes(e.groupType)) {

        const o = t.children[0];
        if (o) {

            const t = (o.targetContent  ||  o.content).outline,
            r = new s.Line2d(t[2], t[3]);
            (n.some((e => s.MathAlg.Overlap.curve2ds(e, r, new s.Tolerance(.001)).filter((e => e.range1.getLength() > .01)).length > 0))  ||  n.filter((e => e.isLine2d()  &&  e.isParallelTo(r)  &&  e.getDirection().equals(r.getDirection()))).some((e => s.MathAlg.Overlap.curve2ds(e, r, new s.Tolerance(.2)).filter((e => e.range1.getLength() > .01)).length > 0)))  &&  (e.refExtraInfo = {

                isWallAttached: !0
            })
    }
}
}
}
t.GroupUtil = _,
_._iterationForScalable = (e, t, n = "in", o = 0) => {

    const r = e.targetContent  ||  e.content,
    a = e => {

        const o = r.outline.map((e => new s.Vector2(e))),
        a = r.XSize * e,
        i = o[1].subtracted(o[0]).normalize().multiply(a),
        c = o[3].subtracted(o[2]).normalize().multiply(a),
        l = [{

                type: 0,
                ps: [o[0],
                    o[1].added(c),
                    o[2].added(c),
                    o[3]]
            },
        {

            type: 1,
            ps: [o[0].added(i),
                o[1],
                o[2],
                o[3].added(i)]
        }].find((e => {

    const o = s.MathAlg.PositionJudge.loopToLoop(new s.Loop(e.ps), t, 1e-6);
    return "in"   == =  n ? ![s.MathAlg.LoopLoopPositonType.CONTAIN, s.MathAlg.LoopLoopPositonType.OUT, s.MathAlg.LoopLoopPositonType.INTERSECT].includes(o) : o   == =  s.MathAlg.LoopLoopPositonType.OUT
}));
if (l) {

    const e = new s.Vector2(r.x, r.y);
    return r.XScale = (r.XSize - a) / r.XLength,
    r.addContentInfo.scale  &&  (r.addContentInfo.scale.XScale = r.XScale),
    0   == =  l.type ? e.add(c.multiplied(.5)) : e.add(i.multiplied(.5)),
    r.x = e.x,
    r.y = e.y,
    r.refreshBoundInternal(),
    !0
}
return !1
};
for (let e = o / .01; e < 20; e++) {

    const t = .01 * (e + 1);
    if (a(t)) return t
}
}
}
