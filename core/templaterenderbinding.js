/**
 * Module: TemplateRenderBinding
 * Original ID: 19140
 * Exports: TemplateRenderBinding, RenderTemplate, RenderType, TEMPLATE_EMPTY_SET, EMPTY_TEMPLATE, TEMPLATE_NAME_V3, TEMPLATE_V3_SET, TEMPERATURE_NAME
 */

(e, t) => {

    var o,
    i;
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TemplateRenderBinding = t.RenderTemplate = t.RenderType = t.TEMPLATE_EMPTY_SET = t.EMPTY_TEMPLATE = t.TEMPLATE_NAME_V3 = t.TEMPLATE_V3_SET = t.TEMPERATURE_NAME = void 0,
function (e) {

    e.IMAGE = "image",
    e.PANORAMA = "panorama",
    e.AERIAL = "aerial",
    e.TOPVIEW = "topview",
    e.VIDEO = "video"
}(o  ||  (o = {
})),
t.RenderType = o,
function (e) {

    e[e.Common = 0] = "Common",
    e[e.AerialAndTopview = 1] = "AerialAndTopview"
}(i  ||  (i = {
})),
t.TemplateRenderBinding = i;
const n = "empty-3",
r = {

    NATURE_3: "day-nature-3",
    OUTDOOR: "day-outdoor",
    NIGHT: "night",
    CHILLY_3: "day-chilly-3",
    REALISTIC: "day-realistic",
    GENERAL: "general",
    ASSEMBLY: "assembly",
    VIFA: "vifa",
    VIFA_DUSK: "vifa-dusk",
    VIFA_NIGHT: "vifa-night",
    ACESCG: "acescg",
    SPECIAL_EMPTY_V3: "special-empty-3",
    REALISTIC_V2: "day-realistic-2"
};
Object.freeze(r);
const a = Object.assign({

    NATURE: "day-nature",
    WARM: "day-warm",
    WARMWHITE: "day-warm-white",
    CHILLY: "day-chilly",
    NIGHT_WARM: "night-warm",
    NIGHT_WARMWHITE: "night-warm-white",
    NIGHT_CHILLY: "night-chilly",
    NIGHT_COLD: "night-cold",
    CUSTOMIZED: "customized",
    NATURE_2: "day-nature-2"
}, r);
t.TEMPERATURE_NAME = a,
Object.freeze(a);
const s = {

    Default: "empty",
    V3: n
};
t.EMPTY_TEMPLATE = s,
Object.freeze(s);
const l = new Set(Object.values(s));
t.TEMPLATE_EMPTY_SET = l;
const c = Object.assign({

    EMPTY_3: n
}, r);
t.TEMPLATE_NAME_V3 = c,
Object.freeze(c);
const d = new Set(Object.values(c));
t.TEMPLATE_V3_SET = d;
const h = {

    [a.NATURE]: {

        value: "5500",
        isNight: !1
    },
[a.WARM]: {

    value: "3900",
    isNight: !1
},
[a.WARMWHITE]: {

    value: "4500",
    isNight: !1
},
[a.CHILLY]: {

    value: "7400",
    isNight: !1
},
[a.NATURE_2]: {

    value: "4500",
    isNight: !1
},
[a.NIGHT_WARM]: {

    value: "3900",
    isNight: !0
},
[a.NIGHT_WARMWHITE]: {

    value: "4500",
    isNight: !0
},
[a.NIGHT_CHILLY]: {

    value: "7400",
    isNight: !0
},
[a.NIGHT_COLD]: {

    value: "5000",
    isNight: !0
},
[a.NATURE_3]: {

    value: "5500",
    isNight: !1
},
[a.OUTDOOR]: {

    value: "5500",
    isNight: !1
},
[a.NIGHT]: {

    value: "5500",
    isNight: !0
},
[a.CHILLY_3]: {

    value: "5500",
    isNight: !1
},
[a.REALISTIC]: {

    value: "5500",
    isNight: !1
},
[a.GENERAL]: {

    value: "5500",
    isNight: !1
},
[a.ASSEMBLY]: {

    value: "5500",
    isNight: !1
},
[a.VIFA]: {

    value: "5500",
    isNight: !1
},
[a.VIFA_DUSK]: {

    value: "5500",
    isNight: !1
},
[a.VIFA_NIGHT]: {

    value: "5500",
    isNight: !0
},
[a.SPECIAL_EMPTY_V3]: {

    value: "5500",
    isNight: !1
},
[a.REALISTIC_V2]: {

    value: "5500",
    isNight: !1
}
};
t.RenderTemplate = h,
Object.freeze(h)
}
