/**
 * Module: NCustomizedRiser_IO
 * Original ID: 56214
 * Exports: NCustomizedRiser, NCustomizedRiser_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedRiser = t.NCustomizedRiser_IO = void 0;
const i = o(55256),
n = o(73858),
r = o(24567);
class a extends n.NCustomizedStructre_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i);
    return t  &&  t(n, e),
    n
}
load(e, t, o = {
}) {

super.load(e, t, o)
}
}
t.NCustomizedRiser_IO = a;
class s extends n.NCustomizedStructure {

    constructor(e = "") {

        super(e),
        this.structureMode = n.StructureMode.wallpart
    }
initByMeta(e) {

    super.initByMeta(e)
}
get path() {

    const e = this.calcProfile();
    return e ? e[0] : []
}
get height3d() {

    return this.ZLength * this.ZScale
}
set height3d(e) {

    this.ZLength = e / this.ZScale
}
get curve() {

    const e = new i.Line2d({

        x: -this.XSize / 2,
        y: 0
    }, {

    x: this.XSize / 2,
    y: 0
}),
t = this.get2DTransform();
return e.transform(t),
e
}
setStructureMode(e) {

}
calcProfile(e = !0) {

    const t = new i.Line2d({

        x: -this.XSize / 2,
        y: -this.YSize / 2
    }, {

    x: this.XSize / 2,
    y: -this.YSize / 2
});
t.userData = {

    curveid: "right",
    index: 0
};
const o = new i.Line2d({

    x: this.XSize / 2,
    y: -this.YSize / 2
}, {

x: this.XSize / 2,
y: this.YSize / 2
});
o.userData = {

    curveid: "front",
    index: 0
};
const n = new i.Line2d({

    x: this.XSize / 2,
    y: this.YSize / 2
}, {

x: -this.XSize / 2,
y: this.YSize / 2
});
n.userData = {

    curveid: "left",
    index: 0
};
const r = new i.Line2d({

    x: -this.XSize / 2,
    y: this.YSize / 2
}, {

x: -this.XSize / 2,
y: -this.YSize / 2
});
if (r.userData = {

    curveid: "back",
    index: 0
}, e) {

const e = this.get2DTransform();
t.transform(e),
o.transform(e),
n.transform(e),
r.transform(e)
}
return [
    [t,
        o,
        n,
        r]
]
}
get leftPath() {

    const e = this.calcProfile(!0);
    if (!e) return;
    const t = e[0].filter((e => e.userData  &&  "left"   == =  e.userData.curveid));
    return t.length > 0 ? t[0] : void 0
}
get rightPath() {

    const e = this.calcProfile(!0);
    if (!e) return;
    const t = e[0].filter((e => e.userData  &&  "right"   == =  e.userData.curveid));
    return t.length > 0 ? t[0] : void 0
}
newSelf() {

    return new s
}
getIO() {

    return a.instance()
}
}
t.NCustomizedRiser = s,
r.Entity.registerClass(HSConstants.ModelClass.NCustomizedRiser, s)
}
