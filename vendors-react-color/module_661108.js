/**
 * Module: module_661108
 * Original ID: 661108
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = r(n(1244)),
o = r(n(33557)),
i = /iPhone/i,
l = /iPod/i,
u = /iPad/i,
c = /\bAndroid(?:.+)Mobile\b/i,
s = /Android/i,
f = /\bAndroid(?:.+)SD4930UR\b/i,
d = /\bAndroid(?:.+)(?:KF[A-Z]{
    2, 4
})\b/i,
p = /Windows Phone/i,
v = /\bWindows(?:.+)ARM\b/i,
h = /BlackBerry/i,
y = /BB10/i,
m = /Opera Mini/i,
g = /\b(CriOS|Chrome)(?:.+)Mobile/i,
b = /Mobile(?:.+)Firefox\b/i;

function w(e, t) {

    return e.test(t)
}

function k(e) {

    var t = e  ||  ("undefined"  !=  typeof navigator ? navigator.userAgent : ""),
    n = (t  ||  "").split("[FBAN");
        if (void 0  ! ==   n[1]) {

            var r = n;
            t = (0, o.default)(r, 1)[0]
        }
    if (void 0  ! ==   (n = t.split("Twitter"))[1]) {

        var a = n;
        t = (0, o.default)(a, 1)[0]
    }
var k = {

    apple: {

        phone: w(i, t)  &&  !w(p, t),
        ipod: w(l, t),
        tablet: !w(i, t)  &&  w(u, t)  &&  !w(p, t),
        device: (w(i, t)  ||  w(l, t)  ||  w(u, t))  &&  !w(p, t)
    },
amazon: {

    phone: w(f, t),
    tablet: !w(f, t)  &&  w(d, t),
    device: w(f, t)  ||  w(d, t)
},
android: {

    phone: !w(p, t)  &&  w(f, t)  ||  !w(p, t)  &&  w(c, t),
    tablet: !w(p, t)  &&  !w(f, t)  &&  !w(c, t)  &&  (w(d, t)  ||  w(s, t)),
    device: !w(p, t)  &&  (w(f, t)  ||  w(d, t)  ||  w(c, t)  ||  w(s, t))  ||  w(/\bokhttp\b/i, t)
},
windows: {

    phone: w(p, t),
    tablet: w(v, t),
    device: w(p, t)  ||  w(v, t)
},
other: {

    blackberry: w(h, t),
    blackberry10: w(y, t),
    opera: w(m, t),
    firefox: w(b, t),
    chrome: w(g, t),
    device: w(h, t)  ||  w(y, t)  ||  w(m, t)  ||  w(b, t)  ||  w(g, t)
},
any: null,
phone: null,
tablet: null
};
return k.any = k.apple.device  ||  k.android.device  ||  k.windows.device  ||  k.other.device,
k.phone = k.apple.phone  ||  k.android.phone  ||  k.windows.phone,
k.tablet = k.apple.tablet  ||  k.android.tablet  ||  k.windows.tablet,
k
}
var C = (0, a.default)((0, a.default)({
}, k()), {
}, {

isMobile: k
});
t.default = C
}
