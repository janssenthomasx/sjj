/**
 * Module: module_852909
 * Original ID: 852909
 */

(e, t, r) => {

    "use strict";
    var n = r(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.changeLanguage = S,
t.toLanguage = t.initI18next = void 0;
var i = n(r(587071)),
o = r(171545),
a = n(r(528287)),
s = n(r(568818)),
u = n(r(384114)),
c = n(r(173352)),
l = n(r(124175)),
p = n(r(830478)),
f = n(r(792328)),
d = n(r(191953)),
h = n(r(532837)),
m = n(r(409136)),
_ = n(r(416726)),
y = n(r(348494)),
b = n(r(113737)),
g = {

    en_US: {

        translation: a.default
    },
es_ES: {

    translation: s.default
},
fr_FR: {

    translation: u.default
},
it_IT: {

    translation: c.default
},
ja_JP: {

    translation: l.default
},
pt_PT: {

    translation: p.default
},
ru_RU: {

    translation: f.default
},
zh_CN: {

    translation: d.default
},
zh_TW: {

    translation: h.default
},
de_DE: {

    translation: m.default
},
id_ID: {

    translation: _.default
},
in_ID: {

    translation: _.default
},
pl_PL: {

    translation: y.default
},
ko_KR: {

    translation: b.default
}
},
T = (t.toLanguage = {

    en_US: "en",
    zh_CN: "zh",
    zh_TW: "zh-tw",
    ja_JP: "ja",
    fr_FR: "fr",
    it_IT: "it",
    pt_PT: "pt",
    es_ES: "es",
    ru_RU: "ru",
    id_ID: "id",
    in_ID: "id",
    de_DE: "de",
    ko_KR: "ko",
    pl_PL: "pl"
}, !1);
t.initI18next = function(e) {

    if (T) return S(e);
    i.default.use(o.initReactI18next).init({

        resources: g,
        lng: e  ||  "en_US",
        fallbackLng: "en_US",
        interpolation: {

            escapeValue: !1
        }
}).catch((function(e) {

console.error("init i18n error", e)
})),
T = !0
};

function S(e) {

    i.default.changeLanguage(e)
}
}
