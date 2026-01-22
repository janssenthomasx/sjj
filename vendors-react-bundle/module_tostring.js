/**
 * Module: module_toString
 * Original ID: toString
 */

function(e) {

    e  &&  "function"  ==  typeof e  ||  (e = o.stringify);
    var t = this,
    r = t.host,
    i = ((i = t.protocol)  &&  ":"  ! ==   i.charAt(i.length - 1)  &&  (i  +=  ":"), i + (t.protocol  &&  t.slashes  ||  _(t.protocol) ? "//" : ""));
    return t.username ? (i  +=  t.username, t.password  &&  (i  +=  ":" + t.password), i  +=  "@") : t.password ? i = i + ":" + t.password + "@" : "file:"  ! ==   t.protocol  &&  _(t.protocol)  &&  !r  &&  "/"  ! ==   t.pathname  &&  (i  +=  "@"),
    (":"   == =  r[r.length - 1]  ||  c.test(t.hostname)  &&  !t.port)  &&  (r  +=  ":"),
    i  +=  r + t.pathname,
    (r = "object"   == =  n(t.query) ? e(t.query) : t.query)  &&  (i  +=  "?"  ! ==   r.charAt(0) ? "?" + r : r),
    t.hash  &&  (i  +=  t.hash),
    i
}
