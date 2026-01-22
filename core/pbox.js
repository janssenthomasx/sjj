/**
 * Module: PBox
 * Original ID: 79699
 * Exports: PBox
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PBox = void 0;
const i = o(79579),
n = o(23462);
class r extends i.PModel {

    constructor(e, t, o) {

        super(e, t, o),
        this._webCadDocument = new n.WebCadDocument
    }
getProfile() {

    let e = [{

            x: -this.entity.XLength / 2,
            y: -this.entity.YLength / 2
        },
    {

        x: this.entity.XLength / 2,
        y: -this.entity.YLength / 2
    },
{

    x: this.entity.XLength / 2,
    y: this.entity.YLength / 2
},
{

    x: -this.entity.XLength / 2,
    y: this.entity.YLength / 2
}];
return HSCore.Util.Math.isClockwise(e)  &&  (e = e.slice(0).reverse()),
e
}
onUpdate() {

    const e = this.getProfile().map((e => new THREE.Vector3(e.x, e.y, 0))),
    t = GeLib.PolygonUtils.getPlaneFromPolygon(e);
    if (!t) return;
    const o = {

        paths: [e],
        plane: t,
        xRay: t.xRay,
        targetNormal: t.normal,
        zlength: this.entity.ZLength
    };
this._cache  &&  this._cache   == =  JSON.stringify(o)  ||  (this._cache = JSON.stringify(o), this._webCadDocument = new n.WebCadDocument, this._webCadDocument.addExtrudedBody(o, this.entity.ZLength))
}
}
t.PBox = r
}
