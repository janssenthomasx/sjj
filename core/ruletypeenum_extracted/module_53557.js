/**
 * Module: module_53557
 * Original ID: 53557
 */

(e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.findRoomByCamera = t.roomPolygon = t.getOpeningLine = void 0;
const i = o(62615);

function n(e, t) {

    const o = t.geometryManager.getGeometryObject(e.id);
    if (o) return o.provider.getFacePath(e)
}
t.getOpeningLine = function (e) {

    const t = e.getHost();
    if (!(t instanceof HSCore.Model.Wall  &&  t.verify())) return null;
    const o = HSCore.Doc.getDocManager().geometryManager.getWallInfo(t),
    i = t.getTangent(.5);
    o  &&  o.reversed  &&  i.reverse();
    const n = i.normalized().multiply(e.XSize / 2);
    return {

        from: n.added(e),
        to: n.reversed().added(e),
        pdir: new THREE.Vector2(-i.y, i.x)
    }
},
t.roomPolygon = n,
t.findRoomByCamera = function (e, t, o) {

    let r;
    const a = o => {

        if (r) return;
        const i = new THREE.Vector3(e.x, e.y, e.z);
        if (e) {

            const t = new THREE.Vector3(e.target_x - e.x, e.target_y - e.y, e.target_z  ||  e.z - e.z);
            t.setLength(e.near  ||  .1),
            i.add(t)
        }
    const a = n(o, t);
    a  &&  HSCore.Util.Math.isPointInPolygon(i, a)  &&  (r = o)
},
s = (e, o) => {

    if (r) return;
    const i = n(e, t);
    HSCore.Util.Math.isPointInPolygon(o, i)  &&  (r = e)
};
if (o ? o.forEachFloorSlab((e => {

    const t = e.getFaces(i.SlabFaceType.top);
    Object.values(t).filter((e => e instanceof HSCore.Model.Floor)).forEach((e => {

        a(e)
    }))
})) : t.forEachRoom((e => {

a(e)
})), !r  &&  void 0  ! ==   e.target_x  &&  void 0  ! ==   e.target_y) {

const n = new THREE.Vector3(e.target_x, e.target_y, 0);
o ? o.forEachFloorSlab((e => {

    const t = e.getFaces(i.SlabFaceType.top);
    Object.values(t).filter((e => e instanceof HSCore.Model.Floor)).forEach((e => {

        s(e, n)
    }))
})) : t.forEachRoom((e => {

s(e, n)
}))
}
return r
}
}
