/**
 * Module: module_494641
 * Original ID: 494641
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.findListDiffIndex = function(e, t, n) {

    var r,
    a,
    o = e.length,
    i = t.length;
    if (0   == =  o  &&  0   == =  i) return null;
    o < i ? (r = e, a = t) : (r = t, a = e);
    var l = {

        __EMPTY_ITEM__: !0
    };

function u(e) {

    return void 0  ! ==   e ? n(e) : l
}
for (var c = null, s = 1  ! ==   Math.abs(o - i), f = 0; f < a.length; f  +=  1) {

    var d = u(r[f]);
    if (d  ! ==   u(a[f])) {

        c = f,
        s = s  ||  d  ! ==   u(a[f + 1]);
        break
    }
}
return null   == =  c ? null : {

    index: c,
    multiple: s
}
},
t.getIndexByStartLoc = function(e, t, n, r) {

    var a = n - e,
    o = t - n,
    i = 2 * Math.min(a, o);
    if (r  <=  i) {

        var l = Math.floor(r / 2);
        return r % 2 ? n + l + 1 : n - l
    }
if (a > o) return n - (r - o);
return n + (r - a)
}
}
