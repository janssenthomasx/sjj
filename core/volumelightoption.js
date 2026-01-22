/**
 * Module: VolumeLightOption
 * Original ID: 5584
 * Exports: VolumeLightOption
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.VolumeLightOption = void 0;
class o {

    constructor(e = !1, t = 1, o = 2) {

        this.density = 1,
        this.scatteringMultiplier = 2,
        this.enable = e,
        this.density = t,
        this.scatteringMultiplier = o
    }
dump() {

    return {

        enable: this.enable,
        density: this.density,
        scatteringMultiplier: this.scatteringMultiplier
    }
}
load(e) {

    this.enable = e.enable,
    this.density = e.density,
    this.scatteringMultiplier = e.scatteringMultiplier  ||  2
}
clone() {

    return new o(this.enable, this.density, this.scatteringMultiplier)
}
}
t.VolumeLightOption = o
}
