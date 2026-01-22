/**
 * Module: DWindow
 * Original ID: 55944
 * Exports: DWindow
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DWindow = void 0;
const i = o(21766),
n = o(36881),
r = o(23462);
class a extends i.DHole {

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

    const t = new r.WebCadDocument;
    return new n.WindowSill(e, t, this.context, this)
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
t.DWindow = a
}
