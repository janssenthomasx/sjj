/**
 * Module: SunlightUtil
 * Original ID: 95810
 * Exports: SunlightUtil, DefaultSunlightOptions
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SunlightUtil = t.DefaultSunlightOptions = void 0,
t.DefaultSunlightOptions = new HSCore.Model.SunlightOption.Params;
const o = {

    [HSConstants.Render.TEMPERATURE_NAME.NATURE_3]: {

        intensity: .1
    },
[HSConstants.Render.TEMPERATURE_NAME.REALISTIC]: {

    intensity: .04
},
[HSConstants.Render.TEMPERATURE_NAME.CHILLY_3]: {

    intensity: .1
},
[HSConstants.Render.TEMPERATURE_NAME.OUTDOOR]: {

    intensity: .1
},
[HSConstants.Render.TEMPERATURE_NAME.NIGHT]: {

    sunlight: !1,
    intensity: 0
},
[HSConstants.Render.TEMPERATURE_NAME.NIGHT_WARM]: {

    sunlight: !1,
    intensity: 0
},
[HSConstants.Render.TEMPERATURE_NAME.NIGHT_WARMWHITE]: {

    sunlight: !1,
    intensity: 0
},
[HSConstants.Render.TEMPERATURE_NAME.NIGHT_CHILLY]: {

    sunlight: !1,
    intensity: 0
},
[HSConstants.Render.TEMPERATURE_NAME.NIGHT_COLD]: {

    sunlight: !1,
    intensity: 0
},
[HSConstants.Render.TEMPERATURE_NAME.NIGHT]: {

    sunlight: !1,
    intensity: 0
}
},
i = {

    eilenriede_park: {

        intensity: .02,
        sizeMultiplier: 30,
        heightAngle: .6109,
        horizontalAngle: 3.0892
    },
bergen: {

    intensity: .025,
    sizeMultiplier: 6,
    heightAngle: .6981,
    horizontalAngle: .6283
},
o_city_park: {

    intensity: .015,
    sizeMultiplier: 6,
    heightAngle: .7854,
    horizontalAngle: -1.9199
},
lilienstein: {

    intensity: .025,
    sizeMultiplier: 15,
    heightAngle: .6981,
    horizontalAngle: .6283
},
felsenlabyrinth: {

    intensity: .02,
    sizeMultiplier: 20,
    heightAngle: .6981,
    horizontalAngle: .6283
},
o_sea_sky: {

    intensity: .03,
    sizeMultiplier: 6,
    heightAngle: .6981,
    horizontalAngle: -1.9199
},
red_hill_curve: {

    intensity: .025,
    sizeMultiplier: 10,
    heightAngle: .6981,
    horizontalAngle: .3316
},
railway_bridges: {

    intensity: .025,
    sizeMultiplier: 15,
    heightAngle: .4363,
    horizontalAngle: .6283
},
qwantani: {

    intensity: .02,
    sizeMultiplier: 8,
    heightAngle: .6981,
    horizontalAngle: .6283
},
hilltop: {

    intensity: .016,
    sizeMultiplier: 6,
    heightAngle: .78539,
    horizontalAngle: 3.0281
},
rustig: {

    intensity: .2,
    sizeMultiplier: 6,
    heightAngle: .6981,
    horizontalAngle: .6109
},
o_blank: {

    intensity: .2,
    sizeMultiplier: 8,
    heightAngle: .6981,
    horizontalAngle: .6109
}
};
t.SunlightUtil = class {

    static getSunlightOptionInExportFormat(e) {

        if (!1   == =  e.sunlight) return {

            sunlight: e.sunlight
        };
    {

        const t = e.intensityFactor  ||  1,
        o = e.sizeMultiplierFactor  ||  1;
        return {

            sunlight: e.sunlight,
            autoPosition: e.autoPosition,
            temperature: e.temperature,
            intensity: e.intensity * t,
            sizeMultiplier: Math.round(e.sizeMultiplier * o),
            heightAngle: e.heightAngle,
            horizontalAngle: e.horizontalAngle,
            volumeLight: !!e.volumeLight
        }
}
}
static setTemplateSunlight(e, i) {

    const n = o[e]  ||  t.DefaultSunlightOptions;
    o[e] = Object.assign(Object.assign({
    }, n), i)
}
static setHdrSunlight(e, o) {

    const n = i[e]  ||  t.DefaultSunlightOptions;
    i[e] = Object.assign(Object.assign({
    }, n), o)
}
static getDefaultSunlight(e, n) {

    let r = Object.assign({
    }, t.DefaultSunlightOptions);
return e  &&  o[e]  &&  (r = Object.assign(Object.assign({
}, r), o[e])),
n  &&  i[n]  &&  (r = Object.assign(Object.assign({
}, r), i[n])),
r
}
}
}
