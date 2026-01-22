/**
 * Module: module_55949
 * Original ID: 55949
 */

(e, t) => {

    "use strict";

    function o(e, t, o, i) {

        i = i  ||  1;
        const n = this.geometry[e],
        r = this.geometry[t],
        a = (new THREE.Vector2).subVectors(n, r).length() * i;
        return [{

                x: 0,
                y: 0
            },
        {

            x: a,
            y: 0
        },
    {

        x: a,
        y: o
    },
{

    x: 0,
    y: o
}]
}

function i(e, t) {

    const i = HSCore.Doc.getDocManager().geometryManager.getGeometry(e),
    n = e.height3d;
    let r = [];
    if (i  &&  i.indices) {

        const e = i.indices;
        switch (t) {

            case HSCore.Model.WallSurfaceTypeEnum.outer:
            case "right":
            r = o.call(i, e[2], e[3], n);
            break;
            case HSCore.Model.WallSurfaceTypeEnum.inner:
            case "left":
            r = o.call(i, e[0], e[1], n);
            break;
            case HSCore.Model.WallSurfaceTypeEnum.top:
            r = i.geometry.filter((e => e));
            break;
            case HSCore.Model.WallSurfaceTypeEnum.from:
            case HSCore.Model.WallSurfaceTypeEnum.outerfrom:
            r = o.call(i, e[3], e[0], n, .5);
            break;
            case HSCore.Model.WallSurfaceTypeEnum.to:
            case HSCore.Model.WallSurfaceTypeEnum.outerto:
            r = o.call(i, e[1], e[2], n, .5)
        }
}
return r
}

function n(e, t) {

    const o = HSCore.Doc.getDocManager().geometryManager;
    let n = [];
    if (e instanceof HSCore.Model.Wall) return i(e, t);
    if (e instanceof HSCore.Model.Floor  ||  e instanceof HSCore.Model.Ceiling) {

        const t = o.getFaceGeomInfo(e),
        i = t  &&  t.faceGeomPath,
        r = HSCore.Util.Collision.getPolygonBound(i),
        a = r.width,
        s = r.length;
        n = [{

                x: 0,
                y: 0
            },
        {

            x: s,
            y: 0
        },
    {

        x: s,
        y: a
    },
{

    x: 0,
    y: a
}]
} else if (e instanceof HSCore.Model.Face)
if (t   == =  HSCore.Model.RoomSurfaceTypeEnum.ceiling);
else {

    const t = e.getUniqueParent();
    if (t) {

        const o = t.getFaceType(e);
        return i(t, o)
    }
}
return n
}
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.getSurfaceMeta = t.getBackgroundPath = void 0,
t.getBackgroundPath = n,
t.getSurfaceMeta = function (e, t) {

    const o = n(e, t),
    i = new HSCore.Util.BrepBound;
    return i.reset(),
    o.forEach(i.appendPoint.bind(i)),
    {

        outer: o,
        holes: [],
        bound: i,
        width: i.width,
        height: i.height
    }
}
}
