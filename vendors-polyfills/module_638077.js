/**
 * Module: module_638077
 * Original ID: 638077
 */

(e, n, t) => {

    var r,
    a,
    o = t(339192),
    i = t(331189),
    l = o.process,
    c = o.Deno,
    s = l  &&  l.versions  ||  c  &&  c.version,
    u = s  &&  s.v8;
    u  &&  (a = (r = u.split("."))[0] > 0  &&  r[0] < 4 ? 1 : +(r[0] + r[1])),
    !a  &&  i  &&  (!(r = i.match(/Edge\/(\d+)/))  ||  r[1]  >=  74)  &&  (r = i.match(/Chrome\/(\d+)/))  &&  (a = +r[1]),
    e.exports = a
}
