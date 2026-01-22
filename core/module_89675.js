/**
 * Module: module_89675
 * Original ID: 89675
 */

(e, t, o) => {

    var i,
    n,
    r = o(81482),
    a = o(203),
    s = r.process,
    l = r.Deno,
    c = s  &&  s.versions  ||  l  &&  l.version,
    d = c  &&  c.v8;
    d  &&  (n = (i = d.split("."))[0] > 0  &&  i[0] < 4 ? 1 : +(i[0] + i[1])),
    !n  &&  a  &&  (!(i = a.match(/Edge\/(\d+)/))  ||  i[1]  >=  74)  &&  (i = a.match(/Chrome\/(\d+)/))  &&  (n = +i[1]),
    e.exports = n
}
