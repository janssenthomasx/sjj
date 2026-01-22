/**
 * Module: PMolding
 * Original ID: 96482
 * Exports: PMolding
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PMolding = void 0;
const i = o(79579),
n = o(43446);
class r extends i.PModel {

    constructor(e, t, o) {

        super(e, t, o),
        this._webCadDocument = new n.WebCadMoldingDocument
    }
onUpdate() {

    const e = this.entity,
    t = e.getPaths();
    let o,
    i;
    e.pathVertLine  &&  (i = new THREE.Vector3(e.pathVertLine.x, e.pathVertLine.y, e.pathVertLine.z)),
    e.profileDir  &&  (o = e.profileDir);
    const n = {

        seekId: e.seekId,
        contentType: e.contentType,
        profile: e.profile,
        profileSizeX: e.XSize,
        profileSizeY: e.YSize
    },
r = {

    profileData: n,
    paths: t
};
if (this._cache  &&  this._cache   == =  JSON.stringify(r)) return;
this._cache = JSON.stringify(r);
const a = r.paths;
for (let e = 0, t = a.length; e < t; e++) {

    const t = a[e].length - 1,
    o = a[e][0].x  ==  a[e][t].x  &&  a[e][0].y  ==  a[e][t].y  &&  a[e][0].z  ==  a[e][t].z;
    a[e] = HSCore.Util.Math.removeDuplicatePoints(a[e]),
    o  &&  a[e].push(a[e][0])
}
this._webCadDocument.addMolding({

    name: this.entity.ID,
    paths: a,
    wholePaths: a,
    profileData: {

        data: n
    },
dirInfo: {

    verticalLine: i,
    dir: o
},
bKeepProfileCordinate: this.entity.bKeepProfileCordinate
})
}
}
t.PMolding = r
}
