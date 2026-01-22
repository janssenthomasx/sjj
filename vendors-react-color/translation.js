/**
 * Module: Translation
 * Original ID: 883694
 * Exports: Translation
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Translation = function(e) {

    var t = e.ns,
    n = e.children,
    r = (0, o.default)(e, l),
    u = (0, i.useTranslation)(t, r),
    c = (0, a.default)(u, 3),
    s = c[0],
    f = c[1],
    d = c[2];
    return n(s, {

        i18n: f,
        lng: f.language
    }, d)
};
var a = r(n(416996)),
o = r(n(592136)),
i = n(447243),
l = ["ns",
    "children"]
}
