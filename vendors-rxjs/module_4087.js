/**
 * Module: module_4087
 * Original ID: 4087
 */

function(e, t, n) {

    for (var r = n(75), i = "undefined"  ==  typeof window ? n.g : window, o = ["moz", "webkit"], a = "AnimationFrame", u = i["request" + a], s = i["cancel" + a]  ||  i["cancelRequest" + a], l = 0; !u  &&  l < o.length; l++) u = i[o[l] + "Request" + a],
    s = i[o[l] + "Cancel" + a]  ||  i[o[l] + "CancelRequest" + a];
    if (!u  ||  !s) {

        var c = 0,
        f = 0,
        d = [];
        u = function(e) {

            if (0   == =  d.length) {

                var t = r(),
                n = Math.max(0, 16.666666666666668 - (t - c));
                c = n + t,
                setTimeout((function() {

                    var e = d.slice(0);
                    d.length = 0;
                    for (var t = function() {

                        if (!e[n].cancelled) try {

                            e[n].callback(c)
                        } catch (e) {

                        setTimeout((function() {

                            throw e
                        }), 0)
                }
        }, n = 0; n < e.length; n++) t()
}), Math.round(n))
}
return d.push({

    handle: ++f,
    callback: e,
    cancelled: !1
}),
f
},
s = function(e) {

    for (var t = 0; t < d.length; t++) d[t].handle   == =  e  &&  (d[t].cancelled = !0)
}
}
e.exports = function(e) {

    return u.call(i, e)
},
e.exports.cancel = function() {

    s.apply(i, arguments)
},
e.exports.polyfill = function(e) {

    e  ||  (e = i),
    e.requestAnimationFrame = u,
    e.cancelAnimationFrame = s
}
}
