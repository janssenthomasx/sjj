/**
 * Module: module_2397
 * Original ID: 2397
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
var n = {
},
r = t.render = function(e, t, n, r) {

    if ("undefined"  ==  typeof document  &&  !r) return null;
    var a = r ? new r : document.createElement("canvas");
    a.width = 2 * n,
    a.height = 2 * n;
    var o = a.getContext("2d");
    return o ? (o.fillStyle = e, o.fillRect(0, 0, a.width, a.height), o.fillStyle = t, o.fillRect(0, 0, n, n), o.translate(n, n), o.fillRect(0, 0, n, n), a.toDataURL()) : null
};
t.get = function(e, t, a, o) {

    var i = e + "-" + t + "-" + a + (o ? "-server" : "");
    if (n[i]) return n[i];
    var l = r(e, t, a, o);
    return n[i] = l,
    l
}
}
