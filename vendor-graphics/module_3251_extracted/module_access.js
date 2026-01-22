/**
 * Module: module_access
 * Original ID: access
 */

function(t, r, e) {

    return void 0   == =  r  ||  r  &&  "string"  ==  typeof r  &&  void 0   == =  e ? this.get(t, r) : (this.set(t, r, e), void 0  ! ==   e ? e : r)
}
