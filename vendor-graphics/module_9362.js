/**
 * Module: module_9362
 * Original ID: 9362
 */

(t, r) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.default = function(t) {

    var r = {

        userAgent: "",
        platform: "",
        maxTouchPoints: 0
    };
t  ||  "undefined"  ==  typeof navigator ? "string"  ==  typeof t ? r.userAgent = t : t  &&  t.userAgent  &&  (r = {

    userAgent: t.userAgent,
    platform: t.platform,
    maxTouchPoints: t.maxTouchPoints  ||  0
}) : r = {

userAgent: navigator.userAgent,
platform: navigator.platform,
maxTouchPoints: navigator.maxTouchPoints  ||  0
};
var x = r.userAgent,
y = x.split("[FBAN");
    void 0  ! ==   y[1]  &&  (x = y[0]),
    void 0  ! ==   (y = x.split("Twitter"))[1]  &&  (x = y[0]);
    var w = function(t) {

        return function(r) {

            return r.test(t)
        }
}(x),
b = {

    apple: {

        phone: w(e)  &&  !w(c),
        ipod: w(n),
        tablet: !w(e)  &&  (w(i)  ||  g(r))  &&  !w(c),
        universal: w(o),
        device: (w(e)  ||  w(n)  ||  w(i)  ||  w(o)  ||  g(r))  &&  !w(c)
    },
amazon: {

    phone: w(u),
    tablet: !w(u)  &&  w(l),
    device: w(u)  ||  w(l)
},
android: {

    phone: !w(c)  &&  w(u)  ||  !w(c)  &&  w(a),
    tablet: !w(c)  &&  !w(u)  &&  !w(a)  &&  (w(l)  ||  w(s)),
    device: !w(c)  &&  (w(u)  ||  w(l)  ||  w(a)  ||  w(s))  ||  w(/\bokhttp\b/i)
},
windows: {

    phone: w(c),
    tablet: w(h),
    device: w(c)  ||  w(h)
},
other: {

    blackberry: w(d),
    blackberry10: w(v),
    opera: w(p),
    firefox: w(m),
    chrome: w(f),
    device: w(d)  ||  w(v)  ||  w(p)  ||  w(m)  ||  w(f)
},
any: !1,
phone: !1,
tablet: !1
};
return b.any = b.apple.device  ||  b.android.device  ||  b.windows.device  ||  b.other.device,
b.phone = b.apple.phone  ||  b.android.phone  ||  b.windows.phone,
b.tablet = b.apple.tablet  ||  b.android.tablet  ||  b.windows.tablet,
b
};
var e = /iPhone/i,
n = /iPod/i,
i = /iPad/i,
o = /\biOS-universal(?:.+)Mac\b/i,
a = /\bAndroid(?:.+)Mobile\b/i,
s = /Android/i,
u = /(?:SD4930UR|\bSilk(?:.+)Mobile\b)/i,
l = /Silk/i,
c = /Windows Phone/i,
h = /\bWindows(?:.+)ARM\b/i,
d = /BlackBerry/i,
v = /BB10/i,
p = /Opera Mini/i,
f = /\b(CriOS|Chrome)(?:.+)Mobile/i,
m = /Mobile(?:.+)Firefox\b/i,
g = function(t) {

    return void 0  ! ==   t  &&  "MacIntel"   == =  t.platform  &&  "number"  ==  typeof t.maxTouchPoints  &&  t.maxTouchPoints > 1  &&  "undefined"  ==  typeof MSStream
}
}
