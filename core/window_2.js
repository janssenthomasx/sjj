/**
 * Module: Window
 * Original ID: 7782
 * Exports: Window
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Window = void 0;
const i = o(13264),
n = o(23462),
r = o(36881);
class a extends r.WindowSill {

    constructor(e, t, o) {

        super(e, new n.WebCadDocument, t, o)
    }
onUpdatePosition() {

    const e = new THREE.Matrix4,
    t = this.entity.getUniqueParent();
    t  &&  e.makeScale(1 / t.XScale, 1 / t.YScale, 1 / t.ZScale),
    this._matrixLocal = e
}
}
class s extends i.Hole {

    constructor(e, t, o) {

        super(e, t, o)
    }
onInit() {

    const e = this.entity.getWindowSill();
    if (e) {

        const t = this.createSillObject(e);
        t  &&  this.childNodes  &&  this.childNodes.set(e.id, t)
    }
super.onInit()
}
createSillObject(e) {

    return new a(e, this.context, this)
}
onChildAdded(e) {

    const t = e.data.entity;
    if (t)
    if (t instanceof HSCore.Model.Parametrization.WindowSill) {

        const e = this.createSillObject(t);
        this.childNodes  &&  this.childNodes.set(t.id, e)
    } else super.onChildAdded(e)
}
}
t.Window = s
}
