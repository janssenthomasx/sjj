/**
 * Module: module_off
 * Original ID: off
 */

function(t, r, e) {

    var n,
    o;
    if (t  &&  t.preventDefault  &&  t.handleObj) return n = t.handleObj,
    b(t.delegateTarget).off(n.namespace ? n.origType + "." + n.namespace : n.origType, n.selector, n.handler),
    this;
    if ("object"   == =  i(t)) {

        for (o in t) this.off(o, r, t[o]);
        return this
    }
return !1  ! ==   r  &&  "function"  !=  typeof r  ||  (e = r, r = void 0),
!1   == =  e  &&  (e = St),
this.each((function() {

    b.event.remove(this, t, e, r)
}))
}
