/**
 * Module: module_text
 * Original ID: text
 */

function(e) {

    if (void 0   == =  e) {

        e = "";
        for (var t = this.node.childNodes, r = 0, i = t.length; r < i; ++r) 0  !=  r  &&  3  !=  t[r].nodeType  &&  1  ==  n.adopt(t[r]).dom.newLined  &&  (e  +=  "\n"),
        e  +=  t[r].textContent;
        return e
    }
if (this.clear().build(!0), "function"  ==  typeof e) e.call(this, this);
else {

    r = 0;
    for (var o = (e = e.split("\n")).length; r < o; r++) this.tspan(e[r]).newLine()
}
return this.build(!1).rebuild()
}
