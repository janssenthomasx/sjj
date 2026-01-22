/**
 * Module: Scene
 * Original ID: 1316
 * Exports: Scene
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Scene = void 0;
const i = o(75312);
class n extends i.BaseObject {

    constructor(e, t, o) {

        super(e, t, o)
    }
onInit() {

    const e = this.entity.previewLayer;
    this.createViewModel(e),
    this.entity.forEachLayer((e => {

        this.createViewModel(e)
    }), this),
this.entity.getCustomizedPms().forEach((e => this.createViewModel(e)))
}
}
t.Scene = n
}
