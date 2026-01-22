/**
 * Module: DomeLightOption
 * Original ID: 94135
 * Exports: DomeLightOption
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DomeLightOption = void 0;
class o {

    constructor() {

        this.brightness = 1,
        this.reflection = 1,
        this.toneIndex = 3,
        this.toneTemperature = 6500
    }
set(e = 1, t = 1, o = 3, i = 6500) {

    this.brightness = e,
    this.reflection = t,
    this.toneIndex = o,
    this.toneTemperature = i
}
get() {

    return {

        brightness: this.brightness,
        reflection: this.reflection,
        toneIndex: this.toneIndex,
        toneTemperature: this.toneTemperature
    }
}
reset() {

    this.brightness = 1,
    this.reflection = 1,
    this.toneIndex = 3,
    this.toneTemperature = 6500
}
getVrayLightOption() {

    const e = this.toneTemperature;
    return [{

            intensity: this.brightness,
            textureTemperature: e,
            affectSpecular: !1,
            affectDiffuse: !0,
            textureType: "diffuse"
        },
    {

        intensity: this.reflection,
        textureTemperature: e,
        affectSpecular: !0,
        affectDiffuse: !1,
        textureType: "specular"
    }]
}
}
t.DomeLightOption = o,
o.TemperatureMap = [6500,
    3800,
    5300,
    6500,
    8700,
    11400]
}
