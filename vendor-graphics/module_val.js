/**
 * Module: module_val
 * Original ID: val
 */

function(t) {

    var r,
    e,
    n,
    i = this[0];
    return arguments.length ? (n = b.isFunction(t), this.each((function(e) {

        var i;
        1   == =  this.nodeType  &&  (null  ==  (i = n ? t.call(this, e, b(this).val()) : t) ? i = "" : "number"  ==  typeof i ? i  +=  "" : Array.isArray(i)  &&  (i = b.map(i, (function(t) {

            return null  ==  t ? "" : t + ""
        }))), (r = b.valHooks[this.type]  ||  b.valHooks[this.nodeName.toLowerCase()])  &&  "set" in r  &&  void 0  ! ==   r.set(this, i, "value")  ||  (this.value = i))
}))) : i ? (r = b.valHooks[i.type]  ||  b.valHooks[i.nodeName.toLowerCase()])  &&  "get" in r  &&  void 0  ! ==   (e = r.get(i, "value")) ? e : "string"  ==  typeof(e = i.value) ? e.replace(gr, "") : null  ==  e ? "" : e : void 0
}
