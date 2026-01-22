/**
 * Module: Unit
 * Original ID: 69829
 * Exports: Unit
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Unit = void 0;
const o = {

    feet: .3048,
    ft: .3048,
    inches: .0254,
    in: .0254,
    cm: .01,
    m: 1,
    km: 1e3,
    mm: .001,
    meters: 1,
    centimeters: .01,
    kilometers: 1e3,
    millimeters: .001
},
i = {

    feet: .09290304,
    ft: .09290304,
    inches: 6452e-7,
    in: 6452e-7,
    cm: 1e-4,
    m: 1,
    km: 1e6,
    mm: 1e-6,
    meters: 1
},
n = {
};
Object.keys(o).forEach((e => {

    n[e] = 1 / o[e]
}));
const r = {
};
Object.keys(i).forEach((function (e) {

    r[e] = 1 / i[e]
}));
const a = {

    LengthUnitTypeEnum: {

        foot: "ft",
        inch: "in",
        meter: "m",
        centimeter: "cm",
        millimeter: "mm",
        kilometer: "km"
    },
AreaUnitTypeEnum: {

    foot: "ft",
    inch: "in",
    meter: "m",
    centimeter: "cm",
    millimeter: "mm",
    kilometer: "km"
},
ConvertToMeterFactor: o,
ConvertToSquareMeterFactor: i,
ConvertLengthToDatabaseUnit: (e, t) => e * (o[t] ? o[t] : 1),
ConvertAreaToDatabaseUnit: (e, t) => e * i[t],
ConvertToMeter: (e, t) => Number(t) * o[e.toLowerCase()],
ConvertMeterToCustom: (e, t) => Number(t) / o[e.toLowerCase()],
ConvertLengthToDisplayUnit: (e, t) => HSCore.Util.Math.isZero(e) ? 0 : e * n[t],
ConvertAreaToDisplayUnit: (e, t) => (e = "number"  ==  typeof e ? e : parseFloat(e), HSCore.Util.Math.isZero(e) ? 0 : e * r[t])
};
t.Unit = a,
Object.freeze(a.LengthUnitTypeEnum),
Object.freeze(a.AreaUnitTypeEnum),
Object.freeze(a.ConvertToMeterFactor),
Object.freeze(a.ConvertToSquareMeterFactor)
}
