/**
 * Module: module_695
 * Original ID: 695
 */

function(t, e, n) {

    const {

        v4: o
    } = n(357),
r = n(83),
i = "123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ",
a = {

    consistentLength: !0
};
let s;
const l = (t, e, n) => {

    const o = e(t.toLowerCase().replace(/-/g, ""));
    return n  &&  n.consistentLength ? o.padStart(n.shortIdLength, n.paddingChar) : o
};
t.exports = (() => {

    const t = (t, e) => {

        const n = t  ||  i,
        s = {

            ...a,
            ...e
        };
    if ([...new Set(Array.from(n))].length  ! ==   n.length) throw new Error("The provided Alphabet has duplicate characters resulting in unreliable results");
    const c = (u = n.length, Math.ceil(Math.log(2 ** 128) / Math.log(u)));
    var u;
    const h = {

        shortIdLength: c,
        consistentLength: s.consistentLength,
        paddingChar: n[0]
    },
p = r(r.HEX, n),
d = r(n, r.HEX),
f = () => l(o(), p, h),
m = {

    new: f,
    generate: f,
    uuid: o,
    fromUUID: t => l(t, p, h),
    toUUID: t => ((t, e) => {

        const n = e(t).padStart(32, "0").match(/(\w{
            8
        })(\w{
        4
    })(\w{
    4
})(\w{
4
})(\w{
12
})/);
return [n[1], n[2], n[3], n[4], n[5]].join("-")
})(t, d),
alphabet: n,
maxLength: c
};
return Object.freeze(m), m
};
return t.constants = {

    flickrBase58: i,
    cookieBase90: "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!#$%&'()*+-./: <= >?@[]^_`{
        |
    }~"
}, t.uuid = o, t.generate = () => (s  ||  (s = t(i).generate), s()), t
})()
}
